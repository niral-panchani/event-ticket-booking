const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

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

describe('POST /api/events', () => {
    let adminToken;
    let userToken;
  
    const eventData = {
      title: 'Tech Conference 2027',
      description: 'A technology conference',
      category: 'Technology',
      location: 'Surat',
      date: new Date(Date.now() + 86400000).toISOString(),
      price: 500,
      totalTickets: 100,
      image: 'https://example.com/event.jpg'
    };
  
    beforeEach(async () => {
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin'
      });
  
      const user = await User.create({
        name: 'Normal User',
        email: 'user@example.com',
        password: 'password123',
        role: 'user'
      });
  
      adminToken = jwt.sign(
        { id: admin._id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
  
      userToken = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
    });
  
    test('should allow admin to create an event', async () => {
      const response = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(eventData);
  
      expect(response.statusCode).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data.event.title).toBe(eventData.title);
      expect(response.body.data.event.availableTickets).toBe(100);
    });
  
    test('should prevent normal users from creating events', async () => {
      const response = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${userToken}`)
        .send(eventData);
  
      expect(response.statusCode).toBe(403);
    });
  
    test('should prevent unauthenticated users from creating events', async () => {
      const response = await request(app)
        .post('/api/events')
        .send(eventData);
  
      expect(response.statusCode).toBe(401);
    });
  });
