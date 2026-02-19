import './style.sass';

import type { IStation } from '../../api/networks/interface';
import HeartIcon from '../../assets/icons/HeartIcon';
import { useAppStore } from '../../stores/store';
import { Button } from '../Button/Button';

interface IStationCard {
  station: IStation;
}

export const StationCard = ({ station }: IStationCard) => {
  const { favouriteStations, setFavouriteStations } = useAppStore();

  const { id, name, free_bikes } = station;

  const toggleItemInFavourites = () => {
    setFavouriteStations(station);
  };

  return (
    <li id={id} className="station-card">
      <div className="station-card__row">
        <h3 className="station-card__heading">{name}</h3>
        <Button
          className="station-card__button button-reset"
          onClick={() => toggleItemInFavourites()}
        >
          <HeartIcon
            className={`station-card__heart-icon ${favouriteStations.findIndex(item => item.id === id) !== -1 && 'is-favourite'}`}
          />
        </Button>
      </div>
      <p className="station-card__text">{`Availible bikes: ${free_bikes}`}</p>
    </li>
  );
};
