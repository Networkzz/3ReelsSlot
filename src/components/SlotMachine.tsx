import React, { useState } from 'react';
import { MathModel } from '../engine/MathModel';
import { type SpinResult, SymbolID, BET_LEVELS } from '../engine/types';
import { Reel } from './Reel';
import { ControlPanel } from './ControlPanel';
import { DebugPanel } from './DebugPanel';

// Initial state for the Reels (just some random symbols)
// const INITIAL_SYMBOLS = [SymbolID.SEVEN, SymbolID.CHERRY, SymbolID.BAR];

export const SlotMachine: React.FC = () => {
    // Game State
    const [balance, setBalance] = useState(1000);
    const [bet, setBet] = useState(BET_LEVELS[3]); // Default to 1.0
    const [lastWin, setLastWin] = useState(0);
    const [spinning, setSpinning] = useState(false);

    const [grid, setGrid] = useState<SymbolID[][]>([
        [SymbolID.SEVEN, SymbolID.SEVEN, SymbolID.SEVEN],
        [SymbolID.CHERRY, SymbolID.CHERRY, SymbolID.CHERRY],
        [SymbolID.BAR, SymbolID.BAR, SymbolID.BAR]
    ]);

    const [winData, setWinData] = useState<SpinResult['wins']>([]);

    const handleSpin = () => {
        if (spinning || balance < bet) return;

        // 1. Deduct Bet
        setBalance(prev => prev - bet);
        setLastWin(0);
        setWinData([]);

        // 2. Start Spinning (Visuals)
        setSpinning(true);

        // 3. Get Result from Engine (Synchronous "Server" call)
        const result = MathModel.spin(bet);

        // 4. Wait for animation
        setTimeout(() => {
            // Stop spinning
            setSpinning(false);

            // Update Grid to match result
            setGrid(result.grid);

            // Handle Win
            if (result.totalWin > 0) {
                setBalance(prev => prev + result.totalWin);
                setLastWin(result.totalWin);
                setWinData(result.wins);
            }
        }, 2000); // 2 seconds spin time
    };

    const handleForceWin = (symbolId: SymbolID) => {
        if (spinning || balance < bet) return;

        setBalance(prev => prev - bet);
        setLastWin(0);
        setWinData([]);
        setSpinning(true);

        // Force the result
        const result = MathModel.spin(bet, symbolId);

        setTimeout(() => {
            setSpinning(false);
            setGrid(result.grid);
            if (result.totalWin > 0) {
                setBalance(prev => prev + result.totalWin);
                setLastWin(result.totalWin);
                setWinData(result.wins);
            }
        }, 2000);
    };

    const handleAddCredit = () => {
        setBalance(prev => prev + 1000);
    };

    const handleBetChange = (direction: number) => {
        const currentIndex = BET_LEVELS.indexOf(bet);
        const newIndex = currentIndex + direction;
        if (newIndex >= 0 && newIndex < BET_LEVELS.length) {
            setBet(BET_LEVELS[newIndex]);
        }
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '2rem',
            // transform: 'scale(1.2)', // Removed in favor of base sizing
            // transformOrigin: 'center center'
        }}>
            <h1 className="neon-text" style={{
                fontSize: '3rem',
                marginBottom: '2rem',
                textShadow: 'var(--shadow-neon-cyan)',
                color: 'white'
            }}>
                NEON SLOTS
            </h1>

            {/* Slot Functionality Container (The Cabinet) */}
            <div className="reel-container" style={{ position: 'relative' }}>
                {/* Render 3 Reels */}
                {grid.map((reelSymbols, i) => (
                    <Reel
                        key={i}
                        index={i}
                        finalSymbolIds={reelSymbols}
                        spinning={spinning}
                    />
                ))}

                {/* Win Overlay / Paylines */}
                {!spinning && winData.length > 0 && (
                    <div style={{
                        position: 'absolute',
                        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                        zIndex: 10,
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                        pointerEvents: 'none' // Let clicks pass through if needed
                    }}>
                        <div style={{
                            background: 'rgba(0,0,0,0.9)', color: 'var(--color-gold)',
                            padding: '2rem 4rem',
                            border: '4px solid var(--color-gold)',
                            borderRadius: '1rem',
                            fontSize: '3rem',
                            fontWeight: 'bold',
                            animation: 'win-pulse 1s infinite',
                            textAlign: 'center',
                            textShadow: '0 0 20px rgba(255, 215, 0, 0.5)',
                            whiteSpace: 'nowrap'
                        }}>
                            BIG WIN!<br />
                            <span style={{ fontSize: '4rem', color: '#fff' }}>${lastWin.toFixed(2)}</span>
                        </div>
                    </div>
                )}
            </div>

            <ControlPanel
                balance={balance}
                bet={bet}
                lastWin={lastWin}
                spinning={spinning}
                onSpin={handleSpin}
                onBetChange={handleBetChange}
            />

            <DebugPanel
                onAddCredit={handleAddCredit}
                onForceWin={handleForceWin}
            />
        </div>
    );
};
