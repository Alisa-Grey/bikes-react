import './header.sass';

import HeartIcon from '../../assets/icons/HeartIcon';
import { useAppStore } from '../../stores/store';
import { Button } from '../Button/Button';

export const Header = () => {
  const { currentNetwork, toggleFavouritesSection } = useAppStore();

  return (
    <header className="header">
      <div className="header__inner-wrap">
        <h1 className="header__logo">CityBikes</h1>
        {currentNetwork && (
          <>
            <p className="header__text">{`Network: ${currentNetwork.name}`}</p>
            <p className="header__text">{`Stations: ${currentNetwork.stations.length}`}</p>
          </>
        )}
      </div>
      <Button
        className="header__button button-reset"
        ariaLabel="Favourites"
        onClick={toggleFavouritesSection}
      >
        <HeartIcon className="header__heart-icon" />
      </Button>
    </header>
  );
};
