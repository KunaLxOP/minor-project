const mongoose = require('mongoose');

const aiItinerarySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    travelDays: {
        type: Number,
        required: [true, 'Please specify number of travel days'],
        min: 1,
        max: 14,
    },
    interests: [{
        type: String,
        enum: ['nature', 'temples', 'adventure', 'culture', 'wildlife', 'heritage'],
    }],
    budgetRange: {
        min: {
            type: Number,
            required: true,
        },
        max: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            default: 'INR',
        },
    },
    generatedPlan: [{
        day: {
            type: Number,
            required: true,
        },
        destination: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Destination',
        },
        activities: [{
            type: String,
        }],
        estimatedCost: {
            type: Number,
        },
        description: {
            type: String,
        },
    }],
    suggestedDestinations: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Destination',
    }],
    recommendedProviders: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ServiceProviderProfile',
    }],
    totalEstimatedCost: {
        type: Number,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('AIItinerary', aiItinerarySchema);
