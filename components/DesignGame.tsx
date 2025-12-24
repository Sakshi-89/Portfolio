
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Zap, 
  Trophy, 
  RefreshCw, 
  AlertCircle, 
  Info, 
  X,
  Layout,
  MousePointer2,
  Box,
  Circle,
  Triangle,
  Skull
} from 'lucide-react';

interface FallingObject {
  id: number;
  x: number; // percentage
  y: number; // pixels
  type: 'asset' | 'bug';
  points: number;
  icon: React.ReactNode;
  speed: number;
}

const ASSET_TYPES = [
  { icon: <Box size={24} className="text-blue-400" />, points: 10, type: 'asset' as const },
  { icon: <Circle size={24} className="text-emerald-400" />, points: 20, type: 'asset' as const },
  { icon: <Triangle size={24} className="text-violet-400" />, points: 30, type: 'asset' as const },
  { icon: <Sparkles size={24} className="text-yellow-400" />, points: 50, type: 'asset' as const },
  { icon: <AlertCircle size={24} className="text-red-500" />, points: 0, type: 'bug' as const }, // Bug now stops game instead of just points
];

const DesignGame: React.FC = () => {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [objects, setObjects] = useState<FallingObject[]>([]);
  const [playerPosition, setPlayerPosition] = useState(50); // percentage
  const [gameEndedByBug, setGameEndedByBug] = useState(false);
  
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);
  const lastTimeRef = useRef<number>(0);
  const spawnTimerRef = useRef<number>(0);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setObjects([]);
    setIsPlaying(true);
    setShowRules(false);
    setGameEndedByBug(false);
    lastTimeRef.current = performance.now();
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!gameAreaRef.current) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPlayerPosition(Math.max(5, Math.min(95, x)));
  };

  const spawnObject = useCallback(() => {
    const randomType = ASSET_TYPES[Math.floor(Math.random() * ASSET_TYPES.length)];
    const newObj: FallingObject = {
      id: Date.now() + Math.random(),
      x: Math.random() * 90 + 5,
      y: -50,
      ...randomType,
      speed: Math.random() * 2 + 3,
    };
    setObjects(prev => [...prev, newObj]);
  }, []);

  const update = useCallback((time: number) => {
    if (!isPlaying) return;

    const deltaTime = time - lastTimeRef.current;
    lastTimeRef.current = time;

    // Timer logic
    if (deltaTime > 0) {
      spawnTimerRef.current += deltaTime;
      if (spawnTimerRef.current > 600) { // Spawn every 0.6s
        spawnObject();
        spawnTimerRef.current = 0;
      }
    }

    setObjects(prev => {
      const next = prev.map(obj => ({ ...obj, y: obj.y + obj.speed }));
      
      const playerX = playerPosition;
      const collisionY = 480;
      
      let stopGame = false;

      const filtered = next.filter(obj => {
        if (obj.y > 600) return false;

        if (obj.y > collisionY - 20 && obj.y < collisionY + 40) {
          if (Math.abs(obj.x - playerX) < 10) {
            if (obj.type === 'bug') {
              stopGame = true;
              return false;
            }
            setScore(s => Math.max(0, s + obj.points));
            return false;
          }
        }
        return true;
      });

      if (stopGame) {
        setIsPlaying(false);
        setGameEndedByBug(true);
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
      }

      return filtered;
    });

    if (isPlaying) {
      requestRef.current = requestAnimationFrame(update);
    }
  }, [isPlaying, playerPosition, spawnObject]);

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(update);
      const timerInterval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => {
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
        clearInterval(timerInterval);
      };
    }
  }, [isPlaying, update]);

  useEffect(() => {
    if (!isPlaying && score > highScore) {
      setHighScore(score);
    }
  }, [isPlaying, score, highScore]);

  return (
    <section className="py-32 px-6 max-w-5xl mx-auto overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          Asset Collector
        </h2>
        <p className="text-gray-400 text-lg">Build your library. <span className="text-red-400 font-bold">Avoid Bugs at all costs!</span></p>
      </div>

      <div 
        ref={gameAreaRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleMouseMove}
        className={`relative h-[600px] w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col items-center justify-center cursor-none transition-colors duration-300 ${gameEndedByBug ? 'border-red-500/50' : ''}`}
      >
        {/* Game UI Overlay */}
        <div className="absolute top-8 left-10 right-10 z-20 flex justify-between items-center">
          <div className="flex gap-10">
            <div>
              <div className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-1">Score</div>
              <div className="text-4xl font-black text-blue-500">{score}</div>
            </div>
            <div>
              <div className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-1">Time</div>
              <div className={`text-4xl font-mono font-bold ${timeLeft <= 5 && isPlaying ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                {timeLeft}s
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-gray-500 text-[10px] uppercase tracking-widest font-bold mb-1">Record</div>
              <div className="text-2xl font-bold text-white flex items-center justify-end gap-2">
                <Trophy size={18} className="text-yellow-500" />
                {highScore}
              </div>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); setShowRules(true); }}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all border border-white/10"
            >
              <Info size={22} />
            </button>
          </div>
        </div>

        {/* Falling Objects */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {objects.map((obj) => (
            <div
              key={obj.id}
              className="absolute transform -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${obj.x}%`, top: `${obj.y}px` }}
            >
              <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg ${obj.type === 'bug' ? 'animate-pulse' : ''}`}>
                {obj.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Player Collector (Frame) */}
        <div 
          className="absolute bottom-16 z-10 pointer-events-none transition-transform duration-75 ease-out"
          style={{ left: `${playerPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="relative group">
            <div className={`absolute -inset-4 blur-xl rounded-full opacity-50 transition-colors ${gameEndedByBug ? 'bg-red-500' : 'bg-blue-500/20'}`}></div>
            <div className={`w-32 h-20 bg-white/10 backdrop-blur-xl border-2 rounded-2xl flex flex-col items-center justify-center shadow-lg transition-colors ${gameEndedByBug ? 'border-red-500 shadow-red-500/30' : 'border-blue-500 shadow-blue-500/30'}`}>
              <Layout size={24} className={gameEndedByBug ? 'text-red-500' : 'text-blue-500'} />
              <div className={`text-[10px] font-bold uppercase tracking-tighter ${gameEndedByBug ? 'text-red-400' : 'text-blue-400'}`}>
                {gameEndedByBug ? 'CRASHED' : 'Design System'}
              </div>
            </div>
            <div className="absolute -top-6 left-0">
              <MousePointer2 size={16} className={`text-white transition-colors ${gameEndedByBug ? 'fill-red-500' : 'fill-blue-500'}`} />
            </div>
          </div>
        </div>

        {/* Start / Game Over Screens */}
        <AnimatePresence>
          {(!isPlaying || showRules) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 bg-gray-950/90 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center rounded-[2.5rem]"
            >
              {showRules ? (
                <>
                  <button 
                    onClick={() => setShowRules(false)}
                    className="absolute top-8 right-10 p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                  >
                    <X size={28} />
                  </button>
                  <h3 className="text-3xl font-bold mb-8 tracking-tight">Mission Brief</h3>
                  <div className="grid gap-4 max-w-sm text-left">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400">
                        <Box size={20} />
                      </div>
                      <p className="text-sm text-gray-400">Collect <span className="text-white font-bold">Assets</span> to build score.</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/20 flex items-center gap-4 border-l-4 border-l-red-500">
                      <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center text-red-500">
                        <AlertCircle size={20} />
                      </div>
                      <p className="text-sm text-gray-400">Touching a <span className="text-red-500 font-bold uppercase tracking-widest">Bug</span> will stop the game immediately!</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowRules(false)}
                    className="mt-10 px-10 py-4 bg-white text-gray-950 rounded-full font-bold hover:bg-gray-200 transition-colors"
                  >
                    Confirm Specs
                  </button>
                </>
              ) : (gameEndedByBug || timeLeft === 0) ? (
                <>
                  {gameEndedByBug ? (
                    <Skull size={80} className="text-red-500 mb-6 animate-pulse" />
                  ) : (
                    <Trophy size={80} className="text-yellow-500 mb-6" />
                  )}
                  
                  <h3 className="text-5xl font-black mb-2 uppercase tracking-tight">
                    {gameEndedByBug ? 'System Crash' : 'Sprint Finish'}
                  </h3>
                  
                  <div className="mb-10">
                    <p className="text-gray-400 text-lg">
                      {gameEndedByBug ? 'The session was terminated by a bug hit.' : 'The sprint time has elapsed.'}
                    </p>
                    <p className="text-gray-400 text-sm mb-2">Final Score</p>
                    <p className="text-7xl font-black text-white">{score}</p>
                  </div>

                  <button 
                    onClick={startGame}
                    className={`flex items-center gap-3 px-10 py-4 text-white rounded-full font-bold text-xl transition-all transform hover:scale-105 shadow-xl ${gameEndedByBug ? 'bg-red-600 hover:bg-red-500 shadow-red-600/20' : 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20'}`}
                  >
                    <RefreshCw size={24} />
                    {gameEndedByBug ? 'Try Again' : 'New Sprint'}
                  </button>
                </>
              ) : (
                <>
                  <Layout size={80} className="text-blue-500 mb-6" />
                  <h3 className="text-4xl font-bold mb-4">Start the Sprint?</h3>
                  <p className="text-gray-400 text-lg mb-10 max-w-xs">Catch icons to score. Touching a single red bug ends the game!</p>
                  <button 
                    onClick={startGame}
                    className="px-12 py-5 bg-white text-gray-950 rounded-full font-bold text-xl hover:bg-gray-200 transition-all transform hover:scale-105 shadow-xl"
                  >
                    Launch Session
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Background Elements */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <div className="w-full h-full grid grid-cols-6 divide-x divide-white/10">
            {[...Array(6)].map((_, i) => <div key={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignGame;
