import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ScoreBoard = React.memo(({ score, wickets, totalWickets = 6, team = "IND" }) => {
  return (
    <div className="absolute top-6 left-6 w-full max-w-sm z-50 pointer-events-none">
      <div className="bg-black/60 backdrop-blur-xl border-2 border-white/20 rounded-xl overflow-hidden shadow-2xl flex items-stretch">
        
        {/* Left Section: Team Info / Format */}
        <div className="bg-blue-800 px-4 py-2 flex items-center justify-center border-r border-white/20">
          <span className="text-white font-black italic text-xl tracking-tighter shadow-black">{team}</span>
        </div>

        {/* Middle Section: Score & Wickets */}
        <div className="flex-1 px-8 py-3 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-white/50 text-[8px] font-black uppercase tracking-widest leading-none mb-1">Runs</span>
            <motion.div 
              key={score}
              initial={{ y: 5, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-3xl font-black italic text-white leading-none"
            >
              {score}
            </motion.div>
          </div>

          <div className="h-6 w-[1px] bg-white/20 mx-3" />

          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 mb-1">
              {/* Mini Stump Icon */}
              <div className="flex gap-[1px]">
                <div className="w-[2px] h-3 bg-red-500/50 rounded-full" />
                <div className="w-[2px] h-3 bg-red-500/50 rounded-full" />
                <div className="w-[2px] h-3 bg-red-500/50 rounded-full" />
              </div>
              <span className="text-white/50 text-[8px] font-black uppercase tracking-widest leading-none">Wkts</span>
            </div>
            <div className="text-3xl font-black italic text-red-500 leading-none">
              {wickets}<span className="text-lg text-white/30">/</span>{totalWickets}
            </div>
          </div>
        </div>

        {/* Right Section: Overs */}
        <div className="bg-white/5 px-4 py-2 flex items-center border-l border-white/20">
          <span className="text-white/40 text-[10px] font-bold uppercase">Overs: 0.4</span>
        </div>
      </div>
    </div>
  );
});

export default ScoreBoard;
