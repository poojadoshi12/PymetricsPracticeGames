import React, { useState, useEffect } from 'react';
import { CreditCard, DollarSign, AlertCircle } from 'lucide-react';

const TOTAL_DRAWS = 50; // Usually 100, shortened for practice
const STARTING_MONEY = 2000;

const CardsGame = () => {
    const [money, setMoney] = useState(STARTING_MONEY);
    const [draws, setDraws] = useState(0);
    const [lastResult, setLastResult] = useState(null); // { deck: 'A', reward: 100, penalty: 0 }
    const [gameOver, setGameOver] = useState(false);

    // Deck configurations (Iowa Gambling Task simplified)
    // A & B: Bad decks (High reward, High penalty -> Net Loss)
    // C & D: Good decks (Low reward, Low penalty -> Net Gain)
    const decks = {
        A: { reward: 100, penaltyChance: 0.5, penaltyAmt: 250 },
        B: { reward: 100, penaltyChance: 0.1, penaltyAmt: 1250 },
        C: { reward: 50, penaltyChance: 0.5, penaltyAmt: 50 },
        D: { reward: 50, penaltyChance: 0.1, penaltyAmt: 250 },
    };

    const handleDraw = (deckId) => {
        if (gameOver) return;

        const deck = decks[deckId];
        const reward = deck.reward;
        let penalty = 0;

        if (Math.random() < deck.penaltyChance) {
            penalty = deck.penaltyAmt;
        }

        const net = reward - penalty;
        setMoney(m => m + net);
        setDraws(d => d + 1);
        setLastResult({ deck: deckId, reward, penalty, net });

        if (draws + 1 >= TOTAL_DRAWS) {
            setGameOver(true);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <div className="flex justify-between items-center mb-8">
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Draws</span>
                    <div className="text-xl font-bold">{draws} / {TOTAL_DRAWS}</div>
                </div>
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span className="text-secondary">Money</span>
                    <div className={`text-xl font-bold ${money >= STARTING_MONEY ? 'text-success' : 'text-danger'}`}>
                        ${money}
                    </div>
                </div>
            </div>

            <div className="mb-8" style={{ minHeight: '100px' }}>
                {lastResult && (
                    <div className="animate-fade-in">
                        <h3 className="text-xl font-bold mb-2">Deck {lastResult.deck}</h3>
                        <div className="flex justify-center gap-4 text-lg">
                            <span className="text-success">+{lastResult.reward}</span>
                            {lastResult.penalty > 0 && <span className="text-danger">-{lastResult.penalty}</span>}
                        </div>
                        <div className="text-secondary mt-1">
                            Net: <span className={lastResult.net >= 0 ? 'text-success' : 'text-danger'}>
                                {lastResult.net >= 0 ? '+' : ''}{lastResult.net}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {!gameOver ? (
                <div className="grid grid-cols-2 grid-cols-4 gap-4">
                    {['A', 'B', 'C', 'D'].map(deckId => (
                        <button
                            key={deckId}
                            onClick={() => handleDraw(deckId)}
                            className="card hover:bg-slate-700 transition-all transform hover:-translate-y-2"
                            style={{
                                height: '200px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                border: '2px solid rgba(255,255,255,0.1)'
                            }}
                        >
                            <div style={{
                                width: '100px',
                                height: '140px',
                                backgroundColor: '#3b82f6',
                                borderRadius: '10px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                                background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
                            }}>
                                <span className="text-4xl font-bold text-white opacity-50">{deckId}</span>
                            </div>
                        </button>
                    ))}
                </div>
            ) : (
                <div className="card" style={{ padding: '3rem' }}>
                    <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
                    <p className="text-xl mb-6">Final Money: <span className={`font-bold ${money >= STARTING_MONEY ? 'text-success' : 'text-danger'}`}>${money}</span></p>
                    <div className="text-left bg-slate-900 p-4 rounded mb-6">
                        <h4 className="font-bold mb-2">Strategy Insight:</h4>
                        <p className="text-secondary mb-2">Decks A & B give high rewards but huge penalties (Bad Decks).</p>
                        <p className="text-secondary">Decks C & D give lower rewards but smaller penalties (Good Decks).</p>
                    </div>
                    <button onClick={() => window.location.reload()} className="btn btn-primary">Play Again</button>
                </div>
            )}

            {!gameOver && (
                <p className="text-secondary mt-8">
                    Pick a card from any deck. Try to win as much money as possible.
                    <br />
                    Some decks are better than others. Can you figure out which ones?
                </p>
            )}
        </div>
    );
};

export default CardsGame;
