process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-at-least-32-characters-long';

jest.mock('../src/config/database', () => ({
  user: {
    findUnique: jest.fn(),
  },
  setting: {
    findUnique: jest.fn(),
  },
  member: {
    count: jest.fn(),
    findMany: jest.fn(),
  },
  message: {
    count: jest.fn(),
    findMany: jest.fn(),
  },
}));

const request = require('supertest');
const bcrypt = require('bcryptjs');
const prisma = require('../src/config/database');
const app = require('../src/app');

describe('FitZone API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('health endpoint responds successfully', async () => {
    const response = await request(app).get('/api/v1/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ success: true, status: 'ok' });
  });

  test('login rejects an invalid password', async () => {
    prisma.user.findUnique.mockResolvedValue({
      id: 'user-1',
      fullName: 'Test Admin',
      email: 'admin@fitzone.test',
      role: 'ADMIN',
      isActive: true,
      passwordHash: await bcrypt.hash('correct-password', 4),
    });

    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'admin@fitzone.test', password: 'wrong-password' });

    expect(response.status).toBe(401);
  });

  test('protected members route rejects an unauthenticated request', async () => {
    const response = await request(app).get('/api/v1/members');
    expect(response.status).toBe(401);
  });
});
