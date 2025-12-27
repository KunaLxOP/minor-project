import api from './api';

const serviceProviderService = {
    // Register as service provider
    registerProvider: async (data) => {
        const response = await api.post('/providers/register', data);
        return response.data;
    },

    // Update provider profile
    updateProfile: async (data) => {
        const response = await api.put('/providers/profile', data);
        return response.data;
    },

    // Get my provider profile
    getMyProfile: async () => {
        const response = await api.get('/providers/me');
        return response.data;
    },

    // Get provider by ID
    getProviderById: async (id) => {
        const response = await api.get(`/providers/${id}`);
        return response.data;
    },

    // Get providers by destination
    getProvidersByDestination: async (destinationId, filters = {}) => {
        const params = new URLSearchParams(filters);
        const response = await api.get(`/providers/destination/${destinationId}?${params}`);
        return response.data;
    },

    // Get providers by type
    getProvidersByType: async (type) => {
        const response = await api.get(`/providers/type/${type}`);
        return response.data;
    },

    // Get provider's bookings
    getProviderBookings: async () => {
        const response = await api.get('/providers/bookings');
        return response.data;
    },
};

export default serviceProviderService;
