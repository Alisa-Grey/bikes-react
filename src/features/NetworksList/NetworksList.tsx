import '../listStyle.sass';

import { NotFountBlock } from '../../components/NotFountBlock/NotFountBlock';
import { Preloader } from '../../components/Preloader/Preloader';
import { useAppStore } from '../../stores/store';
import { useEffect } from 'react';
import { NetworkCard } from '../../components/NetworkCard/NetworkCard';

export const NetworksList = () => {
  const { isNetworksLoading, networks, getNetworks } = useAppStore();

  useEffect(() => {
    getNetworks();
  }, [getNetworks]);

  if (isNetworksLoading) {
    return <Preloader />;
  }

  return (
    <section className="list-container">
      <h2 className="list-container__heading">Networks</h2>
      {!isNetworksLoading && !networks.length ? (
        <NotFountBlock text="Networks not found" />
      ) : (
        <ul className="list list-reset">
          {networks.map(network => (
            <NetworkCard key={network.id} network={network} />
          ))}
        </ul>
      )}
    </section>
  );
};
