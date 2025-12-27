const AIItinerary = require('../models/AIItinerary');
const Destination = require('../models/Destination');
const ServiceProviderProfile = require('../models/ServiceProviderProfile');

// Helper function to match destinations based on interests
const matchDestinationsByInterests = (destinations, interests) => {
    return destinations.filter(dest => {
        // Map interests to destination categories
        const interestCategoryMap = {
            nature: ['waterfalls', 'wildlife'],
            temples: ['temples', 'heritage'],
            adventure: ['waterfalls', 'wildlife'],
            culture: ['culture', 'heritage'],
            wildlife: ['wildlife'],
            heritage: ['heritage', 'temples'],
        };

        return interests.some(interest => {
            const categories = interestCategoryMap[interest] || [];
            return categories.includes(dest.category);
        });
    });
};

// Helper function to generate day-wise itinerary
const generateDayWiseItinerary = (destinations, travelDays, budgetPerDay) => {
    const plan = [];
    const destinationsPerDay = Math.ceil(destinations.length / travelDays);

    for (let day = 1; day <= travelDays; day++) {
        const startIdx = (day - 1) * destinationsPerDay;
        const endIdx = Math.min(startIdx + destinationsPerDay, destinations.length);
        const dayDestinations = destinations.slice(startIdx, endIdx);

        if (dayDestinations.length > 0) {
            const mainDestination = dayDestinations[0];
            const activities = dayDestinations.map(d => `Visit ${d.name}`);

            plan.push({
                day,
                destination: mainDestination._id,
                activities,
                estimatedCost: budgetPerDay,
                description: `Explore ${mainDestination.name} and surrounding areas. ${mainDestination.description.substring(0, 100)}...`,
            });
        }
    }

    return plan;
};

// @desc    Generate AI itinerary
// @route   POST /api/ai/plan
// @access  Private
const generateItinerary = async (req, res) => {
    try {
        const { travelDays, interests, budgetRange } = req.body;

        // Validation
        if (!travelDays || !interests || !budgetRange) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        if (travelDays < 1 || travelDays > 14) {
            return res.status(400).json({ message: 'Travel days must be between 1 and 14' });
        }

        if (!Array.isArray(interests) || interests.length === 0) {
            return res.status(400).json({ message: 'Please provide at least one interest' });
        }

        // Fetch all destinations
        const allDestinations = await Destination.find({});

        // Match destinations based on interests
        let matchedDestinations = matchDestinationsByInterests(allDestinations, interests);

        // If no matches, use top-rated destinations
        if (matchedDestinations.length === 0) {
            matchedDestinations = allDestinations.sort((a, b) => b.averageRating - a.averageRating).slice(0, travelDays * 2);
        }

        // Limit to reasonable number based on travel days
        const selectedDestinations = matchedDestinations.slice(0, Math.min(travelDays * 2, matchedDestinations.length));

        // Calculate budget per day
        const totalBudget = budgetRange.max;
        const budgetPerDay = Math.floor(totalBudget / travelDays);

        // Generate day-wise plan
        const generatedPlan = generateDayWiseItinerary(selectedDestinations, travelDays, budgetPerDay);

        // Get unique destination IDs
        const suggestedDestinationIds = [...new Set(generatedPlan.map(p => p.destination))];

        // Find recommended providers based on destinations and budget
        const recommendedProviders = await ServiceProviderProfile.find({
            destination: { $in: suggestedDestinationIds },
            'priceRange.min': { $lte: budgetPerDay },
            availability: true,
        })
            .limit(10)
            .sort({ averageRating: -1 });

        // Create and save itinerary
        const itinerary = await AIItinerary.create({
            user: req.user._id,
            travelDays,
            interests,
            budgetRange,
            generatedPlan,
            suggestedDestinations: suggestedDestinationIds,
            recommendedProviders: recommendedProviders.map(p => p._id),
            totalEstimatedCost: totalBudget,
        });

        // Populate and return
        const populatedItinerary = await AIItinerary.findById(itinerary._id)
            .populate('suggestedDestinations')
            .populate({
                path: 'recommendedProviders',
                populate: { path: 'destination', select: 'name' },
            })
            .populate({
                path: 'generatedPlan.destination',
                select: 'name images location category',
            });

        res.status(201).json(populatedItinerary);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user's itineraries
// @route   GET /api/ai/itineraries
// @access  Private
const getMyItineraries = async (req, res) => {
    try {
        const itineraries = await AIItinerary.find({ user: req.user._id })
            .populate('suggestedDestinations', 'name images category')
            .populate({
                path: 'recommendedProviders',
                populate: { path: 'destination', select: 'name' },
            })
            .sort({ createdAt: -1 });

        res.json(itineraries);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get single itinerary
// @route   GET /api/ai/itineraries/:id
// @access  Private
const getItinerary = async (req, res) => {
    try {
        const itinerary = await AIItinerary.findById(req.params.id)
            .populate('suggestedDestinations')
            .populate({
                path: 'recommendedProviders',
                populate: { path: 'destination', select: 'name' },
            })
            .populate({
                path: 'generatedPlan.destination',
                select: 'name images location category description',
            });

        if (!itinerary) {
            return res.status(404).json({ message: 'Itinerary not found' });
        }

        // Make sure user owns the itinerary
        if (itinerary.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.json(itinerary);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    generateItinerary,
    getMyItineraries,
    getItinerary,
};
