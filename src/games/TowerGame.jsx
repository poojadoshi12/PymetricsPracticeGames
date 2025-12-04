import React, { useState, useEffect } from 'react';
import { Layers, RotateCcw, CheckCircle } from 'lucide-react';

const TowerGame = () => {
  const [disks, setDisks] = useState(5); // Standard is 5 disks
  const [towers, setTowers] = useState([[], [], []]);
  const [targetTowers, setTargetTowers] = useState([[], [], []]); // Target configuration
  const [selectedTower, setSelectedTower] = useState(null);
  const [moves, setMoves] = useState(0);
  const [minMoves, setMinMoves] = useState(0);
  const [gameState, setGameState] = useState('start'); // start, playing, won, lost
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes

  useEffect(() => {
    // Calculate min moves: 2^n - 1
    setMinMoves(Math.pow(2, disks) - 1);
    resetGame();
  }, [disks]);

  useEffect(() => {
    if (gameState === 'playing') {
      const timer = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 0) {
            clearInterval(timer);
            setGameState('lost');
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState]);

  const resetGame = () => {
    // Initialize Tower 1 with disks
    const initialTower = Array.from({ length: disks }, (_, i) => disks - i); // [5, 4, 3, 2, 1]
    setTowers([initialTower, [], []]);

    // Randomize target (for practice, let's keep it simple: Target is Tower 3)
    setTargetTowers([[], [], initialTower]);

    setSelectedTower(null);
    setMoves(0);
    setTimeLeft(120);
    setGameState('start');
  };

  const handleTowerClick = (towerIndex) => {
    if (gameState === 'won' || gameState === 'lost') return;
    if (gameState === 'start') setGameState('playing');

    if (selectedTower === null) {
      // Select source tower
      if (towers[towerIndex].length > 0) {
        setSelectedTower(towerIndex);
      }
    } else {
      // Move to target tower
      if (selectedTower === towerIndex) {
        // Deselect
        setSelectedTower(null);
      } else {
        // Attempt move
        const sourceTower = [...towers[selectedTower]];
        const targetTower = [...towers[towerIndex]];

        const diskToMove = sourceTower[sourceTower.length - 1];
        const topTargetDisk = targetTower[targetTower.length - 1];

        if (targetTower.length === 0 || diskToMove < topTargetDisk) {
          // Valid move
          sourceTower.pop();
          targetTower.push(diskToMove);

          const newTowers = [...towers];
          newTowers[selectedTower] = sourceTower;
          newTowers[towerIndex] = targetTower;

          setTowers(newTowers);
          setMoves(m => m + 1);
          setSelectedTower(null);

          checkWin(newTowers);
        } else {
          // Invalid move
          setSelectedTower(null);
        }
      }
    }
  };

  const checkWin = (currentTowers) => {
    // Win if all disks are on Tower 3 (index 2)
    if (currentTowers[2].length === disks) {
      setGameState('won');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <div className="flex justify-between items-center mb-8">
        <div className="card" style={{ padding: '0.5rem 1rem' }}>
          <span className="text-secondary">Moves</span>
          <div className="text-xl font-bold">{moves}</div>
        </div>
        <div className="card" style={{ padding: '0.5rem 1rem' }}>
          <span className="text-secondary">Target</span>
          <div className="text-xl font-bold">{minMoves}</div>
        </div>
        <div className="card" style={{ padding: '0.5rem 1rem' }}>
          <span className="text-secondary">Time</span>
          <div className={`text-xl font-bold ${timeLeft < 30 ? 'text-danger' : ''}`}>
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </div>
        </div>
        <div className="card" style={{ padding: '0.5rem 1rem' }}>
          <span className="text-secondary">Disks: {disks}</span>
        </div>
      </div>

      <div className="card" style={{ padding: '3rem', minHeight: '400px', position: 'relative' }}>
        <h2 className="text-2xl font-bold mb-8">Tower Game</h2>

        <div className="flex justify-around items-end" style={{ height: '300px' }}>
          {towers.map((tower, towerIndex) => (
            <div
              key={towerIndex}
              onClick={() => handleTowerClick(towerIndex)}
              style={{
                width: '150px',
                height: '100%',
                position: 'relative',
                cursor: 'pointer',
                borderBottom: '4px solid #475569',
                display: 'flex',
                flexDirection: 'column-reverse',
                alignItems: 'center',
                paddingBottom: '0'
              }}
            >
              {/* Pole */}
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '6px',
                height: '200px',
                backgroundColor: '#475569',
                zIndex: 0
              }}></div>

              {/* Disks */}
              {tower.map((diskSize, diskIndex) => {
                const isSelected = selectedTower === towerIndex && diskIndex === tower.length - 1;
                return (
                  <div
                    key={diskIndex}
                    style={{
                      width: `${40 + diskSize * 20}px`,
                      height: '24px',
                      backgroundColor: `hsl(${200 + diskSize * 30}, 70%, 50%)`,
                      borderRadius: '4px',
                      marginBottom: isSelected ? '20px' : '2px', // Lift effect
                      zIndex: 1,
                      transition: 'all 0.2s ease',
                      boxShadow: isSelected ? '0 0 10px var(--accent-primary)' : 'none',
                      border: isSelected ? '2px solid white' : 'none'
                    }}
                  />
                );
              })}

              {/* Hover/Selection Indicator */}
              <div style={{
                position: 'absolute',
                bottom: '-30px',
                color: selectedTower === towerIndex ? 'var(--accent-primary)' : 'transparent',
                transition: 'color 0.2s'
              }}>
                <Layers size={24} />
              </div>
            </div>
          ))}
        </div>

        {gameState === 'won' && (
          <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center rounded-lg animate-fade-in">
            <CheckCircle size={64} className="text-success mb-4" />
            <h2 className="text-3xl font-bold mb-2">Solved!</h2>
            <p className="text-xl mb-6">Moves: <span className="text-success">{moves}</span> (Min: {minMoves})</p>
            <button onClick={resetGame} className="btn btn-primary">Play Again</button>
          </div>
        )}
        {gameState === 'lost' && (
          <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center rounded-lg animate-fade-in">
            <h2 className="text-3xl font-bold mb-2 text-danger">Time's Up!</h2>
            <p className="text-xl mb-6">You ran out of time.</p>
            <button onClick={resetGame} className="btn btn-primary">Try Again</button>
          </div>
        )}
      </div>

      <div className="mt-8 text-secondary">
        <p>Match the target configuration (Move all disks to the rightmost tower).</p>
        <p>You have 2 minutes.</p>
      </div>

      <button onClick={resetGame} className="btn btn-secondary mt-4">
        <RotateCcw size={16} style={{ marginRight: '0.5rem' }} /> Reset
      </button>
    </div>
  );
};

export default TowerGame;
