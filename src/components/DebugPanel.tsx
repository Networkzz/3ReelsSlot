import React, { useState } from 'react';
import { SymbolID, SYMBOLS } from '../engine/types';

interface DebugPanelProps {
    onAddCredit: () => void;
    onForceWin: (symbolId: SymbolID) => void;
}

export const DebugPanel: React.FC<DebugPanelProps> = ({ onAddCredit, onForceWin }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedSymbol, setSelectedSymbol] = useState<SymbolID>(SymbolID.SEVEN);

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '1rem',
                    right: '1rem',
                    padding: '0.5rem',
                    background: '#333',
                    color: '#fff',
                    border: '1px solid #555',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    zIndex: 1000
                }}
            >
                🐞 Debug
            </button>
        );
    }

    return (
        <div style={{
            position: 'fixed',
            bottom: '1rem',
            right: '1rem',
            width: '300px',
            background: 'rgba(0, 0, 0, 0.9)',
            border: '1px solid #444',
            borderRadius: '8px',
            padding: '1rem',
            color: '#fff',
            zIndex: 1000,
            boxShadow: '0 0 10px rgba(0,0,0,0.5)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>Debug Panel</h3>
                <button
                    onClick={() => setIsOpen(false)}
                    style={{ background: 'transparent', border: 'none', color: '#999', cursor: 'pointer' }}
                >
                    ✕
                </button>
            </div>

            <div style={{ marginBottom: '1rem' }}>
                <button
                    onClick={onAddCredit}
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        background: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    💰 Add $1000
                </button>
            </div>

            <div style={{ borderTop: '1px solid #333', paddingTop: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Force Win:</label>
                <select
                    value={selectedSymbol}
                    onChange={(e) => setSelectedSymbol(e.target.value as SymbolID)}
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        marginBottom: '0.5rem',
                        background: '#222',
                        color: 'white',
                        border: '1px solid #444'
                    }}
                >
                    {Object.values(SYMBOLS).map(def => (
                        <option key={def.id} value={def.id}>
                            {def.name} ({def.value}x)
                        </option>
                    ))}
                </select>
                <button
                    onClick={() => onForceWin(selectedSymbol)}
                    style={{
                        width: '100%',
                        padding: '0.5rem',
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    🎯 Force Spin
                </button>
            </div>
        </div>
    );
};
