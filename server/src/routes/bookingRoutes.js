
const express = require('express');

const {
  bookTickets,
  getMyBookings,
  cancelBooking,
  getAllBookings
} = require('../controllers/bookingController');

const { admin } = require('../middleware/adminMiddleware');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, bookTickets);
router.get('/my', protect, getMyBookings);
router.get('/', protect, admin, getAllBookings);
router.patch('/:id/cancel', protect, cancelBooking);


module.exports = router;
