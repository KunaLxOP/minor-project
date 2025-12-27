import api from './api';

export const reviewService = {
    create: async (reviewData) => {
        const response = await api.post('/reviews', reviewData);
        return response.data;
    },

    getDestinationReviews: async (destinationId) => {
        const response = await api.get(`/reviews/destination/${destinationId}`);
        return response.data;
    },

    getUserReviews: async () => {
        const response = await api.get('/reviews/user');
        return response.data;
    },
};
