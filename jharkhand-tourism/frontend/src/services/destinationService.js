import api from './api';

export const destinationService = {
    getAll: async (params = {}) => {
        const response = await api.get('/destinations', { params });
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/destinations/${id}`);
        return response.data;
    },

    search: async (searchTerm) => {
        const response = await api.get('/destinations', {
            params: { search: searchTerm },
        });
        return response.data;
    },

    filterByCategory: async (category) => {
        const response = await api.get('/destinations', {
            params: { category },
        });
        return response.data;
    },
};
