import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StadiumBackground from '../components/StadiumBackground';
import ScoreBoard from '../components/ScoreBoard';
import Bat from '../components/Bat';
import Ball from '../components/Ball';

const GamePage = ({ onEnd }) => {
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [timer, setTimer] = useState(60);
  const [isSwinging, setIsSwinging] = useState(false);
  const [mousePos, setMousePos] = useState(0.5);
  const [feedback, setFeedback] = useState(null);
  
  // Ball State
  const [ball, setBall] = useState({
    active: false,
    x: 50,
    y: 20,
    size: 10,
    speed: 0.5,
    swing: 0,
    isGolden: false,
    rotation: 0
  });

  const [gameEnded, setGameEnded] = useState(false);
  const ballCountRef = useRef(0);

  const gameLoopRef = useRef();
  const lastTimeRef = useRef();
  const timerIntervalRef = useRef();
  const audioContext = useRef(null);

  // Sounds
  const playSound = (type) => {
    const frequencies = { 'six': 800, 'four': 600, 'hit': 400, 'miss': 200, 'golden': 1200 };
    try {
      if (!audioContext.current) audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioContext.current.createOscillator();
      const gain = audioContext.current.createGain();
      osc.type = type === 'golden' ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(frequencies[type] || 440, audioContext.current.currentTime);
      gain.gain.setValueAtTime(0.1, audioContext.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.current.currentTime + 0.2);
      osc.connect(gain); gain.connect(audioContext.current.destination);
      osc.start(); osc.stop(audioContext.current.currentTime + 0.2);
    } catch (e) {}
  };

  const spawnBall = useCallback(() => {
    ballCountRef.current += 1;
    const isGolden = ballCountRef.current % 5 === 0;
    const difficultyFactor = Math.min(score / 200, 0.5); // Increase speed with score
    const randomSpeed = (0.7 + difficultyFactor) + Math.random() * 0.5;
    const randomSwing = (Math.random() - 0.5) * 0.4; // Swing factor
    
    setBall({
      active: true,
      x: 50 + (Math.random() - 0.5) * 15,
      y: 30,
      size: 10,
      speed: randomSpeed,
      swing: randomSwing,
      isGolden: isGolden,
      rotation: 0
    });
    if (isGolden) playSound('golden');
  }, [score]);

  const handleHit = useCallback(() => {
    if (!ball.active || isSwinging) return;
    
    setIsSwinging(true);
    setTimeout(() => setIsSwinging(false), 250);

    const hitZoneY = ball.y;
    let runs = 0;
    let msg = "";

    // Reaction Window narrows as score increases
    const perfectTolerance = Math.max(4 - (score / 100), 1.5);
    const goodTolerance = Math.max(8 - (score / 100), 4);

    if (hitZoneY > 70 && hitZoneY < 95) {
      const distanceToSweetSpot = Math.abs(hitZoneY - 82);
      const multiplier = ball.isGolden ? 2 : 1;
      
      if (distanceToSweetSpot < perfectTolerance) {
        runs = 6 * multiplier;
        msg = ball.isGolden ? "GOLDEN SIX!!" : "PERFECT SIX!";
        playSound('six');
      } else if (distanceToSweetSpot < goodTolerance) {
        runs = 4 * multiplier;
        msg = "CRACKING FOUR!";
        playSound('four');
      } else {
        runs = (Math.floor(Math.random() * 2) + 1) * multiplier;
        msg = runs >= 2 ? "NICE TWO" : "SINGLE";
        playSound('hit');
      }

      setScore(prev => prev + (runs * combo));
      setCombo(prev => prev + 1);
      setFeedback({ text: msg, runs, isGolden: ball.isGolden });
      setBall(prev => ({ ...prev, active: false }));
    }
  }, [ball, combo, isSwinging, score]);

  // Game Loop
  useEffect(() => {
    const update = (time) => {
      setBall(prev => {
        if (!prev.active) return prev;
        const newY = prev.y + prev.speed;
        const newX = prev.x + (prev.y > 50 ? prev.swing * 2 : prev.swing); // Swing intensifies as it nears
        const newSize = 10 + (newY - 30) * 2;
        if (newY > 105) {
          setCombo(1);
          setFeedback({ text: "OUT!", runs: 0 });
          playSound('miss');
          return { ...prev, active: false };
        }
        return { ...prev, y: newY, x: newX, size: newSize, rotation: prev.rotation + 15 };
      });
      gameLoopRef.current = requestAnimationFrame(update);
    };
    gameLoopRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(gameLoopRef.current);
  }, []);

  useEffect(() => {
    timerIntervalRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          setGameEnded(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    const spawnInterval = setInterval(() => {
      setBall(prev => { if (!prev.active && !gameEnded) spawnBall(); return prev; });
    }, 1200);
    return () => { clearInterval(timerIntervalRef.current); clearInterval(spawnInterval); };
  }, [gameEnded, spawnBall]);

  useEffect(() => { if (gameEnded) onEnd(score); }, [gameEnded, onEnd, score]);

  // Mouse/Touch Tracking
  const handleMove = (e) => {
    const x = e.clientX || (e.touches && e.touches[0].clientX);
    const percent = x / window.innerWidth;
    setMousePos(percent);
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div className="relative w-full h-full cursor-none overflow-hidden" onClick={handleHit}>
      <StadiumBackground />
      <ScoreBoard score={score} combo={combo} timer={timer} />

      <AnimatePresence>
        {feedback && (
          <motion.div
            key={Date.now()}
            initial={{ scale: 0, rotate: -20, opacity: 0 }}
            animate={{ scale: [1, 1.5, 1.2], rotate: [0, 10, -5], opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            onAnimationComplete={() => setTimeout(() => setFeedback(null), 500)}
            className="absolute left-1/2 -translate-x-1/2 top-1/2 z-40"
          >
            <div className={`px-8 py-4 rounded-xl border-4 skew-x-[-10deg] ${
              feedback.isGolden ? 'bg-premium-gold border-white text-black' : 
              feedback.runs >= 6 ? 'bg-premium-neon border-white text-black' : 'bg-white border-premium-neon text-black'
            } shadow-[8px_8px_0px_rgba(0,0,0,1)]`}>
              <h3 className="text-5xl font-black italic uppercase tracking-tighter">
                {feedback.text}
              </h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 z-10">
        {ball.active && (
          <Ball x={ball.x} y={ball.y} size={ball.size} rotation={ball.rotation} isGolden={ball.isGolden} />
        )}
        <Bat position={mousePos} isSwinging={isSwinging} />
      </div>

      <motion.div 
        className="fixed w-10 h-10 border-4 border-premium-neon rounded-full pointer-events-none z-50 flex items-center justify-center"
        animate={{ x: mousePos * window.innerWidth - 20, y: window.innerHeight * 0.85 }}
        transition={{ type: 'spring', damping: 25, stiffness: 400 }}
      >
        <div className="w-1 h-1 bg-premium-neon rounded-full" />
      </motion.div>
    </div>
  );
};

export default GamePage;
