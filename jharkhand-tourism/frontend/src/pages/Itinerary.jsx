import { Link } from 'react-router-dom';
import { Heart, Trash2, MapPin, Calendar } from 'lucide-react';
import { useItineraryStore } from '../store/itineraryStore';

const Itinerary = () => {
    const { destinations, removeDestination, clearItinerary } = useItineraryStore();

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Itinerary</h1>
                    {destinations.length > 0 && (
                        <button
                            onClick={clearItinerary}
                            className="text-red-600 hover:text-red-700 font-medium"
                        >
                            Clear All
                        </button>
                    )}
                </div>

                {destinations.length === 0 ? (
                    <div className="card p-12 text-center">
                        <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">
                            Your itinerary is empty
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Start adding destinations to plan your perfect trip!
                        </p>
                        <Link to="/destinations" className="btn-primary inline-block">
                            Explore Destinations
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="card p-6 mb-6">
                            <h2 className="text-xl font-bold mb-4">Trip Summary</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">Total Destinations</p>
                                    <p className="text-2xl font-bold text-primary-600">
                                        {destinations.length}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Categories</p>
                                    <p className="text-2xl font-bold text-primary-600">
                                        {new Set(destinations.map((d) => d.category)).size}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Avg. Rating</p>
                                    <p className="text-2xl font-bold text-primary-600">
                                        {(
                                            destinations.reduce((sum, d) => sum + d.averageRating, 0) /
                                            destinations.length
                                        ).toFixed(1)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {destinations.map((destination, index) => (
                                <div key={destination._id} className="card p-6">
                                    <div className="flex items-start gap-6">
                                        {/* Day Number */}
                                        <div className="flex-shrink-0">
                                            <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                                                {index + 1}
                                            </div>
                                        </div>

                                        {/* Destination Image */}
                                        <div className="w-48 h-32 flex-shrink-0">
                                            <img
                                                src={destination.images[0]}
                                                alt={destination.name}
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                        </div>

                                        {/* Destination Details */}
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <div>
                                                    <Link
                                                        to={`/destinations/${destination._id}`}
                                                        className="text-xl font-bold text-gray-900 hover:text-primary-600"
                                                    >
                                                        {destination.name}
                                                    </Link>
                                                    <p className="text-sm text-gray-600 flex items-center mt-1">
                                                        <MapPin className="h-4 w-4 mr-1" />
                                                        {destination.location.address}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => removeDestination(destination._id)}
                                                    className="text-red-600 hover:text-red-700 p-2"
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>

                                            <p className="text-gray-700 mb-4 line-clamp-2">
                                                {destination.description}
                                            </p>

                                            <div className="flex flex-wrap gap-4 text-sm">
                                                <div className="flex items-center text-gray-600">
                                                    <Calendar className="h-4 w-4 mr-1" />
                                                    <span>{destination.timings}</span>
                                                </div>
                                                <div className="flex items-center text-gray-600">
                                                    <span className="font-semibold mr-1">Entry Fee:</span>
                                                    <span>{destination.entryFee}</span>
                                                </div>
                                                <div className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-semibold capitalize">
                                                    {destination.category}
                                                </div>
                                            </div>

                                            <div className="mt-4 flex gap-3">
                                                <Link
                                                    to={`/destinations/${destination._id}`}
                                                    className="btn-secondary text-sm"
                                                >
                                                    View Details
                                                </Link>
                                                <Link
                                                    to={`/booking/${destination._id}`}
                                                    className="btn-primary text-sm"
                                                >
                                                    Book Services
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 card p-6 bg-primary-50 border-2 border-primary-200">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                Ready to start your journey?
                            </h3>
                            <p className="text-gray-700 mb-4">
                                You have {destinations.length} amazing destination
                                {destinations.length !== 1 ? 's' : ''} in your itinerary. Book your
                                services now!
                            </p>
                            <div className="flex gap-3">
                                <Link to="/destinations" className="btn-secondary">
                                    Add More Destinations
                                </Link>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Itinerary;
