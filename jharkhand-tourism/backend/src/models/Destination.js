const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a destination name'],
        trim: true,
    },
    category: {
        type: String,
        required: [true, 'Please provide a category'],
        enum: ['waterfalls', 'temples', 'wildlife', 'heritage', 'culture'],
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
    },
    images: [{
        type: String,
        required: true,
    }],
    location: {
        address: {
            type: String,
            required: true,
        },
        coordinates: {
            lat: {
                type: Number,
                required: true,
            },
            lng: {
                type: Number,
                required: true,
            },
        },
    },
    timings: {
        type: String,
        required: true,
    },
    entryFee: {
        type: String,
        default: 'Free',
    },
    bestTimeToVisit: {
        type: String,
    },
    averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
    },
    totalReviews: {
        type: Number,
        default: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Destination', destinationSchema);
