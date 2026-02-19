import type { StateCreator } from 'zustand';
import type { INetwork, INetworkWithStations } from '../api/networks/interface';
import { fetchAllNetworks, fetchNetworkById } from '../api/networks/networks';
import type { StationsSlice } from './stationsSlice';

interface INetworksSliceState {
  isNetworksLoading: boolean;
  networks: INetwork[];
  currentNetwork: INetworkWithStations | null;
}

interface INetworksSliceActions {
  getNetworks: () => Promise<void>;
  setCurrentNetwork: (networkId: string) => void;
}

export type NetworksSlice = INetworksSliceState & INetworksSliceActions;

export const createNetworksSlice: StateCreator<
  NetworksSlice & StationsSlice,
  [],
  [],
  NetworksSlice
> = set => ({
  isNetworksLoading: false,
  networks: [],
  currentNetwork: null,

  getNetworks: async () => {
    set({ isNetworksLoading: true });
    const networks = await fetchAllNetworks();
    if (networks) {
      set({
        networks: networks.networks.slice(0, 25),
      });
    }
    set({ isNetworksLoading: false });
  },

  setCurrentNetwork: async networkId => {
    set({ isStationsLoading: true });
    const network = await fetchNetworkById(networkId);
    set({
      currentNetwork: network ?? null,
      isStationsLoading: false,
    });
  },
});
