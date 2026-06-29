'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Terminal, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function About() {
  const [zzzParticles, setZzzParticles] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const [particleId, setParticleId] = useState(0);

  useEffect(() => {
    const handleScrollReveal = () => {
      const reveals = document.querySelectorAll('.scroll-reveal');
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 120;
        if (elementTop < windowHeight - elementVisible) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScrollReveal);
    handleScrollReveal();

    return () => {
      window.removeEventListener('scroll', handleScrollReveal);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (Math.random() > 0.85) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const newParticle = {
        id: particleId,
        x,
        y,
        size: Math.random() * 14 + 10,
      };
      
      setZzzParticles((prev) => [...prev, newParticle]);
      setParticleId((id) => id + 1);
      
      setTimeout(() => {
        setZzzParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
      }, 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24 flex flex-col gap-24 md:gap-32">
      
      {/* Section 1: The Mission */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-reveal active">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <span className="font-mono text-xs font-bold bg-[#eaedff] text-[#6366F1] px-3.5 py-1 border-[2px] border-[#111111] uppercase tracking-wide rounded-sm">
            The Philosophy
          </span>
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl text-[#111111] leading-none uppercase">
            End meeting fatigue. Forever.
          </h1>
          <p className="font-body text-lg text-[#494454] max-w-xl">
            Brilliance shouldn't require third-degree caffeine burns. While the world types frantically, we capture the soul of the room so you can actually think.
          </p>
          <div className="pt-4">
            <Link href="/profile">
              <Button variant="primary">Join the Nap-volution</Button>
            </Link>
          </div>
        </div>
        
        {/* Animated SVG Card */}
        <div
          onMouseMove={handleMouseMove}
          className="lg:col-span-5 relative h-[400px] bg-white border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] flex items-center justify-center overflow-hidden rounded-lg cursor-crosshair group"
        >
          {/* Floating Zzz Elements */}
          <div className="absolute inset-0 pointer-events-none z-20">
            <AnimatePresence>
              {zzzParticles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 0, y: p.y, scale: 0.5 }}
                  animate={{ opacity: [0, 1, 0], y: p.y - 100, scale: 1.4 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2, ease: 'linear' }}
                  style={{
                    position: 'absolute',
                    left: p.x,
                    top: p.y,
                    fontFamily: 'var(--font-headline)',
                    fontWeight: 800,
                    color: '#6366F1',
                    fontSize: `${p.size}px`,
                  }}
                >
                  Z
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          {/* Inline Napping SVG */}
          <svg viewBox="0 0 400 400" className="w-full h-full max-w-[320px]">
            <line x1="50" y1="320" x2="350" y2="320" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
            
            <g id="nappy-napping">
              <animateTransform attributeName="transform" type="translate" values="0 0; 0 -4; 0 0" dur="3s" repeatCount="indefinite" />
              
              <rect x="145" y="140" width="30" height="25" rx="4" fill="#6366F1" stroke="#111111" strokeWidth="3" />
              <rect x="225" y="140" width="30" height="25" rx="4" fill="#6366F1" stroke="#111111" strokeWidth="3" />
              
              <rect x="140" y="160" width="120" height="100" rx="8" fill="#6366F1" stroke="#111111" strokeWidth="3" />
              <rect x="155" y="195" width="90" height="45" rx="4" fill="#111111" />
              
              <g stroke="white" strokeWidth="4" strokeLinecap="round">
                <line x1="170" y1="215" x2="190" y2="215">
                  <animate attributeName="y1" values="215;214;215" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="y2" values="215;214;215" dur="3s" repeatCount="indefinite" />
                </line>
                <line x1="210" y1="215" x2="230" y2="215">
                  <animate attributeName="y1" values="215;214;215" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="y2" values="215;214;215" dur="3s" repeatCount="indefinite" />
                </line>
              </g>
            </g>

            <g id="laptop" transform="translate(130, 240)">
              <rect x="0" y="50" width="140" height="10" rx="2" fill="#dadad8" stroke="#111111" strokeWidth="3" />
              <rect x="10" y="0" width="120" height="50" rx="4" fill="#ffffff" stroke="#111111" strokeWidth="3" />
              <line x1="25" y1="15" x2="105" y2="15" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
              <line x1="25" y1="25" x2="85" y2="25" stroke="#111111" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
              <line x1="25" y1="35" x2="95" y2="35" stroke="#111111" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
            </g>

            {/* Floating SVG Zzzs */}
            <g fill="#6366F1" fontFamily="var(--font-headline)" fontWeight="bold">
              <text fontSize="22" x="270" y="140" opacity="0">
                Z
                <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" begin="0s" />
                <animate attributeName="y" values="140;70" dur="4s" repeatCount="indefinite" begin="0s" />
                <animate attributeName="x" values="270;290" dur="4s" repeatCount="indefinite" begin="0s" />
              </text>
              <text fontSize="16" x="290" y="120" opacity="0">
                z
                <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" begin="1.2s" />
                <animate attributeName="y" values="120;50" dur="4s" repeatCount="indefinite" begin="1.2s" />
                <animate attributeName="x" values="290;310" dur="4s" repeatCount="indefinite" begin="1.2s" />
              </text>
            </g>
          </svg>
        </div>
      </section>

      {/* Section 2: The Engine */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-reveal">
        {/* Juggling Mascot Widget */}
        <div className="lg:col-span-5 order-2 lg:order-1 bg-[#FFB000]/10 border-[2.5px] border-[#111111] shadow-[4px_4px_0px_#111111] h-[400px] flex flex-col items-center justify-center relative overflow-hidden rounded-lg p-6">
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10 pointer-events-none">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-[#111111]"></div>
            ))}
          </div>
          
          <div className="relative w-full h-[260px] flex items-center justify-center">
            {/* Mascot Base */}
            <div className="border-[2.5px] border-[#111111] w-28 h-28 bg-[#FFB000] rounded-xl flex flex-col items-center justify-center gap-2.5 shadow-[4px_4px_0px_#111111] z-10">
              <div className="flex gap-3">
                <div className="w-3 h-1.5 bg-white rounded-full"></div>
                <div className="w-3 h-1.5 bg-white rounded-full"></div>
              </div>
            </div>
            
            {/* Orbiting Icons */}
            <motion.div
              animate={{ y: [0, -25, 0], x: [0, 15, 0], rotate: [0, 15, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[10%] left-[20%] text-[#6366F1]"
            >
              <span className="material-symbols-outlined text-4xl">schedule</span>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 20, 0], x: [0, -20, 0], rotate: [0, -15, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-[50%] right-[15%] text-[#FFB000]"
            >
              <span className="material-symbols-outlined text-4xl">settings</span>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, -30, 0], x: [0, -10, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-[10%] left-[35%] text-[#111111]"
            >
              <span className="material-symbols-outlined text-4xl">analytics</span>
            </motion.div>
          </div>
        </div>

        {/* Narrative Description */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start gap-6 lg:pl-12">
          <span className="font-mono text-xs font-bold bg-[#FFE5B4] text-[#a04100] px-3.5 py-1 border-[2px] border-[#111111] uppercase tracking-wide rounded-sm">
            The Engine
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-[#111111] leading-none uppercase">
            Raw magic under the hood.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            <Card className="hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#111111] transition-all bg-white">
              <h4 className="font-headline text-lg text-[#6366F1] mb-2">Context IQ</h4>
              <p className="font-body text-sm text-[#494454] leading-relaxed">
                We don't just transcribe. We understand slang, jargon, and those weird CEO metaphors.
              </p>
            </Card>
            <Card className="hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#111111] transition-all bg-white">
              <h4 className="font-headline text-lg text-[#FFB000] mb-2">Instant Alchemy</h4>
              <p className="font-body text-sm text-[#494454] leading-relaxed">
                No wait times. Raw noise becomes crystal-clear action items in milliseconds.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 3: Delivery */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-reveal">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <span className="font-mono text-xs font-bold bg-[#E5E7EB] text-[#111111] px-3.5 py-1 border-[2px] border-[#111111] uppercase tracking-wide rounded-sm">
            The Last Mile
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-[#111111] leading-none uppercase">
            Seamless delivery. Zero friction.
          </h2>
          <p className="font-body text-lg text-[#494454]">
            From the cloud to your favorite canvas. Notion, Obsidian, or Docs—we deliver insights formatted and ready for action.
          </p>
          <ul className="flex flex-col gap-3 font-body font-bold text-base">
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#6366F1] fill-[#6366F1]/10" />
              <span>One-click Notion Sync</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#6366F1] fill-[#6366F1]/10" />
              <span>Auto-Tagging AI</span>
            </li>
          </ul>
        </div>
        
        {/* Flying Mascot Animation */}
        <div className="lg:col-span-5 h-[400px] flex items-center justify-center relative">
          <div className="absolute w-[250px] h-[250px] bg-[#6366F1]/5 filter blur-[40px] rounded-full"></div>
          
          <motion.div
            animate={{
              y: [0, -18, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="relative z-10"
          >
            <div className="border-[2.5px] border-[#111111] w-40 h-32 bg-[#6366F1] rounded-xl flex items-center justify-center shadow-[4px_4px_0px_#111111]">
              <span className="material-symbols-outlined text-6xl text-white">flight</span>
              
              {/* Notion Block Icon */}
              <div className="border-[2px] border-[#111111] absolute right-[-24px] top-[-24px] w-20 h-20 bg-white shadow-[4px_4px_0px_#111111] rotate-[12deg] flex flex-col gap-1.5 p-3 rounded">
                <div className="h-1.5 bg-[#111111]/15 w-full"></div>
                <div className="h-1.5 bg-[#111111]/10 w-4/5"></div>
                <div className="h-1.5 bg-[#111111]/10 w-3/5"></div>
              </div>
              
              {/* Cloud mockups */}
              <div className="border-[2px] border-[#111111] absolute left-[-40px] top-10 w-12 h-6 bg-white rounded-full opacity-70"></div>
              <div className="border-[2px] border-[#111111] absolute right-4 bottom-[-24px] w-16 h-8 bg-white rounded-full opacity-55"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="scroll-reveal">
        <Card className="bg-[#111111] text-white p-12 shadow-[8px_8px_0px_#FFB000] grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-xl">
          <div className="md:col-span-8 flex flex-col gap-3 text-left">
            <h2 className="font-headline text-3xl md:text-4xl text-white uppercase">
              Stop pretending to listen.
            </h2>
            <p className="font-body text-base text-white/60">
              Get the notes you deserve with zero effort. Literally zero.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-center md:justify-end w-full">
            <Link href="/profile" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full shadow-[4px_4px_0px_#FFFFFF] hover:shadow-[2px_2px_0px_#FFFFFF] text-[#111111]">
                Go Lazy
              </Button>
            </Link>
          </div>
        </Card>
      </section>

    </div>
  );
}
