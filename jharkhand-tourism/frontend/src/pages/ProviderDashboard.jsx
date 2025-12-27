import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, DollarSign, Star, Users, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useServiceProviderStore } from '../store/serviceProviderStore';
import serviceProviderService from '../services/serviceProviderService';
import Loader from '../components/Loader';

const ProviderDashboard = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuthStore();
    const { myProfile, setMyProfile, providerBookings, setProviderBookings } = useServiceProviderStore();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editMode, setEditMode] = useState(false);
    const [profileData, setProfileData] = useState(null);

    useEffect(() => {
        // Check if user is service provider
        if (user?.role !== 'service_provider') {
            navigate('/');
            return;
        }

        fetchDashboardData();
    }, [user, navigate]);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [profile, bookings] = await Promise.all([
                serviceProviderService.getMyProfile(),
                serviceProviderService.getProviderBookings(),
            ]);
            setMyProfile(profile);
            setProfileData(profile);
            setProviderBookings(bookings);
        } catch (err) {
            setError('Failed to load dashboard data');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const updated = await serviceProviderService.updateProfile(profileData);
            setMyProfile(updated);
            setEditMode(false);
            alert('Profile updated successfully!');
        } catch (err) {
            setError('Failed to update profile');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (loading && !myProfile) return <Loader />;

    const stats = {
        totalBookings: providerBookings?.length || 0,
        upcomingBookings: providerBookings?.filter(b => new Date(b.date) > new Date()).length || 0,
        totalRevenue: providerBookings?.reduce((sum, b) => sum + b.totalPrice, 0) || 0,
        averageRating: myProfile?.averageRating || 0,
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-8">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <LayoutDashboard size={32} />
                                <h1 className="text-3xl font-bold">Provider Dashboard</h1>
                            </div>
                            <p className="text-emerald-100">Welcome back, {user?.name}!</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-white text-emerald-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <LogOut size={20} />
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                        {error}
                    </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-gray-600">Total Bookings</p>
                            <Calendar className="text-blue-600" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{stats.totalBookings}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-gray-600">Upcoming</p>
                            <Users className="text-green-600" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{stats.upcomingBookings}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-gray-600">Total Revenue</p>
                            <DollarSign className="text-emerald-600" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">₹{stats.totalRevenue.toLocaleString()}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-gray-600">Rating</p>
                            <Star className="text-yellow-500" size={24} />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{stats.averageRating.toFixed(1)}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Section */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold text-gray-900">Profile</h2>
                                <button
                                    onClick={() => setEditMode(!editMode)}
                                    className="text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                                >
                                    <Settings size={18} />
                                    {editMode ? 'Cancel' : 'Edit'}
                                </button>
                            </div>

                            {!editMode ? (
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Business Name</p>
                                        <p className="font-semibold text-gray-900">{myProfile?.businessName}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Type</p>
                                        <p className="font-semibold text-gray-900 capitalize">{myProfile?.providerType}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Destination</p>
                                        <p className="font-semibold text-gray-900">{myProfile?.destination?.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Price Range</p>
                                        <p className="font-semibold text-gray-900">
                                            ₹{myProfile?.priceRange?.min} - ₹{myProfile?.priceRange?.max}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Availability</p>
                                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${myProfile?.availability ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {myProfile?.availability ? 'Available' : 'Not Available'}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Contact</p>
                                        <p className="text-sm text-gray-900">{myProfile?.contactInfo?.phone}</p>
                                        <p className="text-sm text-gray-900">{myProfile?.contactInfo?.email}</p>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleProfileUpdate} className="space-y-4">
                                    <div>
                                        <label className="block text-sm text-gray-600 mb-1">Description</label>
                                        <textarea
                                            value={profileData?.description || ''}
                                            onChange={(e) => setProfileData({ ...profileData, description: e.target.value })}
                                            className="w-full border rounded px-3 py-2"
                                            rows="3"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Min Price</label>
                                            <input
                                                type="number"
                                                value={profileData?.priceRange?.min || ''}
                                                onChange={(e) => setProfileData({
                                                    ...profileData,
                                                    priceRange: { ...profileData.priceRange, min: parseInt(e.target.value) }
                                                })}
                                                className="w-full border rounded px-3 py-2"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Max Price</label>
                                            <input
                                                type="number"
                                                value={profileData?.priceRange?.max || ''}
                                                onChange={(e) => setProfileData({
                                                    ...profileData,
                                                    priceRange: { ...profileData.priceRange, max: parseInt(e.target.value) }
                                                })}
                                                className="w-full border rounded px-3 py-2"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={profileData?.availability || false}
                                                onChange={(e) => setProfileData({ ...profileData, availability: e.target.checked })}
                                                className="w-4 h-4"
                                            />
                                            <span className="text-sm text-gray-700">Available for bookings</span>
                                        </label>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition-colors disabled:bg-gray-400"
                                    >
                                        {loading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Bookings Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Bookings</h2>

                            {providerBookings && providerBookings.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Customer</th>
                                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">People</th>
                                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
                                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {providerBookings.slice(0, 10).map((booking) => (
                                                <tr key={booking._id} className="hover:bg-gray-50">
                                                    <td className="px-4 py-3">
                                                        <p className="font-medium text-gray-900">{booking.contactName}</p>
                                                        <p className="text-sm text-gray-600">{booking.user?.email}</p>
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-700">
                                                        {new Date(booking.date).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-700">
                                                        {booking.numberOfPeople}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                                                        ₹{booking.totalPrice.toLocaleString()}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                                    booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                                        'bg-gray-100 text-gray-800'
                                                            }`}>
                                                            {booking.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <Calendar size={48} className="mx-auto text-gray-400 mb-3" />
                                    <p className="text-gray-600">No bookings yet</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProviderDashboard;
