import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ScoreBoard = ({ score, combo, timer }) => {
  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 w-full max-w-4xl px-6 flex justify-between items-start z-20 pointer-events-none">
      {/* Left: Score */}
      <div className="glass-card px-6 py-3 flex flex-col items-center">
        <span className="text-[10px] font-black text-premium-neon uppercase tracking-[0.2em]">Current Runs</span>
        <motion.span 
          key={score}
          initial={{ scale: 1.2, color: '#00f2ff' }}
          animate={{ scale: 1, color: '#ffffff' }}
          className="text-4xl font-black italic leading-none"
        >
          {score}
        </motion.span>
      </div>

      {/* Middle: Timer */}
      <div className="flex flex-col items-center">
        <div className={`text-5xl font-black italic ${timer < 10 ? 'text-red-500' : 'text-white'} drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]`}>
          {timer}
          <span className="text-xl ml-1">S</span>
        </div>
        <div className="w-48 h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
          <motion.div 
            className={`h-full ${timer < 10 ? 'bg-red-500' : 'bg-premium-neon'}`}
            initial={{ width: '100%' }}
            animate={{ width: `${(timer / 60) * 100}%` }}
          />
        </div>
      </div>

      {/* Right: Combo */}
      <div className="glass-card px-6 py-3 flex flex-col items-center min-w-[120px]">
        <span className="text-[10px] font-black text-premium-gold uppercase tracking-[0.2em]">Multiplier</span>
        <AnimatePresence mode="wait">
          <motion.span 
            key={combo}
            initial={{ y: 10, opacity: 0, scale: 1.5 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -10, opacity: 0 }}
            className="text-4xl font-black italic text-premium-gold leading-none"
          >
            x{combo}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ScoreBoard;
