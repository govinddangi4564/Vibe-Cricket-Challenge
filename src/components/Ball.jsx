import React from 'react';
import { motion } from 'framer-motion';

const Ball = ({ x, y, size, rotation, isGolden }) => {
  return (
    <motion.div 
      className="absolute z-20 pointer-events-none"
      style={{ 
        left: `${x}%`, 
        top: `${y}%`,
        width: size,
        height: size
      }}
    >
      <div 
        className={`w-full h-full rounded-full shadow-2xl relative overflow-hidden transition-all duration-300 ${
          isGolden ? 'animate-pulse' : ''
        }`}
        style={{ 
          transform: `rotate(${rotation}deg)`,
          background: isGolden 
            ? 'radial-gradient(circle at 30% 30%, #fbbf24 0%, #d97706 100%)'
            : 'radial-gradient(circle at 30% 30%, #ef4444 0%, #991b1b 100%)',
          boxShadow: isGolden ? '0 0 30px #fbbf24' : '0 10px 15px rgba(0,0,0,0.5)'
        }}
      >
        {/* Seam */}
        <div className={`absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 ${isGolden ? 'bg-white' : 'bg-white/40'}`} />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black/20 -translate-y-[2px]" />
        
        {/* Highlight */}
        <div className="absolute top-1 left-1 w-[30%] h-[30%] bg-white/40 rounded-full blur-[1px]" />
      </div>
    </motion.div>
  );
};

export default Ball;
