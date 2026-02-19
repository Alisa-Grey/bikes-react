import type { StateCreator } from 'zustand';
import type { IStation } from '../api/networks/interface';
import type { NetworksSlice } from './networksSlice';

interface IStationsSliceState {
  isStationsLoading: boolean;
  isFavouritesSection: boolean;
  favouriteStations: IStation[];
}

interface IStationsSliceActions {
  setFavouriteStations: (station: IStation) => void;
  toggleFavouritesSection: () => void;
}

export type StationsSlice = IStationsSliceState & IStationsSliceActions;

export const createStationsSlice: StateCreator<
  StationsSlice & NetworksSlice,
  [],
  [],
  StationsSlice
> = (set, get) => ({
  isStationsLoading: false,
  isFavouritesSection: false,
  favouriteStations: [],

  setFavouriteStations: station => {
    const { favouriteStations } = get();
    const indexInFavourites = favouriteStations.findIndex(el => el.id === station.id);
    set({
      favouriteStations:
        indexInFavourites === -1
          ? [...favouriteStations, station]
          : [...favouriteStations.filter(el => el.id !== station.id)],
    });
  },

  toggleFavouritesSection: () => {
    set({
      isFavouritesSection: !get().isFavouritesSection,
      currentNetwork: null,
    });
  },
});
