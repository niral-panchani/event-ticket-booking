const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');

const User = require('../models/User');
const Event = require('../models/Event');
const jwt = require('jsonwebtoken');

setupTestDB();

describe('POST /api/bookings', () => {
  let userToken;
  let event;

  beforeEach(async () => {
    const user = await User.create({
      name: 'Test User',
      email: 'booking-user@example.com',
      password: 'password123',
      role: 'user'
    });

    userToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    event = await Event.create({
      title: 'Music Festival',
      description: 'Live music event',
      category: 'Music',
      location: 'Surat',
      date: new Date(Date.now() + 86400000),
      price: 500,
      totalTickets: 100,
      availableTickets: 100,
      createdBy: user._id
    });
  });

  test('should successfully book tickets', async () => {
    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        eventId: event._id,
        quantity: 2
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.status).toBe('success');
    expect(response.body.data.booking.quantity).toBe(2);
    expect(response.body.data.booking.totalPrice).toBe(1000);
  });

  test('should prevent unauthenticated users from booking', async () => {
    const response = await request(app)
      .post('/api/bookings')
      .send({
        eventId: event._id,
        quantity: 2
      });

    expect(response.statusCode).toBe(401);
  });

  test('should reject booking when quantity exceeds availability', async () => {
    event.availableTickets = 1;
    await event.save();

    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        eventId: event._id,
        quantity: 2
      });

    expect(response.statusCode).toBe(400);
  });

  test('should reject invalid ticket quantity', async () => {
    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        eventId: event._id,
        quantity: 0
      });

    expect(response.statusCode).toBe(400);
  });

  test('should reject booking for a non-existing event', async () => {
    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        eventId: '507f1f77bcf86cd799439011',
        quantity: 2
      });

    expect(response.statusCode).toBe(404);
  });

  test('should reduce available tickets after successful booking', async () => {
    await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        eventId: event._id,
        quantity: 3
      });

    const updatedEvent = await Event.findById(event._id);

    expect(updatedEvent.availableTickets).toBe(97);
  });
});