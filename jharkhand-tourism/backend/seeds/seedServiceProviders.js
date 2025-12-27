require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const User = require('../src/models/User');
const ServiceProviderProfile = require('../src/models/ServiceProviderProfile');
const Destination = require('../src/models/Destination');

const seedServiceProviders = async () => {
    try {
        await connectDB();

        console.log('Fetching destinations...');
        const destinations = await Destination.find({});

        if (destinations.length === 0) {
            console.log('No destinations found. Please seed destinations first.');
            process.exit(1);
        }

        console.log(`Found ${destinations.length} destinations`);

        // Create service provider users
        const providerUsers = [
            {
                name: 'Ranchi Grand Hotel',
                email: 'contact@ranchigrand.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Jharkhand Adventure Guides',
                email: 'info@jhadventure.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Waterfall Tours Jharkhand',
                email: 'tours@waterfallsjh.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Heritage Homestay',
                email: 'stay@heritagejh.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Wildlife Safari Experts',
                email: 'safari@wildlifejh.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Local Culture Guide',
                email: 'guide@culturejh.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Temple Tour Services',
                email: 'temple@toursjh.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Eco Resort Jharkhand',
                email: 'eco@resortjh.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Adventure Activities Hub',
                email: 'activities@adventurejh.com',
                password: 'provider123',
                role: 'service_provider',
            },
            {
                name: 'Budget Stay Ranchi',
                email: 'budget@stayranchi.com',
                password: 'provider123',
                role: 'service_provider',
            },
        ];

        console.log('Clearing existing service provider users and profiles...');
        await User.deleteMany({ role: 'service_provider' });
        await ServiceProviderProfile.deleteMany({});

        console.log('Creating service provider users...');
        const createdUsers = await User.insertMany(providerUsers);
        console.log(`Created ${createdUsers.length} service provider users`);

        // Create service provider profiles
        const profiles = [
            {
                user: createdUsers[0]._id,
                providerType: 'hotel',
                businessName: 'Ranchi Grand Hotel',
                destination: destinations[0]._id,
                description: 'Luxury hotel in the heart of Ranchi with modern amenities, spa, and rooftop restaurant. Perfect for business and leisure travelers.',
                contactInfo: {
                    phone: '+91-9876543210',
                    email: 'contact@ranchigrand.com',
                    website: 'https://ranchigrand.com',
                },
                priceRange: { min: 3000, max: 8000, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945'],
                verified: true,
                averageRating: 4.5,
                totalReviews: 120,
            },
            {
                user: createdUsers[1]._id,
                providerType: 'guide',
                businessName: 'Jharkhand Adventure Guides',
                destination: destinations[1]._id,
                description: 'Professional trekking and adventure guides with 10+ years experience. Specialized in waterfall treks and wildlife tours.',
                contactInfo: {
                    phone: '+91-9876543211',
                    email: 'info@jhadventure.com',
                },
                priceRange: { min: 1500, max: 5000, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1551632811-561732d1e306'],
                verified: true,
                specializations: ['Trekking', 'Wildlife', 'Photography'],
                languages: ['Hindi', 'English', 'Nagpuri'],
                averageRating: 4.8,
                totalReviews: 85,
            },
            {
                user: createdUsers[2]._id,
                providerType: 'activity',
                businessName: 'Waterfall Tours Jharkhand',
                destination: destinations[2]._id,
                description: 'Guided tours to Jharkhand\'s most beautiful waterfalls. Includes transportation, safety equipment, and photography.',
                contactInfo: {
                    phone: '+91-9876543212',
                    email: 'tours@waterfallsjh.com',
                },
                priceRange: { min: 800, max: 2500, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1519904981063-b0cf448d479e'],
                verified: true,
                groupSize: { min: 2, max: 15 },
                duration: '4-6 hours',
                averageRating: 4.7,
                totalReviews: 95,
            },
            {
                user: createdUsers[3]._id,
                providerType: 'hotel',
                businessName: 'Heritage Homestay',
                destination: destinations[3]._id,
                description: 'Traditional homestay experience with authentic Jharkhandi cuisine and cultural activities. Family-run property with warm hospitality.',
                contactInfo: {
                    phone: '+91-9876543213',
                    email: 'stay@heritagejh.com',
                },
                priceRange: { min: 1200, max: 3000, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1520250497591-112f2f40a3f4'],
                verified: true,
                averageRating: 4.6,
                totalReviews: 67,
            },
            {
                user: createdUsers[4]._id,
                providerType: 'guide',
                businessName: 'Wildlife Safari Experts',
                destination: destinations.find(d => d.category === 'wildlife')?._id || destinations[0]._id,
                description: 'Expert wildlife guides for Betla National Park and other wildlife sanctuaries. Bird watching and photography tours available.',
                contactInfo: {
                    phone: '+91-9876543214',
                    email: 'safari@wildlifejh.com',
                },
                priceRange: { min: 2000, max: 6000, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1516426122078-c23e76319801'],
                verified: true,
                specializations: ['Wildlife Safari', 'Bird Watching', 'Nature Photography'],
                languages: ['Hindi', 'English'],
                averageRating: 4.9,
                totalReviews: 110,
            },
            {
                user: createdUsers[5]._id,
                providerType: 'guide',
                businessName: 'Local Culture Guide',
                destination: destinations.find(d => d.category === 'culture')?._id || destinations[0]._id,
                description: 'Cultural tours showcasing tribal heritage, traditional crafts, and local festivals. Immersive cultural experiences.',
                contactInfo: {
                    phone: '+91-9876543215',
                    email: 'guide@culturejh.com',
                },
                priceRange: { min: 1000, max: 3500, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1469854523086-cc02fe5d8800'],
                verified: true,
                specializations: ['Cultural Tours', 'Tribal Heritage', 'Handicrafts'],
                languages: ['Hindi', 'English', 'Santali', 'Mundari'],
                averageRating: 4.7,
                totalReviews: 73,
            },
            {
                user: createdUsers[6]._id,
                providerType: 'activity',
                businessName: 'Temple Tour Services',
                destination: destinations.find(d => d.category === 'temples')?._id || destinations[0]._id,
                description: 'Spiritual tours to ancient temples and religious sites. Includes transportation, guide, and prasad arrangements.',
                contactInfo: {
                    phone: '+91-9876543216',
                    email: 'temple@toursjh.com',
                },
                priceRange: { min: 600, max: 2000, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1548013146-72479768bada'],
                verified: true,
                groupSize: { min: 1, max: 20 },
                duration: '3-5 hours',
                averageRating: 4.5,
                totalReviews: 88,
            },
            {
                user: createdUsers[7]._id,
                providerType: 'hotel',
                businessName: 'Eco Resort Jharkhand',
                destination: destinations.find(d => d.category === 'waterfalls')?._id || destinations[1]._id,
                description: 'Eco-friendly resort near waterfalls with sustainable practices. Nature walks, organic food, and adventure activities.',
                contactInfo: {
                    phone: '+91-9876543217',
                    email: 'eco@resortjh.com',
                    website: 'https://ecoresortjh.com',
                },
                priceRange: { min: 2500, max: 6500, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d'],
                verified: true,
                averageRating: 4.8,
                totalReviews: 102,
            },
            {
                user: createdUsers[8]._id,
                providerType: 'activity',
                businessName: 'Adventure Activities Hub',
                destination: destinations[0]._id,
                description: 'Rock climbing, rappelling, zip-lining, and other adventure activities. Professional instructors and safety equipment provided.',
                contactInfo: {
                    phone: '+91-9876543218',
                    email: 'activities@adventurejh.com',
                },
                priceRange: { min: 1000, max: 4000, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1522163182402-834f871fd851'],
                verified: true,
                groupSize: { min: 1, max: 10 },
                duration: '2-4 hours',
                averageRating: 4.6,
                totalReviews: 91,
            },
            {
                user: createdUsers[9]._id,
                providerType: 'hotel',
                businessName: 'Budget Stay Ranchi',
                destination: destinations[0]._id,
                description: 'Affordable and clean accommodation for budget travelers. Basic amenities, friendly staff, and central location.',
                contactInfo: {
                    phone: '+91-9876543219',
                    email: 'budget@stayranchi.com',
                },
                priceRange: { min: 800, max: 2000, currency: 'INR' },
                availability: true,
                images: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5'],
                verified: true,
                averageRating: 4.2,
                totalReviews: 156,
            },
        ];

        console.log('Creating service provider profiles...');
        const createdProfiles = await ServiceProviderProfile.insertMany(profiles);
        console.log(`Created ${createdProfiles.length} service provider profiles`);

        console.log('\n✅ Service provider seeding completed successfully!');
        console.log('\nSample login credentials:');
        console.log('Email: contact@ranchigrand.com');
        console.log('Password: provider123');
        console.log('\nAll providers use password: provider123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding service providers:', error);
        process.exit(1);
    }
};

seedServiceProviders();
