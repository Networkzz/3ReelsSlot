export const SymbolID = {
    CHERRY: 'CHERRY',
    LEMON: 'LEMON',
    ORANGE: 'ORANGE',
    PLUM: 'PLUM',
    BELL: 'BELL',
    BAR: 'BAR',
    SEVEN: 'SEVEN',
} as const;

export type SymbolID = typeof SymbolID[keyof typeof SymbolID];

export interface SymbolDef {
    id: SymbolID;
    value: number;
    name: string;
}

export const SYMBOLS: Record<SymbolID, SymbolDef> = {
    [SymbolID.CHERRY]: { id: SymbolID.CHERRY, value: 5, name: 'Cherry' },
    [SymbolID.LEMON]: { id: SymbolID.LEMON, value: 10, name: 'Lemon' },
    [SymbolID.ORANGE]: { id: SymbolID.ORANGE, value: 20, name: 'Orange' },
    [SymbolID.PLUM]: { id: SymbolID.PLUM, value: 30, name: 'Plum' },
    [SymbolID.BELL]: { id: SymbolID.BELL, value: 50, name: 'Bell' },
    [SymbolID.BAR]: { id: SymbolID.BAR, value: 100, name: 'Bar' },
    [SymbolID.SEVEN]: { id: SymbolID.SEVEN, value: 500, name: 'Seven' },
};

export const BET_LEVELS = [0.10, 0.20, 0.50, 1.0, 2.0, 5.0, 10.0, 20.0, 50.0, 100.0];

export type ReelStrip = SymbolID[];

export interface Win {
    symbolId: SymbolID;
    paylineIndex: number;
    amount: number;
}

export interface SpinResult {
    grid: SymbolID[][]; // [reelIndex][rowIndex] - 3x3
    wins: Win[];
    totalWin: number;
}
