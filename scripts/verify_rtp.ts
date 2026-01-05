import { MathModel } from '../src/engine/MathModel';

// Simulation Configuration
const NUM_SPINS = 100000;
const BET_AMOUNT = 1; // Fixed bet for simplicity

console.log(`Running simulation of ${NUM_SPINS} spins with bet ${BET_AMOUNT}...`);

let totalBet = 0;
let totalWon = 0;
const hits = {
    wins: 0,
    losses: 0
};

const startTime = Date.now();

for (let i = 0; i < NUM_SPINS; i++) {
    totalBet += BET_AMOUNT;
    const result = MathModel.spin(BET_AMOUNT);
    totalWon += result.totalWin;

    if (result.totalWin > 0) {
        hits.wins++;
    } else {
        hits.losses++;
    }
}

const duration = Date.now() - startTime;
const rtp = (totalWon / totalBet) * 100;

console.log('--- Simulation Results ---');
console.log(`Duration: ${duration}ms`);
console.log(`Total Bet: ${totalBet}`);
console.log(`Total Won: ${totalWon}`);
console.log(`RTP (Return To Player): ${rtp.toFixed(2)}%`);
console.log(`Hit Frequency: ${((hits.wins / NUM_SPINS) * 100).toFixed(2)}%`);
