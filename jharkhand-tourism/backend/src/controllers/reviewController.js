const Review = require('../models/Review');
const Destination = require('../models/Destination');

// @desc    Create review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
    try {
        const { destination, rating, comment } = req.body;

        // Validation
        if (!destination || !rating || !comment) {
            return res.status(400).json({ message: 'Please provide all fields' });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: 'Rating must be between 1 and 5' });
        }

        // Check if destination exists
        const destinationExists = await Destination.findById(destination);
        if (!destinationExists) {
            return res.status(404).json({ message: 'Destination not found' });
        }

        // Check if user already reviewed this destination
        const existingReview = await Review.findOne({
            user: req.user._id,
            destination,
        });

        if (existingReview) {
            return res.status(400).json({ message: 'You have already reviewed this destination' });
        }

        // Create review
        const review = await Review.create({
            user: req.user._id,
            destination,
            rating,
            comment,
        });

        // Update destination average rating
        const reviews = await Review.find({ destination });
        const avgRating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

        await Destination.findByIdAndUpdate(destination, {
            averageRating: avgRating,
            totalReviews: reviews.length,
        });

        const populatedReview = await Review.findById(review._id).populate('user', 'name');

        res.status(201).json(populatedReview);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get reviews for a destination
// @route   GET /api/reviews/destination/:destinationId
// @access  Public
const getDestinationReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ destination: req.params.destinationId })
            .populate('user', 'name')
            .sort({ createdAt: -1 });

        res.json(reviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user's reviews
// @route   GET /api/reviews/user
// @access  Private
const getUserReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ user: req.user._id })
            .populate('destination', 'name images')
            .sort({ createdAt: -1 });

        res.json(reviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    createReview,
    getDestinationReviews,
    getUserReviews,
};
