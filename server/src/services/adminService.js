const User = require('../models/User');
const Event = require('../models/Event');
const Booking = require('../models/Booking');

const getDashboardStats = async () => {
  const [
    totalUsers,
    totalEvents,
    totalBookings,
    ticketStats
  ] = await Promise.all([
    User.countDocuments(),
    Event.countDocuments(),
    Booking.countDocuments(),
    Booking.aggregate([
      {
        $match: { status: 'confirmed' }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$quantity' }
        }
      }
    ])
  ]);

  return {
    totalUsers,
    totalEvents,
    totalBookings,
    totalTicketsBooked: ticketStats[0]?.total || 0
  };
};

module.exports = { getDashboardStats };
