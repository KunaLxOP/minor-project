const mongoose = require('mongoose');

const serviceProviderProfileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true,
    },
    providerType: {
        type: String,
        required: [true, 'Please specify provider type'],
        enum: ['hotel', 'guide', 'activity'],
    },
    businessName: {
        type: String,
        required: [true, 'Please provide business name'],
        trim: true,
    },
    destination: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Destination',
        required: [true, 'Please specify destination'],
    },
    description: {
        type: String,
        required: [true, 'Please provide description'],
    },
    contactInfo: {
        phone: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        website: {
            type: String,
        },
    },
    priceRange: {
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
    availability: {
        type: Boolean,
        default: true,
    },
    images: [{
        type: String,
    }],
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
    verified: {
        type: Boolean,
        default: false,
    },
    specializations: [{
        type: String,
    }],
    languages: [{
        type: String,
    }],
    groupSize: {
        min: {
            type: Number,
        },
        max: {
            type: Number,
        },
    },
    duration: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('ServiceProviderProfile', serviceProviderProfileSchema);
