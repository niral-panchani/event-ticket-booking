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

module.exports = { createBooking };