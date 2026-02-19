import '../listStyle.sass';

import { useEffect, useState } from 'react';

import type { IStation } from '../../api/networks/interface';
import { NotFountBlock } from '../../components/NotFountBlock/NotFountBlock';
import { Preloader } from '../../components/Preloader/Preloader';
import { StationCard } from '../../components/StationCard/StationCard';
import { useAppStore } from '../../stores/store';

export const StationsList = () => {
  const { isStationsLoading, currentNetwork, isFavouritesSection, favouriteStations } =
    useAppStore();

  const [currentStations, setCurrentStations] = useState<IStation[] | undefined>([]);

  useEffect(() => {
    if (currentNetwork || isFavouritesSection) {
      const stationsArr = isFavouritesSection ? favouriteStations : currentNetwork?.stations;
      setCurrentStations(stationsArr);
    }
  }, [isFavouritesSection, currentNetwork, favouriteStations]);

  if (isStationsLoading) {
    return <Preloader />;
  }

  if (!isFavouritesSection && !currentNetwork) {
    return <></>;
  }

  const listTitle = isFavouritesSection ? 'Favourite stations' : 'Stations';

  return (
    <section className="list-container">
      <h2 className="list-container__heading">{listTitle}</h2>
      {!currentStations ? (
        <NotFountBlock text={`${listTitle} not found`} />
      ) : (
        <ul className="list list-reset">
          {currentStations?.map(station => (
            <StationCard key={station.id} station={station} />
          ))}
        </ul>
      )}
    </section>
  );
};
