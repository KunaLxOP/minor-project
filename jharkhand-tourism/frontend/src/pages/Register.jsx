import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Building2 } from 'lucide-react';
import { authService } from '../services/authService';
import serviceProviderService from '../services/serviceProviderService';
import { destinationService } from '../services/destinationService';
import { useAuthStore } from '../store/authStore';

const Register = () => {
    const navigate = useNavigate();
    const { setAuth } = useAuthStore();
    const [userType, setUserType] = useState('user'); // 'user' or 'service_provider'
    const [destinations, setDestinations] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        // Service provider fields
        providerType: 'hotel',
        businessName: '',
        destination: '',
        description: '',
        phone: '',
        minPrice: '',
        maxPrice: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (userType === 'service_provider') {
            fetchDestinations();
        }
    }, [userType]);

    const fetchDestinations = async () => {
        try {
            const data = await destinationService.getAll();
            setDestinations(data);
        } catch (err) {
            console.error('Failed to fetch destinations', err);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            // Register user
            const registerData = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: userType,
            };

            const data = await authService.register(registerData);
            setAuth(data, data.token);

            // If service provider, create profile
            if (userType === 'service_provider') {
                await serviceProviderService.registerProvider({
                    providerType: formData.providerType,
                    businessName: formData.businessName,
                    destination: formData.destination,
                    description: formData.description,
                    contactInfo: {
                        phone: formData.phone,
                        email: formData.email,
                    },
                    priceRange: {
                        min: parseInt(formData.minPrice),
                        max: parseInt(formData.maxPrice),
                    },
                });
                navigate('/provider/dashboard');
            } else {
                navigate('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl w-full">
                <div className="card p-8">
                    <div className="text-center mb-8">
                        <UserPlus className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                        <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
                        <p className="text-gray-600 mt-2">Join us to explore Jharkhand</p>
                    </div>

                    {/* User Type Selection */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-3">I am a:</label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setUserType('user')}
                                className={`p-4 border-2 rounded-lg transition-all ${userType === 'user'
                                    ? 'border-primary-600 bg-primary-50'
                                    : 'border-gray-200 hover:border-primary-300'
                                    }`}
                            >
                                <UserPlus className="h-8 w-8 mx-auto mb-2" />
                                <p className="font-semibold">Tourist</p>
                            </button>
                            <button
                                type="button"
                                onClick={() => setUserType('service_provider')}
                                className={`p-4 border-2 rounded-lg transition-all ${userType === 'service_provider'
                                    ? 'border-primary-600 bg-primary-50'
                                    : 'border-gray-200 hover:border-primary-300'
                                    }`}
                            >
                                <Building2 className="h-8 w-8 mx-auto mb-2" />
                                <p className="font-semibold">Service Provider</p>
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="••••••••"
                                />
                            </div>

                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                                    Confirm Password
                                </label>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {/* Service Provider Fields */}
                        {userType === 'service_provider' && (
                            <>
                                <div className="border-t pt-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label htmlFor="providerType" className="block text-sm font-medium text-gray-700 mb-2">
                                                Provider Type
                                            </label>
                                            <select
                                                id="providerType"
                                                name="providerType"
                                                required
                                                value={formData.providerType}
                                                onChange={handleChange}
                                                className="input-field"
                                            >
                                                <option value="hotel">Hotel</option>
                                                <option value="guide">Tour Guide</option>
                                                <option value="activity">Activity Provider</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
                                                Business Name
                                            </label>
                                            <input
                                                id="businessName"
                                                name="businessName"
                                                type="text"
                                                required
                                                value={formData.businessName}
                                                onChange={handleChange}
                                                className="input-field"
                                                placeholder="My Business"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
                                                Destination
                                            </label>
                                            <select
                                                id="destination"
                                                name="destination"
                                                required
                                                value={formData.destination}
                                                onChange={handleChange}
                                                className="input-field"
                                            >
                                                <option value="">Select Destination</option>
                                                {destinations.map((dest) => (
                                                    <option key={dest._id} value={dest._id}>
                                                        {dest.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                                Phone Number
                                            </label>
                                            <input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                required
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="input-field"
                                                placeholder="+91-9876543210"
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                                            Description
                                        </label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            required
                                            value={formData.description}
                                            onChange={handleChange}
                                            className="input-field"
                                            rows="3"
                                            placeholder="Describe your services..."
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700 mb-2">
                                                Min Price (₹)
                                            </label>
                                            <input
                                                id="minPrice"
                                                name="minPrice"
                                                type="number"
                                                required
                                                value={formData.minPrice}
                                                onChange={handleChange}
                                                className="input-field"
                                                placeholder="1000"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700 mb-2">
                                                Max Price (₹)
                                            </label>
                                            <input
                                                id="maxPrice"
                                                name="maxPrice"
                                                type="number"
                                                required
                                                value={formData.maxPrice}
                                                onChange={handleChange}
                                                className="input-field"
                                                placeholder="5000"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Creating account...' : 'Sign Up'}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-600">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary-600 font-medium hover:text-primary-700">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
