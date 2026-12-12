const Event = require('../models/Event');

// Get all upcoming events
const getEvents = async (req, res) => {
  try {
    const { search, category, location } = req.query;

    const filter = {
      date: { $gte: new Date() },
      availableTickets: { $gt: 0 }
    };

    if (search) {
      filter.title = {
        $regex: search,
        $options: 'i'
      };
    }

    if (category) {
      filter.category = category;
    }

    if (location) {
      filter.location = {
        $regex: location,
        $options: 'i'
      };
    }

    const events = await Event.find(filter).sort({ date: 1 });

    res.status(200).json({
      status: 'success',
      results: events.length,
      data: { events }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch events'
    });
  }
};

// Get single event
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        status: 'error',
        message: 'Event not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { event }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: 'Invalid event ID'
    });
  }
};

module.exports = {
  getEvents,
  getEventById
};
