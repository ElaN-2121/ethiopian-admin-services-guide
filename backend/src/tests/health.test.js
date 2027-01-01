import express from 'express';
import request from 'supertest';
import { createApp } from '../app.js';
import { errorHandler, notFound } from '../middleware/errorHandler.js';

describe('Health endpoint, error format, and security middleware', () => {
  const app = createApp();

  test('GET /api/health returns 200 with { data } envelope and security headers', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.status).toBe('ok');
    expect(res.body.data.service).toBe('waypoint-et-api');
    expect(res.body.data.timestamp).toBeTruthy();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-frame-options']).toBeDefined();
  });

  test('Unknown route returns 404 with { error: { code, message } }', async () => {
    const res = await request(app).get('/api/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      error: {
        code: 'NOT_FOUND',
        message: 'Route not found',
      },
    });
  });

  test('Mongo sanitize strips $ operators from request body', async () => {
    let seenBody;
    const testApp = express();
    const { default: mongoSanitize } = await import('express-mongo-sanitize');
    testApp.use(express.json());
    testApp.use(mongoSanitize());
    testApp.post('/echo', (req, res) => {
      seenBody = req.body;
      res.json({ data: req.body });
    });
    testApp.use(notFound);
    testApp.use(errorHandler);

    const res = await request(testApp)
      .post('/echo')
      .send({ email: { $ne: null }, name: 'Test' });

    expect(res.status).toBe(200);
    expect(seenBody.email).toEqual({});
    expect(seenBody.name).toBe('Test');
  });

  test('/api/auth applies rate limiting and returns 429 when limit is exceeded', async () => {
    const limitedApp = createApp({ authRateLimitMax: 2 });

    const r1 = await request(limitedApp).get('/api/auth/ping');
    const r2 = await request(limitedApp).get('/api/auth/ping');
    const r3 = await request(limitedApp).get('/api/auth/ping');

    expect(r1.status).toBe(404);
    expect(r1.headers['ratelimit-limit']).toBe('2');
    expect(r2.status).toBe(404);
    expect(r3.status).toBe(429);
    expect(r3.body.error.code).toBe('RATE_LIMITED');
  });

  test('backend/storage is never served statically', async () => {
    const res = await request(app).get('/storage/handler-docs/example.pdf');
    expect(res.status).toBe(404);
  });
});
