const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');

setupTestDB();

describe('Event API', () => {
  describe('GET /api/events', () => {
    test('should return all published events', async () => {
      const response = await request(app)
        .get('/api/events');

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.events).toBeInstanceOf(Array);
    });
  });

  describe('GET /api/events/:id', () => {
    test('should return 404 for an event that does not exist', async () => {
      const response = await request(app)
        .get('/api/events/507f1f77bcf86cd799439011');

      expect(response.statusCode).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });
});
