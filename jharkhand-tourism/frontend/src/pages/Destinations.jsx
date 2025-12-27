import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { destinationService } from '../services/destinationService';
import DestinationCard from '../components/DestinationCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';

const Destinations = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const categories = [
        { label: 'Waterfalls', value: 'waterfalls' },
        { label: 'Temples', value: 'temples' },
        { label: 'Wildlife', value: 'wildlife' },
        { label: 'Heritage', value: 'heritage' },
        { label: 'Culture', value: 'culture' },
    ];

    const fetchDestinations = async (params = {}) => {
        setLoading(true);
        setError('');
        try {
            const data = await destinationService.getAll(params);
            setDestinations(data);
        } catch (err) {
            setError('Failed to load destinations. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const category = searchParams.get('category');
        const search = searchParams.get('search');
        const params = {};
        if (category) params.category = category;
        if (search) params.search = search;
        fetchDestinations(params);
    }, [searchParams]);

    const handleSearch = (searchTerm) => {
        if (searchTerm) {
            setSearchParams({ search: searchTerm });
        } else {
            setSearchParams({});
        }
    };

    const handleCategoryChange = (category) => {
        if (category === 'all') {
            setSearchParams({});
        } else {
            setSearchParams({ category });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">
                    Explore Destinations
                </h1>

                <SearchBar
                    onSearch={handleSearch}
                    onCategoryChange={handleCategoryChange}
                    categories={categories}
                />

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {loading ? (
                    <Loader />
                ) : destinations.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 text-lg">No destinations found.</p>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-600 mb-6">
                            Found {destinations.length} destination{destinations.length !== 1 ? 's' : ''}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {destinations.map((destination) => (
                                <DestinationCard key={destination._id} destination={destination} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Destinations;
