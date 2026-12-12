const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');

setupTestDB();

describe('GET /api/health', () => {
  test('should return API health status', async () => {
    const response = await request(app)
      .get('/api/health');

    expect(response.statusCode).toBe(200);

    expect(response.body).toEqual({
      status: 'success',
      message: 'Event Ticket Booking API is running'
    });
  });
});
