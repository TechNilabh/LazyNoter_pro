'use client';

import React, { useState, useRef } from 'react';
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

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (typeof window === 'undefined') return;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    let url = '';
    let loop = false;

    if (id === 'nappy') {
      url = 'https://res.cloudinary.com/dg361q5uv/video/upload/v1782727993/cartoon-snore-whistling-male-bosnow-1-00-04_jlmlcf.mp3';
    } else if (id === 'wakey') {
      url = 'https://res.cloudinary.com/dg361q5uv/video/upload/v1782727998/mixkit-software-interface-remove-2576_opuogd.wav';
      loop = true;
    } else if (id === 'drowsy') {
      url = 'https://res.cloudinary.com/dg361q5uv/video/upload/v1782727992/soundreality-pop-423717_eqdwec.mp3';
    }

    if (url) {
      const audio = new Audio(url);
      audio.loop = loop;
      audio.volume = 0.3;
      audio.play().catch(() => {});
      audioRef.current = audio;
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  };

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
      type: "keyframes" as const,
      duration: 0.15,
      repeat: Infinity,
      ease: 'linear' as const
    }
  };

  return (
    <div
      onClick={handleSelect}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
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
        } ${id === 'wakey' ? 'bg-[#fffbeb]' : ''} ${
          id === 'drowsy' ? 'bg-[#eff6ff]' : ''
        }`}
      >
        {/* Nappy (Purple Mascot) */}
        {id === 'nappy' && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div className="absolute top-2 right-4 flex flex-col gap-1 opacity-60">
              <motion.span
                animate={{ y: [-2, -12], opacity: [0, 1, 0], x: [0, 5] }}
                transition={{ type: "keyframes", duration: 2, repeat: Infinity, delay: 0 }}
                className="font-headline text-[10px] text-[#6366F1] font-bold"
              >
                z
              </motion.span>
              <motion.span
                animate={{ y: [-2, -14], opacity: [0, 1, 0], x: [0, -5] }}
                transition={{ type: "keyframes", duration: 2, repeat: Infinity, delay: 0.7 }}
                className="font-headline text-[12px] text-[#6366F1] font-bold"
              >
                Z
              </motion.span>
            </div>

            <motion.div
              animate={isHovered ? { y: [0, -4, 0] } : { y: 0 }}
              transition={{ type: "keyframes", duration: 2, repeat: Infinity }}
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

        {/* Wakey (Vibrant Cyber Mustard Yellow Mascot - Restored) */}
        {id === 'wakey' && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <AnimatePresence>
              {isHovered && (
                <>
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-2 left-2 text-[#6366F1]"
                  >
                    <Sparkles className="w-4 h-4 fill-[#6366F1]" />
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute bottom-2 right-2 text-[#6366F1]"
                  >
                    <Sparkles className="w-4 h-4 fill-[#6366F1]" />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <motion.div
              animate={isHovered ? wakeyVibrate : {}}
              className="w-20 h-20 bg-[#FFB000] border-[2.5px] border-[#111111] rounded-xl relative flex flex-col items-center shadow-[4px_4px_0px_#111111]"
            >
              {/* Alert Antennae */}
              <div className="absolute -top-4 left-3 w-1.5 h-4 bg-[#111111] rounded-full">
                <div className="absolute -top-1.5 -left-1 w-3 h-3 bg-[#6366F1] rounded-full border border-[#111111]"></div>
              </div>
              <div className="absolute -top-4 right-3 w-1.5 h-4 bg-[#111111] rounded-full">
                <div className="absolute -top-1.5 -left-1 w-3 h-3 bg-[#6366F1] rounded-full border border-[#111111]"></div>
              </div>

              {/* Ears */}
              <div className="absolute -top-2.5 -left-1 w-6 h-5 bg-[#FFB000] border-[2.5px] border-[#111111] rounded-lg"></div>
              <div className="absolute -top-2.5 -right-1 w-6 h-5 bg-[#FFB000] border-[2.5px] border-[#111111] rounded-lg"></div>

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

        {/* Drowsy (True Deep Blue Mascot - Restored) */}
        {id === 'drowsy' && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <motion.div
              animate={{
                scale: [0, 1.4, 1.4, 0],
                opacity: [0, 0.8, 0.8, 0],
              }}
              transition={{
                type: "keyframes",
                duration: 3.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute left-[55%] bottom-[45%] w-5 h-5 bg-blue-200/50 border border-blue-400 rounded-full z-20"
            />

            <motion.div
              animate={isHovered ? { rotate: [0, -5, 5, 0] } : {}}
              transition={{ type: "keyframes", duration: 0.5 }}
              className="w-20 h-20 bg-[#1E3A8A] border-[2.5px] border-[#111111] rounded-xl relative flex flex-col items-center shadow-[4px_4px_0px_#111111]"
            >
              <div className="absolute -top-2.5 -left-1 w-6 h-5 bg-[#1E3A8A] border-[2.5px] border-[#111111] rounded-lg"></div>
              <div className="absolute -top-2.5 -right-1 w-6 h-5 bg-[#1E3A8A] border-[2.5px] border-[#111111] rounded-lg"></div>
              <div className="w-full h-6 bg-[#111111] mt-3.5 flex items-center justify-center gap-3">
                <div className="w-3 h-1 bg-white/20 rounded-full"></div>
                <div className="w-3 h-1 bg-white/20 rounded-full"></div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* Info */}
      <h3 className="font-headline text-sm font-extrabold text-[#111111] mb-1">
        {title}
      </h3>
      <p className="font-body text-[11px] text-[#494454] leading-tight font-semibold">
        {description}
      </p>
    </div>
  );
};
