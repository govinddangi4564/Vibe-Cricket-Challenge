import React from 'react';
import { motion } from 'framer-motion';
import { Play, Trophy, Volume2, Settings } from 'lucide-react';

const StartScreen = ({ onStart, highScore }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full flex flex-col items-center justify-center bg-premium-dark"
    >
      {/* Background with Comic Asset */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-50 grayscale hover:grayscale-0 transition-all duration-1000"
        style={{ backgroundImage: 'url("/assets/stadium.png")' }}
      />
      
      {/* Dark Overlay with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-premium-dark via-premium-dark/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          className="mb-8"
        >
          <h2 className="text-premium-neon font-bold tracking-widest uppercase mb-2">Arcade Experience</h2>
          <h1 className="text-6xl md:text-8xl font-black italic text-white drop-shadow-[0_0_20px_rgba(0,242,255,0.5)] leading-tight">
            VIBE CODING<br/>
            <span className="text-premium-neon">CRICKET</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-4 w-full max-w-xs"
        >
          <button 
            onClick={onStart}
            className="neon-button text-2xl flex items-center justify-center gap-2 group skew-x-[-12deg] border-4 border-white shadow-[10px_10px_0px_rgba(0,0,0,1)]"
          >
            <Play className="fill-current group-hover:translate-x-1 transition-transform" size={28} />
            PLAY MATCH
          </button>
          
          <div className="flex gap-2">
            <button className="flex-1 glass-card p-3 flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              <Trophy className="text-premium-gold" size={20} />
              <span className="font-semibold text-sm">RECORDS</span>
            </button>
            <button className="glass-card p-3 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Volume2 size={20} />
            </button>
            <button className="glass-card p-3 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </motion.div>

        {/* Leaderboard Preview */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 glass-card p-4 w-full max-w-sm"
        >
          <div className="flex items-center gap-2 mb-3 border-b border-white/10 pb-2">
            <Trophy className="text-premium-gold" size={18} />
            <span className="text-xs font-black uppercase tracking-widest text-premium-gold">Global Ranking</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center bg-white/5 p-2 rounded border-l-4 border-premium-neon">
              <span className="text-xs font-bold">1. PLAYER_ONE</span>
              <span className="text-sm font-black">942</span>
            </div>
            <div className="flex justify-between items-center bg-white/5 p-2 rounded border-l-4 border-premium-gold">
              <span className="text-xs font-bold text-premium-gold">YOU</span>
              <span className="text-sm font-black text-premium-gold">{highScore}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Particles/Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-premium-neon rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -100],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 2 + Math.random() * 3, 
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default StartScreen;
