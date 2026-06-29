'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Check, CheckCircle2, Monitor, Video, Mic, Plus } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function HowTo() {
  const [isClient, setIsClient] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isNapping, setIsNapping] = useState(true);
  const [zzzList, setZzzList] = useState<{ id: number; x: number; y: number }[]>([]);
  const [zzzId, setZzzId] = useState(0);
  const [isDancing, setIsDancing] = useState(false);

  const trackerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const getEyeOffset = () => {
    if (!isClient || !trackerRef.current) return { x: 0, y: 0 };
    const rect = trackerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const angle = Math.atan2(mousePos.y - centerY, mousePos.x - centerX);
    const maxDistance = 3;
    const distance = Math.min(maxDistance, Math.hypot(mousePos.x - centerX, mousePos.y - centerY) / 50);

    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance
    };
  };

  const eyeOffset = getEyeOffset();

  // Zzz particle generator for Step 2
  useEffect(() => {
    if (!isClient || !isNapping) return;

    const interval = setInterval(() => {
      const newZzz = {
        id: zzzId,
        x: Math.random() * 15 + 10,
        y: -10,
      };
      setZzzList((prev) => [...prev, newZzz]);
      setZzzId((id) => id + 1);

      setTimeout(() => {
        setZzzList((prev) => prev.filter((z) => z.id !== newZzz.id));
      }, 2500);
    }, 1200);

    return () => clearInterval(interval);
  }, [isClient, isNapping, zzzId]);

  const playStepSound = (type: 'POP' | 'SELECT') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      if (type === 'POP') {
        osc.frequency.setValueAtTime(450, now);
        gain.gain.setValueAtTime(0.06, now);
      } else {
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(850, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
      }
      
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(now + 0.1);
    } catch (e) {}
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24">
      
      {/* Header */}
      <header className="mb-20 text-center">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-[#111111] uppercase leading-[0.95] mb-8">
          MASTER THE ART OF <br />
          <span className="text-[#F9F9F7] bg-[#6366F1] px-6 py-2 inline-block -rotate-1 shadow-[5px_5px_0px_#111111] border-[2.5px] border-[#111111] rounded-sm">
            PRODUCTIVE PROCRASTINATION.
          </span>
        </h1>
        <p className="font-body text-base md:text-lg text-[#494454] max-w-2xl mx-auto mt-8 leading-relaxed font-semibold">
          Stop stressing over meeting notes. LazyNoter handles the heavy lifting while you focus on... well, whatever else you'd rather be doing.
        </p>
      </header>

      {/* 3 Columns grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
        
        {/* Step 1: Install & Sync */}
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <span className="font-headline text-5xl text-[#6366F1] font-extrabold leading-none">01</span>
            <div>
              <h2 className="font-headline text-lg text-[#111111] uppercase tracking-wide font-extrabold">Install &amp; Sync</h2>
              <p className="font-body text-xs text-[#494454] font-medium">Add the extension and sign in. It takes seconds.</p>
            </div>
          </div>
          
          <div className="relative border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] rounded-xl bg-white p-6 h-[400px] overflow-hidden flex flex-col justify-between">
            <div className="w-full h-full border-[2px] border-[#111111] bg-white rounded-md flex flex-col overflow-hidden">
              {/* Browser Bar */}
              <div className="h-8 bg-[#E2E8F0] border-b-[2px] border-[#111111] flex items-center px-3 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400 border border-[#111111]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 border border-[#111111]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 border border-[#111111]"></div>
              </div>
              
              <div className="flex-grow flex flex-col items-center justify-center p-6 relative">
                {/* Pop card */}
                <div className="border-[2px] border-[#111111] bg-white p-4 shadow-[3px_3px_0px_#111111] w-full max-w-[190px] z-10 mb-8">
                  <div className="font-headline text-[11px] border-b border-[#111111] pb-1.5 mb-3 font-extrabold text-[#111111]">
                    LazyNoter v4.0
                  </div>
                  <button className="w-full py-2 px-2.5 bg-white border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 font-mono text-[9px] font-bold cursor-pointer">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqhCFsbJwFe0v49pcGpBptWG7otvxhiuIKRBjIl42lVpbZgmKIlg8jCBsG6SouXocOggJgT5_FRX8aBrlPNZgmBNQ2c13sAl2Hq0h1ZCuIUBM1ty186ssoNURBACNAQLng3n1pxubVapN3PyHZEAQ2RaMx-KnP5dH9s64Vk4nrFzRqrspisdcNRoCULpTQEu1AnXr6ZKGqNxEUNt7hQ3IZ_TaTZTryU1q1FAX-ms_is5vOEejmnjVnHHyWn-zcVfx1i7O_Hc1OHhLe"
                      alt="Google Logo"
                      className="w-3.5 h-3.5"
                    />
                    <span>SIGN IN WITH GOOGLE</span>
                  </button>
                </div>
                
                {/* Interactive Mascot */}
                <div ref={trackerRef} id="nappy-tracker" className="absolute bottom-[-10px] right-4">
                  <div className="w-[75px] h-[65px] bg-[#6366F1] border-[2.5px] border-[#111111] rounded-xl shadow-[3px_3px_0_0_#111111] relative flex flex-col items-center justify-center overflow-visible">
                    <div className="w-5 h-4 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-t-lg absolute top-[-10px] left-2"></div>
                    <div className="w-5 h-4 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-t-lg absolute top-[-10px] right-2"></div>
                    <div className="w-full h-5 bg-[#111111] mt-1 flex items-center justify-center gap-2.5 overflow-hidden">
                      <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                        <div
                          style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)` }}
                          className="w-2 h-2 bg-[#111111] rounded-full transition-transform duration-75"
                        />
                      </div>
                      <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                        <div
                          style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)` }}
                          className="w-2 h-2 bg-[#111111] rounded-full transition-transform duration-75"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Join & Sleep (High-Contrast Horizontal Monitor Layout) */}
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <span className="font-headline text-5xl text-[#FFB000] font-extrabold leading-none">02</span>
            <div>
              <h2 className="font-headline text-lg text-[#111111] uppercase tracking-wide font-extrabold">Join &amp; Sleep</h2>
              <p className="font-body text-xs text-[#494454] font-medium">Open Google Meet. Nappy handles the transcript.</p>
            </div>
          </div>

          <div className="relative border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] rounded-xl bg-white p-6 h-[400px] overflow-visible flex flex-col justify-center">
            {/* Horizontal Dark Monitor Frame Layout */}
            <div className="relative w-full h-[220px] border-[3px] border-[#111111] bg-[#111111] rounded-lg shadow-[3px_3px_0px_#111111] flex flex-col justify-between overflow-visible">
              
              {/* Top Bar */}
              <div className="h-7 bg-[#1E293B] border-b-[2px] border-[#111111] px-3 flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold text-white/55">GOOGLE MEET: SYNCHRONIZING...</span>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
              </div>

              {/* Main Monitor Screen Area */}
              <div className="flex-grow flex p-3 gap-2 justify-between items-stretch">
                {/* Simulated Video Call Feeds */}
                <div className="flex-grow grid grid-cols-2 gap-2">
                  <div className="bg-[#0F172A] rounded border border-[#111111] flex items-center justify-center relative overflow-hidden">
                    <Video className="w-6 h-6 text-white/20" />
                    <span className="absolute bottom-1 left-1.5 font-mono text-[7px] text-white/60">Speaker 1</span>
                  </div>
                  <div className="bg-[#0F172A] rounded border border-[#111111] flex items-center justify-center relative overflow-hidden">
                    <Mic className="w-6 h-6 text-white/20" />
                    <span className="absolute bottom-1 left-1.5 font-mono text-[7px] text-white/60">Speaker 2</span>
                  </div>
                </div>
                
                {/* Right side panel inside monitor */}
                <div className="w-20 bg-[#1E293B] rounded border border-[#111111] p-1.5 flex flex-col gap-1.5">
                  <div className="h-2 bg-[#6366F1] rounded-sm w-full"></div>
                  <div className="h-1.5 bg-white/10 rounded-sm w-4/5"></div>
                  <div className="h-1.5 bg-white/10 rounded-sm w-3/4"></div>
                  <div className="h-1.5 bg-white/10 rounded-sm w-5/6"></div>
                </div>
              </div>

              {/* Monitor Bottom Controls */}
              <div className="h-8 bg-[#1E293B] border-t-[2px] border-[#111111] flex items-center justify-center gap-4">
                <div className="w-5 h-5 rounded-full bg-red-600/20 border border-red-600 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-red-600"></div>
                </div>
                <div className="w-5 h-5 rounded-full bg-white/10 border border-white/25"></div>
              </div>

              {/* Nappy Sitting Over the Right Edge of the Monitor */}
              <motion.div
                animate={{
                  y: [0, -4, 0],
                  scaleY: [1, 1.03, 1]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                onMouseEnter={() => {
                  setIsNapping(false);
                  playStepSound('POP');
                }}
                onMouseLeave={() => setIsNapping(true)}
                className="absolute right-[-14px] top-[20%] cursor-pointer z-30 flex flex-col items-center"
              >
                {/* Nappy Body */}
                <div className="w-[64px] h-[55px] bg-[#6366F1] border-[2.5px] border-[#111111] rounded-lg shadow-[3px_3px_0_0_#111111] relative flex flex-col items-center justify-center">
                  {/* Ears */}
                  <div className="w-4 h-3 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-t-md absolute top-[-6.5px] left-1"></div>
                  <div className="w-4 h-3 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-t-md absolute top-[-6.5px] right-1"></div>
                  
                  {/* Sleeping Visor */}
                  <div className="w-full h-4.5 bg-[#111111] mt-1 flex items-center justify-center gap-1.5 overflow-hidden">
                    {isNapping ? (
                      <>
                        <div className="w-3.5 h-[1.5px] bg-white/40"></div>
                        <div className="w-3.5 h-[1.5px] bg-white/40"></div>
                      </>
                    ) : (
                      <>
                        <div className="w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
                          <div className="w-1.2 h-1.2 bg-[#111111] rounded-full"></div>
                        </div>
                        <div className="w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
                          <div className="w-1.2 h-1.2 bg-[#111111] rounded-full"></div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* Zzz Emitter */}
                  <div className="absolute top-[-15px] right-[-6px] w-6 h-6 pointer-events-none">
                    <AnimatePresence>
                      {isNapping && zzzList.map((z) => (
                        <motion.span
                          key={z.id}
                          initial={{ opacity: 0, scale: 0.5, y: z.y, x: z.x }}
                          animate={{ opacity: [0, 1, 0], scale: 1.2, y: z.y - 32, x: z.x + 8 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 2.2, ease: 'easeOut' }}
                          className="absolute font-headline text-[9px] font-bold text-[#6366F1]"
                        >
                          Z
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>

        {/* Step 3: Check Notion */}
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <span className="font-headline text-5xl text-[#EF4444] font-extrabold leading-none">03</span>
            <div>
              <h2 className="font-headline text-lg text-[#111111] uppercase tracking-wide font-extrabold">Check Notion</h2>
              <p className="font-body text-xs text-[#494454] font-medium">Your meeting summary is waiting. No work required.</p>
            </div>
          </div>

          <div
            id="step-3-hover-trigger"
            onMouseEnter={() => {
              setIsDancing(true);
              playStepSound('SELECT');
            }}
            onMouseLeave={() => setIsDancing(false)}
            className="relative border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] rounded-xl bg-white p-6 h-[400px] overflow-hidden flex flex-col justify-between cursor-pointer"
          >
            <div className="w-full h-full border-[2px] border-[#111111] bg-white rounded-md flex flex-col p-4 relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-[#111111] text-white font-headline text-sm font-extrabold flex items-center justify-center rounded">
                  N
                </div>
                <div className="font-headline text-[10px] font-extrabold text-[#111111] tracking-wide">
                  Meeting Notes Database
                </div>
              </div>
              
              <div className="flex flex-col gap-2.5">
                <div className="border-[2px] border-[#111111] p-2 bg-[#F9F9F7] flex items-center justify-between rounded shadow-[1.5px_1.5px_0px_#111111]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-[#6366F1]">description</span>
                    <span className="font-body text-[9px] font-extrabold text-[#111111]">Strategy Sync</span>
                  </div>
                  <span className="font-mono text-[8px] bg-[#6366F1] text-white px-1.5 py-0.5 rounded border border-[#111111] font-bold">DONE</span>
                </div>
                <div className="border-[2px] border-[#111111] p-2 bg-[#F9F9F7] flex items-center justify-between rounded shadow-[1.5px_1.5px_0px_#111111]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-[#6366F1]">description</span>
                    <span className="font-body text-[9px] font-extrabold text-[#111111]">Project Roadmap</span>
                  </div>
                  <span className="font-mono text-[8px] bg-[#6366F1] text-white px-1.5 py-0.5 rounded border border-[#111111] font-bold">DONE</span>
                </div>
              </div>

              {/* Dancing Mascot */}
              <div id="happy-nappy" className="absolute bottom-5 right-5">
                <div className={`w-[75px] h-[65px] bg-[#6366F1] border-[2.5px] border-[#111111] rounded-xl shadow-[3px_3px_0_0_#111111] relative flex flex-col items-center justify-center ${isDancing ? 'dance-active' : ''}`}>
                  <div className="w-5 h-4 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-t-lg absolute top-[-10px] left-2"></div>
                  <div className="w-5 h-4 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-t-lg absolute top-[-10px] right-2"></div>
                  <div className="w-full h-5 bg-[#111111] mt-1 flex items-center justify-center gap-2 overflow-hidden">
                    <div className="w-3.5 h-3.5 bg-white border border-[#111111] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#111111] rounded-full" />
                    </div>
                    <div className="w-3.5 h-3.5 bg-white border border-[#111111] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#111111] rounded-full" />
                    </div>
                  </div>
                  <div className="border-[1.5px] border-[#111111] absolute bottom-[-4px] left-[-4px] bg-[#22C55E] text-white w-5 h-5 rounded flex items-center justify-center shadow-[1.5px_1.5px_0_0_#111111] -rotate-12">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* CTA Box */}
      <section className="mt-20 bg-[#111111] text-white p-12 border-[2.5px] border-[#111111] shadow-[8px_8px_0px_#6366F1] text-center relative overflow-hidden rounded-xl">
        <div className="relative z-10 flex flex-col items-center gap-6">
          <h2 className="font-headline text-3xl md:text-5xl text-white uppercase leading-none">
            Ready to stop paying attention?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
            <Link href="/profile" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full">
                Get Started Free
              </Button>
            </Link>
            <button className="btn-brutal bg-white text-[#111111] shadow-[4px_4px_0_0_#fff] hover:shadow-[2px_2px_0_0_#fff] py-3.5 px-8 font-headline font-bold uppercase cursor-pointer">
              View Demo
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#6366F1] opacity-20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFB000] opacity-20 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </section>

    </div>
  );
}
