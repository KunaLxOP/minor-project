import { Link } from 'react-router-dom';
import { MapPin, Star, Heart } from 'lucide-react';
import { useItineraryStore } from '../store/itineraryStore';

const DestinationCard = ({ destination }) => {
    const { addDestination, removeDestination, destinations } = useItineraryStore();
    const isInItinerary = destinations.some((d) => d._id === destination._id);

    const handleToggleItinerary = (e) => {
        e.preventDefault();
        if (isInItinerary) {
            removeDestination(destination._id);
        } else {
            addDestination(destination);
        }
    };

    return (
        <Link to={`/destinations/${destination._id}`} className="card group hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={destination.images[0]}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <button
                    onClick={handleToggleItinerary}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-primary-50 transition-colors"
                >
                    <Heart
                        className={`h-5 w-5 ${isInItinerary ? 'fill-primary-600 text-primary-600' : 'text-gray-600'
                            }`}
                    />
                </button>
                <div className="absolute top-3 left-3 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold capitalize">
                    {destination.category}
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {destination.name}
                </h3>
                <div className="flex items-center text-sm text-gray-600 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="truncate">{destination.location.address}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {destination.description}
                </p>
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
                        <span className="text-sm font-medium text-gray-900">
                            {destination.averageRating.toFixed(1)}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">
                            ({destination.totalReviews})
                        </span>
                    </div>
                    <span className="text-sm font-medium text-primary-600">
                        {destination.entryFee}
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default DestinationCard;
