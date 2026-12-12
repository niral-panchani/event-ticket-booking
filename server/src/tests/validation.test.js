const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const Event = require('../models/Event');

setupTestDB();

describe('API Input Validation', () => {
  describe('GET /api/events/:id', () => {
    test('should return 400 for an invalid event ID', async () => {
      const response = await request(app)
        .get('/api/events/invalid-id');

      expect(response.statusCode).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toBe('Invalid event ID');
    });

    test('should return 404 for a valid but non-existing event ID', async () => {
      const response = await request(app)
        .get('/api/events/507f1f77bcf86cd799439011');

      expect(response.statusCode).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });


  describe('PATCH /api/bookings/:id/cancel', () => {
    test('should return 400 for an invalid booking ID', async () => {
      const user = await User.create({
        name: 'Validation User',
        email: 'validation-user@example.com',
        password: 'password123'
      });
  
      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
  
      const response = await request(app)
        .patch('/api/bookings/invalid-id/cancel')
        .set('Authorization', `Bearer ${token}`);
  
      expect(response.statusCode).toBe(400);
    });
  });


describe('POST /api/events', () => {
    let adminToken;
  
    beforeEach(async () => {
      const admin = await User.create({
        name: 'Event Admin',
        email: 'event-admin-validation@example.com',
        password: 'password123',
        role: 'admin'
      });
  
      adminToken = jwt.sign(
        { id: admin._id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
    });
  
    test('should reject event creation when required fields are missing', async () => {
      const response = await request(app)
        .post('/api/events')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Incomplete Event'
        });
  
      expect(response.statusCode).toBe(400);
      expect(response.body.status).toBe('error');
    });
  });
  
  
describe('POST /api/bookings', () => {
    
test('should reject decimal ticket quantities', async () => {
    const user = await User.create({
      name: 'Booking Validation User',
      email: 'booking-validation@example.com',
      password: 'password123'
    });
  
    const event = await Event.create({
      title: 'Validation Concert',
      description: 'Test event',
      category: 'Music',
      location: 'Surat',
      date: new Date(Date.now() + 86400000),
      price: 500,
      totalTickets: 100,
      availableTickets: 100,
      createdBy: user._id
    });
  
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
  
    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        eventId: event._id,
        quantity: 2.5
      });
  
    expect(response.statusCode).toBe(400);
    expect(response.body.status).toBe('error');
  });


test('should reject zero ticket quantity', async () => {
    const user = await User.create({
      name: 'Zero Quantity User',
      email: 'zero-quantity@example.com',
      password: 'password123'
    });
  
    const event = await Event.create({
      title: 'Test Concert',
      description: 'Test event',
      category: 'Music',
      location: 'Surat',
      date: new Date(Date.now() + 86400000),
      price: 500,
      totalTickets: 100,
      availableTickets: 100,
      createdBy: user._id
    });
  
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
  
    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        eventId: event._id,
        quantity: 0
      });
  
    expect(response.statusCode).toBe(400);
  });
  
  test('should reject negative ticket quantity', async () => {
    const user = await User.create({
      name: 'Negative Quantity User',
      email: 'negative-quantity@example.com',
      password: 'password123'
    });
  
    const event = await Event.create({
      title: 'Test Concert',
      description: 'Test event',
      category: 'Music',
      location: 'Surat',
      date: new Date(Date.now() + 86400000),
      price: 500,
      totalTickets: 100,
      availableTickets: 100,
      createdBy: user._id
    });
  
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
  
    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        eventId: event._id,
        quantity: -2
      });
  
    expect(response.statusCode).toBe(400);
  });
  

test('should reject booking more tickets than available', async () => {
    const user = await User.create({
      name: 'Availability User',
      email: 'availability@example.com',
      password: 'password123'
    });
  
    const event = await Event.create({
      title: 'Limited Tickets Concert',
      description: 'Limited tickets',
      category: 'Music',
      location: 'Surat',
      date: new Date(Date.now() + 86400000),
      price: 500,
      totalTickets: 5,
      availableTickets: 5,
      createdBy: user._id
    });
  
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
  
    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send({
        eventId: event._id,
        quantity: 10
      });
  
    expect(response.statusCode).toBe(400);
    expect(response.body.status).toBe('error');
  });
  
  
  });
  

describe('POST /api/auth/register', () => {
    test('should reject registration with an existing email', async () => {
      await User.create({
        name: 'Existing User',
        email: 'duplicate@example.com',
        password: 'password123'
      });
  
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Another User',
          email: 'duplicate@example.com',
          password: 'password123'
        });
  
      expect(response.statusCode).toBe(409);
      expect(response.body.status).toBe('error');
    });
  });
  

});
