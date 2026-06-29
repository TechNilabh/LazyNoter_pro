'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useMouseVectors } from '../hooks/useMouseVectors';

interface DataOrbCanvasProps {
  onMascotClick?: (state: string) => void;
}

type MascotState = 'SLUMBER' | 'AWAKENING' | 'TRACKING';

export const DataOrbCanvas: React.FC<DataOrbCanvasProps> = ({ onMascotClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { mouseRef } = useMouseVectors(containerRef);
  
  const [state, setState] = useState<MascotState>('SLUMBER');
  const [bubbleText, setBubbleText] = useState("Wakey-wakey! Time for the meet...?");
  const [showBubble, setShowBubble] = useState(false);
  
  // Physics and Animation State
  const stateRef = useRef<MascotState>('SLUMBER');
  const timeRef = useRef(0);
  const curXRef = useRef(350);
  const curYRef = useRef(350);
  const targetXRef = useRef(350);
  const targetYRef = useRef(350);
  const vxRef = useRef(0);
  const vyRef = useRef(0);
  const maskYOffsetRef = useRef(0);
  const eyeScaleRef = useRef(0);
  const squashRef = useRef(1);
  const stretchRef = useRef(1);
  const clickCountRef = useRef(0);

  // Web Audio Context State
  const audioCtxRef = useRef<AudioContext | null>(null);
  const snoreOscRef = useRef<OscillatorNode | null>(null);
  const snoreGainRef = useRef<GainNode | null>(null);
  const snoreTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Audio Synthesizer Helpers
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  const playSound = (type: 'CUTE_WAKE' | 'CUTE_SLE' | 'SOFT_POP') => {
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      
      const now = ctx.currentTime;
      const gainNode = ctx.createGain();
      gainNode.connect(ctx.destination);

      if (type === 'CUTE_WAKE') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.15);
      } else if (type === 'CUTE_SLE') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.4);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.4);
      } else if (type === 'SOFT_POP') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        gainNode.gain.setValueAtTime(0.05, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.05);
      }
    } catch (e) {}
  };

  const startSnoringSynth = () => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx || snoreOscRef.current) return;
    
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const lpf = ctx.createBiquadFilter();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(50, ctx.currentTime);
      
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(150, ctx.currentTime);
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      
      osc.connect(lpf);
      lpf.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      
      snoreOscRef.current = osc;
      snoreGainRef.current = gain;
      
      const animateSnore = () => {
        if (!snoreGainRef.current || stateRef.current !== 'SLUMBER') return;
        const now = ctx.currentTime;
        snoreGainRef.current.gain.cancelScheduledValues(now);
        snoreGainRef.current.gain.linearRampToValueAtTime(0.05, now + 1.5);
        snoreGainRef.current.gain.linearRampToValueAtTime(0, now + 3);
        
        snoreTimeoutRef.current = setTimeout(animateSnore, 3000);
      };
      
      animateSnore();
    } catch (e) {}
  };

  const stopSnoringSynth = () => {
    if (snoreTimeoutRef.current) {
      clearTimeout(snoreTimeoutRef.current);
      snoreTimeoutRef.current = null;
    }
    if (snoreGainRef.current) {
      try {
        const ctx = audioCtxRef.current;
        const now = ctx ? ctx.currentTime : 0;
        snoreGainRef.current.gain.cancelScheduledValues(now);
        snoreGainRef.current.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        
        const osc = snoreOscRef.current;
        setTimeout(() => {
          try {
            osc?.stop();
          } catch (e) {}
          snoreOscRef.current = null;
          snoreGainRef.current = null;
        }, 150);
      } catch (e) {
        snoreOscRef.current = null;
        snoreGainRef.current = null;
      }
    }
  };

  // Organic ZParticle matching reference
  class ZParticle {
    id: number;
    x: number = 350;
    y: number = 350;
    vx: number = 0;
    vy: number = 0;
    opacity: number = 0;
    size: number = 14;
    life: number = 0;
    phase: number = 0;

    constructor(id: number) {
      this.id = id;
      this.reset();
    }

    reset() {
      this.x = curXRef.current + 60;
      this.y = curYRef.current - 80;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = -0.5 - Math.random() * 0.8;
      this.opacity = 0;
      this.size = 14 + (this.id % 3) * 6;
      this.life = 0;
      this.phase = this.id * 0.8; // Staggered start
    }

    update() {
      this.phase += 0.015;
      if (this.phase > 1) {
        this.life += 0.005;
        this.x += this.vx + Math.sin(this.life * 10) * 0.5;
        this.y += this.vy;
        this.opacity = Math.sin(this.life * Math.PI);
        if (this.life >= 1) this.reset();
      }
    }
  }

  const particlesRef = useRef<ZParticle[]>([]);

  useEffect(() => {
    particlesRef.current = Array.from({ length: 6 }, (_, i) => new ZParticle(i));
  }, []);

  // Click handler
  const handleCanvasClick = () => {
    initAudio();
    if (state === 'SLUMBER') {
      clickCountRef.current += 1;
      
      // On 4th click, awaken!
      if (clickCountRef.current >= 4) {
        clickCountRef.current = 0;
        setState('AWAKENING');
        stopSnoringSynth();
        playSound('CUTE_WAKE');
        squashRef.current = 0.7;
        stretchRef.current = 1.4;
        
        if (onMascotClick) onMascotClick('AWAKENING');
        
        setBubbleText("Wakey-wakey! Time for the meet...?");
        setShowBubble(true);
        
        setTimeout(() => {
          setState('TRACKING');
          if (onMascotClick) onMascotClick('TRACKING');
          
          setTimeout(() => {
            setBubbleText("Nah, back to napping. LazyNoter is on it.");
            playSound('SOFT_POP');
            
            setTimeout(() => {
              setShowBubble(false);
              playSound('CUTE_SLE');
              setState('SLUMBER');
              if (onMascotClick) onMascotClick('SLUMBER');
              squashRef.current = 1.3;
              stretchRef.current = 0.7;
              startSnoringSynth();
            }, 2500);
          }, 2000);
        }, 500);
      } else {
        // Normal click while slumbering: wiggle Nappy
        playSound('SOFT_POP');
        squashRef.current = 1.15;
        stretchRef.current = 0.85;
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const drawVariableLine = (pts: {x: number, y: number}[], color = '#0F172A') => {
      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineWidth = 2 + Math.random() * 1.5;
        ctx.lineTo(
          pts[i].x + (Math.random() - 0.5) * 1,
          pts[i].y + (Math.random() - 0.5) * 1
        );
      }
      ctx.stroke();
    };

    const floatingElements = [
      { type: 'note', x: 100, y: 150, r: -0.1, px: 0.02, py: 0.03 },
      { type: 'star', x: 600, y: 100, r: 0.2, px: -0.01, py: 0.04 },
      { type: 'moon', x: 550, y: 450, r: -0.4, px: 0.03, py: -0.02 },
      { type: 'note', x: 120, y: 550, r: 0.3, px: -0.02, py: 0.02 }
    ];

    const drawFloatingElements = (dx: number, dy: number) => {
      floatingElements.forEach(el => {
        const x = el.x + dx * el.px;
        const y = el.y + dy * el.py;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(el.r + Math.sin(timeRef.current * 0.5) * 0.1);
        
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2;
        
        if (el.type === 'note') {
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.rect(-15, -15, 30, 30); ctx.fill(); ctx.stroke();
        } else if (el.type === 'star') {
          ctx.fillStyle = '#fca5a5';
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const r = (i % 2 === 0) ? 18 : 8;
            ctx.lineTo(Math.cos(i * Math.PI / 5) * r, Math.sin(i * Math.PI / 5) * r);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (el.type === 'moon') {
          ctx.fillStyle = '#e9ddff';
          ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      });
    };

    const drawSketchyMascot = () => {
      const cx = curXRef.current;
      const cy = curYRef.current;
      const bw = 180 * stretchRef.current;
      const bh = 140 * squashRef.current;

      ctx.save();
      ctx.translate(cx, cy);

      // Ears / Brain lobes (drawn behind)
      [-1, 1].forEach(side => {
        const earX = side * 50;
        ctx.fillStyle = '#8b5cf6';
        ctx.beginPath();
        ctx.roundRect(earX - 30, -bh/2 - 40, 60, 50, 12);
        ctx.fill();
        drawVariableLine([
          {x: earX - 30, y: -bh/2},
          {x: earX - 30, y: -bh/2 - 40},
          {x: earX + 30, y: -bh/2 - 40},
          {x: earX + 30, y: -bh/2}
        ]);
      });

      // Main Body
      ctx.fillStyle = '#8b5cf6';
      ctx.beginPath();
      ctx.roundRect(-bw/2, -bh/2, bw, bh, 24);
      ctx.fill();
      
      drawVariableLine([
        {x: -bw/2, y: -bh/2},
        {x: bw/2, y: -bh/2},
        {x: bw/2, y: bh/2},
        {x: -bw/2, y: bh/2},
        {x: -bw/2, y: -bh/2}
      ]);

      // Eyes
      const eyeXOff = 50 * stretchRef.current;
      const eyeY = -15 * squashRef.current;
      
      const mouse = mouseRef.current;
      const pX = (mouse.x - cx) * 0.08;
      const pY = (mouse.y - cy) * 0.08;

      [-1, 1].forEach(side => {
        const ex = side * eyeXOff;
        if (eyeScaleRef.current > 0.1) {
          ctx.fillStyle = 'white';
          ctx.beginPath();
          ctx.arc(ex, eyeY, 24 * eyeScaleRef.current, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.beginPath();
          ctx.arc(ex, eyeY, 24 * eyeScaleRef.current, 0, Math.PI * 2);
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.arc(ex + pX, eyeY + pY, 12 * eyeScaleRef.current, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawVariableLine([
            {x: ex - 18, y: eyeY},
            {x: ex + 18, y: eyeY}
          ]);
        }
      });

      // Sleep Mask
      const maskY = -55 - maskYOffsetRef.current;
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.roundRect(-95, maskY, 190, 60, 10);
      ctx.fill();
      
      drawVariableLine([
        {x: -95, y: maskY},
        {x: 95, y: maskY},
        {x: 95, y: maskY + 60},
        {x: -95, y: maskY + 60},
        {x: -95, y: maskY}
      ]);

      // Straps
      drawVariableLine([{x: -95, y: maskY + 30}, {x: -120, y: maskY + 30}]);
      drawVariableLine([{x: 95, y: maskY + 30}, {x: 120, y: maskY + 30}]);

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      timeRef.current += 0.05;

      const mouse = mouseRef.current;
      const state = stateRef.current;

      if (state === 'SLUMBER') {
        targetXRef.current = 350;
        targetYRef.current = 350 + Math.sin(timeRef.current * 0.4) * 20;
        maskYOffsetRef.current += (0 - maskYOffsetRef.current) * 0.1;
        eyeScaleRef.current += (0 - eyeScaleRef.current) * 0.1;
        squashRef.current += (1 - squashRef.current) * 0.1;
        stretchRef.current += (1 - stretchRef.current) * 0.1;
      } else if (state === 'TRACKING') {
        targetXRef.current = 350 + (mouse.x - 350) * 0.12;
        targetYRef.current = 350 + (mouse.y - 350) * 0.12;
        maskYOffsetRef.current += (70 - maskYOffsetRef.current) * 0.15;
        eyeScaleRef.current += (1.1 - eyeScaleRef.current) * 0.15;
        squashRef.current += (1 - squashRef.current) * 0.1;
        stretchRef.current += (1 - stretchRef.current) * 0.1;
      }

      // spring physics
      const ax = (targetXRef.current - curXRef.current) * 0.08;
      const ay = (targetYRef.current - curYRef.current) * 0.08;
      vxRef.current = (vxRef.current + ax) * 0.82;
      vyRef.current = (vyRef.current + ay) * 0.82;
      curXRef.current += vxRef.current;
      curYRef.current += vyRef.current;

      // Draw everything
      const dx = mouse.x - 350;
      const dy = mouse.y - 350;
      drawFloatingElements(dx, dy);
      drawSketchyMascot();

      // Render organic Zzz particles
      if (state === 'SLUMBER') {
        particlesRef.current.forEach(p => {
          p.update();
          
          if (p.phase > 1) {
            ctx.font = `bold ${p.size}px Syne`;
            ctx.fillStyle = `rgba(139, 92, 246, ${Math.max(0, p.opacity)})`;
            ctx.fillText('Zzz', p.x, p.y);
          }
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Snoring hum trigger on first interaction
  useEffect(() => {
    const handleInitSnore = () => {
      if (stateRef.current === 'SLUMBER') {
        startSnoringSynth();
      }
    };
    window.addEventListener('mousedown', handleInitSnore, { once: true });
    return () => {
      stopSnoringSynth();
      window.removeEventListener('mousedown', handleInitSnore);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[600px] flex items-center justify-center select-none" id="mascot-container">
      
      {/* Dream Cloud Bubble (Calibrated to image_b04f1e.png) */}
      <div
        className={`absolute top-[15%] right-0 bg-white border-[3px] border-[#0F172A] px-8 py-5 rounded-[2rem] shadow-[4px_4px_0px_0px_#0F172A] font-headline font-extrabold text-base text-[#0F172A] z-[60] max-w-[280px] transition-all duration-400 pointer-events-none ${
          showBubble ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-[10px]'
        }`}
      >
        {bubbleText}
        {/* Cloud bubbles for tail */}
        <div className="absolute w-5 h-5 bg-white border-[3px] border-[#0F172A] rounded-full -bottom-3.5 left-[20%] shadow-[2px_2px_0px_0px_#0F172A]" />
        <div className="absolute w-3 h-3 bg-white border-[3px] border-[#0F172A] rounded-full -bottom-7 left-[15%] shadow-[1px_1px_0px_0px_#0F172A]" />
      </div>

      <canvas
        ref={canvasRef}
        width={700}
        height={700}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-pointer max-w-[700px] max-h-[700px] z-10"
        id="mascot-canvas"
      />
      
      {/* Click Hint Overlay */}
      {state === 'SLUMBER' && (
        <div className="absolute bottom-4 bg-white border-[2.5px] border-[#0F172A] px-4 py-2 font-mono text-xs font-extrabold uppercase shadow-[3px_3px_0px_#0F172A] rounded-lg pointer-events-none animate-bounce z-20">
          CLICK NAPPY 4 TIMES TO WAKE HIM UP!
        </div>
      )}
    </div>
  );
};
