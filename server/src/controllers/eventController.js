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

const updateEvent = async (req, res) => {
    try {
      const allowedFields = [
        'title',
        'description',
        'category',
        'location',
        'date',
        'price',
        'totalTickets',
        'image'
      ];
  
      const updates = {};
  
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updates[field] = req.body[field];
        }
      }
  
      if (Object.keys(updates).length === 0) {
        return res.status(400).json({
          status: 'error',
          message: 'No valid fields provided for update'
        });
      }
  
      if (
        updates.date !== undefined &&
        (
          Number.isNaN(Date.parse(updates.date)) ||
          new Date(updates.date) <= new Date()
        )
      ) {
        return res.status(400).json({
          status: 'error',
          message: 'Event date must be in the future'
        });
      }
  
      if (
        updates.price !== undefined &&
        (!Number.isFinite(Number(updates.price)) || Number(updates.price) < 0)
      ) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid event price'
        });
      }
  
      if (
        updates.totalTickets !== undefined &&
        (!Number.isInteger(Number(updates.totalTickets)) ||
          Number(updates.totalTickets) < 1)
      ) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid ticket quantity'
        });
      }
  
      if (updates.price !== undefined) {
        updates.price = Number(updates.price);
      }
  
      if (updates.totalTickets !== undefined) {
        updates.totalTickets = Number(updates.totalTickets);
      }
  
      const event = await Event.findByIdAndUpdate(
        req.params.id,
        { $set: updates },
        { new: true, runValidators: true }
      );
  
      if (!event) {
        return res.status(404).json({
          status: 'error',
          message: 'Event not found'
        });
      }
  
      return res.status(200).json({
        status: 'success',
        data: { event }
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid event ID'
        });
      }
  
      return res.status(400).json({
        status: 'error',
        message: 'Failed to update event'
      });
    }
  };

  const deleteEvent = async (req, res) => {
    try {
      const event = await Event.findByIdAndDelete(req.params.id);
  
      if (!event) {
        return res.status(404).json({
          status: 'error',
          message: 'Event not found'
        });
      }
  
      return res.status(200).json({
        status: 'success',
        message: 'Event deleted successfully'
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid event ID'
        });
      }
  
      return res.status(500).json({
        status: 'error',
        message: 'Failed to delete event'
      });
    }
  };


module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
};
