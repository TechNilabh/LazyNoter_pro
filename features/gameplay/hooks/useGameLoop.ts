'use client';

import { useEffect, useRef, useState } from 'react';

export interface Brick {
  x: number;
  y: number;
  width: number;
  height: number;
  status: number;
  label: string;
  color: string;
}

export interface Particle {
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
  life: number;
}

export interface FloatingScore {
  id: number;
  x: number;
  y: number;
  text: string;
}

const BRICK_LABELS = [
  "Status Sync",
  "Boring Lecture",
  "Alignment Call",
  "Agile Standup",
  "Quick Sync",
  "Brainstorm"
];

const BRICK_COLORS = [
  "#FEF08A", // Yellow
  "#FFB000", // Secondary
  "#EAEDFF", // Blue/purple
  "#F9F9F7", // Cream
];

const BALL_SPEED = 4.5;
const PADDLE_SPEED = 8;

export const useGameLoop = (
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  onGameStatusChange: (status: 'playing' | 'victory' | 'gameover' | 'stopped') => void
) => {
  const [gameState, setGameState] = useState<'stopped' | 'playing' | 'victory' | 'gameover'>('stopped');
  const [scores, setScores] = useState<FloatingScore[]>([]);
  const scoreIdRef = useRef(0);

  // Canvas and physics refs
  const mouseXRef = useRef(300);
  const keysRef = useRef<{ [key: string]: boolean }>({});
  const particlesRef = useRef<Particle[]>([]);
  
  // Nappy (Paddle) physics
  const nappyRef = useRef({
    w: 80,
    h: 40,
    x: 260,
    y: 335,
    baseY: 335,
    squash: 1,
    stretch: 1,
    bounceTimer: 0,
    expression: 'neutral' as 'neutral' | 'hit' | 'happy',
    hitTimer: 0
  });

  // Ball physics
  const ballRef = useRef({
    x: 300,
    y: 280,
    r: 9,
    dx: BALL_SPEED,
    dy: -BALL_SPEED,
    angle: 0
  });

  // Bricks
  const bricksRef = useRef<Brick[]>([]);
  const brickWidth = 78;
  const brickHeight = 36;
  const brickPadding = 10;
  const brickOffsetTop = 40;
  const brickOffsetLeft = 32;

  // Sound Synthesizer
  const playSynthSound = (type: 'BOUNCE' | 'POP' | 'SUCCESS' | 'HIT') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const gainNode = ctx.createGain();
      gainNode.connect(ctx.destination);

      if (type === 'BOUNCE') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(900, now + 0.08);
        gainNode.gain.setValueAtTime(0.08, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.08);
      } else if (type === 'POP') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        gainNode.gain.setValueAtTime(0.05, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.05);
      } else if (type === 'SUCCESS') {
        const freqs = [523.25, 659.25, 783.99, 1046.50]; // C-E-G-C
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.1);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.06, now + idx * 0.1);
          g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.2);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now + idx * 0.1);
          osc.stop(now + idx * 0.1 + 0.2);
        });
      } else if (type === 'HIT') {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(60, now + 0.25);
        gainNode.gain.setValueAtTime(0.12, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gainNode);
        osc.start();
        osc.stop(now + 0.25);
      }
    } catch (e) {}
  };

  // Initialize Bricks
  const initBricks = () => {
    const arr: Brick[] = [];
    const cols = 6;
    const rows = 4;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        arr.push({
          x: c * (brickWidth + brickPadding) + brickOffsetLeft,
          y: r * (brickHeight + brickPadding) + brickOffsetTop,
          width: brickWidth,
          height: brickHeight,
          status: 1,
          label: BRICK_LABELS[Math.floor(Math.random() * BRICK_LABELS.length)],
          color: BRICK_COLORS[Math.floor(Math.random() * BRICK_COLORS.length)]
        });
      }
    }
    bricksRef.current = arr;
  };

  const createParticles = (x: number, y: number) => {
    for (let i = 0; i < 8; i++) {
      particlesRef.current.push({
        x,
        y,
        dx: (Math.random() - 0.5) * 6,
        dy: (Math.random() - 0.5) * 6,
        size: Math.random() * 5 + 2,
        color: '#6366F1',
        life: 20
      });
    }
  };

  const addScore = (x: number, y: number) => {
    const rewards = [
      "+1 Hour of Sleep",
      "+30 Min Nap",
      "Meeting Cancelled!",
      "+45 Min of Sleep"
    ];
    const reward = rewards[Math.floor(Math.random() * rewards.length)];
    
    scoreIdRef.current += 1;
    const newScore = {
      id: scoreIdRef.current,
      x,
      y,
      text: reward
    };
    
    setScores(prev => [...prev, newScore]);
    
    // Auto-clean score after 1.5 seconds
    setTimeout(() => {
      setScores(prev => prev.filter(s => s.id !== newScore.id));
    }, 1500);
  };

  // Reset Game
  const resetGame = () => {
    initBricks();
    ballRef.current.x = 300;
    ballRef.current.y = 260;
    ballRef.current.dx = BALL_SPEED * (Math.random() > 0.5 ? 1 : -1);
    ballRef.current.dy = -BALL_SPEED;
    
    nappyRef.current.x = 260;
    nappyRef.current.expression = 'neutral';
    
    particlesRef.current = [];
    setScores([]);
    
    setGameState('playing');
    onGameStatusChange('playing');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseXRef.current = (e.clientX - rect.left) * (canvas.width / rect.width);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('mousemove', handleMouseMove);

    // Render loop
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const state = gameState;

      // 1. Draw Bricks
      bricksRef.current.forEach(b => {
        if (b.status === 0) return;
        
        // Neo-Brutalist shadow
        ctx.fillStyle = '#111111';
        ctx.fillRect(b.x + 3, b.y + 3, b.width, b.height);
        
        // Brick body
        ctx.fillStyle = b.color;
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.5;
        ctx.fillRect(b.x, b.y, b.width, b.height);
        ctx.strokeRect(b.x, b.y, b.width, b.height);
        
        // Text inside brick
        ctx.fillStyle = '#111111';
        ctx.font = 'bold 9px var(--font-mono)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Truncate text if too long
        let text = b.label;
        if (text.length > 11) text = text.substring(0, 9) + '..';
        ctx.fillText(text.toUpperCase(), b.x + b.width / 2, b.y + b.height / 2);
      });

      // 2. Draw Notion Document Ball
      const ball = ballRef.current;
      if (state === 'playing') {
        ball.angle += ball.dx * 0.025;
        ctx.save();
        ctx.translate(ball.x, ball.y);
        ctx.rotate(ball.angle);
        
        // Hard shadow
        ctx.fillStyle = '#111111';
        ctx.fillRect(-ball.r + 2.5, -ball.r + 2.5, ball.r * 2, ball.r * 2);
        
        // Document body
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.5;
        ctx.fillRect(-ball.r, -ball.r, ball.r * 2, ball.r * 2);
        ctx.strokeRect(-ball.r, -ball.r, ball.r * 2, ball.r * 2);
        
        // Mini N inside
        ctx.fillStyle = '#111111';
        ctx.font = 'bold 11px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', 0.5, 0.5);
        ctx.restore();
      }

      // 3. Draw Nappy (Paddle)
      const nappy = nappyRef.current;
      nappy.bounceTimer += 0.05;
      let hoverOffset = Math.sin(nappy.bounceTimer) * 2.5;
      
      if (state === 'victory') {
        hoverOffset = Math.sin(nappy.bounceTimer * 3.5) * 8;
        nappy.expression = 'happy';
      } else if (state === 'gameover') {
        hoverOffset = 0;
        nappy.expression = 'hit';
      }

      ctx.save();
      ctx.translate(nappy.x + nappy.w/2, nappy.y + nappy.h/2 + hoverOffset);
      ctx.scale(nappy.stretch, nappy.squash);
      ctx.translate(-(nappy.x + nappy.w/2), -(nappy.y + nappy.h/2));

      // Shadow
      ctx.fillStyle = "rgba(17, 17, 17, 0.12)";
      ctx.beginPath();
      ctx.ellipse(nappy.x + nappy.w/2, nappy.y + nappy.h + 4 - hoverOffset, 24, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Nappy Frame (Electric Indigo)
      ctx.fillStyle = "#6366F1";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 2.5;
      ctx.fillRect(nappy.x, nappy.y, nappy.w, nappy.h);
      ctx.strokeRect(nappy.x, nappy.y, nappy.w, nappy.h);

      // Ears
      ctx.fillRect(nappy.x + 6, nappy.y - 8, 12, 8);
      ctx.strokeRect(nappy.x + 6, nappy.y - 8, 12, 8);
      ctx.fillRect(nappy.x + nappy.w - 18, nappy.y - 8, 12, 8);
      ctx.strokeRect(nappy.x + nappy.w - 18, nappy.y - 8, 12, 8);

      // Black Sleep Mask
      ctx.fillStyle = "#111111";
      ctx.fillRect(nappy.x + 12, nappy.y + 10, nappy.w - 24, 18);

      // Eyes
      ctx.fillStyle = "#FFFFFF";
      if (nappy.expression === 'neutral') {
        ctx.fillRect(nappy.x + 20, nappy.y + 17, 8, 2.5);
        ctx.fillRect(nappy.x + nappy.w - 28, nappy.y + 17, 8, 2.5);
      } else if (nappy.expression === 'hit') {
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Left Eye X
        ctx.moveTo(nappy.x + 20, nappy.y + 14); ctx.lineTo(nappy.x + 26, nappy.y + 20);
        ctx.moveTo(nappy.x + 26, nappy.y + 14); ctx.lineTo(nappy.x + 20, nappy.y + 20);
        // Right Eye X
        ctx.moveTo(nappy.x + nappy.w - 26, nappy.y + 14); ctx.lineTo(nappy.x + nappy.w - 20, nappy.y + 20);
        ctx.moveTo(nappy.x + nappy.w - 20, nappy.y + 14); ctx.lineTo(nappy.x + nappy.w - 26, nappy.y + 20);
        ctx.stroke();
      } else if (nappy.expression === 'happy') {
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(nappy.x + 24, nappy.y + 18, 4, Math.PI, 0);
        ctx.arc(nappy.x + nappy.w - 24, nappy.y + 18, 4, Math.PI, 0);
        ctx.stroke();
        
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(nappy.x + nappy.w/2, nappy.y + 21, 3, 0, Math.PI);
        ctx.fill();
      }
      ctx.restore();

      // Squash/Stretch decay
      nappy.squash += (1 - nappy.squash) * 0.08;
      nappy.stretch += (1 - nappy.stretch) * 0.08;

      if (nappy.hitTimer > 0) {
        nappy.hitTimer--;
        if (nappy.hitTimer === 0 && state === 'playing') {
          nappy.expression = 'neutral';
        }
      }

      // 4. Update Game Physics
      if (state === 'playing') {
        // Paddle movement
        if (keysRef.current['KeyA'] || keysRef.current['ArrowLeft']) {
          nappy.x -= PADDLE_SPEED;
        } else if (keysRef.current['KeyD'] || keysRef.current['ArrowRight']) {
          nappy.x += PADDLE_SPEED;
        } else {
          // Track mouse
          const targetX = mouseXRef.current - nappy.w / 2;
          nappy.x += (targetX - nappy.x) * 0.25;
        }

        // Clamp paddle position
        if (nappy.x < 10) nappy.x = 10;
        if (nappy.x + nappy.w > canvas.width - 10) nappy.x = canvas.width - nappy.w - 10;

        // Ball movement
        ball.x += ball.dx;
        ball.y += ball.dy;

        // Wall collisions
        if (ball.x + ball.dx > canvas.width - ball.r || ball.x + ball.dx < ball.r) {
          ball.dx = -ball.dx;
          playSynthSound('POP');
        }
        if (ball.y + ball.dy < ball.r) {
          ball.dy = -ball.dy;
          playSynthSound('POP');
        }

        // Miss (Game Over)
        if (ball.y + ball.dy > canvas.height + 20) {
          setGameState('gameover');
          onGameStatusChange('gameover');
          playSynthSound('HIT');
        }

        // Brick collisions
        for (let i = 0; i < bricksRef.current.length; i++) {
          const b = bricksRef.current[i];
          if (b.status === 0) continue;
          
          if (
            ball.x + ball.r > b.x &&
            ball.x - ball.r < b.x + b.width &&
            ball.y + ball.r > b.y &&
            ball.y - ball.r < b.y + b.height
          ) {
            ball.dy = -ball.dy;
            b.status = 0;
            
            playSynthSound('POP');
            createParticles(b.x + b.width / 2, b.y + b.height / 2);
            addScore(b.x + b.width / 2, b.y + b.height / 2);

            // Check Win Condition
            const remaining = bricksRef.current.filter(x => x.status === 1).length;
            if (remaining === 0) {
              setGameState('victory');
              onGameStatusChange('victory');
              playSynthSound('SUCCESS');
            }
            break;
          }
        }

        // Paddle Collision
        if (
          ball.y + ball.r > nappy.y &&
          ball.y - ball.r < nappy.y + nappy.h &&
          ball.x > nappy.x &&
          ball.x < nappy.x + nappy.w
        ) {
          ball.dy = -Math.abs(ball.dy);
          const hitPos = ball.x - (nappy.x + nappy.w/2);
          ball.dx = hitPos * 0.15;
          
          nappy.squash = 0.55;
          nappy.stretch = 1.35;
          nappy.expression = 'hit';
          nappy.hitTimer = 18;
          
          playSynthSound('BOUNCE');
        }
      }

      // 5. Draw Particles
      particlesRef.current.forEach((p, idx) => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        p.x += p.dx;
        p.y += p.dy;
        p.life--;
        if (p.life <= 0) {
          particlesRef.current.splice(idx, 1);
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [gameState]);

  return {
    gameState,
    resetGame,
    scores,
  };
};
