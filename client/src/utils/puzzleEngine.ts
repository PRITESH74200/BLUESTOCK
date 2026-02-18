import CryptoJS from 'crypto-js';

export interface PuzzleData {
  id: string;
  type: 'market-prediction' | 'asset-allocation';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hint: string;
}

const SECRET_SALT = 'bluestock-fintech-2026';

export function generateDailyPuzzle(date: string): PuzzleData {
  const seed = CryptoJS.SHA256(date + SECRET_SALT).toString();
  const seedInt = parseInt(seed.substring(0, 8), 16);

  const puzzles: PuzzleData[] = [
    {
      id: '1',
      type: 'market-prediction',
      question: 'Which indicator typically precedes a bullish reversal after a long downtrend?',
      options: ['Death Cross', 'RSI below 30', 'RSI above 70', 'Moving Average Convergence Divergence (MACD) Bearish Crossover'],
      correctAnswer: 1,
      explanation: 'An RSI below 30 often indicates an oversold condition, which can precede a bullish reversal.',
      hint: 'Look for "oversold" indicators.'
    },
    {
      id: '2',
      type: 'asset-allocation',
      question: 'In a high-inflation environment, which asset class historically performs best?',
      options: ['Cash', 'Long-term Bonds', 'Commodities/Gold', 'Growth Stocks'],
      correctAnswer: 2,
      explanation: 'Commodities and gold are often used as inflation hedges as they tend to retain value when currency depreciates.',
      hint: 'Physical assets often hold value better than paper currency.'
    },
    {
      id: '3',
      type: 'market-prediction',
      question: 'What does a "Dead Cat Bounce" refer to in technical analysis?',
      options: ['A permanent trend reversal', 'A temporary recovery during a significant decline', 'A sudden market crash', 'A period of high volatility'],
      correctAnswer: 1,
      explanation: 'A dead cat bounce is a temporary, short-lived recovery of asset prices from a prolonged decline or a bear market that is followed by the continuation of the downtrend.',
      hint: 'It sounds like a false hope.'
    }
  ];

  // Deterministically select puzzle based on seed
  const puzzleIdx = seedInt % puzzles.length;
  return puzzles[puzzleIdx];
}

export function calculateScore(baseScore: number, timeTaken: number, hintUsed: boolean): number {
  const timeMultiplier = Math.max(0.5, 1 - timeTaken / 300); // Max 5 mins
  const hintPenalty = hintUsed ? 0.5 : 1.0;
  return Math.round(baseScore * timeMultiplier * hintPenalty);
}
