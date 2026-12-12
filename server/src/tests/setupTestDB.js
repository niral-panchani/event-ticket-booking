require('dotenv').config({ quiet: true });

const mongoose = require('mongoose');

const setupTestDB = () => {
  beforeAll(async () => {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env');
    }

    const testUri = process.env.MONGO_URI.replace(
      '/event-ticket-booking',
      '/event-ticket-booking-test'
    );

    if (testUri === process.env.MONGO_URI) {
      throw new Error('Could not identify the test database in MONGO_URI');
    }

    await mongoose.connect(testUri, {
        serverSelectionTimeoutMS: 60000
      });
  
    console.log('Connected to MongoDB test database');  });

  afterEach(async () => {
    // Clear test data without dropping the database.
    const collections = mongoose.connection.collections;

    for (const key in collections) {
      await collections[key].deleteMany({});
    }
  });

  afterAll(async () => {
    // Close the connection without dropping the database.
    await mongoose.disconnect();
  });
};

module.exports = setupTestDB;
