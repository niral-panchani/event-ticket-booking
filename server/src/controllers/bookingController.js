const { createBooking } = require('../services/bookingService');

const bookTickets = async (req, res) => {
  try {
    const { eventId, quantity } = req.body;

    if (!eventId || quantity === undefined) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide event ID and ticket quantity'
      });
    }

    const booking = await createBooking(
      req.user._id,
      eventId,
      quantity
    );

    return res.status(201).json({
      status: 'success',
      data: { booking }
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      status: 'error',
      message: error.message || 'Booking failed'
    });
  }
};

module.exports = { bookTickets };