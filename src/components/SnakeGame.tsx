import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { Direction, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': 
          if (gameOver) resetGame();
          else setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameOver]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  return (
    <div className="relative flex items-center justify-center p-8 bg-editorial-black border-4 border-[#1a1a1a]">
      <div className="absolute inset-0 bg-primary/5 rounded-none border border-primary/20 pointer-events-none"></div>
      
      <div 
        ref={gameRef}
        className="relative bg-black border-2 border-primary rounded-none overflow-hidden group"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
        }}
      >
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

        {/* Snake segments */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            className="absolute rounded-none"
            style={{
              width: 20,
              height: 20,
              left: segment.x * 20,
              top: segment.y * 20,
              backgroundColor: '#FF00FF',
              boxShadow: '0 0 10px #FF00FF',
              zIndex: snake.length - i
            }}
            initial={false}
            animate={{ scale: 1 }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="absolute bg-primary animate-pulse shadow-[0_0_15px_#00FFD1]"
          style={{
            width: 20,
            height: 20,
            left: food.x * 20,
            top: food.y * 20,
          }}
        />

        {/* Labels from design */}
        <div className="absolute top-2 left-2 text-[8px] font-mono text-primary/40 uppercase tracking-widest pointer-events-none">Hardware_Buffer: 400x400</div>
        <div className="absolute bottom-2 right-2 text-[8px] font-mono text-primary/40 uppercase tracking-widest pointer-events-none">Sync_State: Locked</div>

        {/* Game Over Overlay */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 border border-primary/30">
            {gameOver ? (
              <>
                <h3 className="text-3xl font-black text-secondary mb-4 drop-shadow-[0_0_10px_rgba(255,0,255,1)] tracking-tighter italic">SYSTEM FAILURE</h3>
                <button 
                  onClick={resetGame}
                  className="px-6 py-2 bg-secondary text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all transform hover:-skew-x-12"
                >
                  REBOOT
                </button>
              </>
            ) : (
              <>
                <h3 className="text-3xl font-black text-primary mb-4 drop-shadow-[0_0_10px_rgba(0,255,209,1)] tracking-tighter italic">STANDBY</h3>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-6 py-2 bg-primary text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all transform hover:-skew-x-12 shadow-[0_0_20px_rgba(0,255,209,0.5)]"
                >
                  RESUME
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="absolute -top-12 left-0 w-full flex justify-between items-end pb-2 border-b border-primary/20">
        <div className="flex flex-col">
          <span className="text-[10px] text-secondary font-bold uppercase tracking-[0.2em]">Active Link [01]</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[8px] font-mono text-primary/50 uppercase">Grid_Locked_Ready</span>
        </div>
      </div>
    </div>
  );
}
