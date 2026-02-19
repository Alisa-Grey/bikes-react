import './App.sass';

import { Header } from './components/Header/Header';
import { NetworksList } from './features/NetworksList/NetworksList';
import { StationsList } from './features/StationsList/StationsList';

const App = () => {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <NetworksList />
        <StationsList />
      </main>
    </div>
  );
};

export default App;
