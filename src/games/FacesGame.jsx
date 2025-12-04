import React, { useState, useEffect } from 'react';
import { Smile, Frown, Meh, AlertCircle } from 'lucide-react';

const FacesGame = () => {
    const [gameState, setGameState] = useState('start'); // start, playing, feedback, finished
    const [round, setRound] = useState(0);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    const [currentScenario, setCurrentScenario] = useState(null);

    // Mock data with stories for some
    const scenarios = [
        { emotion: 'Happy', story: "Jane just got a promotion at work she's been working towards for years.", hasStory: true },
        { emotion: 'Sad', story: null, hasStory: false },
        { emotion: 'Angry', story: "Mark's car was scratched in the parking lot and the driver didn't leave a note.", hasStory: true },
        { emotion: 'Fear', story: null, hasStory: false },
        { emotion: 'Surprise', story: null, hasStory: false },
        { emotion: 'Disgust', story: "Sarah opened the fridge and found milk that expired three weeks ago.", hasStory: true },
        { emotion: 'Neutral', story: null, hasStory: false },
        { emotion: 'Happy', story: null, hasStory: false },
        { emotion: 'Sad', story: "Tom's dog ran away this morning.", hasStory: true },
        { emotion: 'Angry', story: null, hasStory: false },
    ];

    const emotionEmojis = [
        { name: 'Happy', emoji: '😊' },
        { name: 'Sad', emoji: '😢' },
        { name: 'Angry', emoji: '😠' },
        { name: 'Fear', emoji: '😨' },
        { name: 'Surprise', emoji: '😲' },
        { name: 'Disgust', emoji: '🤢' },
        { name: 'Neutral', emoji: '😐' },
    ];

    const getEmoji = (emotionName) => {
        const emotion = emotionEmojis.find(e => e.name === emotionName);
        return emotion ? emotion.emoji : '❓';
    };

    const startGame = () => {
        setScore(0);
        setRound(0);
        startRound();
    };

    const startRound = () => {
        if (round >= scenarios.length) {
            setGameState('finished');
            return;
        }

        const scenario = scenarios[round];
        setCurrentScenario(scenario);
        // 30s for story, 7s for no story
        setTimeLeft(scenario.hasStory ? 30 : 7);
        setGameState('playing');
    };

    useEffect(() => {
        let timer;
        if (gameState === 'playing') {
            timer = setInterval(() => {
                setTimeLeft(t => {
                    if (t <= 1) { // Use t <= 1 to ensure 0 is displayed before timeout
                        clearInterval(timer);
                        handleAnswer(null); // Timeout
                        return 0;
                    }
                    return t - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [gameState, round]); // Add round to dependencies to reset timer on new round

    const handleAnswer = (selectedEmotion) => {
        // If timeout (selectedEmotion is null), it's wrong
        const isCorrect = selectedEmotion === currentScenario.emotion;
        if (isCorrect) setScore(s => s + 1);

        setRound(r => r + 1);
        // Immediate next round or brief feedback? Guide implies speed.
        // Let's do brief feedback
        setTimeout(startRound, 500);
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <div className="flex justify-between items-center mb-8">
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Round</span>
                    <div className="text-xl font-bold">{round} / {scenarios.length}</div>
                </div>
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Score</span>
                    <div className="text-xl font-bold text-success">{score}</div>
                </div>
            </div>

            <div className="card" style={{ padding: '3rem', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {gameState === 'start' && (
                    <div>
                        <Smile size={64} className="text-secondary mb-4" style={{ margin: '0 auto' }} />
                        <h2 className="text-2xl font-bold mb-4">Faces Game</h2>
                        <p className="text-secondary mb-8">Identify the emotion shown on the face.</p>
                        <button onClick={startGame} className="btn btn-primary text-xl">Start Game</button>
                    </div>
                )}

                {gameState === 'finished' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
                        <p className="text-xl mb-6">Final Score: <span className="font-bold text-success">{score} / {scenarios.length}</span></p>
                        <button onClick={startGame} className="btn btn-primary">Play Again</button>
                    </div>
                )}
            </div>

            {gameState === 'playing' && currentScenario && (
                <div className="w-full max-w-2xl">
                    <div className="flex justify-between items-center mb-4">
                        <div className="text-secondary">Round {round + 1}/{scenarios.length}</div>
                        <div className={`text-xl font-bold ${timeLeft < 5 ? 'text-danger' : 'text-success'}`}>
                            {timeLeft}s
                        </div>
                    </div>

                    <div className="card mb-8" style={{ padding: '2rem', minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        {currentScenario.hasStory && (
                            <p className="text-xl mb-6 text-center italic">"{currentScenario.story}"</p>
                        )}

                        <div className="text-6xl mb-4">
                            {/* Placeholder for face image - using emoji for now */}
                            {getEmoji(currentScenario.emotion)}
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        {emotionEmojis.map(e => (
                            <button
                                key={e.name}
                                onClick={() => handleAnswer(e.name)}
                                className="btn btn-secondary"
                                style={{ padding: '1rem' }}
                            >
                                {e.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FacesGame;
