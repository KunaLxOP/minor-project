import { useState } from 'react';
import { Sparkles, Calendar, DollarSign, Heart, Mountain, Church, Compass, Trees, Landmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useItineraryStore } from '../store/itineraryStore';
import aiPlannerService from '../services/aiPlannerService';
import Loader from '../components/Loader';

const AIPlanner = () => {
    const navigate = useNavigate();
    const { setAIItinerary } = useItineraryStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [generatedPlan, setGeneratedPlan] = useState(null);

    const [formData, setFormData] = useState({
        travelDays: 3,
        interests: [],
        budgetMin: 5000,
        budgetMax: 15000,
    });

    const interestOptions = [
        { value: 'nature', label: 'Nature & Waterfalls', icon: Trees },
        { value: 'temples', label: 'Temples & Spirituality', icon: Church },
        { value: 'adventure', label: 'Adventure', icon: Mountain },
        { value: 'culture', label: 'Culture & Heritage', icon: Landmark },
        { value: 'wildlife', label: 'Wildlife', icon: Compass },
        { value: 'heritage', label: 'Historical Sites', icon: Heart },
    ];

    const handleInterestToggle = (interest) => {
        setFormData((prev) => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter((i) => i !== interest)
                : [...prev.interests, interest],
        }));
    };

    const handleGenerate = async (e) => {
        e.preventDefault();

        if (formData.interests.length === 0) {
            setError('Please select at least one interest');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const data = await aiPlannerService.generateItinerary({
                travelDays: formData.travelDays,
                interests: formData.interests,
                budgetRange: {
                    min: formData.budgetMin,
                    max: formData.budgetMax,
                    currency: 'INR',
                },
            });

            setGeneratedPlan(data);
            setAIItinerary(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to generate itinerary');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveToItinerary = () => {
        if (generatedPlan && generatedPlan.suggestedDestinations) {
            navigate('/itinerary');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <Loader />
                    <p className="mt-4 text-lg text-gray-600 animate-pulse">
                        ✨ Generating your perfect itinerary...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <Sparkles size={40} className="animate-pulse" />
                        <h1 className="text-5xl font-bold">AI Trip Planner</h1>
                    </div>
                    <p className="text-xl text-purple-100 max-w-2xl mx-auto">
                        Let AI create a personalized itinerary based on your preferences, budget, and travel duration
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                {!generatedPlan ? (
                    /* Planning Form */
                    <div className="max-w-3xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Plan Your Trip</h2>

                            {error && (
                                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleGenerate} className="space-y-8">
                                {/* Travel Days */}
                                <div>
                                    <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
                                        <Calendar size={24} className="text-purple-600" />
                                        Number of Travel Days
                                    </label>
                                    <input
                                        type="range"
                                        min="1"
                                        max="14"
                                        value={formData.travelDays}
                                        onChange={(e) => setFormData({ ...formData, travelDays: parseInt(e.target.value) })}
                                        className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="flex justify-between text-sm text-gray-600 mt-2">
                                        <span>1 day</span>
                                        <span className="text-lg font-bold text-purple-600">{formData.travelDays} days</span>
                                        <span>14 days</span>
                                    </div>
                                </div>

                                {/* Interests */}
                                <div>
                                    <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
                                        <Heart size={24} className="text-purple-600" />
                                        Your Interests
                                    </label>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {interestOptions.map((option) => {
                                            const Icon = option.icon;
                                            const isSelected = formData.interests.includes(option.value);
                                            return (
                                                <button
                                                    key={option.value}
                                                    type="button"
                                                    onClick={() => handleInterestToggle(option.value)}
                                                    className={`p-4 rounded-lg border-2 transition-all duration-200 ${isSelected
                                                            ? 'border-purple-600 bg-purple-50 text-purple-700'
                                                            : 'border-gray-200 hover:border-purple-300 text-gray-700'
                                                        }`}
                                                >
                                                    <Icon size={28} className="mx-auto mb-2" />
                                                    <p className="text-sm font-medium">{option.label}</p>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Budget Range */}
                                <div>
                                    <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
                                        <DollarSign size={24} className="text-purple-600" />
                                        Budget Range (₹)
                                    </label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm text-gray-600 mb-1 block">Minimum</label>
                                            <input
                                                type="number"
                                                value={formData.budgetMin}
                                                onChange={(e) => setFormData({ ...formData, budgetMin: parseInt(e.target.value) })}
                                                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-purple-600 focus:outline-none"
                                                min="1000"
                                                step="1000"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm text-gray-600 mb-1 block">Maximum</label>
                                            <input
                                                type="number"
                                                value={formData.budgetMax}
                                                onChange={(e) => setFormData({ ...formData, budgetMax: parseInt(e.target.value) })}
                                                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-purple-600 focus:outline-none"
                                                min="1000"
                                                step="1000"
                                            />
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-2">
                                        Total Budget: ₹{formData.budgetMin.toLocaleString()} - ₹{formData.budgetMax.toLocaleString()}
                                    </p>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center gap-2"
                                >
                                    <Sparkles size={24} />
                                    Generate My Itinerary
                                </button>
                            </form>
                        </div>
                    </div>
                ) : (
                    /* Generated Itinerary */
                    <div className="max-w-5xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-3xl font-bold text-gray-900">Your Personalized Itinerary</h2>
                                <button
                                    onClick={() => setGeneratedPlan(null)}
                                    className="text-purple-600 hover:text-purple-700 font-semibold"
                                >
                                    Create New Plan
                                </button>
                            </div>

                            {/* Trip Summary */}
                            <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-lg p-6 mb-8">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Duration</p>
                                        <p className="text-2xl font-bold text-purple-700">{generatedPlan.travelDays} Days</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Estimated Cost</p>
                                        <p className="text-2xl font-bold text-purple-700">₹{generatedPlan.totalEstimatedCost?.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Destinations</p>
                                        <p className="text-2xl font-bold text-purple-700">{generatedPlan.suggestedDestinations?.length || 0}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Day-wise Itinerary */}
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Day-wise Plan</h3>
                                <div className="space-y-6">
                                    {generatedPlan.generatedPlan?.map((dayPlan) => (
                                        <div key={dayPlan.day} className="border-l-4 border-purple-600 pl-6 py-4">
                                            <h4 className="text-xl font-bold text-gray-900 mb-2">Day {dayPlan.day}</h4>
                                            {dayPlan.destination && (
                                                <p className="text-lg text-purple-600 font-semibold mb-2">
                                                    📍 {dayPlan.destination.name}
                                                </p>
                                            )}
                                            <p className="text-gray-700 mb-3">{dayPlan.description}</p>
                                            <div className="space-y-1">
                                                {dayPlan.activities?.map((activity, idx) => (
                                                    <p key={idx} className="text-gray-600">• {activity}</p>
                                                ))}
                                            </div>
                                            <p className="text-sm text-gray-500 mt-2">
                                                Estimated Cost: ₹{dayPlan.estimatedCost?.toLocaleString()}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recommended Providers */}
                            {generatedPlan.recommendedProviders && generatedPlan.recommendedProviders.length > 0 && (
                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Recommended Service Providers</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {generatedPlan.recommendedProviders.slice(0, 4).map((provider) => (
                                            <div key={provider._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                                                <h4 className="font-bold text-gray-900">{provider.businessName}</h4>
                                                <p className="text-sm text-gray-600">{provider.destination?.name}</p>
                                                <p className="text-sm text-purple-600 font-semibold mt-1">
                                                    ₹{provider.priceRange.min} - ₹{provider.priceRange.max}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex gap-4">
                                <button
                                    onClick={handleSaveToItinerary}
                                    className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all"
                                >
                                    View Full Itinerary
                                </button>
                                <button
                                    onClick={() => navigate('/destinations')}
                                    className="flex-1 border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-all"
                                >
                                    Explore Destinations
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIPlanner;
