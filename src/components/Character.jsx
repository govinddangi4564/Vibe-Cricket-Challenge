import React from 'react';
import { motion } from 'framer-motion';

const Character = ({ type = 'batsman', isSwinging = false, position = { x: 0, y: 0 } }) => {
  const isBatsman = type === 'batsman';
  
  return (
    <motion.div 
      className="absolute z-30"
      animate={{ 
        x: position.x, 
        y: position.y,
        scale: isSwinging ? 1.1 : 1
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Simple Flat Character Design */}
      <div className="relative flex flex-col items-center">
        {/* Head */}
        <div className={`w-8 h-8 ${isBatsman ? 'bg-blue-800' : 'bg-red-600'} rounded-full mb-[-4px] z-10`} />
        
        {/* Body */}
        <div className={`w-10 h-14 ${isBatsman ? 'bg-blue-700' : 'bg-red-500'} rounded-lg flex items-center justify-center`}>
          {/* Arms/Gloves */}
          {isBatsman && (
            <div className="absolute -left-2 top-4 w-4 h-4 bg-red-500 rounded-full border-2 border-white" />
          )}
        </div>

        {/* Legs */}
        <div className="flex gap-2">
          <div className="w-4 h-8 bg-white rounded-b-md" />
          <div className="w-4 h-8 bg-white rounded-b-md" />
        </div>

        {/* Bat (Only for batsman) */}
        {isBatsman && (
          <motion.div 
            className="absolute -right-4 top-4 w-4 h-16 bg-[#d2b48c] rounded-sm origin-top"
            animate={{ rotate: isSwinging ? -120 : 0 }}
            transition={{ duration: 0.1 }}
          >
            <div className="w-full h-4 bg-[#8b4513] rounded-t-sm" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Character;
