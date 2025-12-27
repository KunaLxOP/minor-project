import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useServiceProviderStore = create(
    persist(
        (set) => ({
            providers: [],
            myProfile: null,
            providerBookings: [],

            setProviders: (providers) =>
                set({
                    providers,
                }),

            setMyProfile: (profile) =>
                set({
                    myProfile: profile,
                }),

            updateMyProfile: (updates) =>
                set((state) => ({
                    myProfile: { ...state.myProfile, ...updates },
                })),

            setProviderBookings: (bookings) =>
                set({
                    providerBookings: bookings,
                }),

            clearProviderData: () =>
                set({
                    providers: [],
                    myProfile: null,
                    providerBookings: [],
                }),
        }),
        {
            name: 'service-provider-storage',
        }
    )
);
