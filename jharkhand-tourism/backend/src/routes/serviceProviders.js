const express = require('express');
const router = express.Router();
const { protect, requireServiceProvider } = require('../middleware/auth');
const {
    registerProvider,
    updateProfile,
    getMyProfile,
    getProviderById,
    getProvidersByDestination,
    getProvidersByType,
    getProviderBookings,
} = require('../controllers/serviceProviderController');

// Protected routes (service provider only)
router.post('/register', protect, requireServiceProvider, registerProvider);
router.put('/profile', protect, requireServiceProvider, updateProfile);
router.get('/me', protect, requireServiceProvider, getMyProfile);
router.get('/bookings', protect, requireServiceProvider, getProviderBookings);

// Public routes
router.get('/destination/:destinationId', getProvidersByDestination);
router.get('/type/:type', getProvidersByType);
router.get('/:id', getProviderById);

module.exports = router;
