import { SymbolID, SYMBOLS, type SpinResult, type Win, type ReelStrip } from './types';

// Virtual Reel Strip (Weighted)
// More low value symbols, fewer high value.
const REEL_STRIP: ReelStrip = [
    ...Array(14).fill(SymbolID.CHERRY),
    ...Array(12).fill(SymbolID.LEMON),
    ...Array(11).fill(SymbolID.ORANGE),
    ...Array(10).fill(SymbolID.PLUM),
    ...Array(5).fill(SymbolID.BELL),
    ...Array(3).fill(SymbolID.BAR),
    ...Array(1).fill(SymbolID.SEVEN),
]; // Total 56 stops per reel

// Paylines (0,0 is top-left, 0,2 is top-right)
// Grid is [reel_index][row_index]
const PAYLINES = [
    // Top
    [{ r: 0, row: 0 }, { r: 1, row: 0 }, { r: 2, row: 0 }],
    // Middle
    [{ r: 0, row: 1 }, { r: 1, row: 1 }, { r: 2, row: 1 }],
    // Bottom
    [{ r: 0, row: 2 }, { r: 1, row: 2 }, { r: 2, row: 2 }],
    // Diagonal 1 (Top-Left to Bottom-Right)
    [{ r: 0, row: 0 }, { r: 1, row: 1 }, { r: 2, row: 2 }],
    // Diagonal 2 (Bottom-Left to Top-Right)
    [{ r: 0, row: 2 }, { r: 1, row: 1 }, { r: 2, row: 0 }],
];

export class MathModel {
    static getRandomStop(): number {
        return Math.floor(Math.random() * REEL_STRIP.length);
    }

    static getSymbolAt(stopIndex: number, offset: number): SymbolID {
        // Handle wrap around
        const index = (stopIndex + offset) % REEL_STRIP.length;
        return REEL_STRIP[index];
    }

    static spin(bet: number, forcedSymbol?: SymbolID): SpinResult {
        // 1. Generate grid
        let grid: SymbolID[][] = [];

        if (forcedSymbol) {
            // Create a forced win grid (All cells match forced symbol)
            grid = [
                [forcedSymbol, forcedSymbol, forcedSymbol],
                [forcedSymbol, forcedSymbol, forcedSymbol],
                [forcedSymbol, forcedSymbol, forcedSymbol]
            ];
        } else {
            // Normal Random Spin
            const stops = [
                this.getRandomStop(),
                this.getRandomStop(),
                this.getRandomStop()
            ];

            for (let r = 0; r < 3; r++) {
                const reelSymbols: SymbolID[] = [];
                for (let row = 0; row < 3; row++) {
                    reelSymbols.push(this.getSymbolAt(stops[r], row));
                }
                grid.push(reelSymbols);
            }
        }

        // 3. Evaluate Wins
        const wins: Win[] = [];
        let totalWin = 0;

        PAYLINES.forEach((line, index) => {
            // Check if all symbols on the line match
            const firstSymbol = grid[line[0].r][line[0].row];
            // Simple logic: Match 3 of a kind
            if (
                grid[line[1].r][line[1].row] === firstSymbol &&
                grid[line[2].r][line[2].row] === firstSymbol
            ) {
                // Hit!
                const winAmount = SYMBOLS[firstSymbol].value * bet;
                wins.push({
                    symbolId: firstSymbol,
                    paylineIndex: index,
                    amount: winAmount
                });
                totalWin += winAmount;
            }
        });

        return {
            grid,
            wins,
            totalWin
        };
    }
}
