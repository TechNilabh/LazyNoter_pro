'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export const StickyNoteScroller: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trashBinRef = useRef<HTMLDivElement>(null);
  
  const [isClient, setIsClient] = useState(false);
  const [isCrumpled, setIsCrumpled] = useState(false);
  const [binPosition, setBinPosition] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll();

  // Map scroll progress to note styles
  const opacity = useTransform(scrollYProgress, [0.02, 0.08, 0.90, 0.96], [0, 1, 1, 0.8]);
  const rotate = useTransform(scrollYProgress, [0.05, 0.90], [-5, 720]);
  const scale = useTransform(scrollYProgress, [0.90, 0.96], [1, 0.35]);

  useEffect(() => {
    setIsClient(true);
    
    const updateBinCoords = () => {
      if (!trashBinRef.current) return;
      const rect = trashBinRef.current.getBoundingClientRect();
      // Get position relative to viewport + scroll offset
      setBinPosition({
        x: rect.left + window.scrollX,
        y: rect.top + window.scrollY,
      });
    };

    updateBinCoords();
    window.addEventListener('resize', updateBinCoords);
    window.addEventListener('scroll', updateBinCoords);

    return () => {
      window.removeEventListener('resize', updateBinCoords);
      window.removeEventListener('scroll', updateBinCoords);
    };
  }, []);

  // Track scroll progress to trigger Audio/Visual crumple state
  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      if (latest >= 0.92) {
        if (!isCrumpled) {
          setIsCrumpled(true);
          // Play synthesized crunch sound
          triggerCrunchSound();
        }
      } else {
        setIsCrumpled(false);
      }
    });
  }, [scrollYProgress, isCrumpled]);

  const triggerCrunchSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const audioCtx = new AudioContextClass();
      const now = audioCtx.currentTime;
      
      // Synthesize paper crunching using multiple random frequencies
      for (let i = 0; i < 8; i++) {
        const osc = audioCtx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(50 + Math.random() * 180, now + i * 0.01);
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.03, now + i * 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.01 + 0.04);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.01);
        osc.stop(now + i * 0.01 + 0.04);
      }
    } catch (e) {
      console.warn(e);
    }
  };

  // Calculate dynamic X and Y coordinates based on scroll
  // The note starts on the right side of the screen, and moves towards the trash bin
  const noteX = useTransform(scrollYProgress, (progress) => {
    if (!isClient) return '75%';
    const startX = window.innerWidth * 0.78;
    const endX = binPosition.x + 10;
    const currentX = startX + (endX - startX) * Math.min(1, progress / 0.92);
    return `${currentX}px`;
  });

  const noteY = useTransform(scrollYProgress, (progress) => {
    if (!isClient) return '250px';
    const startY = 220;
    const endY = binPosition.y - window.scrollY + 10;
    
    // Create a parabolic arc or linear path
    const currentY = startY + (progress * window.innerHeight * 1.3);
    
    // When it reaches the trash bin, lock it to the bin position
    if (progress >= 0.92) {
      return `${binPosition.y + 15}px`; // Scroll absolute positioning
    }
    return `${Math.min(currentY, window.innerHeight + window.scrollY - 160)}px`;
  });

  return (
    <div ref={containerRef} className="w-full flex flex-col items-center gap-16 py-24">
      {/* The Scrollable Note - only rendered on client and when scroll is active */}
      {isClient && (
        <motion.div
          style={{
            position: scrollYProgress.get() >= 0.92 ? 'absolute' : 'fixed',
            left: noteX,
            top: noteY,
            opacity,
            rotate,
            scale,
            clipPath: isCrumpled
              ? 'polygon(30% 10%, 70% 0%, 95% 35%, 85% 75%, 60% 95%, 15% 85%, 0% 50%, 10% 25%)' // Crumpled look
              : 'none',
          }}
          className="w-[125px] h-[125px] bg-[#FEF08A] border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] p-3.5 flex flex-col justify-between z-40 pointer-events-none select-none transition-all duration-150 rounded-sm"
        >
          <div>
            <div className="font-headline text-[9px] text-[#111111] tracking-wider font-extrabold uppercase">
              MEETING SUMMARY
            </div>
            <div className="h-1 w-full bg-[#111111]/10 mt-1.5 rounded-full" />
            <div className="h-1 w-3/4 bg-[#111111]/10 mt-1 rounded-full" />
            <div className="h-1 w-5/6 bg-[#111111]/10 mt-1 rounded-full" />
          </div>
          <div className="flex justify-between items-center text-[8px] font-mono text-[#111111]/60 font-bold">
            <span>#4092</span>
            <span>LAZY_SYS</span>
          </div>
        </motion.div>
      )}

      {/* The Trash Bin Target */}
      <div className="flex flex-col items-center gap-4 mt-8">
        <div
          ref={trashBinRef}
          id="trash-bin"
          className="relative w-[110px] h-[130px] border-[3px] border-[#111111] border-t-0 rounded-b-xl bg-[#efeeeb] flex items-center justify-center before:content-[''] before:absolute before:top-[-10px] before:left-[-10px] before:right-[-10px] before:height-[10px] before:bg-[#111111] before:rounded-full"
        >
          <span className="font-mono text-[9px] font-extrabold text-[#111111]/40 uppercase tracking-widest select-none">
            TRASH
          </span>
        </div>
        <h2 className="font-headline text-2xl md:text-3xl text-center text-[#111111] uppercase tracking-tight mt-2">
          Stop writing. Start existing.
        </h2>
      </div>
    </div>
  );
};
