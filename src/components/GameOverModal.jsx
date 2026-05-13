import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, Home, Trophy, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

const GameOverModal = ({ score, highScore, onRestart, onHome }) => {
  React.useEffect(() => {
    if (score > 0) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f2ff', '#fbbf24', '#ffffff']
      });
    }
  }, [score]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-premium-dark/90 backdrop-blur-sm p-4"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-card w-full max-w-md p-8 text-center relative overflow-hidden"
      >
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-premium-neon/10 blur-[100px] pointer-events-none" />

        <h2 className="text-premium-neon font-black tracking-widest uppercase mb-2">Match Finished</h2>
        <h1 className="text-6xl font-black italic mb-6">FINAL SCORE</h1>
        
        <div className="text-8xl font-black text-white mb-8 drop-shadow-[0_0_30px_rgba(0,242,255,0.3)]">
          {score}
        </div>

        <div className="flex flex-col gap-4 mb-8">
          <div className="flex justify-between items-center glass-card px-6 py-4 bg-white/5">
            <div className="flex items-center gap-3">
              <Trophy className="text-premium-gold" size={20} />
              <span className="font-bold text-gray-400 uppercase text-xs">High Score</span>
            </div>
            <span className="text-2xl font-black">{highScore}</span>
          </div>
          
          <div className="flex justify-between items-center glass-card px-6 py-4 bg-white/5">
            <div className="flex items-center gap-3">
              <Star className="text-premium-neon" size={20} />
              <span className="font-bold text-gray-400 uppercase text-xs">Performance</span>
            </div>
            <span className="text-xl font-bold uppercase italic">
              {score > 100 ? 'LEGENDARY' : score > 50 ? 'PRO' : 'ROOKIE'}
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={onRestart}
            className="flex-1 neon-button flex items-center justify-center gap-2"
          >
            <RefreshCcw size={20} />
            REPLAY
          </button>
          <button 
            onClick={onHome}
            className="px-6 glass-card flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <Home size={20} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GameOverModal;
