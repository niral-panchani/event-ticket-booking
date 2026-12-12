
const {
    createBooking,
    getMyBookings: getMyBookingsService,
    cancelBooking: cancelBookingService,
    getAllBookings: getAllBookingsService
  } = require('../services/bookingService');
  
  // Create a new ticket booking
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
  
  // Get booking history of the logged-in user
  const getMyBookings = async (req, res) => {
    try {
      const bookings = await getMyBookingsService(req.user._id);
  
      return res.status(200).json({
        status: 'success',
        results: bookings.length,
        data: { bookings }
      });
    } catch (error) {
      return res.status(500).json({
        status: 'error',
        message: 'Failed to fetch booking history'
      });
    }
  };
  
  // Cancel a booking
  const cancelBooking = async (req, res) => {
    try {
      const booking = await cancelBookingService(
        req.params.id,
        req.user._id
      );
  
      return res.status(200).json({
        status: 'success',
        data: { booking }
      });
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        status: 'error',
        message: error.message || 'Failed to cancel booking'
      });
    }
  };


const getAllBookings = async (req, res) => {
    try {
      const bookings = await getAllBookingsService();
  
      return res.status(200).json({
        status: 'success',
        results: bookings.length,
        data: { bookings }
      });
    } catch (error) {
      return res.status(500).json({
        status: 'error',
        message: 'Failed to fetch all bookings'
      });
    }
  };
  
  
  module.exports = {
    bookTickets,
    getMyBookings,
    cancelBooking,
    getAllBookings
  };
  