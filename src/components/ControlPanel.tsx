import React from 'react';
import { BET_LEVELS } from '../engine/types';

interface ControlPanelProps {
    balance: number;
    bet: number;
    lastWin: number;
    spinning: boolean;
    onSpin: () => void;
    onBetChange: (delta: number) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
    balance,
    bet,
    lastWin,
    spinning,
    onSpin,
    onBetChange
}) => {
    return (
        <div className="control-panel" style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'var(--color-surface)',
            borderTop: '4px solid var(--color-neon-pink)',
            borderRadius: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            width: '100%',
            maxWidth: '540px', // Aligns with 3 reels (150*3) + gaps/padding
            boxShadow: '0 -5px 20px rgba(0,0,0,0.5)'
        }}>
            {/* Displays */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontFamily: 'monospace', fontSize: '1.2rem' }}>
                <div style={{ padding: '0.5rem', border: '1px solid var(--color-gold)', color: 'var(--color-gold)', borderRadius: '0.5rem', minWidth: '120px' }}>
                    CREDIT: ${balance.toFixed(2)}
                </div>
                <div style={{ padding: '0.5rem', border: '1px solid var(--color-neon-pink)', color: 'var(--color-neon-pink)', borderRadius: '0.5rem', minWidth: '120px' }}>
                    WIN: ${lastWin.toFixed(2)}
                </div>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                        disabled={spinning || bet <= BET_LEVELS[0]}
                        onClick={() => onBetChange(-1)}
                        style={{ padding: '0.5rem 1rem', background: '#333', border: 'none', borderRadius: '0.5rem', color: 'white', cursor: 'pointer', opacity: bet <= BET_LEVELS[0] ? 0.5 : 1 }}
                    >
                        -
                    </button>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>BET: ${bet.toFixed(2)}</div>
                    <button
                        disabled={spinning || bet >= BET_LEVELS[BET_LEVELS.length - 1]}
                        onClick={() => onBetChange(1)}
                        style={{ padding: '0.5rem 1rem', background: '#333', border: 'none', borderRadius: '0.5rem', color: 'white', cursor: 'pointer', opacity: bet >= BET_LEVELS[BET_LEVELS.length - 1] ? 0.5 : 1 }}
                    >
                        +
                    </button>
                </div>

                <button
                    onClick={onSpin}
                    disabled={spinning || balance < bet}
                    style={{
                        padding: '1rem 3rem',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        color: 'white',
                        background: spinning ? '#555' : 'var(--color-neon-pink)',
                        border: 'none',
                        borderRadius: '2rem',
                        boxShadow: spinning ? 'none' : 'var(--shadow-neon-pink)',
                        cursor: spinning || balance < bet ? 'not-allowed' : 'pointer',
                        transform: spinning ? 'scale(0.95)' : 'scale(1)',
                        transition: 'all 0.1s'
                    }}
                >
                    {spinning ? 'Good Luck...' : 'SPIN'}
                </button>
            </div>
        </div>
    );
};
