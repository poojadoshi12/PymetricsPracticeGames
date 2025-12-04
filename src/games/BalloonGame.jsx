import React, { useState, useEffect } from 'react';
import { Trophy, Wind, AlertCircle } from 'lucide-react';

const TOTAL_ROUNDS = 39;
const BASE_REWARD = 0.05;

const BalloonGame = () => {
    const [round, setRound] = useState(1);
    const [totalMoney, setTotalMoney] = useState(0);
    const [currentMoney, setCurrentMoney] = useState(0);
    const [balloonSize, setBalloonSize] = useState(100);
    const [balloonColor, setBalloonColor] = useState('blue');
    const [isPopped, setIsPopped] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [popThreshold, setPopThreshold] = useState(0);
    const [pumps, setPumps] = useState(0);

    // Initialize new round
    useEffect(() => {
        if (round <= TOTAL_ROUNDS) {
            resetRound();
        } else {
            setGameOver(true);
        }
    }, [round]);

    const resetRound = () => {
        setCurrentMoney(0);
        setBalloonSize(100);
        setIsPopped(false);
        setPumps(0);
        // Color patterns based on CaseBasix guide nuances
        // Blue: Stable, pops late (Low Risk)
        // Yellow: Volatile, pops early (High Risk)
        // Red: Random (Variable Risk)

        const colors = ['blue', 'yellow', 'red'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        let limit;
        if (color === 'blue') {
            limit = Math.floor(Math.random() * 5) + 15; // Pops at 15-20
        } else if (color === 'yellow') {
            limit = Math.floor(Math.random() * 5) + 3; // Pops at 3-8
        } else {
            limit = Math.floor(Math.random() * 15) + 5; // Pops at 5-20
        }

        setPopThreshold(limit);
        // Store color for rendering
        setBalloonColor(color);
    };

    const handlePump = () => {
        if (isPopped || gameOver) return;

        const newPumps = pumps + 1;

        if (newPumps >= popThreshold) {
            // POP!
            setIsPopped(true);
            setCurrentMoney(0);
            setTimeout(() => {
                setRound(r => r + 1);
            }, 1500);
        } else {
            // Grow
            setPumps(newPumps);
            setCurrentMoney(m => m + BASE_REWARD);
            setBalloonSize(s => s + 10);
        }
    };

    const handleCollect = () => {
        if (isPopped || gameOver) return;

        setTotalMoney(m => m + currentMoney);
        setRound(r => r + 1);
    };

    if (gameOver) {
        return (
            <div className="text-center" style={{ maxWidth: '500px', margin: '0 auto' }}>
                <div className="card">
                    <Trophy size={64} color="var(--warning)" style={{ margin: '0 auto 1rem' }} />
                    <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
                    <p className="text-xl mb-6">Total Earned: <span className="font-bold text-success">${totalMoney.toFixed(2)}</span></p>
                    <button onClick={() => window.location.reload()} className="btn btn-primary">Play Again</button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="flex justify-between items-center mb-8">
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Round</span>
                    <div className="text-xl font-bold">{round} / {TOTAL_ROUNDS}</div>
                </div>
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Total Money</span>
                    <div className="text-xl font-bold text-success">${totalMoney.toFixed(2)}</div>
                </div>
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Current</span>
                    <div className="text-xl font-bold text-warning">${currentMoney.toFixed(2)}</div>
                </div>
            </div>

            <div style={{
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                marginBottom: '2rem'
            }}>
                {isPopped ? (
                    <div className="text-center animate-bounce">
                        <AlertCircle size={100} color="var(--danger)" />
                        <p className="text-danger font-bold mt-4">POPPED!</p>
                    </div>
                ) : (
                    <div
                        style={{
                            width: `${balloonSize}px`,
                            height: `${balloonSize}px`,
                            backgroundColor: balloonColor === 'blue' ? '#3b82f6' : balloonColor === 'yellow' ? '#eab308' : '#ef4444',
                            borderRadius: '50%',
                            transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            boxShadow: `0 0 ${20 + pumps * 2}px rgba(0,0,0,0.3) inset, 0 10px 20px rgba(0,0,0,0.2)`
                        }}
                    />
                )}
            </div>

            <div className="flex justify-center gap-4">
                <button
                    onClick={handlePump}
                    disabled={isPopped}
                    className="btn btn-primary"
                    style={{ minWidth: '150px', fontSize: '1.2rem' }}
                >
                    <Wind size={24} style={{ marginRight: '0.5rem' }} />
                    PUMP
                </button>
                <button
                    onClick={handleCollect}
                    disabled={isPopped || currentMoney === 0}
                    className="btn btn-secondary"
                    style={{ minWidth: '150px', fontSize: '1.2rem', backgroundColor: 'var(--success)', color: 'white' }}
                >
                    COLLECT
                </button>
            </div>

            <div className="text-center mt-8 text-secondary">
                <p className="mb-2">Pump the balloon to earn money. Collect before it pops!</p>
                <p className="text-sm text-accent-primary">Tip: Different colors may have different popping patterns. Learn them!</p>
            </div>
        </div>
    );
};

export default BalloonGame;
