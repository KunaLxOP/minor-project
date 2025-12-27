const express = require('express');
const router = express.Router();
const {
    createReview,
    getDestinationReviews,
    getUserReviews,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createReview);
router.get('/destination/:destinationId', getDestinationReviews);
router.get('/user', protect, getUserReviews);

module.exports = router;
