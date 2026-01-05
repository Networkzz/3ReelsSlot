import React, { useEffect, useState } from 'react';
import { SymbolID } from '../engine/types';

interface ReelProps {
    finalSymbolIds: SymbolID[]; // The 3 visible symbols when stopped
    spinning: boolean;
    index: number; // Reel index (0, 1, 2)
}

const VISUAL_MAP: Record<SymbolID, string> = {
    [SymbolID.CHERRY]: '🍒',
    [SymbolID.LEMON]: '🍋',
    [SymbolID.ORANGE]: '🍊',
    [SymbolID.PLUM]: '🍇',
    [SymbolID.BELL]: '🔔',
    [SymbolID.BAR]: '🍫',
    [SymbolID.SEVEN]: '7️⃣',
};

export const Reel: React.FC<ReelProps> = ({ finalSymbolIds, spinning, index }) => {
    // We can add a delay based on index for the "cascade" stop effect
    const [visualSymbols, setVisualSymbols] = useState<SymbolID[]>(finalSymbolIds);

    useEffect(() => {
        if (!spinning) {
            setVisualSymbols(finalSymbolIds);
        }
    }, [spinning, finalSymbolIds]);

    return (
        <div
            style={{
                width: '150px',
                height: '450px', // 150px per symbol
                overflow: 'hidden',
                background: 'rgba(0,0,0,0.5)',
                borderLeft: '1px solid #333',
                borderRight: '1px solid #333',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
            }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    // If spinning, we simply animate a long strip or just blur/translate
                    animation: spinning
                        ? `spin-blur 0.2s linear infinite`
                        : `bounce-stop 0.3s ease-out forwards`,
                    // Add delay for stop animation based on index
                    animationDelay: spinning ? '0s' : `${index * 0.1}s`
                }}
            >
                {/* If spinning, we might want to show a "blur" strip. 
            For simplicity, we show the target symbols repeatedly or randoms.
            But here we just show the finalSymbols. 
            When spinning, the animation blurs them so it looks like motion. 
         */}
                {spinning ? (
                    // Render a longer strip to simulate movement
                    // Just duplicating the symbols for the loop illusion
                    [...visualSymbols, ...visualSymbols, ...visualSymbols].map((sym, i) => (
                        <div key={i} style={{ height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>
                            {VISUAL_MAP[sym]}
                        </div>
                    ))
                ) : (
                    visualSymbols.map((sym, i) => (
                        <div key={i} style={{ height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>
                            {VISUAL_MAP[sym]}
                        </div>
                    ))
                )}
            </div>

            {/* Overlay gradient for depth */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 20%, transparent 80%, rgba(0,0,0,0.8))',
                pointerEvents: 'none'
            }} />
        </div>
    );
};
