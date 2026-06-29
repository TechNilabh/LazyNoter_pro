'use client';

import React, { useState, MouseEvent, useRef } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
}

export default function About() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdRef = useRef(0);

  const snoreAudioRef = useRef<HTMLAudioElement | null>(null);

  const handleMouseEnter = () => {
    if (typeof window === 'undefined') return;
    if (snoreAudioRef.current) return;
    const audio = new Audio('https://res.cloudinary.com/dg361q5uv/video/upload/v1782727993/cartoon-snore-whistling-male-bosnow-1-00-04_jlmlcf.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audio.play().catch(() => {});
    snoreAudioRef.current = audio;
  };

  const handleMouseLeave = () => {
    if (snoreAudioRef.current) {
      snoreAudioRef.current.pause();
      snoreAudioRef.current = null;
    }
  };

  const handleMascotMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (Math.random() > 0.85) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const newParticle: Particle = {
        id: particleIdRef.current++,
        x,
        y,
        size: Math.random() * 15 + 10
      };

      setParticles(prev => [...prev, newParticle]);

      // Remove after 2 seconds
      setTimeout(() => {
        setParticles(prev => prev.filter(p => p.id !== newParticle.id));
      }, 2000);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-8 pt-32 pb-16 space-y-32">
      
      {/* Section 1: The Mission */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="mission-section">
        <div className="md:col-span-7 space-y-6">
          <span className="font-mono text-[12px] tracking-wider font-extrabold bg-[#fee2e2] text-[#0F172A] px-3 py-1 retro-border inline-block uppercase">
            THE PHILOSOPHY
          </span>
          <h1 className="font-headline text-5xl md:text-6xl font-extrabold text-[#0F172A] leading-none uppercase">
            End meeting fatigue. Forever.
          </h1>
          <p className="font-body text-lg text-[#494454] max-w-xl font-semibold leading-relaxed">
            Brilliance shouldn't require third-degree caffeine burns. While the world types frantically, we capture the soul of the room so you can actually think.
          </p>
          <div className="pt-4 flex gap-4">
            <button className="bg-[#8b5cf6] text-white px-8 py-4 retro-border hard-shadow hard-shadow-hover font-headline text-sm font-extrabold uppercase cursor-pointer">
              Join the Nap-volution
            </button>
          </div>
        </div>
        
        {/* Interactive Mascot Canvas */}
        <div
          className="md:col-span-5 relative h-[400px] bg-white border-2 border-[#0F172A] hard-shadow flex items-center justify-center overflow-hidden cursor-crosshair group"
          id="mascot-canvas"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMascotMouseMove}
        >
          {/* Mouse-triggered particles */}
          <div className="absolute inset-0 pointer-events-none" id="particle-container">
            {particles.map(p => (
              <div
                key={p.id}
                className="zzz-particle-about"
                style={{
                  left: `${p.x}px`,
                  top: `${p.y}px`,
                  fontSize: `${p.size}px`,
                }}
              >
                Z
              </div>
            ))}
          </div>

          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              {/* Desk/Surface */}
              <line x1="50" y1="320" x2="350" y2="320" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
              
              {/* Nappy Mascot Group */}
              <g id="nappy-napping">
                {/* Breathing Animation */}
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="0 0; 0 -3; 0 0"
                  dur="3s"
                  repeatCount="indefinite"
                />
                
                {/* Ears */}
                <rect x="145" y="140" width="30" height="25" rx="4" fill="#8b5cf6" stroke="#111111" strokeWidth="3" />
                <rect x="225" y="140" width="30" height="25" rx="4" fill="#8b5cf6" stroke="#111111" strokeWidth="3" />
                
                {/* Body */}
                <rect x="140" y="160" width="120" height="100" rx="6" fill="#8b5cf6" stroke="#111111" strokeWidth="3" />
                
                {/* Face Plate */}
                <rect x="155" y="195" width="90" height="45" rx="4" fill="#111111" />
                
                {/* Closed Sleeping Eyes */}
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

              {/* Laptop in front of Nappy */}
              <g id="laptop" transform="translate(130, 240)">
                {/* Base */}
                <rect x="0" y="50" width="140" height="10" rx="2" fill="#dadad8" stroke="#111111" strokeWidth="3" />
                {/* Screen */}
                <rect x="10" y="0" width="120" height="50" rx="4" fill="#ffffff" stroke="#111111" strokeWidth="3" />
                {/* Screen content */}
                <line x1="25" y1="15" x2="105" y2="15" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
                <line x1="25" y1="25" x2="85" y2="25" stroke="#111111" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
                <line x1="25" y1="35" x2="95" y2="35" stroke="#111111" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
              </g>

              {/* Floating Zzz particles */}
              <g fill="#8b5cf6" fontFamily="sans-serif" fontWeight="bold">
                <text fontSize="24" x="270" y="140" opacity="0">
                  Z
                  <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" begin="0s" />
                  <animate attributeName="y" values="140;80" dur="4s" repeatCount="indefinite" begin="0s" />
                  <animate attributeName="x" values="270;290" dur="4s" repeatCount="indefinite" begin="0s" />
                </text>
                <text fontSize="18" x="290" y="120" opacity="0">
                  z
                  <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" begin="1s" />
                  <animate attributeName="y" values="120;60" dur="4s" repeatCount="indefinite" begin="1s" />
                  <animate attributeName="x" values="290;310" dur="4s" repeatCount="indefinite" begin="1s" />
                </text>
                <text fontSize="14" x="310" y="100" opacity="0">
                  z
                  <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" begin="2s" />
                  <animate attributeName="y" values="100;40" dur="4s" repeatCount="indefinite" begin="2s" />
                  <animate attributeName="x" values="310;330" dur="4s" repeatCount="indefinite" begin="2s" />
                </text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Section 2: The Engine */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        {/* Left column visual */}
        <div className="md:col-span-5 order-2 md:order-1 bg-[#FF6B00]/10 border-2 border-[#0F172A] hard-shadow p-8 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10 pointer-events-none">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className="border border-[#0F172A]" />
            ))}
          </div>
          
          {/* Juggling Nappy Visual */}
          <div className="relative w-full h-64 flex items-center justify-center">
            <div className="w-32 h-32 bg-[#FF6B00] border-2 border-[#0F172A] rounded-xl z-10 flex flex-col items-center justify-center gap-2 shadow-[4px_4px_0px_#0F172A]">
              <div className="flex space-x-4">
                <div className="w-4 h-4 bg-white rounded-full"></div>
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            {/* Juggling Icons */}
            <span className="material-symbols-outlined juggling-icon absolute text-[#8b5cf6] text-4xl" style={{ top: '10%', left: '20%', animationDelay: '0s' }}>
              schedule
            </span>
            <span className="material-symbols-outlined juggling-icon absolute text-[#FFB000] text-4xl" style={{ top: '50%', right: '10%', animationDelay: '0.5s' }}>
              settings
            </span>
            <span className="material-symbols-outlined juggling-icon absolute text-[#0F172A] text-4xl" style={{ bottom: '10%', left: '30%', animationDelay: '1s' }}>
              analytics
            </span>
          </div>
        </div>

        {/* Right column text */}
        <div className="md:col-span-7 order-1 md:order-2 space-y-6 md:pl-12">
          <span className="font-mono text-[12px] tracking-wider font-extrabold bg-[#f3e8ff] text-[#0f172a] px-3 py-1 retro-border inline-block uppercase">
            THE ENGINE
          </span>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-none uppercase">
            Raw magic under the hood.
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 bg-white border-2 border-[#0F172A] hard-shadow hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#0F172A] transition-all">
              <h4 className="font-headline text-xl font-extrabold text-[#8b5cf6] mb-2 uppercase">
                Context IQ
              </h4>
              <p className="font-body text-sm text-[#494454] font-semibold">
                We don't just transcribe. We understand slang, jargon, and those weird CEO metaphors.
              </p>
            </div>
            <div className="p-6 bg-white border-2 border-[#0F172A] hard-shadow hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#0F172A] transition-all">
              <h4 className="font-headline text-xl font-extrabold text-[#a04100] mb-2 uppercase">
                Instant Alchemy
              </h4>
              <p className="font-body text-sm text-[#494454] font-semibold">
                No wait times. Raw noise becomes crystal-clear action items in milliseconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Delivery */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-6">
          <span className="font-mono text-[12px] tracking-wider font-extrabold bg-[#ecfdf5] text-[#0f172a] px-3 py-1 retro-border inline-block uppercase">
            THE LAST MILE
          </span>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-none uppercase">
            Seamless delivery. Zero friction.
          </h2>
          <p className="font-body text-base text-[#494454] font-semibold leading-relaxed">
            From the cloud to your favorite canvas. Notion, Obsidian, or Docs—we deliver insights formatted and ready for action.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <span className="material-symbols-outlined text-[#8b5cf6]" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
              <span className="font-body text-sm font-bold text-[#0f172a]">
                One-click Notion Sync
              </span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="material-symbols-outlined text-[#8b5cf6]" style={{ fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
              <span className="font-body text-sm font-bold text-[#0f172a]">
                Auto-Tagging AI
              </span>
            </li>
          </ul>
        </div>
        
        <div className="md:col-span-5 h-[450px] relative">
          <div className="absolute inset-0 bg-[#8b5cf6]/5 rounded-full blur-3xl"></div>
          {/* Flying Nappy Visual */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="floating-nappy">
              <div className="relative">
                <div className="w-40 h-32 bg-[#8b5cf6] border-2 border-[#0f172a] rounded-xl flex items-center justify-center overflow-hidden shadow-[4px_4px_0px_#0f172a]">
                  <span className="material-symbols-outlined text-6xl text-white">flight</span>
                </div>
                {/* Notion Block Icon */}
                <div className="absolute -right-8 -top-8 w-20 h-20 bg-white border-2 border-[#0F172A] hard-shadow rotate-12 flex flex-col space-y-2 p-3 rounded">
                  <div className="h-2 w-full bg-[#0F172A]/20 rounded"></div>
                  <div className="h-2 w-3/4 bg-[#0F172A]/20 rounded"></div>
                </div>
                {/* Little Clouds */}
                <div className="absolute -left-16 top-10 w-12 h-6 bg-white border-2 border-[#0f172a] rounded-full opacity-60"></div>
                <div className="absolute right-0 -bottom-8 w-20 h-10 bg-white border-2 border-[#0f172a] rounded-full opacity-40"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#0F172A] text-white p-12 border-2 border-[#0f172a] shadow-[8px_8px_0px_#0f172a] -translate-x-1 -translate-y-1 grid grid-cols-1 md:grid-cols-3 gap-8 rounded-2xl">
        <div className="md:col-span-2 space-y-4">
          <h2 className="font-headline text-3xl md:text-4xl text-white uppercase font-extrabold">
            Stop pretending to listen.
          </h2>
          <p className="text-white/60 font-body text-base font-semibold leading-relaxed">
            Get the notes you deserve with zero effort. Literally zero.
          </p>
        </div>
        <div className="flex items-center justify-center md:justify-end">
          <button className="bg-[#FF6B00] text-white px-10 py-5 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] active:translate-x-0 active:translate-y-0 active:shadow-[4px_4px_0px_rgba(255,255,255,1)] transition-all font-headline text-xl font-extrabold uppercase cursor-pointer">
            Go Lazy
          </button>
        </div>
      </section>
      
    </main>
  );
}
