const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

app.use(express.json());

// Health check route
app.get('/api/health', (req, res) => {
    res.status(200).json({
      status: 'success',
      message: 'Event Ticket Booking API is running'
    });
  });
  
module.exports = app;
