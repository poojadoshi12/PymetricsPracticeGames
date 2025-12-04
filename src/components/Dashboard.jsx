import React from 'react';
import GameCard from './GameCard';
import { Link } from 'react-router-dom';
import {
    Brain,
    Zap,
    Target,
    TrendingUp,
    Users,
    Clock,
    Activity,
    Eye,
    Smile,
    Layers,
    CreditCard,
    BookOpen
} from 'lucide-react';

const games = [
    {
        title: "Balloon Game",
        description: "Pump balloons to earn money, but don't let them pop! Measures risk tolerance.",
        path: "/game/balloon",
        icon: TrendingUp
    },
    {
        title: "Tower Game",
        description: "Reorganize disks with the fewest moves. Measures planning and strategy.",
        path: "/game/tower",
        icon: Layers
    },
    {
        title: "Money Exchange #1",
        description: "Trade money with a partner. Measures trust and fairness.",
        path: "/game/money-1",
        icon: CreditCard
    },
    {
        title: "Money Exchange #2",
        description: "Another variation of money trading. Measures altruism and generosity.",
        path: "/game/money-2",
        icon: Users
    },
    {
        title: "Keypress Game",
        description: "Tap a key as fast as possible. Measures processing speed.",
        path: "/game/keypress",
        icon: Zap
    },
    {
        title: "Hard or Easy Task",
        description: "Choose between difficult or easy tasks. Measures effort and motivation.",
        path: "/game/hard-easy",
        icon: Activity
    },
    {
        title: "Digits Memory",
        description: "Memorize and recall sequences of numbers. Measures memory capacity.",
        path: "/game/digits",
        icon: Brain
    },
    {
        title: "Stop Game",
        description: "React to colors quickly. Measures attention and impulse control.",
        path: "/game/stop",
        icon: Clock
    },
    {
        title: "Arrows Game",
        description: "Identify arrow directions amidst distractions. Measures focus.",
        path: "/game/arrows",
        icon: Target
    },
    {
        title: "Lengths Game",
        description: "Judge the length of faces/mouths. Measures attention to detail.",
        path: "/game/lengths",
        icon: Eye
    },
    {
        title: "Cards Game",
        description: "Draw cards to win money. Measures pattern recognition.",
        path: "/game/cards",
        icon: Layers
    },
    {
        title: "Faces Game",
        description: "Identify emotions on faces. Measures emotional intelligence.",
        path: "/game/faces",
        icon: Smile
    }
];

const Dashboard = () => {
    return (
        <div style={{ padding: '4rem 1rem' }}>
            <div className="container">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-4">Pymetrics Practice</h1>
                    <p className="text-secondary" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        Master the neuroscience-based games used by top companies.
                        Practice your skills and understand the logic behind each assessment.
                    </p>
                </div>

                <div className="grid grid-cols-1 grid-cols-2 grid-cols-3">
                    {games.map((game, index) => (
                        <GameCard key={index} {...game} />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link to="/strategies" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.2rem' }}>
                        <BookOpen size={24} style={{ marginRight: '0.5rem' }} />
                        View Strategy Guide
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
