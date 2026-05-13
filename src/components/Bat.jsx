import React from 'react';
import { motion } from 'framer-motion';

const Bat = ({ position, isSwinging }) => {
  return (
    <motion.div 
      className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30"
      animate={{ 
        x: (position - 0.5) * 400, // Move bat based on position (0 to 1)
        rotate: isSwinging ? -120 : 0,
        y: isSwinging ? -20 : 0
      }}
      transition={{ 
        type: isSwinging ? 'spring' : 'tween', 
        stiffness: 400, 
        damping: 25,
        duration: 0.1
      }}
    >
      {/* Bat Handle */}
      <div className="w-4 h-24 bg-gradient-to-b from-gray-800 to-gray-600 rounded-t-full mx-auto" />
      {/* Bat Blade */}
      <div className="w-12 h-48 bg-gradient-to-b from-[#e5c299] to-[#c19a6b] rounded-b-lg border-x border-black/20 shadow-xl relative overflow-hidden">
        {/* Bat Stickers */}
        <div className="absolute top-4 left-0 w-full h-12 bg-premium-neon/20 flex items-center justify-center">
          <span className="text-[10px] font-black text-white/40 rotate-90 uppercase">VIBE CODING</span>
        </div>
        {/* Grain Lines */}
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute h-full w-[1px] bg-black/5" style={{ left: `${20 * (i+1)}%` }} />
        ))}
      </div>
    </motion.div>
  );
};

export default Bat;
