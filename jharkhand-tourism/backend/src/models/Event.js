const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide an event title'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
    },
    date: {
        type: Date,
        required: [true, 'Please provide an event date'],
    },
    endDate: {
        type: Date,
    },
    location: {
        type: String,
        required: true,
    },
    image: {
        type: String,
    },
    category: {
        type: String,
        enum: ['cultural', 'seasonal', 'festival', 'religious', 'sports'],
        default: 'cultural',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Event', eventSchema);
