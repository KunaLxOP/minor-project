import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, ShoppingBag, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { destinationService } from '../services/destinationService';
import DestinationCard from '../components/DestinationCard';
import Loader from '../components/Loader';

const Home = () => {
    const [featuredDestinations, setFeaturedDestinations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const data = await destinationService.getAll();
                setFeaturedDestinations(data.slice(0, 6));
            } catch (error) {
                console.error('Error fetching destinations:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, []);

    const categories = [
        { name: 'Waterfalls', value: 'waterfalls', icon: '💧', color: 'bg-blue-500' },
        { name: 'Temples', value: 'temples', icon: '🛕', color: 'bg-orange-500' },
        { name: 'Wildlife', value: 'wildlife', icon: '🦁', color: 'bg-green-500' },
        { name: 'Heritage', value: 'heritage', icon: '🏛️', color: 'bg-purple-500' },
        { name: 'Culture', value: 'culture', icon: '🎭', color: 'bg-pink-500' },
    ];

    return (
        <div>
            {/* Hero Section */}
            <section
                className="relative h-[600px] bg-cover bg-center"
                style={{
                    backgroundImage:
                        'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600)',
                }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                    <div className="text-white max-w-2xl">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            Discover the Beauty of Jharkhand
                        </h1>
                        <p className="text-xl mb-8">
                            Explore breathtaking waterfalls, ancient temples, rich wildlife, and
                            vibrant culture. Plan your perfect journey today.
                        </p>
                        <Link to="/destinations" className="btn-primary inline-flex items-center">
                            Explore Destinations
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        Explore by Category
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                        {categories.map((category) => (
                            <Link
                                key={category.value}
                                to={`/destinations?category=${category.value}`}
                                className="card text-center p-6 hover:shadow-xl transition-shadow"
                            >
                                <div
                                    className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-4`}
                                >
                                    {category.icon}
                                </div>
                                <h3 className="font-semibold text-gray-900">{category.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Destinations */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-12">
                        <h2 className="text-3xl font-bold">Featured Destinations</h2>
                        <Link
                            to="/destinations"
                            className="text-primary-600 font-medium hover:text-primary-700 flex items-center"
                        >
                            View All
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>

                    {loading ? (
                        <Loader />
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {featuredDestinations.map((destination) => (
                                <DestinationCard key={destination._id} destination={destination} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        Plan Your Perfect Trip
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin className="h-8 w-8 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Explore Destinations</h3>
                            <p className="text-gray-600">
                                Discover amazing places across Jharkhand with detailed information
                                and reviews.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Calendar className="h-8 w-8 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Book Services</h3>
                            <p className="text-gray-600">
                                Easily book hotels, guides, and activities for a hassle-free
                                experience.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <ShoppingBag className="h-8 w-8 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Local Marketplace</h3>
                            <p className="text-gray-600">
                                Support local artisans by exploring authentic handicrafts and
                                products.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-primary-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
                    <p className="text-xl mb-8">
                        Create your personalized itinerary and explore Jharkhand like never
                        before.
                    </p>
                    <Link to="/register" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block">
                        Get Started
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
