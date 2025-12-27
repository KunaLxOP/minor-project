const Booking = require('../models/Booking');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    try {
        const {
            destination,
            serviceProvider,
            serviceType,
            serviceName,
            date,
            numberOfPeople,
            totalPrice,
            contactName,
            contactPhone,
            specialRequests,
        } = req.body;

        // Validation
        if (!destination || !serviceType || !serviceName || !date || !numberOfPeople || !totalPrice || !contactName || !contactPhone) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const booking = await Booking.create({
            user: req.user._id,
            destination,
            serviceProvider: serviceProvider || undefined,
            serviceType,
            serviceName,
            date,
            numberOfPeople,
            totalPrice,
            contactName,
            contactPhone,
            specialRequests,
        });

        const populatedBooking = await Booking.findById(booking._id)
            .populate('destination', 'name location')
            .populate('user', 'name email')
            .populate('serviceProvider', 'businessName providerType');

        res.status(201).json(populatedBooking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
const getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('destination', 'name images location')
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
const getBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('destination', 'name images location')
            .populate('user', 'name email');

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Make sure user owns the booking
        if (booking.user._id.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.json(booking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Make sure user owns the booking
        if (booking.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const updatedBooking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        ).populate('destination', 'name images location');

        res.json(updatedBooking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    createBooking,
    getUserBookings,
    getBooking,
    updateBooking,
};
