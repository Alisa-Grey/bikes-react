import './style.sass';

import type { INetwork } from '../../api/networks/interface';
import { useAppStore } from '../../stores/store';

interface INetworkCard {
  network: INetwork;
}

export const NetworkCard = ({ network }: INetworkCard) => {
  const { currentNetwork, setCurrentNetwork, isFavouritesSection, toggleFavouritesSection } =
    useAppStore();

  const { id, name, location } = network;

  const handleNetworkClick = () => {
    if (isFavouritesSection) {
      toggleFavouritesSection();
    }
    setCurrentNetwork(id);
  };

  return (
    <li
      id={network.id}
      tabIndex={0}
      className={`network-card ${currentNetwork?.id === id && 'is-active'}`}
      onClick={() => handleNetworkClick()}
    >
      <h3 className="network-card__heading">{name}</h3>
      <p className="network-card__text">{location.city}</p>
    </li>
  );
};
