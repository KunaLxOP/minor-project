import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    MapPin,
    Clock,
    DollarSign,
    Star,
    Heart,
    Calendar,
    MessageSquare,
} from 'lucide-react';
import { destinationService } from '../services/destinationService';
import { reviewService } from '../services/reviewService';
import { useItineraryStore } from '../store/itineraryStore';
import { useAuthStore } from '../store/authStore';
import Loader from '../components/Loader';

const DestinationDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();
    const { addDestination, removeDestination, destinations } = useItineraryStore();

    const [destination, setDestination] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
    const [reviewError, setReviewError] = useState('');

    const isInItinerary = destinations.some((d) => d._id === id);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [destData, reviewsData] = await Promise.all([
                    destinationService.getById(id),
                    reviewService.getDestinationReviews(id),
                ]);
                setDestination(destData);
                setReviews(reviewsData);
            } catch (error) {
                console.error('Error fetching destination:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const handleToggleItinerary = () => {
        if (isInItinerary) {
            removeDestination(id);
        } else {
            addDestination(destination);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        setReviewError('');
        try {
            const newReview = await reviewService.create({
                destination: id,
                ...reviewForm,
            });
            setReviews([newReview, ...reviews]);
            setReviewForm({ rating: 5, comment: '' });
            setShowReviewForm(false);

            // Refresh destination to get updated rating
            const updatedDest = await destinationService.getById(id);
            setDestination(updatedDest);
        } catch (error) {
            setReviewError(
                error.response?.data?.message || 'Failed to submit review'
            );
        }
    };

    if (loading) {
        return <Loader />;
    }

    if (!destination) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <p className="text-gray-600">Destination not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Image Gallery */}
                <div className="card mb-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
                        <div className="h-96 overflow-hidden rounded-lg">
                            <img
                                src={destination.images[selectedImage]}
                                alt={destination.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {destination.images.map((image, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`h-44 overflow-hidden rounded-lg cursor-pointer ${selectedImage === index ? 'ring-4 ring-primary-600' : ''
                                        }`}
                                >
                                    <img
                                        src={image}
                                        alt={`${destination.name} ${index + 1}`}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Header */}
                        <div className="card p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold capitalize mb-2">
                                        {destination.category}
                                    </div>
                                    <h1 className="text-3xl font-bold text-gray-900">
                                        {destination.name}
                                    </h1>
                                </div>
                                <button
                                    onClick={handleToggleItinerary}
                                    className="btn-secondary flex items-center"
                                >
                                    <Heart
                                        className={`h-5 w-5 mr-2 ${isInItinerary ? 'fill-primary-600' : ''
                                            }`}
                                    />
                                    {isInItinerary ? 'In Itinerary' : 'Add to Itinerary'}
                                </button>
                            </div>

                            <div className="flex items-center space-x-6 text-gray-600 mb-4">
                                <div className="flex items-center">
                                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500 mr-1" />
                                    <span className="font-medium">
                                        {destination.averageRating.toFixed(1)}
                                    </span>
                                    <span className="ml-1">({destination.totalReviews} reviews)</span>
                                </div>
                                <div className="flex items-center">
                                    <MapPin className="h-5 w-5 mr-1" />
                                    <span>{destination.location.address}</span>
                                </div>
                            </div>

                            <p className="text-gray-700 leading-relaxed">
                                {destination.description}
                            </p>
                        </div>

                        {/* Details */}
                        <div className="card p-6">
                            <h2 className="text-2xl font-bold mb-4">Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start space-x-3">
                                    <Clock className="h-6 w-6 text-primary-600 mt-1" />
                                    <div>
                                        <p className="font-semibold">Timings</p>
                                        <p className="text-gray-600">{destination.timings}</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <DollarSign className="h-6 w-6 text-primary-600 mt-1" />
                                    <div>
                                        <p className="font-semibold">Entry Fee</p>
                                        <p className="text-gray-600">{destination.entryFee}</p>
                                    </div>
                                </div>
                                {destination.bestTimeToVisit && (
                                    <div className="flex items-start space-x-3">
                                        <Calendar className="h-6 w-6 text-primary-600 mt-1" />
                                        <div>
                                            <p className="font-semibold">Best Time to Visit</p>
                                            <p className="text-gray-600">{destination.bestTimeToVisit}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Reviews Section */}
                        <div className="card p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold">Reviews</h2>
                                {isAuthenticated && !showReviewForm && (
                                    <button
                                        onClick={() => setShowReviewForm(true)}
                                        className="btn-primary"
                                    >
                                        Write a Review
                                    </button>
                                )}
                            </div>

                            {/* Review Form */}
                            {showReviewForm && (
                                <form onSubmit={handleReviewSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
                                    {reviewError && (
                                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                                            {reviewError}
                                        </div>
                                    )}
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Rating
                                        </label>
                                        <select
                                            value={reviewForm.rating}
                                            onChange={(e) =>
                                                setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                                            }
                                            className="input-field"
                                        >
                                            <option value={5}>5 - Excellent</option>
                                            <option value={4}>4 - Very Good</option>
                                            <option value={3}>3 - Good</option>
                                            <option value={2}>2 - Fair</option>
                                            <option value={1}>1 - Poor</option>
                                        </select>
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Comment
                                        </label>
                                        <textarea
                                            value={reviewForm.comment}
                                            onChange={(e) =>
                                                setReviewForm({ ...reviewForm, comment: e.target.value })
                                            }
                                            rows={4}
                                            required
                                            className="input-field"
                                            placeholder="Share your experience..."
                                        />
                                    </div>
                                    <div className="flex space-x-3">
                                        <button type="submit" className="btn-primary">
                                            Submit Review
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowReviewForm(false);
                                                setReviewError('');
                                            }}
                                            className="btn-secondary"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Reviews List */}
                            <div className="space-y-4">
                                {reviews.length === 0 ? (
                                    <p className="text-gray-600 text-center py-8">
                                        No reviews yet. Be the first to review!
                                    </p>
                                ) : (
                                    reviews.map((review) => (
                                        <div key={review._id} className="border-b border-gray-200 pb-4 last:border-0">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center">
                                                    <div className="bg-primary-100 text-primary-700 w-10 h-10 rounded-full flex items-center justify-center font-semibold mr-3">
                                                        {review.user?.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold">{review.user?.name}</p>
                                                        <div className="flex items-center">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star
                                                                    key={i}
                                                                    className={`h-4 w-4 ${i < review.rating
                                                                        ? 'text-yellow-500 fill-yellow-500'
                                                                        : 'text-gray-300'
                                                                        }`}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                                <span className="text-sm text-gray-500">
                                                    {new Date(review.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p className="text-gray-700">{review.comment}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Map Placeholder */}
                        <div className="card p-6">
                            <h3 className="text-xl font-bold mb-4">Location</h3>
                            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center mb-4">
                                <MapPin className="h-12 w-12 text-gray-400" />
                            </div>
                            <p className="text-sm text-gray-600 mb-4">
                                {destination.location.address}
                            </p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${destination.location.coordinates.lat},${destination.location.coordinates.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary w-full text-center"
                            >
                                Get Directions
                            </a>
                        </div>

                        {/* Book Services */}
                        <div className="card p-6">
                            <h3 className="text-xl font-bold mb-4">Book Services</h3>
                            <p className="text-gray-600 mb-4">
                                Explore and book services for your visit
                            </p>
                            <div className="space-y-3">
                                <Link
                                    to={`/destination/${id}/hotels`}
                                    className="btn-primary w-full text-center block"
                                >
                                    🏨 View Hotels
                                </Link>
                                <Link
                                    to={`/destination/${id}/guides`}
                                    className="btn-secondary w-full text-center block"
                                >
                                    👥 View Tour Guides
                                </Link>
                                <Link
                                    to={`/destination/${id}/activities`}
                                    className="btn-secondary w-full text-center block"
                                >
                                    🎯 View Activities
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DestinationDetail;
