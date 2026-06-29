'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface MascotCardProps {
  id: 'nappy' | 'wakey' | 'drowsy';
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

export const MascotCard: React.FC<MascotCardProps> = ({
  id,
  title,
  description,
  selected,
  onSelect,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const playSelectTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      if (id === 'nappy') osc.frequency.setValueAtTime(330, now); // E4
      else if (id === 'wakey') osc.frequency.setValueAtTime(440, now); // A4
      else if (id === 'drowsy') osc.frequency.setValueAtTime(261.63, now); // C4
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(now + 0.15);
    } catch (e) {}
  };

  const handleSelect = () => {
    playSelectTone();
    onSelect();
  };

  const wakeyVibrate = {
    x: [0, -2, 2, -2, 2, 0],
    y: [0, 1, -1, 1, -1, 0],
    transition: {
      duration: 0.15,
      repeat: Infinity,
      ease: 'linear' as const
    }
  };

  return (
    <div
      onClick={handleSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative bg-white border-[2.5px] border-[#111111] p-4 rounded-lg cursor-pointer transition-all duration-100 select-none ${
        selected
          ? 'ring-[3.5px] ring-[#6366F1] ring-offset-2 shadow-none translate-x-[2px] translate-y-[2px]'
          : 'shadow-[4px_4px_0px_#111111] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#111111]'
      }`}
    >
      {/* Mascot Render Area */}
      <div
        className={`w-full aspect-square border-b-[2.5px] border-[#111111] rounded-md mb-4 flex items-center justify-center overflow-hidden relative ${
          id === 'nappy' ? 'bg-[#eaedff]' : ''
        } ${id === 'wakey' ? 'bg-[#e0f2fe]' : ''} ${
          id === 'drowsy' ? 'bg-[#e0e7ff]' : ''
        }`}
      >
        {/* Nappy (Purple Mascot) */}
        {id === 'nappy' && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div className="absolute top-2 right-4 flex flex-col gap-1 opacity-60">
              <motion.span
                animate={{ y: [-2, -12], opacity: [0, 1, 0], x: [0, 5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                className="font-headline text-[10px] text-[#6366F1] font-bold"
              >
                z
              </motion.span>
              <motion.span
                animate={{ y: [-2, -14], opacity: [0, 1, 0], x: [0, -5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
                className="font-headline text-[12px] text-[#6366F1] font-bold"
              >
                Z
              </motion.span>
            </div>

            <motion.div
              animate={isHovered ? { y: [0, -4, 0] } : { y: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-20 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-xl relative flex flex-col items-center shadow-[4px_4px_0px_#111111]"
            >
              <div className="absolute -top-2.5 -left-1 w-6 h-5 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-lg"></div>
              <div className="absolute -top-2.5 -right-1 w-6 h-5 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-lg"></div>
              <div className="w-full h-6 bg-[#111111] mt-3.5 flex items-center justify-center gap-3">
                <div className="w-2.5 h-0.5 bg-white/40 rounded-full"></div>
                <div className="w-2.5 h-0.5 bg-white/40 rounded-full"></div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Wakey (Electric Blue with Antennae & Sparkles) */}
        {id === 'wakey' && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <AnimatePresence>
              {isHovered && (
                <>
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-2 left-2 text-[#FFB000]"
                  >
                    <Sparkles className="w-4 h-4 fill-[#FFB000]" />
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute bottom-2 right-2 text-[#FFB000]"
                  >
                    <Sparkles className="w-4 h-4 fill-[#FFB000]" />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <motion.div
              animate={isHovered ? wakeyVibrate : {}}
              className="w-20 h-20 bg-[#3b82f6] border-[2.5px] border-[#111111] rounded-xl relative flex flex-col items-center shadow-[4px_4px_0px_#111111]"
            >
              {/* Alert Antennae (User Override - Electric Blue with Alert Antennae) */}
              <div className="absolute -top-4 left-3 w-1.5 h-4 bg-[#111111] rounded-full">
                <div className="absolute -top-1.5 -left-1 w-3 h-3 bg-[#FFB000] rounded-full border border-[#111111]"></div>
              </div>
              <div className="absolute -top-4 right-3 w-1.5 h-4 bg-[#111111] rounded-full">
                <div className="absolute -top-1.5 -left-1 w-3 h-3 bg-[#FFB000] rounded-full border border-[#111111]"></div>
              </div>

              {/* Ears */}
              <div className="absolute -top-2.5 -left-1 w-6 h-5 bg-[#3b82f6] border-[2.5px] border-[#111111] rounded-lg"></div>
              <div className="absolute -top-2.5 -right-1 w-6 h-5 bg-[#3b82f6] border-[2.5px] border-[#111111] rounded-lg"></div>

              {/* Visor */}
              <div className="w-full h-6 bg-[#111111] mt-3.5 flex items-center justify-center gap-3">
                <div className="w-3 h-3 bg-white border border-[#111111] rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#111111] rounded-full"></div>
                </div>
                <div className="w-3 h-3 bg-white border border-[#111111] rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#111111] rounded-full"></div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Drowsy (Blue Mascot with expanding bubble) */}
        {id === 'drowsy' && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <motion.div
              animate={{
                scale: [0, 1.4, 1.4, 0],
                opacity: [0, 0.8, 0.8, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute left-[55%] bottom-[45%] w-5 h-5 bg-blue-200/50 border border-blue-400 rounded-full z-20"
            />

            <motion.div
              animate={isHovered ? { rotate: [0, -5, 5, 0] } : {}}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 bg-[#1E40AF] border-[2.5px] border-[#111111] rounded-xl relative flex flex-col items-center shadow-[4px_4px_0px_#111111]"
            >
              <div className="absolute -top-2.5 -left-1 w-6 h-5 bg-[#1E40AF] border-[2.5px] border-[#111111] rounded-lg"></div>
              <div className="absolute -top-2.5 -right-1 w-6 h-5 bg-[#1E40AF] border-[2.5px] border-[#111111] rounded-lg"></div>
              <div className="w-full h-6 bg-[#111111] mt-3.5 flex items-center justify-center gap-3">
                <div className="w-3 h-1 bg-white/20 rounded-full"></div>
                <div className="w-3 h-1 bg-white/20 rounded-full"></div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      <h3 className="font-headline text-sm font-extrabold text-[#111111] mb-1">
        {title}
      </h3>
      <p className="font-body text-[11px] text-[#494454] leading-tight">
        {description}
      </p>
    </div>
  );
};
