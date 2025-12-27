const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
    generateItinerary,
    getMyItineraries,
    getItinerary,
} = require('../controllers/aiPlannerController');

// All routes are protected
router.post('/plan', protect, generateItinerary);
router.get('/itineraries', protect, getMyItineraries);
router.get('/itineraries/:id', protect, getItinerary);

module.exports = router;
