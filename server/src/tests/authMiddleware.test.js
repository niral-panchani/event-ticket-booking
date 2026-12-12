const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');

setupTestDB();

describe('Authentication Middleware', () => {
  let token;

  const userData = {
    name: 'Middleware Test',
    email: 'middleware@example.com',
    password: 'password123'
  };

  beforeEach(async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send(userData);

    token = response.body.data.token;
  });

  test('should access profile with valid token', async () => {
    const response = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.data.user.email).toBe(userData.email);
  });

  test('should reject request without token', async () => {
    const response = await request(app)
      .get('/api/auth/me');

    expect(response.statusCode).toBe(401);
  });

  test('should reject request with invalid token', async () => {
    const response = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer invalid-token');

    expect(response.statusCode).toBe(401);
  });
});
