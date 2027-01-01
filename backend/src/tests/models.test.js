import { MongoMemoryServer } from 'mongodb-memory-server';
import { connectDb, disconnectDb } from '../config/db.js';
import {
  Booking,
  Feedback,
  HandlerApplication,
  HandlerRequest,
  Office,
  PremiumInfo,
  Rating,
  Service,
  ServiceRequest,
  User,
} from '../models/index.js';

describe('Mongoose models and indexes', () => {
  let mongoServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await connectDb(mongoServer.getUri());
    await Promise.all([User.init(), Service.init(), Rating.init()]);
  });

  afterAll(async () => {
    await disconnectDb();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  afterEach(async () => {
    await Promise.all([
      User.deleteMany({}),
      Office.deleteMany({}),
      Service.deleteMany({}),
      PremiumInfo.deleteMany({}),
      ServiceRequest.deleteMany({}),
      Rating.deleteMany({}),
      HandlerApplication.deleteMany({}),
      HandlerRequest.deleteMany({}),
      Booking.deleteMany({}),
      Feedback.deleteMany({}),
    ]);
  });

  test('User includes v2 fields, timestamps, unique email, and strips passwordHash in JSON', async () => {
    const office = await Office.create({ nameEn: 'ICS', city: 'Addis Ababa' });
    const service = await Service.create({
      slug: 'passport',
      nameEn: 'Passport',
      category: 'Travel documents',
      office: office._id,
    });

    const user = await User.create({
      name: 'Abebe',
      email: 'abebe@example.com',
      passwordHash: 'hashed-password-secret',
      phone: '+251900000000',
      savedServices: [service._id],
    });

    const json = user.toJSON();
    expect(json.passwordHash).toBeUndefined();
    expect(json.phone).toBe('+251900000000');
    expect(json.savedServices).toHaveLength(1);
    expect(json.createdAt).toBeDefined();
    expect(json.updatedAt).toBeDefined();

    await expect(
      User.create({
        name: 'Duplicate',
        email: 'abebe@example.com',
        passwordHash: 'other-hash',
      }),
    ).rejects.toMatchObject({ code: 11000 });
  });

  test('Service enforces unique slug and exposes text index for search', async () => {
    await Service.create({
      slug: 'birth-certificate',
      nameEn: 'Birth certificate',
      category: 'Civil registration',
      summaryEn: 'Register a birth at the woreda office.',
      verified: false,
    });

    await expect(
      Service.create({
        slug: 'birth-certificate',
        nameEn: 'Duplicate birth cert',
        category: 'Civil registration',
      }),
    ).rejects.toMatchObject({ code: 11000 });

    const matches = await Service.find({ $text: { $search: 'woreda' } });
    expect(matches).toHaveLength(1);
    expect(matches[0].slug).toBe('birth-certificate');
  });

  test('Rating enforces 1-5 bounds and unique { user, service } compound index', async () => {
    const user = await User.create({
      name: 'Citizen',
      email: 'citizen@example.com',
      passwordHash: 'secret-hash',
    });
    const service = await Service.create({
      slug: 'citizenship',
      nameEn: 'Citizenship',
      category: 'Citizenship and immigration',
    });

    await expect(
      Rating.create({
        user: user._id,
        service: service._id,
        clarity: 6,
        time: 3,
        cost: 2,
      }),
    ).rejects.toThrow();

    await Rating.create({
      user: user._id,
      service: service._id,
      clarity: 4,
      time: 3,
      cost: 5,
      comment: 'Clear steps.',
    });

    await expect(
      Rating.create({
        user: user._id,
        service: service._id,
        clarity: 5,
        time: 5,
        cost: 5,
        comment: 'Second rating should be rejected.',
      }),
    ).rejects.toMatchObject({ code: 11000 });
  });

  test('Remaining contract models save cleanly with timestamps', async () => {
    const user = await User.create({
      name: 'Applicant',
      email: 'applicant@example.com',
      passwordHash: 'hash',
    });
    const office = await Office.create({ nameEn: 'CRRSA', city: 'Addis Ababa' });
    const service = await Service.create({
      slug: 'change-of-name',
      nameEn: 'Change of name',
      category: 'Civil registration',
      office: office._id,
    });

    const premiumInfo = await PremiumInfo.create({
      service: service._id,
      office: office._id,
      windowNumber: 'Window 14',
      floor: 'Floor 2',
      isDemo: true,
    });
    const serviceRequest = await ServiceRequest.create({
      user: user._id,
      name: "Driver's license",
      officeKnown: false,
      status: 'pending',
    });
    const handlerApp = await HandlerApplication.create({
      user: user._id,
      fullName: 'Applicant Name',
      phone: '+251911000000',
      servicesOffered: [service._id],
      documents: [
        {
          type: 'experience',
          storedName: 'abc.pdf',
          originalName: 'exp.pdf',
          mime: 'application/pdf',
          size: 1200,
        },
      ],
      status: 'submitted',
    });
    const handlerRequest = await HandlerRequest.create({
      user: user._id,
      service: service._id,
      status: 'submitted',
      timeline: [{ status: 'submitted', note: 'Created' }],
      payment: { amountEtb: 500, simulated: true, status: 'pending' },
      isDemo: true,
    });
    const booking = await Booking.create({
      user: user._id,
      service: service._id,
      office: office._id,
      mode: 'request_record',
      status: 'requested',
      isDemo: true,
    });
    const feedback = await Feedback.create({
      type: 'suggestion',
      message: 'Please add Amharic steps.',
    });

    for (const doc of [
      premiumInfo,
      serviceRequest,
      handlerApp,
      handlerRequest,
      booking,
      feedback,
    ]) {
      expect(doc.createdAt).toBeDefined();
      expect(doc.updatedAt).toBeDefined();
    }
  });
});
