const request = require('supertest');
const app = require('../app');
const setupTestDB = require('./setupTestDB');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const Event = require('../models/Event');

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

  describe('PUT /api/events/:id', () => {
    let adminToken;
    let userToken;
    let eventId;
  
    const eventData = {
      title: 'Original Tech Event',
      description: 'Original description',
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
        email: 'admin-update@example.com',
        password: 'password123',
        role: 'admin'
      });
  
      const user = await User.create({
        name: 'Normal User',
        email: 'user-update@example.com',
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
  
      const event = await Event.create({
        ...eventData,
        availableTickets: 100,
        createdBy: admin._id
      });
  
      eventId = event._id.toString();
    });
  
    test('should allow admin to update an event', async () => {
      const response = await request(app)
        .put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Updated Tech Event',
          price: 700
        });
  
      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.event.title).toBe('Updated Tech Event');
      expect(response.body.data.event.price).toBe(700);
    });
  
    test('should prevent normal users from updating events', async () => {
      const response = await request(app)
        .put(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ title: 'Unauthorized Update' });
  
      expect(response.statusCode).toBe(403);
    });
  
    test('should prevent unauthenticated users from updating events', async () => {
      const response = await request(app)
        .put(`/api/events/${eventId}`)
        .send({ title: 'Unauthorized Update' });
  
      expect(response.statusCode).toBe(401);
    });
  
    test('should return 404 when event does not exist', async () => {
      const response = await request(app)
        .put('/api/events/507f1f77bcf86cd799439011')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ title: 'Updated Event' });
  
      expect(response.statusCode).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });
  
  describe('DELETE /api/events/:id', () => {
    let adminToken;
    let userToken;
    let eventId;
  
    beforeEach(async () => {
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin-delete@example.com',
        password: 'password123',
        role: 'admin'
      });
  
      const user = await User.create({
        name: 'Normal User',
        email: 'user-delete@example.com',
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
  
      const event = await Event.create({
        title: 'Event to Delete',
        description: 'Delete test event',
        category: 'Technology',
        location: 'Surat',
        date: new Date(Date.now() + 86400000),
        price: 500,
        totalTickets: 100,
        availableTickets: 100,
        createdBy: admin._id
      });
  
      eventId = event._id.toString();
    });
  
    test('should allow admin to delete an event', async () => {
      const response = await request(app)
        .delete(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${adminToken}`);
  
      expect(response.statusCode).toBe(200);
      expect(response.body.status).toBe('success');
    });
  
    test('should prevent normal users from deleting events', async () => {
      const response = await request(app)
        .delete(`/api/events/${eventId}`)
        .set('Authorization', `Bearer ${userToken}`);
  
      expect(response.statusCode).toBe(403);
    });
  
    test('should prevent unauthenticated users from deleting events', async () => {
      const response = await request(app)
        .delete(`/api/events/${eventId}`);
  
      expect(response.statusCode).toBe(401);
    });
  
    test('should return 404 when event does not exist', async () => {
      const response = await request(app)
        .delete('/api/events/507f1f77bcf86cd799439011')
        .set('Authorization', `Bearer ${adminToken}`);
  
      expect(response.statusCode).toBe(404);
      expect(response.body.status).toBe('error');
    });
  });
