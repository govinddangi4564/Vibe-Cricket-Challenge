import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import StartScreen from './pages/StartScreen';
import GamePage from './pages/GamePage';
import GameOverModal from './components/GameOverModal';

function App() {
  const [gameState, setGameState] = useState('START'); // START, PLAYING, GAME_OVER
  const [lastScore, setLastScore] = useState(0);
  const [highScore, setHighScore] = useState(
    parseInt(localStorage.getItem('cricketHighScore') || '0')
  );

  const startGame = () => {
    setGameState('PLAYING');
  };

  const endGame = (score) => {
    setLastScore(score);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('cricketHighScore', score.toString());
    }
    setGameState('GAME_OVER');
  };

  const resetGame = () => {
    setGameState('START');
  };

  return (
    <div className="h-screen w-screen relative bg-premium-dark overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {gameState === 'START' && (
          <StartScreen key="start" onStart={startGame} highScore={highScore} />
        )}
        {gameState === 'PLAYING' && (
          <GamePage key="game" onEnd={endGame} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {gameState === 'GAME_OVER' && (
          <GameOverModal 
            key="gameover"
            score={lastScore} 
            highScore={highScore} 
            onRestart={startGame}
            onHome={resetGame}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
