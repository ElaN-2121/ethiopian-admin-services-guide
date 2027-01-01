import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { z } from 'zod';
import { env } from '../config/env.js';
import {
  HANDLER_DOCS_DIR,
  MAX_FILE_SIZE_BYTES,
  errorHandler,
  notFound,
  requireAuth,
  requirePremium,
  requireRole,
  uploadHandlerDocs,
  validate,
} from '../middleware/index.js';

function buildGuardApp() {
  const app = express();
  app.use(express.json());

  app.get('/protected', requireAuth, (req, res) => {
    res.json({ data: req.user });
  });

  app.get('/admin-only', requireAuth, requireRole('admin'), (_req, res) => {
    res.json({ data: { ok: true } });
  });

  app.get('/handler-or-admin', requireAuth, requireRole('handler', 'admin'), (_req, res) => {
    res.json({ data: { ok: true } });
  });

  app.get('/premium-only', requireAuth, requirePremium, (_req, res) => {
    res.json({ data: { ok: true } });
  });

  const bodySchema = z.object({
    name: z.string().min(2),
    age: z.number().int().positive(),
  });
  app.post('/validated', validate({ body: bodySchema }), (req, res) => {
    res.json({ data: req.body });
  });

  app.post('/upload', uploadHandlerDocs, (req, res) => {
    const files = Object.entries(req.files || {}).flatMap(([field, list]) =>
      list.map((file) => ({
        field,
        storedName: file.filename,
        originalName: file.originalname,
        mime: file.mimetype,
        size: file.size,
      })),
    );
    res.json({ data: { count: files.length, files } });
  });

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

function makeToken(payload) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: '1h' });
}

describe('Auth, role, premium, validation, and upload middleware', () => {
  const app = buildGuardApp();
  const createdFiles = [];

  afterAll(() => {
    for (const storedName of createdFiles) {
      const target = path.join(HANDLER_DOCS_DIR, storedName);
      if (fs.existsSync(target)) {
        fs.unlinkSync(target);
      }
    }
  });

  test('requireAuth rejects missing or invalid bearer tokens with 401', async () => {
    const missing = await request(app).get('/protected');
    expect(missing.status).toBe(401);
    expect(missing.body.error.code).toBe('UNAUTHORIZED');

    const invalid = await request(app)
      .get('/protected')
      .set('Authorization', 'Bearer not-a-real-token');
    expect(invalid.status).toBe(401);
    expect(invalid.body.error.code).toBe('UNAUTHORIZED');
  });

  test('requireAuth accepts valid token and attaches { sub, role, plan }', async () => {
    const token = makeToken({ sub: 'user-1', role: 'user', plan: 'basic' });
    const res = await request(app).get('/protected').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({ sub: 'user-1', role: 'user', plan: 'basic' });
  });

  test('requireRole allows matching role and rejects others with 403', async () => {
    const userToken = makeToken({ sub: 'u1', role: 'user', plan: 'basic' });
    const handlerToken = makeToken({ sub: 'h1', role: 'handler', plan: 'basic' });
    const adminToken = makeToken({ sub: 'a1', role: 'admin', plan: 'basic' });

    const denied = await request(app)
      .get('/admin-only')
      .set('Authorization', `Bearer ${userToken}`);
    expect(denied.status).toBe(403);
    expect(denied.body.error.code).toBe('FORBIDDEN');

    const allowedAdmin = await request(app)
      .get('/admin-only')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(allowedAdmin.status).toBe(200);

    const allowedHandler = await request(app)
      .get('/handler-or-admin')
      .set('Authorization', `Bearer ${handlerToken}`);
    expect(allowedHandler.status).toBe(200);
  });

  test('requirePremium allows premium plan and rejects basic plan with 403', async () => {
    const basicToken = makeToken({ sub: 'u1', role: 'user', plan: 'basic' });
    const premiumToken = makeToken({ sub: 'u2', role: 'user', plan: 'premium' });

    const denied = await request(app)
      .get('/premium-only')
      .set('Authorization', `Bearer ${basicToken}`);
    expect(denied.status).toBe(403);
    expect(denied.body.error.code).toBe('PREMIUM_REQUIRED');

    const allowed = await request(app)
      .get('/premium-only')
      .set('Authorization', `Bearer ${premiumToken}`);
    expect(allowed.status).toBe(200);
  });

  test('validate wrapper rejects invalid body with 400 and passes valid body', async () => {
    const invalid = await request(app).post('/validated').send({ name: 'A', age: -1 });
    expect(invalid.status).toBe(400);
    expect(invalid.body.error.code).toBe('VALIDATION_ERROR');

    const valid = await request(app).post('/validated').send({ name: 'Abebe', age: 25 });
    expect(valid.status).toBe(200);
    expect(valid.body.data).toEqual({ name: 'Abebe', age: 25 });
  });

  test('upload accepts all 4 named fields (PDF, JPG, PNG) and stores them in handler-docs', async () => {
    const pdf = Buffer.from('%PDF-1.4 sample');
    const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0]);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47]);

    const res = await request(app)
      .post('/upload')
      .attach('experience', pdf, { filename: 'exp.pdf', contentType: 'application/pdf' })
      .attach('workplaces', pdf, { filename: 'work.pdf', contentType: 'application/pdf' })
      .attach('education', jpg, { filename: 'edu.jpg', contentType: 'image/jpeg' })
      .attach('fayda', png, { filename: 'fayda.png', contentType: 'image/png' });

    expect(res.status).toBe(200);
    expect(res.body.data.count).toBe(4);

    for (const file of res.body.data.files) {
      createdFiles.push(file.storedName);
      expect(fs.existsSync(path.join(HANDLER_DOCS_DIR, file.storedName))).toBe(true);
    }
  });

  test('upload rejects unexpected field names', async () => {
    const pdf = Buffer.from('%PDF-1.4 sample');
    const res = await request(app)
      .post('/upload')
      .attach('documents', pdf, { filename: 'exp.pdf', contentType: 'application/pdf' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_UPLOAD_FIELD');
  });

  test('upload rejects more than one file for a single named field', async () => {
    const pdf = Buffer.from('%PDF-1.4 sample');
    const res = await request(app)
      .post('/upload')
      .attach('experience', pdf, { filename: 'exp1.pdf', contentType: 'application/pdf' })
      .attach('experience', pdf, { filename: 'exp2.pdf', contentType: 'application/pdf' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_UPLOAD_FIELD');
  });

  test('upload rejects disallowed MIME types and extensions', async () => {
    const textFile = Buffer.from('hello');
    const res = await request(app)
      .post('/upload')
      .attach('experience', textFile, { filename: 'notes.txt', contentType: 'text/plain' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_FILE_TYPE');
  });

  test('upload rejects files larger than 5 MB', async () => {
    const oversized = Buffer.alloc(MAX_FILE_SIZE_BYTES + 1, 0);
    const res = await request(app)
      .post('/upload')
      .attach('experience', oversized, { filename: 'big.pdf', contentType: 'application/pdf' });

    expect(res.status).toBe(413);
    expect(res.body.error.code).toBe('FILE_TOO_LARGE');
  });
});
