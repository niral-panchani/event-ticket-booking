const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');

const User = require('../models/User');
const Event = require('../models/Event');
const Booking = require('../models/Booking');
const jwt = require('jsonwebtoken');

setupTestDB();

describe('Booking History and Cancellation', () => {
  let user;
  let anotherUser;
  let userToken;
  let anotherUserToken;
  let event;
  let booking;

  beforeEach(async () => {
    user = await User.create({
      name: 'Booking User',
      email: 'history-user@example.com',
      password: 'password123',
      role: 'user'
    });

    anotherUser = await User.create({
      name: 'Another User',
      email: 'another-user@example.com',
      password: 'password123',
      role: 'user'
    });

    userToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    anotherUserToken = jwt.sign(
      { id: anotherUser._id },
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
      availableTickets: 95,
      createdBy: user._id
    });

    booking = await Booking.create({
      user: user._id,
      event: event._id,
      quantity: 5,
      totalPrice: 2500,
      status: 'confirmed'
    });
  });

  describe('GET /api/bookings/my', () => {
    test('should return logged-in user booking history', async () => {
      const response = await request(app)
        .get('/api/bookings/my')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.bookings).toHaveLength(1);
    });

    test('should not return another user bookings', async () => {
      const response = await request(app)
        .get('/api/bookings/my')
        .set('Authorization', `Bearer ${anotherUserToken}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.data.bookings).toHaveLength(0);
    });

    test('should prevent unauthenticated users from viewing bookings', async () => {
      const response = await request(app)
        .get('/api/bookings/my');

      expect(response.statusCode).toBe(401);
    });
  });

  describe('PATCH /api/bookings/:id/cancel', () => {
    test('should allow user to cancel their booking', async () => {
      const response = await request(app)
        .patch(`/api/bookings/${booking._id}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.booking.status).toBe('cancelled');
    });

    test('should restore available tickets after cancellation', async () => {
      await request(app)
        .patch(`/api/bookings/${booking._id}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      const updatedEvent = await Event.findById(event._id);

      expect(updatedEvent.availableTickets).toBe(100);
    });

    test('should prevent users from cancelling another user booking', async () => {
      const response = await request(app)
        .patch(`/api/bookings/${booking._id}/cancel`)
        .set('Authorization', `Bearer ${anotherUserToken}`);

      expect(response.statusCode).toBe(403);
    });

    test('should prevent cancelling an already cancelled booking', async () => {
      booking.status = 'cancelled';
      await booking.save();

      const response = await request(app)
        .patch(`/api/bookings/${booking._id}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.statusCode).toBe(400);
    });

    test('should prevent cancellation after event starts', async () => {
      event.date = new Date(Date.now() - 60000);
      await event.save();

      const response = await request(app)
        .patch(`/api/bookings/${booking._id}/cancel`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.statusCode).toBe(400);
    });

    test('should return 404 for a non-existing booking', async () => {
      const response = await request(app)
        .patch('/api/bookings/507f1f77bcf86cd799439011/cancel')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.statusCode).toBe(404);
    });

    test('should prevent unauthenticated users from cancelling bookings', async () => {
      const response = await request(app)
        .patch(`/api/bookings/${booking._id}/cancel`);

      expect(response.statusCode).toBe(401);
    });
  });
});