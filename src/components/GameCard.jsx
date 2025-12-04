import React from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

const GameCard = ({ title, description, path, icon: Icon }) => {
    return (
        <Link to={path} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                {Icon && <Icon size={32} />}
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-secondary" style={{ flex: 1, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                {description}
            </p>
            <div className="btn btn-primary" style={{ width: '100%', gap: '0.5rem' }}>
                <Play size={16} />
                Play Now
            </div>
        </Link>
    );
};

export default GameCard;
