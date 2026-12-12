
const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');

const User = require('../models/User');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const jwt = require('jsonwebtoken');

setupTestDB();

describe('Admin Dashboard Statistics', () => {
  let adminUser;
  let normalUser;
  let adminToken;
  let userToken;

  beforeEach(async () => {
    adminUser = await User.create({
      name: 'Admin User',
      email: 'admin-stats@example.com',
      password: 'password123',
      role: 'admin'
    });

    normalUser = await User.create({
      name: 'Normal User',
      email: 'normal-stats@example.com',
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

    const event1 = await Event.create({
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

    const event2 = await Event.create({
      title: 'Tech Conference',
      description: 'Technology event',
      category: 'Technology',
      location: 'Ahmedabad',
      date: new Date(Date.now() + 172800000),
      price: 1000,
      totalTickets: 50,
      availableTickets: 45,
      createdBy: adminUser._id
    });

    await Booking.create([
      {
        user: normalUser._id,
        event: event1._id,
        quantity: 10,
        totalPrice: 5000,
        status: 'confirmed'
      },
      {
        user: normalUser._id,
        event: event2._id,
        quantity: 5,
        totalPrice: 5000,
        status: 'confirmed'
      }
    ]);
  });

  describe('GET /api/admin/stats', () => {
    test('should allow admin to view dashboard statistics', async () => {
      const response = await request(app)
        .get('/api/admin/stats')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
    });

    test('should return correct dashboard statistics', async () => {
      const response = await request(app)
        .get('/api/admin/stats')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.statusCode).toBe(200);

      const stats = response.body.data;

      expect(stats.totalUsers).toBe(2);
      expect(stats.totalEvents).toBe(2);
      expect(stats.totalBookings).toBe(2);
      expect(stats.totalTicketsBooked).toBe(15);
    });

    test('should prevent normal users from viewing statistics', async () => {
      const response = await request(app)
        .get('/api/admin/stats')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.statusCode).toBe(403);
    });

    test('should prevent unauthenticated users from viewing statistics', async () => {
      const response = await request(app)
        .get('/api/admin/stats');

      expect(response.statusCode).toBe(401);
    });
  });
});
