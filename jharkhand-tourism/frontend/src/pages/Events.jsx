import { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { eventService } from '../services/eventService';
import Loader from '../components/Loader';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const fetchEvents = async () => {
            setLoading(true);
            try {
                const params = filter === 'upcoming' ? { upcoming: 'true' } : {};
                const data = await eventService.getAll(params);
                setEvents(data);
            } catch (error) {
                console.error('Error fetching events:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, [filter]);

    const getCategoryColor = (category) => {
        const colors = {
            cultural: 'bg-purple-100 text-purple-700',
            seasonal: 'bg-green-100 text-green-700',
            festival: 'bg-orange-100 text-orange-700',
            religious: 'bg-blue-100 text-blue-700',
            sports: 'bg-red-100 text-red-700',
        };
        return colors[category] || 'bg-gray-100 text-gray-700';
    };

    const isUpcoming = (date) => new Date(date) >= new Date();

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    Events & Festivals
                </h1>

                {/* Filter Buttons */}
                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-6 py-2 rounded-lg font-medium transition-colors ${filter === 'all'
                                ? 'bg-primary-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        All Events
                    </button>
                    <button
                        onClick={() => setFilter('upcoming')}
                        className={`px-6 py-2 rounded-lg font-medium transition-colors ${filter === 'upcoming'
                                ? 'bg-primary-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        Upcoming Events
                    </button>
                </div>

                {events.length === 0 ? (
                    <div className="card p-12 text-center">
                        <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">
                            No events found
                        </h2>
                        <p className="text-gray-600">Check back later for upcoming events!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {events.map((event) => (
                            <div key={event._id} className="card group hover:shadow-xl transition-shadow">
                                {event.image && (
                                    <div className="h-48 overflow-hidden">
                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                )}
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getCategoryColor(
                                                event.category
                                            )}`}
                                        >
                                            {event.category}
                                        </span>
                                        {isUpcoming(event.date) && (
                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                Upcoming
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        {event.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                        {event.description}
                                    </p>

                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div className="flex items-center">
                                            <Calendar className="h-4 w-4 mr-2 text-primary-600" />
                                            <span>
                                                {new Date(event.date).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                })}
                                            </span>
                                        </div>
                                        {event.endDate && (
                                            <div className="flex items-center">
                                                <Clock className="h-4 w-4 mr-2 text-primary-600" />
                                                <span>
                                                    Until{' '}
                                                    {new Date(event.endDate).toLocaleDateString('en-US', {
                                                        month: 'long',
                                                        day: 'numeric',
                                                    })}
                                                </span>
                                            </div>
                                        )}
                                        <div className="flex items-center">
                                            <MapPin className="h-4 w-4 mr-2 text-primary-600" />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Events;
