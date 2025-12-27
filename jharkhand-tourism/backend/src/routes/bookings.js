const express = require('express');
const router = express.Router();
const {
    createBooking,
    getUserBookings,
    getBooking,
    updateBooking,
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

router.route('/').post(protect, createBooking).get(protect, getUserBookings);
router.route('/:id').get(protect, getBooking).put(protect, updateBooking);

module.exports = router;
