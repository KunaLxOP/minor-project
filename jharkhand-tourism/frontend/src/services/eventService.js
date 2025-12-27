import api from './api';

export const eventService = {
    getAll: async (params = {}) => {
        const response = await api.get('/events', { params });
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/events/${id}`);
        return response.data;
    },

    getUpcoming: async () => {
        const response = await api.get('/events', {
            params: { upcoming: 'true' },
        });
        return response.data;
    },
};
