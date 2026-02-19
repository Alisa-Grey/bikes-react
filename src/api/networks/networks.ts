/* eslint-disable no-console */
import apiService from '../apiService';
import type { IFetchNetworkByIdResponse, IGetNetworksResponse } from './interface';

export const fetchAllNetworks = async () => {
  try {
    const { data } = await apiService.get<IGetNetworksResponse>(`?fields=id,name,location`);
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const fetchNetworkById = async (networkId: string) => {
  try {
    const { data } = await apiService.get<IFetchNetworkByIdResponse>(`/${networkId}`);
    return data.network;
  } catch (error) {
    console.error(error);
  }
};
