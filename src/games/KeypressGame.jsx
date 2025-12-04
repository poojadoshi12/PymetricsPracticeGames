import React, { useState, useEffect, useRef } from 'react';
import { Zap, Timer, Keyboard } from 'lucide-react';

const GAME_DURATION = 20; // seconds

const KeypressGame = () => {
    const [gameState, setGameState] = useState('idle'); // idle, countdown, playing, finished
    const [count, setCount] = useState(0);
    const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
    const [countdown, setCountdown] = useState(3);

    const timerRef = useRef(null);

    useEffect(() => {
        if (gameState === 'countdown') {
            const interval = setInterval(() => {
                setCountdown(c => {
                    if (c <= 1) {
                        clearInterval(interval);
                        setGameState('playing');
                        return 0;
                    }
                    return c - 1;
                });
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [gameState]);

    useEffect(() => {
        if (gameState === 'playing') {
            timerRef.current = setInterval(() => {
                setTimeLeft(t => {
                    if (t <= 1) {
                        clearInterval(timerRef.current);
                        setGameState('finished');
                        return 0;
                    }
                    return t - 1;
                });
            }, 1000);
            return () => clearInterval(timerRef.current);
        }
    }, [gameState]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (gameState === 'playing' && e.code === 'Space') {
                setCount(c => c + 1);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [gameState]);

    const startGame = () => {
        setCount(0);
        setTimeLeft(GAME_DURATION);
        setCountdown(3);
        setGameState('countdown');
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">Keypress Game</h2>
                <p className="text-secondary">Press the <span className="font-bold text-primary">SPACEBAR</span> as fast as you can!</p>
            </div>

            <div className="card mb-8" style={{ padding: '3rem' }}>
                {gameState === 'idle' && (
                    <div>
                        <Keyboard size={64} className="text-secondary mb-4" style={{ margin: '0 auto' }} />
                        <button onClick={startGame} className="btn btn-primary text-xl">
                            Start Game
                        </button>
                    </div>
                )}

                {gameState === 'countdown' && (
                    <div className="text-3xl font-bold animate-pulse">
                        Starting in {countdown}...
                    </div>
                )}

                {gameState === 'playing' && (
                    <div>
                        <div className="flex justify-between mb-8">
                            <div className="text-center">
                                <div className="text-secondary mb-1 flex items-center gap-2 justify-center">
                                    <Timer size={16} /> Time
                                </div>
                                <div className="text-3xl font-bold">{timeLeft}s</div>
                            </div>
                            <div className="text-center">
                                <div className="text-secondary mb-1 flex items-center gap-2 justify-center">
                                    <Zap size={16} /> Score
                                </div>
                                <div className="text-3xl font-bold text-accent-primary">{count}</div>
                            </div>
                        </div>

                        <div
                            className="btn btn-primary"
                            style={{
                                width: '200px',
                                height: '200px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto',
                                fontSize: '1.5rem',
                                cursor: 'pointer'
                            }}
                            onClick={() => setCount(c => c + 1)} // Allow clicking too for mobile/mouse users
                        >
                            TAP SPACE
                        </div>
                    </div>
                )}

                {gameState === 'finished' && (
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Time's Up!</h3>
                        <div className="text-4xl font-bold text-accent-primary mb-2">{count}</div>
                        <p className="text-secondary mb-8">Keypresses</p>
                        <button onClick={startGame} className="btn btn-secondary">
                            Try Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default KeypressGame;
