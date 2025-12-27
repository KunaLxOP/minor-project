import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Users, ArrowLeft, Filter } from 'lucide-react';
import ServiceProviderCard from '../components/ServiceProviderCard';
import Loader from '../components/Loader';
import serviceProviderService from '../services/serviceProviderService';
import { destinationService } from '../services/destinationService';

const DestinationGuides = () => {
    const { id } = useParams();
    const [destination, setDestination] = useState(null);
    const [guides, setGuides] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        minPrice: '',
        maxPrice: '',
        available: true,
    });

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [destData, guidesData] = await Promise.all([
                destinationService.getById(id),
                serviceProviderService.getProvidersByDestination(id, { type: 'guide', available: 'true' }),
            ]);
            setDestination(destData);
            setGuides(guidesData);
        } catch (err) {
            setError('Failed to load guides');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = async () => {
        try {
            setLoading(true);
            const filterParams = {
                type: 'guide',
                available: filters.available ? 'true' : 'false',
            };
            if (filters.minPrice) filterParams.minPrice = filters.minPrice;
            if (filters.maxPrice) filterParams.maxPrice = filters.maxPrice;

            const data = await serviceProviderService.getProvidersByDestination(id, filterParams);
            setGuides(data);
        } catch (err) {
            setError('Failed to apply filters');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12">
                <div className="container mx-auto px-4">
                    <Link to={`/destinations/${id}`} className="inline-flex items-center gap-2 text-white hover:text-gray-200 mb-4">
                        <ArrowLeft size={20} />
                        <span>Back to Destination</span>
                    </Link>
                    <div className="flex items-center gap-3 mb-2">
                        <Users size={32} />
                        <h1 className="text-4xl font-bold">Tour Guides in {destination?.name}</h1>
                    </div>
                    <p className="text-gray-100 mt-2">
                        Explore {destination?.name} with experienced local guides
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white shadow-sm border-b">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2">
                            <Filter size={20} className="text-gray-600" />
                            <span className="font-semibold text-gray-700">Filters:</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-sm text-gray-600">Min Price (₹):</label>
                            <input
                                type="number"
                                value={filters.minPrice}
                                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                                className="border rounded px-3 py-1 w-32"
                                placeholder="Min"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-sm text-gray-600">Max Price (₹):</label>
                            <input
                                type="number"
                                value={filters.maxPrice}
                                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                                className="border rounded px-3 py-1 w-32"
                                placeholder="Max"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="available"
                                checked={filters.available}
                                onChange={(e) => setFilters({ ...filters, available: e.target.checked })}
                                className="w-4 h-4"
                            />
                            <label htmlFor="available" className="text-sm text-gray-600">
                                Available Only
                            </label>
                        </div>
                        <button
                            onClick={handleFilterChange}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Apply Filters
                        </button>
                    </div>
                </div>
            </div>

            {/* Guides Grid */}
            <div className="container mx-auto px-4 py-8">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                        {error}
                    </div>
                )}

                {guides.length === 0 ? (
                    <div className="text-center py-12">
                        <Users size={64} className="mx-auto text-gray-400 mb-4" />
                        <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Guides Found</h3>
                        <p className="text-gray-600">
                            There are no tour guides available for this destination at the moment.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="mb-6">
                            <p className="text-gray-600">
                                Showing <span className="font-semibold">{guides.length}</span> guide{guides.length !== 1 ? 's' : ''}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {guides.map((guide) => (
                                <ServiceProviderCard key={guide._id} provider={guide} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default DestinationGuides;
