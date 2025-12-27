import { useEffect, useState } from 'react';
import { Calendar, MapPin, Phone, User } from 'lucide-react';
import { bookingService } from '../services/bookingService';
import Loader from '../components/Loader';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const data = await bookingService.getUserBookings();
                setBookings(data);
            } catch (err) {
                setError('Failed to load bookings');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            case 'completed':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bookings</h1>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {bookings.length === 0 ? (
                    <div className="card p-12 text-center">
                        <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">
                            No bookings yet
                        </h2>
                        <p className="text-gray-600">
                            Start exploring destinations and book your first experience!
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {bookings.map((booking) => (
                            <div key={booking._id} className="card p-6">
                                <div className="flex flex-col md:flex-row gap-6">
                                    {/* Destination Image */}
                                    <div className="md:w-48 h-32 flex-shrink-0">
                                        <img
                                            src={booking.destination?.images?.[0]}
                                            alt={booking.destination?.name}
                                            className="w-full h-full object-cover rounded-lg"
                                        />
                                    </div>

                                    {/* Booking Details */}
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900">
                                                    {booking.destination?.name}
                                                </h3>
                                                <p className="text-sm text-gray-600 flex items-center mt-1">
                                                    <MapPin className="h-4 w-4 mr-1" />
                                                    {booking.destination?.location?.address}
                                                </p>
                                            </div>
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${getStatusColor(
                                                    booking.status
                                                )}`}
                                            >
                                                {booking.status}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <div>
                                                <p className="text-sm text-gray-600">Service Type</p>
                                                <p className="font-medium capitalize">{booking.serviceType}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Service</p>
                                                <p className="font-medium">{booking.serviceName}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Date</p>
                                                <p className="font-medium flex items-center">
                                                    <Calendar className="h-4 w-4 mr-1" />
                                                    {new Date(booking.date).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Number of People</p>
                                                <p className="font-medium">{booking.numberOfPeople}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Contact Name</p>
                                                <p className="font-medium flex items-center">
                                                    <User className="h-4 w-4 mr-1" />
                                                    {booking.contactName}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Contact Phone</p>
                                                <p className="font-medium flex items-center">
                                                    <Phone className="h-4 w-4 mr-1" />
                                                    {booking.contactPhone}
                                                </p>
                                            </div>
                                        </div>

                                        {booking.specialRequests && (
                                            <div className="mb-4">
                                                <p className="text-sm text-gray-600">Special Requests</p>
                                                <p className="text-gray-700">{booking.specialRequests}</p>
                                            </div>
                                        )}

                                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                            <p className="text-sm text-gray-600">
                                                Booked on {new Date(booking.createdAt).toLocaleDateString()}
                                            </p>
                                            <p className="text-xl font-bold text-primary-600">
                                                ₹{booking.totalPrice}
                                            </p>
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

export default MyBookings;
