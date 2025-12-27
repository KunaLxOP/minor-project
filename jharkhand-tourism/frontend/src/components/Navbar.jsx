import { Link } from 'react-router-dom';
import { MapPin, User, LogOut, Menu, X, Heart, Sparkles, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useItineraryStore } from '../store/itineraryStore';
import { authService } from '../services/authService';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isAuthenticated, user, logout } = useAuthStore();
    const { destinations } = useItineraryStore();

    const handleLogout = () => {
        authService.logout();
        logout();
        window.location.href = '/';
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <MapPin className="h-8 w-8 text-primary-600" />
                        <span className="text-xl font-bold text-gray-900">
                            Jharkhand Tourism
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/destinations"
                            className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                        >
                            Destinations
                        </Link>
                        <Link
                            to="/events"
                            className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                        >
                            Events
                        </Link>
                        <Link
                            to="/marketplace"
                            className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                        >
                            Marketplace
                        </Link>
                        <Link
                            to="/itinerary"
                            className="text-gray-700 hover:text-primary-600 font-medium transition-colors relative"
                        >
                            <Heart className="h-5 w-5 inline-block" />
                            {destinations.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {destinations.length}
                                </span>
                            )}
                        </Link>
                        <Link
                            to="/ai-planner"
                            className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1"
                        >
                            <Sparkles className="h-5 w-5" />
                            AI Planner
                        </Link>

                        {isAuthenticated ? (
                            <div className="flex items-center space-x-4">
                                {user?.role === 'service_provider' && (
                                    <Link
                                        to="/provider/dashboard"
                                        className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1"
                                    >
                                        <LayoutDashboard className="h-5 w-5" />
                                        Dashboard
                                    </Link>
                                )}
                                <Link
                                    to="/my-bookings"
                                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                                >
                                    My Bookings
                                </Link>
                                <div className="flex items-center space-x-2">
                                    <User className="h-5 w-5 text-gray-700" />
                                    <span className="text-gray-700 font-medium">{user?.name}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="text-gray-700 hover:text-red-600 transition-colors"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/login"
                                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                                >
                                    Login
                                </Link>
                                <Link to="/register" className="btn-primary">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-gray-700"
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 space-y-3">
                        <Link
                            to="/destinations"
                            className="block text-gray-700 hover:text-primary-600 font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Destinations
                        </Link>
                        <Link
                            to="/events"
                            className="block text-gray-700 hover:text-primary-600 font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Events
                        </Link>
                        <Link
                            to="/marketplace"
                            className="block text-gray-700 hover:text-primary-600 font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Marketplace
                        </Link>
                        <Link
                            to="/itinerary"
                            className="block text-gray-700 hover:text-primary-600 font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            My Itinerary ({destinations.length})
                        </Link>
                        <Link
                            to="/ai-planner"
                            className="block text-gray-700 hover:text-primary-600 font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            ✨ AI Planner
                        </Link>

                        {isAuthenticated ? (
                            <>
                                {user?.role === 'service_provider' && (
                                    <Link
                                        to="/provider/dashboard"
                                        className="block text-gray-700 hover:text-primary-600 font-medium"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        📊 Provider Dashboard
                                    </Link>
                                )}
                                <Link
                                    to="/my-bookings"
                                    className="block text-gray-700 hover:text-primary-600 font-medium"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    My Bookings
                                </Link>
                                <div className="text-gray-700 font-medium">
                                    Welcome, {user?.name}
                                </div>
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setIsMenuOpen(false);
                                    }}
                                    className="block text-red-600 font-medium"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="block text-gray-700 hover:text-primary-600 font-medium"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="block btn-primary inline-block"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
