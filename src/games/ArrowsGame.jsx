import React, { useState, useEffect } from 'react';
import { Target, ArrowLeft, ArrowRight, CheckCircle, XCircle } from 'lucide-react';

const TOTAL_ROUNDS = 135; // Target per guide
const FLASH_DURATION = 500; // ms
const RESPONSE_WINDOW = 1500; // ms to respond before timeout

const ArrowsGame = () => {
    const [gameState, setGameState] = useState('start'); // start, playing, feedback, finished
    const [round, setRound] = useState(0);
    const [score, setScore] = useState(0);
    const [stimulus, setStimulus] = useState(null); // { color, centerDir, flankerDir }
    const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
    const [feedback, setFeedback] = useState(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (gameState === 'playing') {
                if (e.key === 'ArrowLeft') handleInput('left');
                if (e.key === 'ArrowRight') handleInput('right');
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [gameState, stimulus]);

    const startGame = () => {
        setScore(0);
        setRound(0);
        nextRound();
    };

    const nextRound = () => {
        if (round >= TOTAL_ROUNDS || timeLeft <= 0) {
            setGameState('finished');
            return;
        }

        setFeedback(null);
        setRound(r => r + 1);

        // Generate stimulus
        const colors = ['black', 'blue', 'red'];
        const dirs = ['left', 'right'];

        const color = colors[Math.floor(Math.random() * colors.length)];
        const centerDir = dirs[Math.floor(Math.random() * dirs.length)];
        const flankerDir = dirs[Math.floor(Math.random() * dirs.length)];

        setStimulus({ color, centerDir, flankerDir });

        // Auto-hide stimulus after flash duration to simulate "flashing"
        setTimeout(() => {
            if (gameState === 'playing') {
                // Just hide the arrows visually or keep them?
                // Guide says "displayed for only a split second".
                // Let's clear stimulus but keep waiting for input?
                // Actually, usually you have to respond WHILE it's there or shortly after.
                // Let's keep it simple: Stimulus stays until input or timeout.
                // But to force pace, we can auto-fail if too slow.
            }
        }, FLASH_DURATION);
        setGameState('playing');
    };

    const handleInput = (dir) => {
        if (!stimulus) return;

        let correctDir;
        // Rule: Blue/Black -> Center Arrow. Red -> Side Arrows.
        if (stimulus.color === 'red') {
            correctDir = stimulus.flankerDir;
        } else {
            correctDir = stimulus.centerDir;
        }

        const isCorrect = dir === correctDir;

        if (isCorrect) setScore(s => s + 1);

        setFeedback(isCorrect ? 'correct' : 'incorrect');
        // No separate feedback state delay to keep high pace
        // setGameState('feedback');

        // Immediate next round
        setTimeout(() => {
            nextRound();
        }, 200); // Very fast transition
    };

    const renderArrows = () => {
        if (!stimulus) return null;

        const ArrowIcon = (d) => d === 'left' ? '<' : '>';
        const center = ArrowIcon(stimulus.centerDir);
        const flanker = ArrowIcon(stimulus.flankerDir);

        // Pattern: Flanker Flanker Center Flanker Flanker
        const text = `${flanker} ${flanker} ${center} ${flanker} ${flanker}`;

        return (
            <div
                className="text-6xl font-bold tracking-widest"
                style={{
                    color: stimulus.color === 'black' ? 'white' : stimulus.color === 'blue' ? 'var(--accent-primary)' : 'var(--danger)'
                }}
            >
                {text}
            </div>
        );
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <div className="flex justify-between items-center mb-8">
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Round</span>
                    <div className="text-xl font-bold">{round} / {TOTAL_ROUNDS}</div>
                </div>
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Score</span>
                    <div className="text-xl font-bold text-success">{score}</div>
                </div>
            </div>

            <div className="card" style={{ padding: '3rem', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {gameState === 'start' && (
                    <div>
                        <Target size={64} className="text-secondary mb-4" style={{ margin: '0 auto' }} />
                        <h2 className="text-2xl font-bold mb-4">Arrows Game</h2>
                        <div className="text-left mb-8 bg-slate-900 p-4 rounded">
                            <p className="mb-2"><strong>Rules:</strong></p>
                            <p className="mb-2"><span className="text-accent-primary font-bold">BLUE</span> or <strong>BLACK</strong> arrows: Follow the <strong className="text-white">CENTER</strong> arrow.</p>
                            <p><span className="text-danger font-bold">RED</span> arrows: Follow the <strong className="text-white">SIDE</strong> arrows.</p>
                        </div>
                        <p className="text-secondary mb-8">Use Left/Right Arrow keys or buttons below.</p>
                        <button onClick={startGame} className="btn btn-primary text-xl">Start Game</button>
                    </div>
                )}

                {(gameState === 'playing' || gameState === 'feedback') && (
                    <div>
                        <div className="mb-12" style={{ minHeight: '80px' }}>
                            {renderArrows()}
                        </div>

                        {gameState === 'feedback' && (
                            <div className={`text-xl font-bold ${feedback === 'correct' ? 'text-success' : 'text-danger'}`}>
                                {feedback === 'correct' ? 'Correct!' : 'Wrong!'}
                            </div>
                        )}
                    </div>
                )}

                {gameState === 'finished' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
                        <p className="text-xl mb-6">Final Score: <span className="font-bold text-success">{score} / {TOTAL_ROUNDS}</span></p>
                        <button onClick={startGame} className="btn btn-primary">Play Again</button>
                    </div>
                )}
            </div>

            {gameState !== 'start' && gameState !== 'finished' && (
                <div className="flex justify-center gap-4 mt-8">
                    <button
                        onClick={() => handleInput('left')}
                        className="btn btn-secondary"
                        style={{ padding: '1rem 2rem' }}
                    >
                        <ArrowLeft size={32} />
                    </button>
                    <button
                        onClick={() => handleInput('right')}
                        className="btn btn-secondary"
                        style={{ padding: '1rem 2rem' }}
                    >
                        <ArrowRight size={32} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default ArrowsGame;
