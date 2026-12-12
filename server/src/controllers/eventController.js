const Event = require('../models/Event');

const createEvent = async (req, res) => {
    try {
      const {
        title,
        description,
        category,
        location,
        date,
        price,
        totalTickets,
        image
      } = req.body;
  
      if (
        !title ||
        !description ||
        !category ||
        !location ||
        !date ||
        price === undefined ||
        totalTickets === undefined
      ) {
        return res.status(400).json({
          status: 'error',
          message: 'Please provide all required event details'
        });
      }
  
      if (
        Number.isNaN(Date.parse(date)) ||
        new Date(date) <= new Date() ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0 ||
        !Number.isInteger(Number(totalTickets)) ||
        Number(totalTickets) < 1
      ) {
        return res.status(400).json({
          status: 'error',
          message: 'Please provide valid event details'
        });
      }
  
      const event = await Event.create({
        title,
        description,
        category,
        location,
        date,
        price: Number(price),
        totalTickets: Number(totalTickets),
        availableTickets: Number(totalTickets),
        image: image || '',
        createdBy: req.user._id
      });
  
      return res.status(201).json({
        status: 'success',
        data: { event }
      });
    } catch (error) {
      return res.status(500).json({
        status: 'error',
        message: 'Failed to create event'
      });
    }
  };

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
  getEventById,
  createEvent
};
