import React, { useState, useEffect } from 'react';
import { Brain, Eye, CheckCircle, XCircle } from 'lucide-react';

const DigitsMemory = () => {
    const [gameState, setGameState] = useState('start'); // start, memorizing, input, feedback, gameover
    const [sequence, setSequence] = useState([]);
    const [input, setInput] = useState('');
    const [level, setLevel] = useState(3); // Starting digits length
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(3); // 3 strikes
    const [showIndex, setShowIndex] = useState(-1); // Index of digit currently being shown
    const [feedback, setFeedback] = useState(null); // 'correct' or 'incorrect'

    useEffect(() => {
        if (gameState === 'memorizing') {
            let currentIndex = 0;
            setShowIndex(0);

            const interval = setInterval(() => {
                currentIndex++;
                if (currentIndex >= sequence.length) {
                    clearInterval(interval);
                    setShowIndex(-1);
                    setTimeout(() => setGameState('input'), 500);
                } else {
                    setShowIndex(currentIndex);
                }
            }, 1000); // 1 second per digit

            return () => clearInterval(interval);
        }
    }, [gameState, sequence]);

    const startGame = () => {
        setLives(3);
        setScore(0);
        setLevel(3);
        startRound(3);
    };

    const startRound = (length) => {
        const newSequence = Array.from({ length }, () => Math.floor(Math.random() * 10));
        setSequence(newSequence);
        setInput('');
        setGameState('memorizing');
        setFeedback(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const isCorrect = input === sequence.join('');

        if (isCorrect) {
            setScore(s => s + level * 10);
            setFeedback('correct');
            setTimeout(() => {
                // Increase digits by 1
                setLevel(l => l + 1);
                startRound(level + 1);
            }, 1500);
        } else {
            setLives(l => l - 1);
            setFeedback('incorrect');
            if (lives - 1 <= 0) {
                setTimeout(() => setGameState('gameover'), 1500);
            } else {
                setTimeout(() => {
                    // Decrease digits by 1 (min 3)
                    const newLevel = Math.max(3, level - 1);
                    setLevel(newLevel);
                    startRound(newLevel);
                }, 1500);
            }
        }
        setGameState('feedback');
    };

    if (gameState === 'gameover') {
        return (
            <div className="text-center card" style={{ maxWidth: '500px', margin: '0 auto', padding: '3rem' }}>
                <Brain size={64} className="text-accent-primary mb-4" style={{ margin: '0 auto' }} />
                <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
                <p className="text-xl mb-2">Max Digits: <span className="font-bold text-primary">{level}</span></p>
                <p className="text-xl mb-6">Score: <span className="font-bold text-success">{score}</span></p>
                <button onClick={startGame} className="btn btn-primary">Play Again</button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <div className="flex justify-between items-center mb-8">
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Lives</span>
                    <div className="text-xl font-bold text-danger">{'❤️'.repeat(lives)}</div>
                </div>
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Digits</span>
                    <div className="text-xl font-bold">{level}</div>
                </div>
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Score</span>
                    <div className="text-xl font-bold text-success">{score}</div>
                </div>
            </div>

            <div className="card" style={{ padding: '3rem', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {gameState === 'start' && (
                    <div>
                        <Brain size={64} className="text-secondary mb-4" style={{ margin: '0 auto' }} />
                        <h2 className="text-2xl font-bold mb-4">Digits Memory</h2>
                        <p className="text-secondary mb-8">Memorize the sequence of numbers shown, then type them back.</p>
                        <button onClick={startGame} className="btn btn-primary text-xl">Start Game</button>
                    </div>
                )}

                {gameState === 'memorizing' && (
                    <div>
                        <div className="text-secondary mb-4">Memorize...</div>
                        <div className="text-6xl font-bold text-primary animate-pulse">
                            {showIndex !== -1 ? sequence[showIndex] : ''}
                        </div>
                    </div>
                )}

                {gameState === 'input' && (
                    <form onSubmit={handleSubmit}>
                        <div className="text-secondary mb-4">Recall the sequence</div>
                        <input
                            type="number"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="text-center text-3xl font-bold bg-slate-900 border border-slate-700 rounded p-4 mb-4 w-full text-white focus:border-primary outline-none"
                            autoFocus
                            placeholder="Type numbers..."
                        />
                        <button type="submit" className="btn btn-primary w-full">Submit</button>
                    </form>
                )}

                {gameState === 'feedback' && (
                    <div>
                        {feedback === 'correct' ? (
                            <div className="text-success">
                                <CheckCircle size={64} style={{ margin: '0 auto 1rem' }} />
                                <h3 className="text-2xl font-bold">Correct!</h3>
                            </div>
                        ) : (
                            <div className="text-danger">
                                <XCircle size={64} style={{ margin: '0 auto 1rem' }} />
                                <h3 className="text-2xl font-bold">Incorrect</h3>
                                <p className="text-secondary mt-2">The sequence was: {sequence.join('')}</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DigitsMemory;
