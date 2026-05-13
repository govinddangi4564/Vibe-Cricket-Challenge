import React, { useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import { motion } from 'framer-motion';

const TimingBar = forwardRef(({ isActive }, ref) => {
  const [indicatorPos, setIndicatorPos] = useState(0);
  const [direction, setDirection] = useState(1);

  useImperativeHandle(ref, () => ({
    getPos: () => indicatorPos
  }));

  useEffect(() => {
    if (!isActive) {
      setIndicatorPos(0);
      return;
    }

    let animationFrame;
    const speed = 2.5; // Adjust speed

    const animate = () => {
      setIndicatorPos(prev => {
        let next = prev + direction * speed;
        if (next >= 100) {
          setDirection(-1);
          next = 100;
        } else if (next <= 0) {
          setDirection(1);
          next = 0;
        }
        return next;
      });
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isActive, direction]);

  // Expose current position via callback or ref if needed, 
  // but for simplicity we'll handle the hit logic here or in parent
  
  return (
    <div className="relative w-full flex flex-col items-center z-40">
      <div className="relative w-full h-8 bg-black/60 rounded-full border-4 border-white/40 p-1 backdrop-blur-md">
        {/* The Gradient Bar */}
        <div className="absolute inset-1 rounded-full timing-bar-gradient opacity-80" />
        
        {/* Sweet Spot Highlight (65% to 85%) */}
        <div className="absolute top-1 bottom-1 left-[65%] w-[20%] bg-white/20 rounded-md shadow-[0_0_15px_rgba(255,255,255,0.2)] z-10" />

        {/* Sliding Indicator */}
        <motion.div 
          className="absolute top-[-6px] bottom-[-6px] w-5 bg-white rounded-full shadow-[0_0_20px_white] z-20 border-2 border-black/20"
          style={{ left: `${indicatorPos}%` }}
        />
      </div>
    </div>
  );
});

export default TimingBar;
