const mongoose = require('mongoose');
const Event = require('../models/Event');
const Booking = require('../models/Booking');

const createBooking = async (userId, eventId, quantity) => {
  if (!Number.isInteger(quantity) || quantity < 1) {
    const error = new Error('Invalid ticket quantity');
    error.statusCode = 400;
    throw error;
  }

  if (!mongoose.isValidObjectId(eventId)) {
    const error = new Error('Invalid event ID');
    error.statusCode = 400;
    throw error;
  }

  const session = await mongoose.startSession();

  let booking;

  try {
    await session.withTransaction(async () => {
      const event = await Event.findOneAndUpdate(
        {
          _id: eventId,
          date: { $gt: new Date() },
          availableTickets: { $gte: quantity }
        },
        {
          $inc: { availableTickets: -quantity }
        },
        {
          new: true,
          session
        }
      );

      if (!event) {
        const existingEvent = await Event.findById(eventId).session(session);

        if (!existingEvent) {
          const error = new Error('Event not found');
          error.statusCode = 404;
          throw error;
        }

        const error = new Error(
          existingEvent.date <= new Date()
            ? 'Cannot book a past event'
            : 'Not enough tickets available'
        );

        error.statusCode = 400;
        throw error;
      }

      const totalPrice = event.price * quantity;

      const createdBookings = await Booking.create(
        [
          {
            user: userId,
            event: eventId,
            quantity,
            totalPrice,
            status: 'confirmed'
          }
        ],
        { session }
      );

      booking = createdBookings[0];
    });

    return booking;
  } finally {
    await session.endSession();
  }
};

const getMyBookings = async (userId) => {
    return Booking.find({ user: userId })
      .populate('event')
      .sort({ createdAt: -1 });
  };


const getAllBookings = async () => {
    return Booking.find()
      .populate('user', 'name email')
      .populate('event', 'title category location date price')
      .sort({ createdAt: -1 });
  };

  

  const cancelBooking = async (bookingId, userId) => {
    if (!mongoose.isValidObjectId(bookingId)) {
      const error = new Error('Invalid booking ID');
      error.statusCode = 400;
      throw error;
    }
  
    const session = await mongoose.startSession();
  
    let cancelledBooking;
  
    try {
      await session.withTransaction(async () => {
        const booking = await Booking.findById(bookingId).session(session);
  
        if (!booking) {
          const error = new Error('Booking not found');
          error.statusCode = 404;
          throw error;
        }
  
        if (booking.user.toString() !== userId.toString()) {
          const error = new Error('You cannot cancel another user booking');
          error.statusCode = 403;
          throw error;
        }
  
        if (booking.status === 'cancelled') {
          const error = new Error('Booking is already cancelled');
          error.statusCode = 400;
          throw error;
        }
  
        const event = await Event.findById(booking.event).session(session);
  
        if (!event) {
          const error = new Error('Event not found');
          error.statusCode = 404;
          throw error;
        }
  
        if (event.date <= new Date()) {
          const error = new Error('Cannot cancel booking after event starts');
          error.statusCode = 400;
          throw error;
        }
  
        event.availableTickets += booking.quantity;
        await event.save({ session });
  
        booking.status = 'cancelled';
        await booking.save({ session });
  
        cancelledBooking = booking;
      });
  
      return cancelledBooking;
    } finally {
      await session.endSession();
    }
  };

module.exports =
 { createBooking,
    getMyBookings,
    cancelBooking,
    getAllBookings
};