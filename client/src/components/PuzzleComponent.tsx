import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateDailyPuzzle, calculateScore } from '../utils/puzzleEngine';
import { format } from 'date-fns';
import { Zap, Clock, Trophy, HelpCircle, CheckCircle2 } from 'lucide-react';
import { saveActivity } from '../store/db';

const PuzzleComponent: React.FC = () => {
  const [date] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [puzzle, setPuzzle] = useState(() => generateDailyPuzzle(date));
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [timer, setTimer] = useState(0);
  const [hintUsed, setHintUsed] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!showResult) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [showResult]);

  const handleSubmit = async (idx: number) => {
    if (showResult) return;
    
    setSelectedOption(idx);
    setShowResult(true);
    
    const finalScore = idx === puzzle.correctAnswer 
      ? calculateScore(100, timer, hintUsed) 
      : 0;
    
    setScore(finalScore);

    // Save to IndexedDB
    await saveActivity({
      date,
      solved: idx === puzzle.correctAnswer,
      score: finalScore,
      timeTaken: timer,
      difficulty: 'medium',
      synced: false
    });
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Zap className="text-soft-purple" fill="#7752FE" />
          Daily Crypto/Market Puzzle
        </h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-muted text-sm font-bold">
            <Clock size={16} /> {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
          </div>
          <div className="text-primary-indigo font-bold text-sm bg-primary-indigo/10 px-3 py-1 rounded-full">
            {format(new Date(), 'MMMM do, yyyy')}
          </div>
        </div>
      </div>

      <div className="glass-card p-10 relative overflow-hidden">
        {showResult && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            className={`absolute top-0 left-0 w-full p-4 text-center text-white font-bold ${
              selectedOption === puzzle.correctAnswer ? 'bg-success' : 'bg-alert'
            }`}
          >
            {selectedOption === puzzle.correctAnswer 
              ? `Correct! You earned ${score} points!` 
              : 'Incorrect. Better luck tomorrow!'}
          </motion.div>
        )}

        <div className="mt-8">
          <span className="text-xs font-bold text-soft-purple uppercase tracking-[0.2em]">Puzzle Type: {puzzle.type}</span>
          <p className="text-xl font-bold mt-2 leading-relaxed">
            {puzzle.question}
          </p>

          <div className="mt-8 space-y-4">
            {puzzle.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSubmit(idx)}
                disabled={showResult}
                className={`w-full text-left p-6 rounded-2xl border-2 transition-all flex justify-between items-center ${
                  showResult 
                    ? idx === puzzle.correctAnswer 
                      ? 'border-success bg-success/5' 
                      : idx === selectedOption 
                        ? 'border-alert bg-alert/5' 
                        : 'border-border opacity-50'
                    : 'border-border hover:border-primary-indigo hover:translate-x-2'
                }`}
              >
                <span className="font-semibold">{option}</span>
                {showResult && idx === puzzle.correctAnswer && <CheckCircle2 className="text-success" />}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <button 
              onClick={() => setHintUsed(true)}
              disabled={showResult || hintUsed}
              className="flex items-center gap-2 text-sm font-bold text-muted hover:text-primary-indigo transition-colors disabled:opacity-30"
            >
              <HelpCircle size={18} /> Use a Hint (-50% score)
            </button>

            {showResult && (
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-muted font-bold uppercase">Points Earned</p>
                  <p className="text-2xl font-bold text-primary-indigo">+{score}</p>
                </div>
                <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Trophy size={24} />
                </div>
              </div>
            )}
          </div>

          {hintUsed && !showResult && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-accent-blue/10 border border-accent-blue/20 p-4 rounded-xl text-sm italic text-primary-indigo"
            >
              💡 Hint: {puzzle.hint}
            </motion.div>
          )}

          {showResult && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-4 mt-4"
            >
              <button 
                onClick={() => window.location.reload()}
                className="flex-1 py-3 px-6 border-2 border-primary-indigo text-primary-indigo font-bold rounded-xl hover:bg-primary-indigo/5 transition-all text-sm"
              >
                Reset for Today
              </button>
              <button 
                onClick={() => {
                  const randomDate = `test-${Math.random()}`;
                  setPuzzle(generateDailyPuzzle(randomDate));
                  setShowResult(false);
                  setSelectedOption(null);
                  setTimer(0);
                  setHintUsed(false);
                  setScore(0);
                }}
                className="flex-1 py-3 px-6 gradient-bg text-white font-bold rounded-xl hover:opacity-90 transition-all text-sm shadow-lg shadow-primary-indigo/20"
              >
                Next Random Puzzle
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <div className="mt-8 bg-soft-purple/5 border border-soft-purple/10 rounded-2xl p-6">
        <h4 className="font-bold text-soft-purple flex items-center gap-2 mb-2 italic">
          AI INSIGHT:
        </h4>
        <p className="text-sm text-muted">
          {showResult ? puzzle.explanation : "Complete the puzzle to see the AI breakdown of this financial concept."}
        </p>
      </div>
    </div>
  );
};

export default PuzzleComponent;
