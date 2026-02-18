import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface StreakIndicatorProps {
  streak: number;
}

const StreakIndicator: React.FC<StreakIndicatorProps> = ({ streak }) => {
  return (
    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-border">
      <motion.div
        animate={{
          scale: streak > 0 ? [1, 1.2, 1] : 1,
          color: streak > 0 ? '#F05537' : '#D9E2FF'
        }}
        transition={{
          repeat: streak > 0 ? Infinity : 0,
          duration: 1.5
        }}
      >
        <Flame size={20} fill={streak > 0 ? '#F05537' : 'none'} />
      </motion.div>
      <span className="font-bold text-lg text-primary-dark">
        {streak} <span className="text-sm font-normal text-muted">Days</span>
      </span>
    </div>
  );
};

export default StreakIndicator;
