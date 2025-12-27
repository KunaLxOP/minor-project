import api from './api';

const aiPlannerService = {
    // Generate AI itinerary
    generateItinerary: async (data) => {
        const response = await api.post('/ai/plan', data);
        return response.data;
    },

    // Get my itineraries
    getMyItineraries: async () => {
        const response = await api.get('/ai/itineraries');
        return response.data;
    },

    // Get single itinerary
    getItinerary: async (id) => {
        const response = await api.get(`/ai/itineraries/${id}`);
        return response.data;
    },
};

export default aiPlannerService;
