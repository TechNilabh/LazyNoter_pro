'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useMouseVectors } from '../hooks/useMouseVectors';

interface DataOrbCanvasProps {
  onMascotClick?: (state: string) => void;
  speechBubbleText?: string;
  isSpeechActive?: boolean;
}

type MascotState = 'SLUMBER' | 'AWAKENING' | 'TRACKING';

export const DataOrbCanvas: React.FC<DataOrbCanvasProps> = ({
  onMascotClick,
  speechBubbleText = "Wakey-wakey! Time for the meet...?",
  isSpeechActive = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { mouseRef, getPupilOffset } = useMouseVectors(containerRef);
  
  const [state, setState] = useState<MascotState>('SLUMBER');
  const [bubbleText, setBubbleText] = useState(speechBubbleText);
  const [showBubble, setShowBubble] = useState(isSpeechActive);
  
  // Physics and Animation State
  const stateRef = useRef<MascotState>('SLUMBER');
  const timeRef = useRef(0);
  const curXRef = useRef(300);
  const curYRef = useRef(300);
  const targetXRef = useRef(300);
  const targetYRef = useRef(300);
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

  useEffect(() => {
    setBubbleText(speechBubbleText);
    setShowBubble(isSpeechActive);
  }, [speechBubbleText, isSpeechActive]);

  // Audio Synthesizer Helpers
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  const playSynthSound = (type: 'WAKE' | 'SLEEP' | 'POP') => {
    try {
      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      
      const now = ctx.currentTime;
      const gainNode = ctx.createGain();
      gainNode.connect(ctx.destination);

      if (type === 'WAKE') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1320, now + 0.12);
        gainNode.gain.setValueAtTime(0.12, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.15);
      } else if (type === 'SLEEP') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(650, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.35);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.4);
      } else if (type === 'POP') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        gainNode.gain.setValueAtTime(0.06, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.05);
      }
    } catch (e) {
      console.warn('Audio play error:', e);
    }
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
      osc.frequency.setValueAtTime(55, ctx.currentTime); // Low G hum
      
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(110, ctx.currentTime);
      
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
    } catch (e) {
      console.warn('Snore synth error:', e);
    }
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
        snoreGainRef.current.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        
        const osc = snoreOscRef.current;
        setTimeout(() => {
          try {
            osc?.stop();
          } catch (e) {}
          snoreOscRef.current = null;
          snoreGainRef.current = null;
        }, 120);
      } catch (e) {
        snoreOscRef.current = null;
        snoreGainRef.current = null;
      }
    }
  };

  // Particles that trail the cursor with dampening
  class ZParticle {
    x: number = 300;
    y: number = 300;
    vx: number = 0;
    vy: number = 0;
    opacity: number = 0;
    size: number = 12;
    life: number = 0;
    text: string = 'Zzz';

    constructor(x: number, y: number, isCursorTrail = false) {
      this.x = x;
      this.y = y;
      if (isCursorTrail) {
        this.size = 10 + Math.random() * 6;
        this.life = 0.3 + Math.random() * 0.4; // Shorter life for cursor trail
        this.text = Math.random() > 0.5 ? 'z' : 'Z';
      } else {
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = -0.4 - Math.random() * 0.5;
        this.size = 12 + Math.random() * 10;
      }
    }

    update(targetX?: number, targetY?: number) {
      this.life += 0.008;
      if (targetX !== undefined && targetY !== undefined) {
        // Distance velocity dampening algorithm: particles drift towards target
        const dx = targetX - this.x;
        const dy = targetY - this.y;
        this.vx += dx * 0.002;
        this.vy += dy * 0.002;
        this.vx *= 0.85; // Damping
        this.vy *= 0.85;
        this.x += this.vx;
        this.y += this.vy;
      } else {
        this.x += this.vx + Math.sin(this.life * 10) * 0.3;
        this.y += this.vy;
      }
      this.opacity = Math.max(0, Math.sin(this.life * Math.PI));
    }
  }

  const particlesRef = useRef<ZParticle[]>([]);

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
        playSynthSound('WAKE');
        squashRef.current = 0.6;
        stretchRef.current = 1.45;
        
        if (onMascotClick) onMascotClick('AWAKENING');
        
        // Setup speech bubble sequences
        setBubbleText("Wakey-wakey! Time for the meet...?");
        setShowBubble(true);
        
        setTimeout(() => {
          setState('TRACKING');
          if (onMascotClick) onMascotClick('TRACKING');
          
          setTimeout(() => {
            setBubbleText("Nah, back to napping. LazyNoter is on it.");
            playSynthSound('POP');
            
            setTimeout(() => {
              setShowBubble(false);
              playSynthSound('SLEEP');
              setState('SLUMBER');
              if (onMascotClick) onMascotClick('SLUMBER');
              squashRef.current = 1.35;
              stretchRef.current = 0.65;
              startSnoringSynth();
            }, 2200);
          }, 2000);
        }, 500);
      } else {
        // Normal click while slumbering: wiggle Nappy
        playSynthSound('POP');
        squashRef.current = 1.15;
        stretchRef.current = 0.85;
        
        // Spawn quick Zzz burst towards mouse
        for (let i = 0; i < 3; i++) {
          const p = new ZParticle(curXRef.current + 50, curYRef.current - 60, true);
          p.vx = (mouseRef.current.x - p.x) * 0.05 + (Math.random() - 0.5) * 2;
          p.vy = (mouseRef.current.y - p.y) * 0.05 - 2;
          particlesRef.current.push(p);
        }
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const drawSketchyLine = (pts: {x: number, y: number}[], color = '#111111') => {
      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        // Draw slightly sketchy lines with minor random offset
        ctx.lineWidth = 2.5 + Math.random() * 1.2;
        ctx.lineTo(
          pts[i].x + (Math.random() - 0.5) * 1.2,
          pts[i].y + (Math.random() - 0.5) * 1.2
        );
      }
      ctx.stroke();
    };

    const floatingItems = [
      { type: 'note', x: 70, y: 130, r: -0.1, px: 0.03, py: 0.04 },
      { type: 'star', x: 530, y: 110, r: 0.2, px: -0.02, py: 0.05 },
      { type: 'moon', x: 490, y: 410, r: -0.4, px: 0.04, py: -0.03 }
    ];

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      timeRef.current += 0.05;

      const mouse = mouseRef.current;
      const state = stateRef.current;

      // Update Target Coordinates and Mascot Scaling
      if (state === 'SLUMBER') {
        targetXRef.current = 300;
        targetYRef.current = 300 + Math.sin(timeRef.current * 0.4) * 15;
        maskYOffsetRef.current += (0 - maskYOffsetRef.current) * 0.1;
        eyeScaleRef.current += (0 - eyeScaleRef.current) * 0.1;
      } else if (state === 'TRACKING') {
        targetXRef.current = 300 + (mouse.x - 300) * 0.1;
        targetYRef.current = 300 + (mouse.y - 300) * 0.1;
        maskYOffsetRef.current += (65 - maskYOffsetRef.current) * 0.15;
        eyeScaleRef.current += (1.0 - eyeScaleRef.current) * 0.15;
      }

      squashRef.current += (1 - squashRef.current) * 0.1;
      stretchRef.current += (1 - stretchRef.current) * 0.1;

      // Elastic Spring Interpolation
      const ax = (targetXRef.current - curXRef.current) * 0.08;
      const ay = (targetYRef.current - curYRef.current) * 0.08;
      vxRef.current = (vxRef.current + ax) * 0.82;
      vyRef.current = (vyRef.current + ay) * 0.82;
      curXRef.current += vxRef.current;
      curYRef.current += vyRef.current;

      const cx = curXRef.current;
      const cy = curYRef.current;

      // 1. Draw Parallax Floating Background Elements
      floatingItems.forEach(el => {
        const x = el.x + (mouse.x - 300) * el.px;
        const y = el.y + (mouse.y - 300) * el.py;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(el.r + Math.sin(timeRef.current * 0.5) * 0.08);
        
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.5;
        
        if (el.type === 'note') {
          ctx.fillStyle = '#FEF08A'; // Yellow note
          ctx.beginPath(); ctx.rect(-14, -14, 28, 28); ctx.fill(); ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-7, -4); ctx.lineTo(7, -4);
          ctx.moveTo(-7, 2); ctx.lineTo(3, 2);
          ctx.stroke();
        } else if (el.type === 'star') {
          ctx.fillStyle = '#FFB000'; // Secondary color
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const r = (i % 2 === 0) ? 15 : 6;
            ctx.lineTo(Math.cos(i * Math.PI / 5) * r, Math.sin(i * Math.PI / 5) * r);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (el.type === 'moon') {
          ctx.fillStyle = '#EAEDFF';
          ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      });

      // 2. Draw Nappy Mascot
      const bw = 170 * stretchRef.current;
      const bh = 130 * squashRef.current;

      ctx.save();
      ctx.translate(cx, cy);

      // Mascot Ears (drawn behind)
      [-1, 1].forEach(side => {
        const earX = side * 45;
        ctx.fillStyle = '#6366F1'; // --primary
        ctx.beginPath();
        ctx.roundRect(earX - 25, -bh/2 - 35, 50, 45, 10);
        ctx.fill();
        drawSketchyLine([
          {x: earX - 25, y: -bh/2},
          {x: earX - 25, y: -bh/2 - 35},
          {x: earX + 25, y: -bh/2 - 35},
          {x: earX + 25, y: -bh/2}
        ]);
      });

      // Mascot Body
      ctx.fillStyle = '#6366F1';
      ctx.beginPath();
      ctx.roundRect(-bw/2, -bh/2, bw, bh, 20);
      ctx.fill();
      
      drawSketchyLine([
        {x: -bw/2, y: -bh/2},
        {x: bw/2, y: -bh/2},
        {x: bw/2, y: bh/2},
        {x: -bw/2, y: bh/2},
        {x: -bw/2, y: -bh/2}
      ]);

      // Eyes
      const eyeXOff = 45 * stretchRef.current;
      const eyeY = -12 * squashRef.current;
      const pupil = getPupilOffset(cx, cy, 6);

      [-1, 1].forEach(side => {
        const ex = side * eyeXOff;
        if (eyeScaleRef.current > 0.1) {
          // Open Eyes
          ctx.fillStyle = 'white';
          ctx.beginPath();
          ctx.arc(ex, eyeY, 22 * eyeScaleRef.current, 0, Math.PI*2);
          ctx.fill();
          
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(ex, eyeY, 22 * eyeScaleRef.current, 0, Math.PI*2);
          ctx.stroke();

          // Pupils
          ctx.fillStyle = '#111111';
          ctx.beginPath();
          ctx.arc(ex + pupil.px, eyeY + pupil.py, 9 * eyeScaleRef.current, 0, Math.PI*2);
          ctx.fill();
        } else {
          // Sleeping Slits
          drawSketchyLine([
            {x: ex - 14, y: eyeY},
            {x: ex + 14, y: eyeY}
          ]);
        }
      });

      // Sleeping Mask (slides up on awakening)
      const maskY = -50 - maskYOffsetRef.current;
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.roundRect(-90, maskY, 180, 55, 10);
      ctx.fill();
      
      drawSketchyLine([
        {x: -90, y: maskY},
        {x: 90, y: maskY},
        {x: 90, y: maskY + 55},
        {x: -90, y: maskY + 55},
        {x: -90, y: maskY}
      ]);

      // Straps
      drawSketchyLine([{x: -90, y: maskY + 27}, {x: -115, y: maskY + 27}]);
      drawSketchyLine([{x: 90, y: maskY + 27}, {x: 115, y: maskY + 27}]);

      ctx.restore();

      // 3. Draw Zzz Particles
      if (state === 'SLUMBER') {
        // Spawn normal Zzz occasionally from head
        if (Math.random() < 0.02) {
          particlesRef.current.push(new ZParticle(cx + 45, cy - 60));
        }

        // Spawn trailing cursor particles
        if (Math.random() < 0.15) {
          // Spawn a particle at a random position, but it trails the mouse
          const trailP = new ZParticle(cx + 45, cy - 60, true);
          particlesRef.current.push(trailP);
        }
      }

      particlesRef.current.forEach((p, idx) => {
        if (state === 'SLUMBER') {
          // If it's a cursor trail particle, apply distance velocity dampening towards the cursor
          if (p.text !== 'Zzz') {
            p.update(mouse.x, mouse.y);
          } else {
            p.update();
          }
        } else {
          p.update();
        }

        // Draw Zzz
        ctx.font = `bold ${p.size}px Syne`;
        ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
        ctx.fillText(p.text, p.x, p.y);
        
        // Remove dead particles
        if (p.life >= 1) {
          particlesRef.current.splice(idx, 1);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [state, getPupilOffset]);

  // Clean up Audio Context on unmount
  useEffect(() => {
    return () => {
      stopSnoringSynth();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[500px] flex items-center justify-center select-none">
      
      {/* Speech Bubble */}
      <div
        className={`absolute top-8 right-[10%] bg-white border-[2.5px] border-[#111111] px-6 py-4 rounded-3xl shadow-[4px_4px_0px_#111111] transition-all duration-300 font-headline font-extrabold text-sm max-w-[240px] text-[#111111] z-20 ${
          showBubble ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-2 pointer-events-none'
        } before:content-[""] before:absolute before:bottom-[-10px] before:left-[25%] before:w-4 before:h-4 before:bg-white before:border-r-[2.5px] before:border-b-[2.5px] before:border-[#111111] before:rotate-45`}
      >
        {bubbleText}
      </div>

      <canvas
        ref={canvasRef}
        width={600}
        height={500}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-pointer max-w-[600px] max-h-[500px]"
      />
      
      {/* Click Hint */}
      {state === 'SLUMBER' && (
        <div className="absolute bottom-4 bg-white border-[1.5px] border-[#111111] px-3 py-1 font-mono text-[10px] font-bold uppercase shadow-[2px_2px_0px_#111111] rounded pointer-events-none animate-bounce">
          Click Nappy 4 times to wake him up!
        </div>
      )}
    </div>
  );
};
