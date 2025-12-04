import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const GameLayout = ({ title, children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <header style={{
                padding: '1rem',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                backgroundColor: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
            }}>
                <div className="container flex items-center gap-4">
                    <Link to="/" className="btn btn-secondary" style={{ padding: '0.5rem' }}>
                        <ArrowLeft size={20} />
                    </Link>
                    <h1 className="text-xl font-bold">{title}</h1>
                </div>
            </header>
            <main className="container" style={{ flex: 1, padding: '2rem 1rem' }}>
                {children}
            </main>
        </div>
    );
};
