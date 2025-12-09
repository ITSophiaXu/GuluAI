import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Maximize2, Volume2 } from 'lucide-react';

export const VideoPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Simulation of "playing" the animation
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.5;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const restart = () => {
    setIsPlaying(true);
    setProgress(0);
  };

  // Math Data
  // Circle radius 6. Arc = PI. Circumference = 12PI.
  // Fraction = PI / 12PI = 1/12.
  // Angle = 360 / 12 = 30 degrees.
  const cx = 400;
  const cy = 225; // 16:9 center roughly
  const r = 120; // Visual radius
  
  // Calculate end point of arc (starts at 3 o'clock, goes counter-clockwise 30deg)
  // SVG coordinates: 0 deg is 3 o'clock. counter-clockwise needs negative angle in sin?
  // Actually usually standard trig: x = cx + r*cos(a), y = cy + r*sin(a) (y is inverted in SVG)
  // Let's draw from 0 deg to -30 deg (330 deg).
  
  const startAngle = 0;
  const endAngle = -30 * (Math.PI / 180);
  
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy + r * Math.sin(startAngle); // sin(0) = 0
  
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy + r * Math.sin(endAngle);

  // SVG Path for the arc
  const arcPath = `M ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2}`;

  // Normalized progress for animation phases
  // 0-30%: Draw Circle
  // 30-60%: Draw Radius & Arc
  // 60-100%: Show Labels
  
  const drawCircle = progress > 5;
  const drawSector = progress > 30;
  const showLabels = progress > 60;

  return (
    <div className="relative w-full aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col group select-none">
      
      {/* Visual Stage */}
      <div className="flex-1 relative flex items-center justify-center">
        <svg viewBox="0 0 800 450" className="w-full h-full">
          {/* Grid Background (Subtle) */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
          </pattern>
          <rect width="800" height="450" fill="url(#grid)" />

          {/* Main Circle */}
          <motion.circle 
            cx={cx} cy={cy} r={r} 
            fill="none" 
            stroke="#475569" 
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: drawCircle ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Active Sector (The Pizza Slice) */}
          <AnimatePresence>
            {drawSector && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {/* Radius Lines */}
                <line x1={cx} y1={cy} x2={x1} y2={y1} stroke="#7c3aed" strokeWidth="2" strokeDasharray="4 4" />
                <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#7c3aed" strokeWidth="2" />
                
                {/* The Arc */}
                <path d={arcPath} fill="none" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
                
                {/* Highlight Area */}
                <path d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2} Z`} fill="rgba(124, 58, 237, 0.2)" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Labels */}
          <AnimatePresence>
            {showLabels && (
              <motion.g
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <text x={cx + 60} y={cy - 10} fill="white" fontSize="16" fontFamily="sans-serif">r = 6</text>
                <text x={x2 + 10} y={y2} fill="#a78bfa" fontSize="16" fontWeight="bold" fontFamily="sans-serif">Arc = π</text>
                
                {/* Formula Hint */}
                <text x="50" y="400" fill="#94a3b8" fontSize="14" fontFamily="sans-serif">
                   公式：弧长 / 周长 = θ / 360°
                </text>
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {/* Play Overlay (Only when paused and not started) */}
        {!isPlaying && progress === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-10">
            <button 
              onClick={togglePlay}
              className="w-16 h-16 bg-violet-600 rounded-full flex items-center justify-center text-white hover:bg-violet-500 hover:scale-105 transition-all shadow-lg shadow-violet-500/40"
            >
              <Play fill="currentColor" className="ml-1" />
            </button>
          </div>
        )}
      </div>

      {/* Controls Bar */}
      <div className="h-14 bg-slate-950 flex items-center px-4 gap-4 z-20">
        <button onClick={togglePlay} className="text-slate-300 hover:text-white transition-colors">
          {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
        </button>
        
        <button onClick={restart} className="text-slate-300 hover:text-white transition-colors">
          <RotateCcw size={18} />
        </button>

        {/* Progress Bar */}
        <div className="flex-1 group/bar h-full flex items-center cursor-pointer">
          <div className="w-full h-1 bg-slate-700 rounded-full relative overflow-hidden group-hover/bar:h-2 transition-all">
            <div 
              className="absolute top-0 left-0 h-full bg-violet-500 transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="text-xs text-slate-400 font-mono">
          00:{Math.floor(progress / 100 * 15).toString().padStart(2, '0')} / 00:15
        </div>

        <button className="text-slate-300 hover:text-white">
          <Volume2 size={18} />
        </button>
        <button className="text-slate-300 hover:text-white">
          <Maximize2 size={18} />
        </button>
      </div>
    </div>
  );
};