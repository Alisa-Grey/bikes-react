import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

import { createNetworksSlice, type NetworksSlice } from './networksSlice';
import { createStationsSlice, type StationsSlice } from './stationsSlice';

export const useAppStore = create<NetworksSlice & StationsSlice>()(
  immer(
    persist(
      (...a) => ({
        ...createNetworksSlice(...a),
        ...createStationsSlice(...a),
      }),
      {
        name: 'networks-storage',
        partialize: state => ({
          favouriteStations: state.favouriteStations,
          setFavouriteStations: state.setFavouriteStations,
        }),
      },
    ),
  ),
);
