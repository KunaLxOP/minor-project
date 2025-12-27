import { Star, MapPin, Phone, Mail, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServiceProviderCard = ({ provider, showBookButton = true }) => {
    const navigate = useNavigate();

    const handleBookNow = () => {
        navigate(`/booking/${provider.destination._id}?providerId=${provider._id}`);
    };

    const renderStars = (rating) => {
        return (
            <div className="flex items-center gap-1">
                {[...Array(5)].map((_, index) => (
                    <Star
                        key={index}
                        size={16}
                        className={index < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                ))}
                <span className="ml-1 text-sm text-gray-600">
                    {rating.toFixed(1)} ({provider.totalReviews} reviews)
                </span>
            </div>
        );
    };

    const getProviderTypeLabel = (type) => {
        const labels = {
            hotel: 'Hotel',
            guide: 'Tour Guide',
            activity: 'Activity',
        };
        return labels[type] || type;
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
                <img
                    src={provider.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945'}
                    alt={provider.businessName}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                    <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {getProviderTypeLabel(provider.providerType)}
                    </span>
                </div>
                {provider.verified && (
                    <div className="absolute top-3 left-3">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                            ✓ Verified
                        </span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{provider.businessName}</h3>

                {/* Location */}
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <MapPin size={16} />
                    <span className="text-sm">{provider.destination?.name || 'Jharkhand'}</span>
                </div>

                {/* Rating */}
                <div className="mb-3">{renderStars(provider.averageRating)}</div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{provider.description}</p>

                {/* Price Range */}
                <div className="mb-4">
                    <p className="text-lg font-bold text-emerald-600">
                        ₹{provider.priceRange.min.toLocaleString()} - ₹{provider.priceRange.max.toLocaleString()}
                        <span className="text-sm text-gray-500 font-normal"> / {provider.providerType === 'hotel' ? 'night' : 'person'}</span>
                    </p>
                </div>

                {/* Additional Info */}
                {provider.providerType === 'guide' && provider.languages && (
                    <div className="mb-3">
                        <p className="text-sm text-gray-600">
                            <strong>Languages:</strong> {provider.languages.join(', ')}
                        </p>
                    </div>
                )}

                {provider.providerType === 'activity' && provider.duration && (
                    <div className="mb-3">
                        <p className="text-sm text-gray-600">
                            <strong>Duration:</strong> {provider.duration}
                        </p>
                    </div>
                )}

                {/* Contact Info */}
                <div className="border-t pt-3 mb-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone size={14} />
                        <span>{provider.contactInfo.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={14} />
                        <span>{provider.contactInfo.email}</span>
                    </div>
                    {provider.contactInfo.website && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Globe size={14} />
                            <a
                                href={provider.contactInfo.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline"
                            >
                                Visit Website
                            </a>
                        </div>
                    )}
                </div>

                {/* Availability Status */}
                <div className="mb-4">
                    {provider.availability ? (
                        <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                            Available
                        </span>
                    ) : (
                        <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                            Not Available
                        </span>
                    )}
                </div>

                {/* Book Now Button */}
                {showBookButton && provider.availability && (
                    <button
                        onClick={handleBookNow}
                        className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors duration-200"
                    >
                        Book Now
                    </button>
                )}
            </div>
        </div>
    );
};

export default ServiceProviderCard;
