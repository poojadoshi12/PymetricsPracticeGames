import React, { useState, useEffect, useRef } from 'react';
import { Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const TOTAL_ROUNDS = 20;

const StopGame = () => {
    const [gameState, setGameState] = useState('start'); // start, waiting, stimulus, feedback, finished
    const [round, setRound] = useState(0);
    const [score, setScore] = useState(0);
    const [stimulus, setStimulus] = useState(null); // 'red' or 'green'
    const [startTime, setStartTime] = useState(0);
    const [reactionTime, setReactionTime] = useState(null);
    const [feedback, setFeedback] = useState(null);

    const timeoutRef = useRef(null);

    useEffect(() => {
        if (gameState === 'waiting') {
            const delay = Math.random() * 2000 + 1000; // 1-3 seconds
            timeoutRef.current = setTimeout(() => {
                showStimulus();
            }, delay);
            return () => clearTimeout(timeoutRef.current);
        }
    }, [gameState]);

    const startGame = () => {
        setScore(0);
        setRound(0);
        nextRound();
    };

    const nextRound = () => {
        if (round >= TOTAL_ROUNDS) {
            setGameState('finished');
            return;
        }
        setRound(r => r + 1);
        setGameState('waiting');
        setFeedback(null);
        setReactionTime(null);
    };

    const showStimulus = () => {
        const isRed = Math.random() > 0.3; // 70% chance of Red (Action)
        setStimulus(isRed ? 'red' : 'green');
        setStartTime(Date.now());
        setGameState('stimulus');

        // Auto-fail/pass if no action taken within 2 seconds
        timeoutRef.current = setTimeout(() => {
            if (isRed) {
                handleAction(false); // Missed it
            } else {
                handleAction(true); // Correctly did nothing
            }
        }, 1500);
    };

    const handleAction = (isTimeout = false) => {
        clearTimeout(timeoutRef.current);
        const endTime = Date.now();
        const rt = endTime - startTime;

        let correct = false;
        let msg = '';

        if (gameState !== 'stimulus') return; // Prevent double clicks

        if (isTimeout) {
            // Timeout happened (user did nothing)
            if (stimulus === 'green') {
                correct = true;
                msg = 'Good hold!';
            } else {
                correct = false;
                msg = 'Missed it!';
            }
        } else {
            // User clicked
            if (stimulus === 'red') {
                correct = true;
                setReactionTime(rt);
                msg = `${rt}ms`;
            } else {
                correct = false;
                msg = 'Oops! Green means stop.';
            }
        }

        if (correct) setScore(s => s + 1);
        setFeedback({ correct, msg });
        setGameState('feedback');

        setTimeout(() => {
            nextRound();
        }, 1000);
    };

    const handleInput = () => {
        if (gameState === 'stimulus') {
            handleAction(false);
        } else if (gameState === 'waiting') {
            // False start
            clearTimeout(timeoutRef.current);
            setFeedback({ correct: false, msg: 'Too early!' });
            setGameState('feedback');
            setTimeout(nextRound, 1000);
        }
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

            <div
                className="card"
                style={{ padding: '3rem', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', cursor: 'pointer' }}
                onMouseDown={handleInput}
            >
                {gameState === 'start' && (
                    <div onMouseDown={(e) => e.stopPropagation()}>
                        <Clock size={64} className="text-secondary mb-4" style={{ margin: '0 auto' }} />
                        <h2 className="text-2xl font-bold mb-4">Stop Game</h2>
                        <p className="text-secondary mb-8">
                            Press SPACE or CLICK when you see <span className="text-danger font-bold">RED</span>.
                            <br />
                            Do NOTHING when you see <span className="text-success font-bold">GREEN</span>.
                        </p>
                        <button onClick={startGame} className="btn btn-primary text-xl">Start Game</button>
                    </div>
                )}

                {gameState === 'waiting' && (
                    <div className="text-secondary text-xl animate-pulse">Wait for it...</div>
                )}

                {gameState === 'stimulus' && (
                    <div
                        style={{
                            width: '200px',
                            height: '200px',
                            borderRadius: '50%',
                            backgroundColor: stimulus === 'red' ? 'var(--danger)' : 'var(--success)',
                            margin: '0 auto',
                            boxShadow: `0 0 50px ${stimulus === 'red' ? 'var(--danger)' : 'var(--success)'}`
                        }}
                    />
                )}

                {gameState === 'feedback' && (
                    <div>
                        {feedback.correct ? (
                            <div className="text-success">
                                <CheckCircle size={64} style={{ margin: '0 auto 1rem' }} />
                                <h3 className="text-2xl font-bold">{feedback.msg}</h3>
                            </div>
                        ) : (
                            <div className="text-danger">
                                <XCircle size={64} style={{ margin: '0 auto 1rem' }} />
                                <h3 className="text-2xl font-bold">{feedback.msg}</h3>
                            </div>
                        )}
                    </div>
                )}

                {gameState === 'finished' && (
                    <div onMouseDown={(e) => e.stopPropagation()}>
                        <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
                        <p className="text-xl mb-6">Final Score: <span className="font-bold text-success">{score} / {TOTAL_ROUNDS}</span></p>
                        <button onClick={startGame} className="btn btn-primary">Play Again</button>
                    </div>
                )}
            </div>

            {gameState !== 'start' && gameState !== 'finished' && (
                <p className="text-secondary mt-4">Press Spacebar or Click</p>
            )}
        </div>
    );
};

export default StopGame;
