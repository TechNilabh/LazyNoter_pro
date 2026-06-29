'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Terminal, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

// Component for Block 2 Particle Canvas
const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];

    // Initialize particles
    for (let i = 0; i < 25; i++) {
      particles.push({
        x: Math.random() * 400,
        y: Math.random() * 300,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        r: Math.random() * 3 + 2,
        alpha: Math.random() * 0.5 + 0.3
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mouse = mouseRef.current;

      // Draw connections
      ctx.strokeStyle = 'rgba(255, 176, 0, 0.15)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw central orange square vector
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      // Subtle float
      ctx.translate(0, Math.sin(Date.now() * 0.003) * 5);
      ctx.fillStyle = '#FFB000'; // Cyber Mustard Yellow / Orange
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 3;
      ctx.fillRect(-30, -30, 60, 60);
      ctx.strokeRect(-30, -30, 60, 60);
      
      // Draw inner eye/symbol
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Update and draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce walls
        if (p.x < 0 || p.x > canvas.width) p.vx = -p.vx;
        if (p.y < 0 || p.y > canvas.height) p.vy = -p.vy;

        // Attract to mouse
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 100) {
            p.x += dx * 0.02;
            p.y += dy * 0.02;
          }
        }

        ctx.fillStyle = `rgba(255, 176, 0, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative flex items-center justify-center bg-[#FFB000]/5 overflow-hidden">
      <canvas ref={canvasRef} width={400} height={300} className="w-full h-full block" />
    </div>
  );
};

export default function About() {
  const [zzzParticles, setZzzParticles] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const [particleId, setParticleId] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (Math.random() > 0.88) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const newParticle = {
        id: particleId,
        x,
        y,
        size: Math.random() * 12 + 10,
      };
      
      setZzzParticles((prev) => [...prev, newParticle]);
      setParticleId((id) => id + 1);
      
      setTimeout(() => {
        setZzzParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
      }, 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24">
      
      {/* Title Section */}
      <div className="mb-16 text-center lg:text-left">
        <h1 className="font-headline text-4xl md:text-6xl font-extrabold text-[#111111] uppercase tracking-tight">
          ABOUT OUR MISSION
        </h1>
        <p className="font-body text-base md:text-lg text-[#494454] max-w-2xl mt-4 font-semibold">
          LazyNoter is built for those who value their sleep as much as their output. Here is the architecture of our slacker brilliance.
        </p>
      </div>

      {/* Structured Block Matrices (Bento Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Block 1: END MEETING FATIGUE. FOREVER. */}
        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-[2.5px] border-[#111111] bg-white p-8 rounded-xl shadow-[4px_4px_0px_#111111]">
          <div className="md:col-span-7 flex flex-col items-start gap-6">
            <span className="font-mono text-xs font-bold bg-[#eaedff] text-[#6366F1] px-3.5 py-1 border-[2px] border-[#111111] uppercase tracking-wide rounded-sm">
              01 / THE MISSION
            </span>
            <h2 className="font-headline text-3xl md:text-5xl text-[#111111] leading-[0.95] uppercase font-extrabold">
              END MEETING FATIGUE. FOREVER.
            </h2>
            <p className="font-body text-sm md:text-base text-[#494454] leading-relaxed font-semibold">
              Brilliance shouldn't require third-degree caffeine burns. While the world types frantically, we capture the soul of the room so you can actually think.
            </p>
            <div className="pt-2">
              <Link href="/profile">
                <Button variant="primary">Join the Nap-volution</Button>
              </Link>
            </div>
          </div>

          {/* Block 1 Right: Sleeping Nappy Mascot */}
          <div
            onMouseMove={handleMouseMove}
            className="md:col-span-5 relative h-[300px] bg-slate-50 border-[2px] border-[#111111] flex items-center justify-center overflow-hidden rounded-lg cursor-crosshair group shadow-[3px_3px_0px_#111111]"
          >
            {/* Floating Zzz Elements */}
            <div className="absolute inset-0 pointer-events-none z-20">
              <AnimatePresence>
                {zzzParticles.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ opacity: 0, y: p.y, scale: 0.5 }}
                    animate={{ opacity: [0, 1, 0], y: p.y - 80, scale: 1.3 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.8, ease: 'linear' }}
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
            <svg viewBox="0 0 400 400" className="w-full h-full max-w-[280px]">
              <line x1="50" y1="300" x2="350" y2="300" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
              
              <g id="nappy-napping">
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 -4; 0 0" dur="3s" repeatCount="indefinite" />
                
                <rect x="145" y="120" width="30" height="25" rx="4" fill="#6366F1" stroke="#111111" strokeWidth="3" />
                <rect x="225" y="120" width="30" height="25" rx="4" fill="#6366F1" stroke="#111111" strokeWidth="3" />
                
                <rect x="140" y="140" width="120" height="100" rx="8" fill="#6366F1" stroke="#111111" strokeWidth="3" />
                <rect x="155" y="175" width="90" height="45" rx="4" fill="#111111" />
                
                <g stroke="white" strokeWidth="4" strokeLinecap="round">
                  <line x1="170" y1="195" x2="190" y2="195">
                    <animate attributeName="y1" values="195;194;195" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="y2" values="195;194;195" dur="3s" repeatCount="indefinite" />
                  </line>
                  <line x1="210" y1="195" x2="230" y2="195">
                    <animate attributeName="y1" values="195;194;195" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="y2" values="195;194;195" dur="3s" repeatCount="indefinite" />
                  </line>
                </g>
              </g>

              <g id="laptop" transform="translate(130, 220)">
                <rect x="0" y="50" width="140" height="10" rx="2" fill="#dadad8" stroke="#111111" strokeWidth="3" />
                <rect x="10" y="0" width="120" height="50" rx="4" fill="#ffffff" stroke="#111111" strokeWidth="3" />
                <line x1="25" y1="15" x2="105" y2="15" stroke="#6366F1" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
                <line x1="25" y1="25" x2="85" y2="25" stroke="#111111" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
              </g>

              <g fill="#6366F1" fontFamily="var(--font-headline)" fontWeight="bold">
                <text fontSize="22" x="270" y="120" opacity="0">
                  Z
                  <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" begin="0s" />
                  <animate attributeName="y" values="120;60" dur="4s" repeatCount="indefinite" begin="0s" />
                  <animate attributeName="x" values="270;295" dur="4s" repeatCount="indefinite" begin="0s" />
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Block 2: RAW MAGIC UNDER THE HOOD. */}
        <div className="lg:col-span-6 grid grid-cols-1 gap-6 border-[2.5px] border-[#111111] bg-white p-8 rounded-xl shadow-[4px_4px_0px_#111111] flex flex-col justify-between">
          <div className="flex flex-col items-start gap-4">
            <span className="font-mono text-xs font-bold bg-[#FFE5B4] text-[#a04100] px-3.5 py-1 border-[2px] border-[#111111] uppercase tracking-wide rounded-sm">
              02 / THE ENGINE
            </span>
            <h3 className="font-headline text-2xl md:text-4xl text-[#111111] leading-[1.0] uppercase font-extrabold">
              RAW MAGIC UNDER THE HOOD.
            </h3>
            <p className="font-body text-sm text-[#494454] font-semibold">
              An ambient particle tracking algorithm captures audio nodes and translates them to database vectors in real-time.
            </p>
          </div>
          
          {/* Bold Orange Square Vector Component with Particle Canvas */}
          <div className="h-[200px] border-[2px] border-[#111111] rounded-lg overflow-hidden shadow-[2.5px_2.5px_0px_#111111] bg-white">
            <ParticleCanvas />
          </div>
        </div>

        {/* Block 3: SEAMLESS DELIVERY. ZERO FRICTION. */}
        <div className="lg:col-span-6 grid grid-cols-1 gap-6 border-[2.5px] border-[#111111] bg-white p-8 rounded-xl shadow-[4px_4px_0px_#111111] flex flex-col justify-between">
          <div className="flex flex-col items-start gap-4">
            <span className="font-mono text-xs font-bold bg-[#E5E7EB] text-[#111111] px-3.5 py-1 border-[2px] border-[#111111] uppercase tracking-wide rounded-sm">
              03 / INTEGRATION
            </span>
            <h3 className="font-headline text-2xl md:text-4xl text-[#111111] leading-[1.0] uppercase font-extrabold">
              SEAMLESS DELIVERY. ZERO FRICTION.
            </h3>
            <p className="font-body text-sm text-[#494454] font-semibold">
              Delivered straight to your Notion databases with auto-tags, visual slide highlights, and chronological timelines.
            </p>
          </div>

          {/* Purple Vector Module with Custom Layout Card Asset */}
          <div className="h-[200px] border-[2px] border-[#111111] bg-[#eaedff] rounded-lg p-4 flex items-center justify-center relative overflow-hidden shadow-[2.5px_2.5px_0px_#111111]">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-44 h-24 bg-[#6366F1] border-[2px] border-[#111111] rounded-lg shadow-[3px_3px_0px_#111111] flex items-center justify-center text-white"
            >
              {/* Flying card logo */}
              <span className="material-symbols-outlined text-4xl text-white">cloud_done</span>
              
              {/* Floating mini Notion Card */}
              <div className="absolute right-[-14px] top-[-14px] w-20 h-16 bg-white border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] rounded p-2 flex flex-col gap-1 rotate-[10deg]">
                <div className="h-1 bg-[#111111] w-full"></div>
                <div className="h-1 bg-[#6366F1] w-4/5"></div>
                <div className="h-1 bg-[#FFB000] w-3/5"></div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>

    </div>
  );
}
