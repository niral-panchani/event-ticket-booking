
const express = require('express');

const {
  bookTickets,
  getMyBookings,
  cancelBooking
} = require('../controllers/bookingController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, bookTickets);
router.get('/my', protect, getMyBookings);
router.patch('/:id/cancel', protect, cancelBooking);



module.exports = router;
