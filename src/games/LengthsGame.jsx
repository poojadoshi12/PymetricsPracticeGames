import React, { useState, useEffect } from 'react';
import { Eye, CheckCircle, XCircle } from 'lucide-react';

const TOTAL_ROUNDS = 20;

const LengthsGame = () => {
    const [gameState, setGameState] = useState('start'); // start, playing, feedback, finished
    const [round, setRound] = useState(0);
    const [score, setScore] = useState(0);
    const [mouthLength, setMouthLength] = useState(0); // 0 (short) to 1 (long)
    const [correctAnswer, setCorrectAnswer] = useState(''); // 'short' or 'long'
    const [feedback, setFeedback] = useState(null);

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

        // Generate mouth length
        // Short: 40-55px
        // Long: 65-80px
        // Ambiguous zone avoided for clarity in this practice app
        const isLong = Math.random() > 0.5;
        const length = isLong
            ? Math.floor(Math.random() * 15) + 65
            : Math.floor(Math.random() * 15) + 40;

        setMouthLength(length);
        setCorrectAnswer(isLong ? 'long' : 'short');
        setRound(r => r + 1);
        setGameState('playing');
        setFeedback(null);
    };

    const handleGuess = (guess) => {
        const isCorrect = guess === correctAnswer;

        if (isCorrect) setScore(s => s + 1);

        setFeedback(isCorrect ? 'correct' : 'incorrect');
        setGameState('feedback');

        setTimeout(() => {
            nextRound();
        }, 800);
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
                        <Eye size={64} className="text-secondary mb-4" style={{ margin: '0 auto' }} />
                        <h2 className="text-2xl font-bold mb-4">Lengths Game</h2>
                        <p className="text-secondary mb-8">Determine if the mouth on the face is <strong className="text-white">SHORT</strong> or <strong className="text-white">LONG</strong>.</p>
                        <button onClick={startGame} className="btn btn-primary text-xl">Start Game</button>
                    </div>
                )}

                {(gameState === 'playing' || gameState === 'feedback') && (
                    <div>
                        <div className="mb-12 flex justify-center">
                            <div style={{
                                width: '150px',
                                height: '150px',
                                borderRadius: '50%',
                                backgroundColor: '#fbbf24', // Yellow face
                                position: 'relative',
                                boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                            }}>
                                {/* Eyes */}
                                <div style={{ position: 'absolute', top: '40px', left: '35px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#000' }}></div>
                                <div style={{ position: 'absolute', top: '40px', right: '35px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#000' }}></div>

                                {/* Mouth */}
                                <div style={{
                                    position: 'absolute',
                                    bottom: '40px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: `${mouthLength}px`,
                                    height: '10px',
                                    borderRadius: '10px',
                                    backgroundColor: '#000'
                                }}></div>
                            </div>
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
                        onClick={() => handleGuess('short')}
                        className="btn btn-secondary"
                        style={{ padding: '1rem 2rem', minWidth: '120px' }}
                    >
                        SHORT
                    </button>
                    <button
                        onClick={() => handleGuess('long')}
                        className="btn btn-secondary"
                        style={{ padding: '1rem 2rem', minWidth: '120px' }}
                    >
                        LONG
                    </button>
                </div>
            )}
        </div>
    );
};

export default LengthsGame;
