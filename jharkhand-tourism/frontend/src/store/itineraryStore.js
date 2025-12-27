import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useItineraryStore = create(
    persist(
        (set) => ({
            destinations: [],
            aiItinerary: null,

            addDestination: (destination) =>
                set((state) => {
                    // Check if destination already exists
                    const exists = state.destinations.some((d) => d._id === destination._id);
                    if (exists) {
                        return state;
                    }
                    return {
                        destinations: [...state.destinations, destination],
                    };
                }),

            removeDestination: (destinationId) =>
                set((state) => ({
                    destinations: state.destinations.filter((d) => d._id !== destinationId),
                })),

            clearItinerary: () =>
                set({
                    destinations: [],
                }),

            isInItinerary: (destinationId) => (state) =>
                state.destinations.some((d) => d._id === destinationId),

            setAIItinerary: (itinerary) =>
                set({
                    aiItinerary: itinerary,
                }),

            clearAIItinerary: () =>
                set({
                    aiItinerary: null,
                }),
        }),
        {
            name: 'itinerary-storage',
        }
    )
);
