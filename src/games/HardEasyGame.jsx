import React, { useState, useEffect } from 'react';
import { Dumbbell, DollarSign, AlertCircle } from 'lucide-react';

const TOTAL_ROUNDS = 10;

const HardEasyGame = () => {
    const [round, setRound] = useState(1);
    const [totalMoney, setTotalMoney] = useState(0);
    const [gameState, setGameState] = useState('choice'); // choice, playing, result, finished
    const [choice, setChoice] = useState(null); // 'easy' or 'hard'
    const [taps, setTaps] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    const [message, setMessage] = useState('');

    // Constants
    const EASY_TARGET = 5;
    const EASY_TIME = 3;
    const EASY_REWARD = 1.00;
    const EASY_PROB = 0.9;

    const HARD_TARGET = 30;
    const HARD_TIME = 12;
    const HARD_REWARD = 3.50;
    const HARD_PROB = 0.5;

    useEffect(() => {
        let interval;
        if (gameState === 'playing') {
            interval = setInterval(() => {
                setTimeLeft(t => {
                    if (t <= 0.1) {
                        clearInterval(interval);
                        handleTaskComplete(false);
                        return 0;
                    }
                    return t - 0.1;
                });
            }, 100);
        }
        return () => clearInterval(interval);
    }, [gameState]);

    const handleTaskComplete = (success) => {
        if (success) {
            // Check probability
            const prob = choice === 'easy' ? EASY_PROB : HARD_PROB;
            const won = Math.random() < prob;
            const reward = choice === 'easy' ? EASY_REWARD : HARD_REWARD;

            if (won) {
                setTotalMoney(m => m + reward);
                setMessage(`Success! You won $${reward.toFixed(2)}`);
            } else {
                setMessage("Task completed, but you didn't win the reward this time.");
            }
        } else {
            setMessage("Time's up! You didn't complete the task.");
        }
        setGameState('result');
    };

    const handleTap = () => {
        if (gameState !== 'playing') return;

        const newTaps = taps + 1;
        setTaps(newTaps);

        const target = choice === 'easy' ? roundConfig.easy.target : roundConfig.hard.target;
        if (newTaps >= target) {
            handleTaskComplete(true);
        }
    };

    const handleChoice = (type) => {
        setChoice(type);
        setTaps(0);
        setTimeLeft(type === 'easy' ? roundConfig.easy.time : roundConfig.hard.time);
        setGameState('playing');
    };

    const startRound = () => {
        setGameState('choice');
        setDecisionTimeLeft(5);
        setTaps(0);
        setTimeLeft(0);

        // Randomize probabilities and rewards for Hard task
        // Easy: 5 taps / 3s, $1.00 (Fixed)
        // Hard: 60 taps / 12s, $1.24 - $4.30 (Variable)

        const hardReward = (Math.random() * (4.30 - 1.24) + 1.24);
        const hardProb = Math.random() * 0.4 + 0.5; // 50-90% success chance

        setRoundConfig({
            easy: { target: 5, time: 3, reward: 1.00, prob: 0.9 }, // High success chance
            hard: { target: 60, time: 12, reward: Number(hardReward.toFixed(2)), prob: hardProb }
        });
    };

    const nextRound = () => {
        if (round >= TOTAL_ROUNDS) {
            setGameState('finished');
        } else {
            setRound(r => r + 1);
            startRound();
        }
    };

    if (gameState === 'finished') {
        return (
            <div className="text-center card" style={{ maxWidth: '500px', margin: '0 auto', padding: '3rem' }}>
                <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
                <p className="text-xl mb-6">Total Earned: <span className="font-bold text-success">${totalMoney.toFixed(2)}</span></p>
                <button onClick={() => window.location.reload()} className="btn btn-primary">Play Again</button>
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
            </div>

            {gameState === 'choice' && (
                <div className="grid grid-cols-2 gap-8 w-full max-w-2xl mx-auto">
                    <div className="text-center mb-4 col-span-2">
                        <p className="text-warning animate-pulse">Choose in {decisionTimeLeft}s</p>
                    </div>

                    <button
                        onClick={() => handleChoice('easy')}
                        className="card hover:bg-slate-700 transition-colors text-left group"
                        style={{ padding: '2rem', border: '2px solid transparent' }}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold group-hover:text-accent-primary">Easy Task</h3>
                            <span className="bg-slate-600 px-2 py-1 rounded text-sm">{roundConfig.easy.time} Seconds</span>
                        </div>
                        <div className="space-y-2 text-secondary">
                            <p>Target: {roundConfig.easy.target} taps</p>
                            <p>Reward: <span className="text-success font-bold">${roundConfig.easy.reward.toFixed(2)}</span></p>
                            <p>Success Chance: {roundConfig.easy.prob * 100}%</p>
                        </div>
                    </button>

                    <button
                        onClick={() => handleChoice('hard')}
                        className="card hover:bg-slate-700 transition-colors text-left group"
                        style={{ padding: '2rem', border: '2px solid transparent' }}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold group-hover:text-accent-primary">Hard Task</h3>
                            <span className="bg-slate-600 px-2 py-1 rounded text-sm">{roundConfig.hard.time} Seconds</span>
                        </div>
                        <div className="space-y-2 text-secondary">
                            <p>Target: {roundConfig.hard.target} taps</p>
                            <p>Reward: <span className="text-success font-bold">${roundConfig.hard.reward.toFixed(2)}</span></p>
                            <p>Success Chance: {Math.round(roundConfig.hard.prob * 100)}%</p>
                        </div>
                    </button>
                </div>
            )}

            {gameState === 'playing' && (
                <div className="text-center">
                    <div className="mb-8">
                        <div className="text-3xl font-bold mb-2">{timeLeft.toFixed(1)}s</div>
                        <div className="w-full bg-gray-700 rounded-full h-4 mb-4">
                            <div
                                className="bg-accent-primary h-4 rounded-full transition-all duration-100"
                                style={{ width: `${(taps / (choice === 'easy' ? EASY_TARGET : HARD_TARGET)) * 100}%` }}
                            ></div>
                        </div>
                        <p className="text-xl">Taps: {taps} / {choice === 'easy' ? EASY_TARGET : HARD_TARGET}</p>
                    </div>

                    <button
                        onMouseDown={handleTap}
                        className="btn btn-primary"
                        style={{
                            width: '200px',
                            height: '200px',
                            borderRadius: '50%',
                            fontSize: '1.5rem',
                            margin: '0 auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        TAP!
                    </button>
                </div>
            )}

            {gameState === 'result' && (
                <div className="text-center card" style={{ padding: '3rem' }}>
                    <h3 className="text-2xl font-bold mb-4">{message}</h3>
                    <button onClick={nextRound} className="btn btn-primary">Next Round</button>
                </div>
            )}
        </div>
    );
};

export default HardEasyGame;
