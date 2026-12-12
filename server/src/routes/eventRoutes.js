const express = require('express');

const {
  getEvents,
  getEventById,
  createEvent
} = require('../controllers/eventController');

const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.get('/', getEvents);
router.get('/:id', getEventById);

router.post('/', protect, admin, createEvent);

module.exports = router;
