export interface ILocation {
  latitude: number;
  city: string;
  longitude: number;
  country: string;
}

export interface INetwork {
  company: string | string[];
  href: string;
  location: ILocation;
  name: string;
  id: string;
}

export interface IGetNetworksResponse {
  networks: INetwork[];
}

export interface IStation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  free_bikes: string;
}

export interface INetworkWithStations extends INetwork {
  stations: IStation[];
}

export interface IFetchNetworkByIdResponse {
  network: INetworkWithStations;
}
