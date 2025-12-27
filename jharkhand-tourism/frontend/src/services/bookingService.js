import api from './api';

export const bookingService = {
    create: async (bookingData) => {
        const response = await api.post('/bookings', bookingData);
        return response.data;
    },

    getUserBookings: async () => {
        const response = await api.get('/bookings');
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/bookings/${id}`);
        return response.data;
    },

    updateStatus: async (id, status) => {
        const response = await api.put(`/bookings/${id}`, { status });
        return response.data;
    },
};
