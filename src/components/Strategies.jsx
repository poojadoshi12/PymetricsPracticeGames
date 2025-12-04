import React from 'react';
import { BookOpen } from 'lucide-react';

const Strategies = () => {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
            <div className="text-center mb-12">
                <BookOpen size={64} className="text-accent-primary mb-4" style={{ margin: '0 auto' }} />
                <h1 className="text-4xl font-bold mb-4">Game Strategies</h1>
                <p className="text-secondary text-xl">Master the assessment with these insights.</p>
            </div>

            <div className="grid gap-8">
                <StrategyCard
                    title="1. Balloon Game"
                    trait="Risk Tolerance"
                    content="Don't be too greedy. Aim for a consistent number of pumps (e.g., 10-15) that feels safe. Consistency often scores better than erratic high-risk behavior."
                />
                <StrategyCard
                    title="2. Tower Game"
                    trait="Planning & Strategy"
                    content="Plan your moves ahead. Don't just click randomly. The minimum moves is 2^n - 1. Solve the puzzle mentally before starting to move disks."
                />
                <StrategyCard
                    title="3. Money Exchange #1"
                    trait="Trust & Risk"
                    content="Sending more money signals high trust. If you want to demonstrate high trust and team-orientation, send a significant amount to the partner."
                />
                <StrategyCard
                    title="11. Cards Game"
                    trait="Pattern Recognition"
                    content="Identify the 'safe' decks early (usually the ones with smaller wins but very rare/small losses) and stick to them. Avoid the high-risk decks."
                />
                <StrategyCard
                    title="12. Faces Game"
                    trait="Emotional Intelligence"
                    content="Look at key facial features (Eyes, Mouth). Use context clues if provided."
                />
            </div>
        </div>
    );
};

const StrategyCard = ({ title, trait, content }) => (
    <div className="card" style={{ padding: '2rem' }}>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <div className="text-accent-primary font-bold mb-4 uppercase text-sm tracking-wider">{trait}</div>
        <p className="text-secondary leading-relaxed">{content}</p>
    </div>
);

export default Strategies;
