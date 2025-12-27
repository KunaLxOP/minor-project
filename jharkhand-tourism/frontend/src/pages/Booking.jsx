import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Users, Phone, User } from 'lucide-react';
import { destinationService } from '../services/destinationService';
import { bookingService } from '../services/bookingService';
import { useAuthStore } from '../store/authStore';
import Loader from '../components/Loader';

const Booking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();

    const [destination, setDestination] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        serviceType: 'hotel',
        serviceName: '',
        date: '',
        numberOfPeople: 1,
        totalPrice: 0,
        contactName: '',
        contactPhone: '',
        specialRequests: '',
    });

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        const fetchDestination = async () => {
            try {
                const data = await destinationService.getById(id);
                setDestination(data);
            } catch (error) {
                console.error('Error fetching destination:', error);
                setError('Failed to load destination');
            } finally {
                setLoading(false);
            }
        };
        fetchDestination();
    }, [id, isAuthenticated, navigate]);

    const serviceOptions = {
        hotel: [
            { name: 'Budget Hotel', price: 1500 },
            { name: 'Standard Hotel', price: 3000 },
            { name: 'Premium Hotel', price: 5000 },
        ],
        guide: [
            { name: 'Half Day Tour Guide', price: 800 },
            { name: 'Full Day Tour Guide', price: 1500 },
            { name: 'Multi-Day Guide Package', price: 3000 },
        ],
        activity: [
            { name: 'Trekking Package', price: 1200 },
            { name: 'Photography Tour', price: 2000 },
            { name: 'Adventure Activities', price: 2500 },
        ],
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Auto-calculate price when service name changes
        if (name === 'serviceName') {
            const service = serviceOptions[formData.serviceType].find(
                (s) => s.name === value
            );
            if (service) {
                setFormData((prev) => ({
                    ...prev,
                    totalPrice: service.price * prev.numberOfPeople,
                }));
            }
        }

        // Recalculate price when number of people changes
        if (name === 'numberOfPeople') {
            const service = serviceOptions[formData.serviceType].find(
                (s) => s.name === formData.serviceName
            );
            if (service) {
                setFormData((prev) => ({
                    ...prev,
                    totalPrice: service.price * Number(value),
                }));
            }
        }
    };

    const handleServiceTypeChange = (e) => {
        setFormData({
            ...formData,
            serviceType: e.target.value,
            serviceName: '',
            totalPrice: 0,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            await bookingService.create({
                ...formData,
                destination: id,
            });
            setSuccess(true);
            setTimeout(() => {
                navigate('/my-bookings');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create booking');
        } finally {
            setSubmitting(false);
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

    if (success) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="card p-8 max-w-md text-center">
                    <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
                    <p className="text-gray-600 mb-4">
                        Your booking has been successfully confirmed. Redirecting to your bookings...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Book Services</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Booking Form */}
                    <div className="lg:col-span-2">
                        <div className="card p-6">
                            <h2 className="text-xl font-bold mb-6">Booking Details</h2>

                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Service Type */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Service Type
                                    </label>
                                    <select
                                        name="serviceType"
                                        value={formData.serviceType}
                                        onChange={handleServiceTypeChange}
                                        className="input-field"
                                    >
                                        <option value="hotel">Hotel</option>
                                        <option value="guide">Tour Guide</option>
                                        <option value="activity">Activity</option>
                                    </select>
                                </div>

                                {/* Service Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Select Service
                                    </label>
                                    <select
                                        name="serviceName"
                                        value={formData.serviceName}
                                        onChange={handleChange}
                                        required
                                        className="input-field"
                                    >
                                        <option value="">Choose a service</option>
                                        {serviceOptions[formData.serviceType].map((service) => (
                                            <option key={service.name} value={service.name}>
                                                {service.name} - ₹{service.price}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Date */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <Calendar className="inline h-4 w-4 mr-1" />
                                        Date
                                    </label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        min={new Date().toISOString().split('T')[0]}
                                        required
                                        className="input-field"
                                    />
                                </div>

                                {/* Number of People */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <Users className="inline h-4 w-4 mr-1" />
                                        Number of People
                                    </label>
                                    <input
                                        type="number"
                                        name="numberOfPeople"
                                        value={formData.numberOfPeople}
                                        onChange={handleChange}
                                        min="1"
                                        required
                                        className="input-field"
                                    />
                                </div>

                                {/* Contact Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <User className="inline h-4 w-4 mr-1" />
                                        Contact Name
                                    </label>
                                    <input
                                        type="text"
                                        name="contactName"
                                        value={formData.contactName}
                                        onChange={handleChange}
                                        required
                                        className="input-field"
                                        placeholder="Your full name"
                                    />
                                </div>

                                {/* Contact Phone */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <Phone className="inline h-4 w-4 mr-1" />
                                        Contact Phone
                                    </label>
                                    <input
                                        type="tel"
                                        name="contactPhone"
                                        value={formData.contactPhone}
                                        onChange={handleChange}
                                        required
                                        className="input-field"
                                        placeholder="+91 1234567890"
                                    />
                                </div>

                                {/* Special Requests */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Special Requests (Optional)
                                    </label>
                                    <textarea
                                        name="specialRequests"
                                        value={formData.specialRequests}
                                        onChange={handleChange}
                                        rows={3}
                                        className="input-field"
                                        placeholder="Any special requirements..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {submitting ? 'Processing...' : `Confirm Booking - ₹${formData.totalPrice}`}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Booking Summary */}
                    <div>
                        <div className="card p-6 sticky top-24">
                            <h3 className="text-lg font-bold mb-4">Booking Summary</h3>

                            <div className="mb-4">
                                <img
                                    src={destination.images[0]}
                                    alt={destination.name}
                                    className="w-full h-32 object-cover rounded-lg mb-2"
                                />
                                <h4 className="font-semibold">{destination.name}</h4>
                                <p className="text-sm text-gray-600">{destination.location.address}</p>
                            </div>

                            <div className="border-t border-gray-200 pt-4 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Service Type:</span>
                                    <span className="font-medium capitalize">{formData.serviceType}</span>
                                </div>
                                {formData.serviceName && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Service:</span>
                                        <span className="font-medium">{formData.serviceName}</span>
                                    </div>
                                )}
                                {formData.date && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Date:</span>
                                        <span className="font-medium">
                                            {new Date(formData.date).toLocaleDateString()}
                                        </span>
                                    </div>
                                )}
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">People:</span>
                                    <span className="font-medium">{formData.numberOfPeople}</span>
                                </div>
                                <div className="border-t border-gray-200 pt-3 flex justify-between">
                                    <span className="font-bold">Total:</span>
                                    <span className="font-bold text-primary-600 text-lg">
                                        ₹{formData.totalPrice}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
