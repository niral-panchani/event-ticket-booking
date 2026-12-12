const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');

const User = require('../models/User');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const jwt = require('jsonwebtoken');

setupTestDB();

describe('Admin Booking Management', () => {
  let adminUser;
  let normalUser;
  let adminToken;
  let userToken;

  beforeEach(async () => {
    adminUser = await User.create({
      name: 'Admin User',
      email: 'admin-booking@example.com',
      password: 'password123',
      role: 'admin'
    });

    normalUser = await User.create({
      name: 'Normal User',
      email: 'normal-booking@example.com',
      password: 'password123',
      role: 'user'
    });

    adminToken = jwt.sign(
      { id: adminUser._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    userToken = jwt.sign(
      { id: normalUser._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    const event = await Event.create({
      title: 'Music Festival',
      description: 'Live music event',
      category: 'Music',
      location: 'Surat',
      date: new Date(Date.now() + 86400000),
      price: 500,
      totalTickets: 100,
      availableTickets: 90,
      createdBy: adminUser._id
    });

    await Booking.create({
      user: normalUser._id,
      event: event._id,
      quantity: 10,
      totalPrice: 5000,
      status: 'confirmed'
    });
  });

  describe('GET /api/bookings', () => {
    test('should allow admin to view all bookings', async () => {
      const response = await request(app)
        .get('/api/bookings')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.bookings).toHaveLength(1);
    });

    test('should include customer and event details', async () => {
      const response = await request(app)
        .get('/api/bookings')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.data.bookings[0].user.name)
        .toBe('Normal User');
      expect(response.body.data.bookings[0].event.title)
        .toBe('Music Festival');
    });

    test('should prevent normal users from viewing all bookings', async () => {
      const response = await request(app)
        .get('/api/bookings')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.statusCode).toBe(403);
    });

    test('should prevent unauthenticated users from viewing all bookings', async () => {
      const response = await request(app)
        .get('/api/bookings');

      expect(response.statusCode).toBe(401);
    });
  });
});
