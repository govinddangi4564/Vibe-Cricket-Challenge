import React from 'react';
import { motion } from 'framer-motion';

const StadiumBackground = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-premium-dark">
      {/* Stadium Image Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-screen scale-110"
        style={{ backgroundImage: 'url("/assets/stadium.png")' }}
      />
      
      {/* Stadium Ground (Perspective) */}
      <div 
        className="absolute bottom-0 w-full h-[60%] bg-[#1a3a1a]" 
        style={{ 
          perspective: '1000px',
          transformStyle: 'preserve-3d'
        }}
      >
        <div 
          className="w-full h-full origin-bottom"
          style={{ 
            background: 'radial-gradient(ellipse at center, #2d5a27 0%, #1a3a1a 100%)',
            transform: 'rotateX(60deg)',
            backgroundImage: 'repeating-linear-gradient(0deg, transparent 0px, rgba(255,255,255,0.05) 1px, transparent 2px, transparent 40px)'
          }}
        >
          {/* Pitch */}
          <div className="absolute left-1/2 -translate-x-1/2 w-[150px] h-full bg-[#d2b48c] opacity-80 shadow-[0_0_20px_rgba(0,242,255,0.3)]" />
        </div>
      </div>

      {/* Stadium Lights */}
      <div className="absolute top-0 w-full flex justify-between px-10 pt-10">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="relative">
            <div className="w-16 h-8 bg-white/10 rounded-full blur-xl" />
            <div className="absolute top-0 w-16 h-4 bg-white/80 rounded-full shadow-[0_0_50px_rgba(255,255,255,0.8)]" />
          </div>
        ))}
      </div>

      {/* Crowd Silhouettes (Simple animated lines/dots) */}
      <div className="absolute top-[30%] w-full h-[20%] flex flex-wrap justify-center gap-1 opacity-20">
        {[...Array(200)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1 + Math.random(), repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-t-full"
          />
        ))}
      </div>

      {/* Atmospheric Fog */}
      <div className="absolute inset-0 bg-gradient-to-t from-premium-dark via-transparent to-premium-dark/50" />
    </div>
  );
};

export default StadiumBackground;
