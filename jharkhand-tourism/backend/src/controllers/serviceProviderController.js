const ServiceProviderProfile = require('../models/ServiceProviderProfile');
const Booking = require('../models/Booking');

// @desc    Register as service provider (create profile)
// @route   POST /api/providers/register
// @access  Private (service_provider role)
const registerProvider = async (req, res) => {
    try {
        const {
            providerType,
            businessName,
            destination,
            description,
            contactInfo,
            priceRange,
            images,
            specializations,
            languages,
            groupSize,
            duration,
        } = req.body;

        // Validation
        if (!providerType || !businessName || !destination || !description || !contactInfo || !priceRange) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        // Check if user already has a provider profile
        const existingProfile = await ServiceProviderProfile.findOne({ user: req.user._id });
        if (existingProfile) {
            return res.status(400).json({ message: 'Provider profile already exists' });
        }

        // Create provider profile
        const profile = await ServiceProviderProfile.create({
            user: req.user._id,
            providerType,
            businessName,
            destination,
            description,
            contactInfo,
            priceRange,
            images: images || [],
            specializations: specializations || [],
            languages: languages || [],
            groupSize,
            duration,
        });

        const populatedProfile = await ServiceProviderProfile.findById(profile._id)
            .populate('user', 'name email')
            .populate('destination', 'name location');

        res.status(201).json(populatedProfile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update provider profile
// @route   PUT /api/providers/profile
// @access  Private (service_provider role, owner only)
const updateProfile = async (req, res) => {
    try {
        const profile = await ServiceProviderProfile.findOne({ user: req.user._id });

        if (!profile) {
            return res.status(404).json({ message: 'Provider profile not found' });
        }

        const updatedProfile = await ServiceProviderProfile.findByIdAndUpdate(
            profile._id,
            req.body,
            { new: true, runValidators: true }
        )
            .populate('user', 'name email')
            .populate('destination', 'name location');

        res.json(updatedProfile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get my provider profile
// @route   GET /api/providers/me
// @access  Private (service_provider role)
const getMyProfile = async (req, res) => {
    try {
        const profile = await ServiceProviderProfile.findOne({ user: req.user._id })
            .populate('user', 'name email')
            .populate('destination', 'name location images');

        if (!profile) {
            return res.status(404).json({ message: 'Provider profile not found' });
        }

        res.json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get provider profile by ID
// @route   GET /api/providers/:id
// @access  Public
const getProviderById = async (req, res) => {
    try {
        const profile = await ServiceProviderProfile.findById(req.params.id)
            .populate('user', 'name email')
            .populate('destination', 'name location images');

        if (!profile) {
            return res.status(404).json({ message: 'Provider not found' });
        }

        res.json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get providers by destination
// @route   GET /api/providers/destination/:destinationId
// @access  Public
const getProvidersByDestination = async (req, res) => {
    try {
        const { type, minPrice, maxPrice, available } = req.query;

        const query = { destination: req.params.destinationId };

        if (type) {
            query.providerType = type;
        }

        if (available === 'true') {
            query.availability = true;
        }

        let providers = await ServiceProviderProfile.find(query)
            .populate('user', 'name')
            .populate('destination', 'name location')
            .sort({ averageRating: -1 });

        // Filter by price range if provided
        if (minPrice || maxPrice) {
            providers = providers.filter(provider => {
                const min = minPrice ? parseFloat(minPrice) : 0;
                const max = maxPrice ? parseFloat(maxPrice) : Infinity;
                return provider.priceRange.min >= min && provider.priceRange.max <= max;
            });
        }

        res.json(providers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get providers by type
// @route   GET /api/providers/type/:type
// @access  Public
const getProvidersByType = async (req, res) => {
    try {
        const providers = await ServiceProviderProfile.find({ providerType: req.params.type })
            .populate('user', 'name')
            .populate('destination', 'name location images')
            .sort({ averageRating: -1 });

        res.json(providers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get provider's bookings
// @route   GET /api/providers/bookings
// @access  Private (service_provider role)
const getProviderBookings = async (req, res) => {
    try {
        const profile = await ServiceProviderProfile.findOne({ user: req.user._id });

        if (!profile) {
            return res.status(404).json({ message: 'Provider profile not found' });
        }

        const bookings = await Booking.find({ serviceProvider: profile._id })
            .populate('user', 'name email')
            .populate('destination', 'name location')
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    registerProvider,
    updateProfile,
    getMyProfile,
    getProviderById,
    getProvidersByDestination,
    getProvidersByType,
    getProviderBookings,
};
