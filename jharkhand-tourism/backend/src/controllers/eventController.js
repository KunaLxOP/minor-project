const Event = require('../models/Event');

// @desc    Get all events
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
    try {
        const { category, upcoming } = req.query;
        let query = {};

        if (category && category !== 'all') {
            query.category = category;
        }

        // Filter for upcoming events
        if (upcoming === 'true') {
            query.date = { $gte: new Date() };
        }

        const events = await Event.find(query).sort({ date: 1 });
        res.json(events);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
const getEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create event (Admin only - for seeding)
// @route   POST /api/events
// @access  Public (should be admin only in production)
const createEvent = async (req, res) => {
    try {
        const event = await Event.create(req.body);
        res.status(201).json(event);
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: 'Invalid data', error: error.message });
    }
};

module.exports = {
    getEvents,
    getEvent,
    createEvent,
};
