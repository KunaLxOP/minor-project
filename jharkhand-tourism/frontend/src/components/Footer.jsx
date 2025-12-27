import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <MapPin className="h-6 w-6 text-primary-500" />
                            <span className="text-xl font-bold text-white">
                                Jharkhand Tourism
                            </span>
                        </div>
                        <p className="text-sm">
                            Discover the natural beauty, rich culture, and heritage of Jharkhand.
                            Plan your perfect journey with us.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/destinations" className="hover:text-primary-500 transition-colors">
                                    Destinations
                                </Link>
                            </li>
                            <li>
                                <Link to="/events" className="hover:text-primary-500 transition-colors">
                                    Events
                                </Link>
                            </li>
                            <li>
                                <Link to="/marketplace" className="hover:text-primary-500 transition-colors">
                                    Marketplace
                                </Link>
                            </li>
                            <li>
                                <Link to="/itinerary" className="hover:text-primary-500 transition-colors">
                                    My Itinerary
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Explore</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    to="/destinations?category=waterfalls"
                                    className="hover:text-primary-500 transition-colors"
                                >
                                    Waterfalls
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/destinations?category=temples"
                                    className="hover:text-primary-500 transition-colors"
                                >
                                    Temples
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/destinations?category=wildlife"
                                    className="hover:text-primary-500 transition-colors"
                                >
                                    Wildlife
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/destinations?category=heritage"
                                    className="hover:text-primary-500 transition-colors"
                                >
                                    Heritage
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center space-x-2">
                                <Mail className="h-4 w-4" />
                                <span>info@jharkhandtourism.com</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <Phone className="h-4 w-4" />
                                <span>+91 1234567890</span>
                            </li>
                        </ul>
                        <div className="flex space-x-4 mt-4">
                            <a href="#" className="hover:text-primary-500 transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="hover:text-primary-500 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="hover:text-primary-500 transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
                    <p>&copy; 2024 Jharkhand Tourism. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
