import React, { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls, Environment, Stars } from '@react-three/drei';
import ScoreBoard from '../components/ScoreBoard';
import Stadium3D from '../components/Stadium3D';
import Ball3D from '../components/Ball3D';
import Stumps3D from '../components/Stumps3D';
import Player3D from '../components/Player3D';
import TimingBar from '../components/TimingBar';

const GamePage = ({ onEnd }) => {
  const [score, setScore] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [isSwinging, setIsSwinging] = useState(false);
  const [ball, setBall] = useState({ active: false, x: 0, y: 0.5, z: -50, speed: 0.5, isGolden: false });
  const [feedback, setFeedback] = useState(null);
  const [isStumpHit, setIsStumpHit] = useState(false);
  const [mousePos, setMousePos] = useState(0);
  
  const timingRef = useRef();
  const gameEnded = wickets >= 6;

  // Sound Effects
  const playSound = (type) => {
    const frequencies = { 'six': 800, 'four': 600, 'hit': 400, 'miss': 200, 'wicket': 150, 'swoosh': 300 };
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(frequencies[type] || 440, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
  };

  const spawnBall = useCallback(() => {
    if (gameEnded || ball.active) return;
    setIsStumpHit(false);
    const isGolden = Math.random() > 0.8;
    setBall({
      active: true,
      x: (Math.random() - 0.5) * 1.5,
      y: 0.5,
      z: -50,
      speed: 0.4 + Math.random() * 0.3, // Significantly slower
      isGolden
    });
  }, [gameEnded, ball.active]);

  const handleHit = () => {
    if (!ball.active) {
      if (!gameEnded) spawnBall();
      return;
    }
    
    if (isSwinging) return;
    setIsSwinging(true);
    playSound('swoosh');
    setTimeout(() => setIsSwinging(false), 500);

    const hitPos = timingRef.current?.getPos() || 0;
    
    // Check if ball is in hit zone (Z between 1 and 10) - Wider window
    if (ball.z > 1 && ball.z < 10) {
      let runs = 0;
      let msg = "";
      let color = "bg-green-500";

      if (hitPos >= 65 && hitPos <= 85) {
        const distFromCenter = Math.abs(hitPos - 75);
        if (distFromCenter < 5) {
          runs = 6;
          msg = "MAGNIFICENT SIX!";
          playSound('six');
        } else {
          runs = 4;
          msg = "CRACKING FOUR!";
          playSound('four');
        }
      } else if (hitPos >= 50 && hitPos <= 95) {
        runs = Math.random() > 0.5 ? 2 : 1;
        msg = `${runs} RUNS`;
        playSound('hit');
      } else {
        setWickets(prev => prev + 1);
        msg = "BOWLED!";
        color = "bg-red-600";
        playSound('wicket');
        setIsStumpHit(true); // Now we set stump hit on miss
        setBall(prev => ({ ...prev, active: false }));
        setFeedback({ text: msg, color });
        return;
      }

      setScore(prev => prev + runs);
      setFeedback({ text: msg, color });
      setBall(prev => ({ ...prev, active: false }));
    }
  };

  // 3D Game Loop
  useEffect(() => {
    let animationFrame;
    const update = () => {
      setBall(prev => {
        if (!prev.active) return prev;
        const nextZ = prev.z + prev.speed;
        
        if (nextZ > 12) {
          // Ball went past the batsman
          setBall(prevB => ({ ...prevB, active: false }));
          
          // Logic: Only a wicket if it was a "Bowled" (Hitting stumps) 
          // or if the user swung and missed.
          // For simplicity: If user didn't click, it's just a dot ball.
          // This prevents "consuming unnecessary balls".
          setFeedback({ text: "DOT BALL", color: 'bg-slate-600' });
          return { ...prev, active: false };
        }
        
        return { ...prev, z: nextZ };
      });
      animationFrame = requestAnimationFrame(update);
    };
    animationFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!ball.active && !gameEnded) {
        spawnBall();
      }
    }, 4000); // 4 seconds delay for a better flow
    return () => clearInterval(interval);
  }, [ball.active, gameEnded, spawnBall]);

  useEffect(() => {
    if (gameEnded) setTimeout(() => onEnd(score), 3000);
  }, [gameEnded, onEnd, score]);

  const onMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    setMousePos(x);
  };

  return (
    <div className="relative w-full h-full bg-[#020617] overflow-hidden" onMouseMove={onMouseMove} onClick={handleHit}>
      <div className="absolute inset-0">
        <Canvas shadows>
          <Suspense fallback={null}>
            <PerspectiveCamera makeDefault position={[0, 5, 18]} fov={40} />
            <OrbitControls 
              enableZoom={false} 
              enablePan={false} 
              minPolarAngle={Math.PI / 3} 
              maxPolarAngle={Math.PI / 3}
              minAzimuthAngle={-Math.PI / 10}
              maxAzimuthAngle={Math.PI / 10}
            />
            
            <Stadium3D />
            
            {/* Stumps at both ends */}
            <Stumps3D position={[0, -2, -50]} isHit={false} /> {/* Bowler End */}
            <Stumps3D position={[0, -2, 5.5]} isHit={isStumpHit} /> {/* Batsman End */}
            
            {/* Players - Bat is now integrated inside Player3D */}
            <Player3D type="batsman" position={[mousePos, -2, 5]} isSwinging={isSwinging} />
            <Player3D type="bowler" position={[0, -2, -55]} />
            
            {ball.active && (
              <Ball3D position={ball} isGolden={ball.isGolden} />
            )}
          </Suspense>
        </Canvas>
      </div>

      {/* Next Ball Countdown Indicator */}
      {!ball.active && !gameEnded && (
        <div className="absolute top-32 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
          <div className="text-white/30 font-black italic text-xl uppercase tracking-[0.3em] mb-2">Next Delivery</div>
          <div className="flex gap-2">
            <motion.div 
              animate={{ opacity: [0.2, 1, 0.2] }} 
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-3 h-3 rounded-full bg-yellow-400" 
            />
            <motion.div 
              animate={{ opacity: [0.2, 1, 0.2] }} 
              transition={{ repeat: Infinity, duration: 1, delay: 0.3 }}
              className="w-3 h-3 rounded-full bg-yellow-400" 
            />
            <motion.div 
              animate={{ opacity: [0.2, 1, 0.2] }} 
              transition={{ repeat: Infinity, duration: 1, delay: 0.6 }}
              className="w-3 h-3 rounded-full bg-yellow-400" 
            />
          </div>
        </div>
      )}

      {/* Broadcast Style Overlay UI */}
      <div className="absolute inset-0 pointer-events-none">
        <ScoreBoard score={score} wickets={wickets} />
        
        {/* Timing Bar at bottom center */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-md">
          <TimingBar ref={timingRef} isActive={ball.active} />
        </div>

        {/* Speed Indicator */}
        {ball.active && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md px-4 py-1 rounded-full border border-white/10">
            <span className="text-white font-bold italic text-sm">{(ball.speed * 100).toFixed(0)} km/h</span>
          </div>
        )}
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            key={Date.now()}
            initial={{ scale: 0, y: 100, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            onAnimationComplete={() => setTimeout(() => setFeedback(null), 1200)}
            className="absolute left-1/2 -translate-x-1/2 top-1/4 z-50 pointer-events-none"
          >
            <div className={`px-16 py-10 rounded-2xl border-4 skew-x-[-15deg] ${feedback.color} text-white font-black italic text-8xl shadow-[10px_10px_0px_rgba(0,0,0,1)] text-stroke`}>
              {feedback.text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 right-6 text-white/30 text-[10px] font-bold uppercase tracking-widest">
        MOVE MOUSE TO AIM • CLICK TO HIT
      </div>
    </div>
  );
};

export default GamePage;
