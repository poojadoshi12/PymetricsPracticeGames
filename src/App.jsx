import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import { GameLayout } from './components/Layout';
import BalloonGame from './games/BalloonGame';
import KeypressGame from './games/KeypressGame';
import HardEasyGame from './games/HardEasyGame';
import DigitsMemory from './games/DigitsMemory';
import StopGame from './games/StopGame';
import ArrowsGame from './games/ArrowsGame';
import LengthsGame from './games/LengthsGame';
import CardsGame from './games/CardsGame';
import FacesGame from './games/FacesGame';
import TowerGame from './games/TowerGame';
import MoneyExchange1 from './games/MoneyExchange1';
import MoneyExchange2 from './games/MoneyExchange2';
import Strategies from './components/Strategies';

// Placeholder components for games (will be implemented later)
const PlaceholderGame = ({ name }) => (
  <div className="text-center" style={{ padding: '4rem' }}>
    <h2 className="text-2xl font-bold mb-4">{name}</h2>
    <p className="text-secondary">Coming Soon...</p>
    <Link to="/" className="btn btn-secondary" style={{ marginTop: '2rem' }}>Back to Dashboard</Link>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          {/* Routes for games will go here */}
          <Route path="/game/balloon" element={<GameLayout title="Balloon Game"><BalloonGame /></GameLayout>} />
          <Route path="/game/tower" element={<GameLayout title="Tower Game"><TowerGame /></GameLayout>} />
          <Route path="/game/money-1" element={<GameLayout title="Money Exchange #1"><MoneyExchange1 /></GameLayout>} />
          <Route path="/game/money-2" element={<GameLayout title="Money Exchange #2"><MoneyExchange2 /></GameLayout>} />
          <Route path="/game/keypress" element={<GameLayout title="Keypress Game"><KeypressGame /></GameLayout>} />
          <Route path="/game/hard-easy" element={<GameLayout title="Hard or Easy Task"><HardEasyGame /></GameLayout>} />
          <Route path="/game/digits" element={<GameLayout title="Digits Memory"><DigitsMemory /></GameLayout>} />
          <Route path="/game/stop" element={<GameLayout title="Stop Game"><StopGame /></GameLayout>} />
          <Route path="/game/arrows" element={<GameLayout title="Arrows Game"><ArrowsGame /></GameLayout>} />
          <Route path="/game/lengths" element={<GameLayout title="Lengths Game"><LengthsGame /></GameLayout>} />
          <Route path="/game/cards" element={<GameLayout title="Cards Game"><CardsGame /></GameLayout>} />
          <Route path="/game/faces" element={<GameLayout title="Faces Game"><FacesGame /></GameLayout>} />
          <Route path="/strategies" element={<GameLayout title="Strategy Guide"><Strategies /></GameLayout>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
