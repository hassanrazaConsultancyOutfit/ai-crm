import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { configureApp } from '../src/configure-app';
import { HealthController } from '../src/health/health.controller';

describe('Phase 1 HTTP foundation', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();
    app = module.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('reports API liveness', () =>
    request(app.getHttpServer()).get('/health').expect(200, { status: 'ok' }));

  it('publishes the health endpoint in the Swagger specification', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/docs-json')
      .expect(200);
    expect(response.body.paths).toHaveProperty('/health');
  });

  it('uses the global error envelope for an unknown route', () =>
    request(app.getHttpServer())
      .get('/missing')
      .expect(404, {
        error: {
          statusCode: 404,
          code: 'NOT_FOUND',
          message: 'Cannot GET /missing',
          details: [],
        },
      }));
});
