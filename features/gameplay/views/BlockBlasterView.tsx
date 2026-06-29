'use client';

import React, { useRef, useState } from 'react';
import { useGameLoop } from '../hooks/useGameLoop';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export const BlockBlasterView: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'stopped' | 'playing' | 'victory' | 'gameover'>('stopped');

  const { gameState, resetGame, scores } = useGameLoop(canvasRef, (newStatus) => {
    setStatus(newStatus);
  });

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto">
      {/* Game Header (Massive, Bold, and Strictly Geometric - Calibrated) */}
      <div className="text-center mb-4">
        <h2 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tighter text-[#111111] leading-none mb-4 uppercase">
          404: MEETING <span className="text-[#6366F1] bg-[#6366F1]/10 px-4 py-1 rounded-md">DISCONNECTED.</span>
        </h2>
        <p className="font-body text-base text-[#494454] max-w-lg mx-auto font-semibold leading-relaxed mt-4">
          The page you are looking for is napping. While you wait, help Nappy smash some useless meetings below.
        </p>
      </div>

      {/* Game Window Wrapper */}
      <div className="relative w-full aspect-[3/2] border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] bg-white overflow-hidden rounded-lg">
        {/* The Game Canvas */}
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          className="w-full h-full block"
        />

        {/* Framer Motion Floating Score Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <AnimatePresence>
            {scores.map((score) => (
              <motion.div
                key={score.id}
                initial={{ opacity: 0, y: score.y - 10, scale: 0.8 }}
                animate={{ opacity: 1, y: score.y - 40, scale: 1.1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  left: `${(score.x / 600) * 100}%`,
                  top: `${(score.y / 400) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="font-mono text-xs font-bold text-[#6366F1] bg-white border-[1.5px] border-[#111111] px-2.5 py-1 rounded shadow-[2px_2px_0px_#111111]"
              >
                {score.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Game State Overlays */}
        {status !== 'playing' && (
          <div className="absolute inset-0 bg-white/95 flex items-center justify-center z-20 transition-opacity">
            <div className="text-center p-8 border-[2.5px] border-[#111111] bg-white shadow-[4px_4px_0px_#111111] max-w-sm rounded-lg mx-4">
              <h3 className="font-headline text-2xl mb-2 text-[#111111] font-extrabold uppercase">
                {status === 'stopped' && "MEETING BLASTER"}
                {status === 'victory' && "VICTORY!"}
                {status === 'gameover' && "GAME OVER"}
              </h3>
              <p className="font-body text-xs text-[#494454] mb-6 leading-relaxed font-semibold">
                {status === 'stopped' && "Help Nappy smash all boring meetings to let him sleep in peace!"}
                {status === 'victory' && "Nappy smashed every meeting and is now happily celebrating!"}
                {status === 'gameover' && "You missed! The boring meetings ran over time."}
              </p>
              <Button variant="primary" onClick={resetGame}>
                {status === 'stopped' ? "Start Game" : "Play Again"}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Controller Guide */}
      <div className="border-[2.5px] border-[#111111] bg-white py-2.5 px-6 shadow-[4px_4px_0px_#111111] inline-flex items-center gap-3 rounded-md">
        <span className="font-mono text-[10px] text-[#494454] font-extrabold uppercase">USE</span>
        <div className="flex gap-1.5">
          <span className="bg-[#111111] text-white px-2 py-0.5 rounded text-xs font-mono font-bold">A</span>
          <span className="bg-[#111111] text-white px-2 py-0.5 rounded text-xs font-mono font-bold">D</span>
        </div>
        <span className="font-mono text-[10px] text-[#494454] font-extrabold uppercase">OR ARROWS / MOUSE TO MOVE</span>
      </div>
    </div>
  );
};
