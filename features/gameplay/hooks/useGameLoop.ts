'use client';

import { useEffect, useRef, useState } from 'react';

export interface Brick {
  x: number;
  y: number;
  width: number;
  height: number;
  status: number;
  symbolType: 'sync' | 'lecture' | 'alignment' | 'standup' | 'quick' | 'brainstorm';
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

const BRICK_SYMBOLS: ('sync' | 'lecture' | 'alignment' | 'standup' | 'quick' | 'brainstorm')[] = [
  'sync',
  'lecture',
  'alignment',
  'standup',
  'quick',
  'brainstorm'
];

const BRICK_COLORS = [
  "#FEF08A", // Yellow
  "#FFB000", // Cyber Mustard Yellow
  "#EAEDFF", // Purple-blue
  "#F9F9F7", // Cream
];

const BALL_SPEED = 4.5;
const PADDLE_SPEED = 9;

export const useGameLoop = (
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  onGameStatusChange: (status: 'playing' | 'victory' | 'gameover' | 'stopped') => void
) => {
  const [gameState, setGameState] = useState<'stopped' | 'playing' | 'victory' | 'gameover'>('stopped');
  const [scores, setScores] = useState<FloatingScore[]>([]);
  const scoreIdRef = useRef(0);

  // Controls
  const mouseXRef = useRef(300);
  const keysRef = useRef<{ [key: string]: boolean }>({});
  const lastInputModeRef = useRef<'mouse' | 'keyboard'>('mouse');
  const particlesRef = useRef<Particle[]>([]);
  
  // Nappy (Paddle) physics
  const nappyRef = useRef({
    w: 90,
    h: 40,
    x: 255,
    y: 335,
    baseY: 335,
    squash: 1,
    stretch: 1,
    bounceTimer: 0,
    expression: 'neutral' as 'neutral' | 'hit' | 'happy' | 'victory',
    hitTimer: 0,
    danceAngle: 0
  });

  // Ball physics
  const ballRef = useRef({
    x: 300,
    y: 260,
    r: 10,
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
        const freqs = [523.25, 659.25, 783.99, 1046.50];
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
          symbolType: BRICK_SYMBOLS[(c + r) % BRICK_SYMBOLS.length],
          color: BRICK_COLORS[(c + r) % BRICK_COLORS.length]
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
    
    setTimeout(() => {
      setScores(prev => prev.filter(s => s.id !== newScore.id));
    }, 1500);
  };

  const resetGame = () => {
    initBricks();
    ballRef.current.x = 300;
    ballRef.current.y = 260;
    ballRef.current.dx = BALL_SPEED * (Math.random() > 0.5 ? 1 : -1);
    ballRef.current.dy = -BALL_SPEED;
    
    nappyRef.current.x = 255;
    nappyRef.current.expression = 'neutral';
    nappyRef.current.danceAngle = 0;
    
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
      if (['KeyA', 'ArrowLeft', 'KeyD', 'ArrowRight'].includes(e.code)) {
        lastInputModeRef.current = 'keyboard';
      }
      keysRef.current[e.code] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastInputModeRef.current = 'mouse';
      const rect = canvas.getBoundingClientRect();
      mouseXRef.current = (e.clientX - rect.left) * (canvas.width / rect.width);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('mousemove', handleMouseMove);

    // Vector drawing helper for brick symbols
    const drawBrickSymbol = (c: CanvasRenderingContext2D, type: string, cx: number, cy: number) => {
      c.strokeStyle = '#111111';
      c.lineWidth = 2;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      
      if (type === 'sync') {
        // Two circular arrows
        c.beginPath();
        c.arc(cx, cy, 6, 0.15 * Math.PI, 0.85 * Math.PI);
        c.stroke();
        c.beginPath();
        c.arc(cx, cy, 6, 1.15 * Math.PI, 1.85 * Math.PI);
        c.stroke();
        // Arrowheads
        c.fillStyle = '#111111';
        c.beginPath();
        c.moveTo(cx + 6, cy - 2); c.lineTo(cx + 9, cy + 2); c.lineTo(cx + 4, cy + 1); c.closePath(); c.fill();
        c.beginPath();
        c.moveTo(cx - 6, cy + 2); c.lineTo(cx - 9, cy - 2); c.lineTo(cx - 4, cy - 1); c.closePath(); c.fill();
      } else if (type === 'lecture') {
        // Mortarboard cap / Hat
        c.fillStyle = '#111111';
        c.beginPath();
        c.moveTo(cx, cy - 6); c.lineTo(cx + 10, cy - 2); c.lineTo(cx, cy + 2); c.lineTo(cx - 10, cy - 2);
        c.closePath(); c.fill(); c.stroke();
        c.beginPath();
        c.moveTo(cx - 6, cy); c.lineTo(cx - 6, cy + 5); c.arc(cx, cy + 5, 6, Math.PI, 0, true); c.lineTo(cx + 6, cy);
        c.stroke();
      } else if (type === 'alignment') {
        // Target / Bullseye
        c.beginPath(); c.arc(cx, cy, 7, 0, Math.PI * 2); c.stroke();
        c.beginPath(); c.arc(cx, cy, 3, 0, Math.PI * 2); c.stroke();
        c.fillStyle = '#111111';
        c.beginPath(); c.arc(cx, cy, 1, 0, Math.PI * 2); c.fill();
      } else if (type === 'standup') {
        // Stick figure or Flame
        c.beginPath();
        c.arc(cx, cy - 4, 3, 0, Math.PI * 2);
        c.stroke();
        c.beginPath();
        c.moveTo(cx, cy - 1); c.lineTo(cx, cy + 5);
        c.moveTo(cx - 5, cy + 1); c.lineTo(cx + 5, cy + 1);
        c.moveTo(cx, cy + 5); c.lineTo(cx - 4, cy + 9);
        c.moveTo(cx, cy + 5); c.lineTo(cx + 4, cy + 9);
        c.stroke();
      } else if (type === 'quick') {
        // Clock
        c.beginPath(); c.arc(cx, cy, 7, 0, Math.PI * 2); c.stroke();
        c.beginPath();
        c.moveTo(cx, cy - 4); c.lineTo(cx, cy); c.lineTo(cx + 3, cy);
        c.stroke();
      } else if (type === 'brainstorm') {
        // Lightbulb
        c.beginPath();
        c.arc(cx, cy - 2, 5, 0.7 * Math.PI, 2.3 * Math.PI);
        c.lineTo(cx + 2.5, cy + 5);
        c.lineTo(cx - 2.5, cy + 5);
        c.closePath();
        c.stroke();
        // Filaments
        c.beginPath();
        c.moveTo(cx - 2.5, cy + 2); c.lineTo(cx + 2.5, cy + 2);
        c.stroke();
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const state = gameState;

      // 1. Draw Bricks (with symbols instead of text)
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
        
        // Draw the vector icon symbol instead of raw text strings
        drawBrickSymbol(ctx, b.symbolType, b.x + b.width / 2, b.y + b.height / 2);
      });

      // 2. Draw Notion Document Ball (Frozen on victory)
      const ball = ballRef.current;
      if (state === 'playing') {
        ball.angle += ball.dx * 0.025;
        ball.x += ball.dx;
        ball.y += ball.dy;
      }
      
      if (state === 'playing' || state === 'victory') {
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
        
        // Mini N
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
      
      let hoverOffset = 0;
      let angleOffset = 0;

      if (state === 'victory') {
        // Victory state: Nappy wakes up, performing enthusiastic dance sequence
        nappy.expression = 'victory';
        
        // Enthusiastic squash & stretch oscillating loop
        nappy.squash = 1 + Math.sin(nappy.bounceTimer * 7.5) * 0.25;
        nappy.stretch = 1 - Math.sin(nappy.bounceTimer * 7.5) * 0.25;
        
        // Bounce up and down
        hoverOffset = Math.sin(nappy.bounceTimer * 5) * 12 - 8;
        // Wiggle side to side
        angleOffset = Math.sin(nappy.bounceTimer * 6) * 0.15;
      } else if (state === 'gameover') {
        hoverOffset = 0;
        nappy.expression = 'hit';
      } else {
        hoverOffset = Math.sin(nappy.bounceTimer) * 2.5;
      }

      ctx.save();
      // Translate to Nappy center, rotate and scale
      ctx.translate(nappy.x + nappy.w/2, nappy.y + nappy.h/2 + hoverOffset);
      ctx.rotate(angleOffset);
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
      ctx.fillRect(nappy.x + 8, nappy.y - 8, 14, 8);
      ctx.strokeRect(nappy.x + 8, nappy.y - 8, 14, 8);
      ctx.fillRect(nappy.x + nappy.w - 22, nappy.y - 8, 14, 8);
      ctx.strokeRect(nappy.x + nappy.w - 22, nappy.y - 8, 14, 8);

      // Black Sleep Mask
      ctx.fillStyle = "#111111";
      if (nappy.expression === 'victory') {
        // Sleep mask slides up on victory!
        ctx.fillRect(nappy.x + 12, nappy.y - 6, nappy.w - 24, 18);
      } else {
        ctx.fillRect(nappy.x + 12, nappy.y + 10, nappy.w - 24, 18);
      }

      // Eyes
      ctx.fillStyle = "#FFFFFF";
      const eyeY = nappy.expression === 'victory' ? nappy.y + 16 : nappy.y + 17;
      
      if (nappy.expression === 'neutral') {
        ctx.fillRect(nappy.x + 22, eyeY, 10, 2.5);
        ctx.fillRect(nappy.x + nappy.w - 32, eyeY, 10, 2.5);
      } else if (nappy.expression === 'hit') {
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        // Left Eye X
        ctx.moveTo(nappy.x + 22, eyeY - 3); ctx.lineTo(nappy.x + 30, eyeY + 3);
        ctx.moveTo(nappy.x + 30, eyeY - 3); ctx.lineTo(nappy.x + 22, eyeY + 3);
        // Right Eye X
        ctx.moveTo(nappy.x + nappy.w - 30, eyeY - 3); ctx.lineTo(nappy.x + nappy.w - 22, eyeY + 3);
        ctx.moveTo(nappy.x + nappy.w - 22, eyeY - 3); ctx.lineTo(nappy.x + nappy.w - 30, eyeY + 3);
        ctx.stroke();
      } else if (nappy.expression === 'victory') {
        // Eyes wide open celebrating!
        ctx.beginPath();
        ctx.arc(nappy.x + 26, eyeY, 6, 0, Math.PI * 2);
        ctx.arc(nappy.x + nappy.w - 26, eyeY, 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Pupils
        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.arc(nappy.x + 26, eyeY, 2.5, 0, Math.PI * 2);
        ctx.arc(nappy.x + nappy.w - 26, eyeY, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Happy mouth
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(nappy.x + nappy.w/2, nappy.y + 24, 4, 0, Math.PI);
        ctx.stroke();
      }
      ctx.restore();

      // Squash/Stretch decay in non-victory
      if (state !== 'victory') {
        nappy.squash += (1 - nappy.squash) * 0.08;
        nappy.stretch += (1 - nappy.stretch) * 0.08;
      }

      if (nappy.hitTimer > 0) {
        nappy.hitTimer--;
        if (nappy.hitTimer === 0 && state === 'playing') {
          nappy.expression = 'neutral';
        }
      }

      // 4. Update Game Physics
      if (state === 'playing') {
        // Toggle input mode seamlessly
        if (lastInputModeRef.current === 'keyboard') {
          if (keysRef.current['KeyA'] || keysRef.current['ArrowLeft']) {
            nappy.x -= PADDLE_SPEED;
          } else if (keysRef.current['KeyD'] || keysRef.current['ArrowRight']) {
            nappy.x += PADDLE_SPEED;
          }
        } else {
          // Mouse Tracking mode
          const targetX = mouseXRef.current - nappy.w / 2;
          nappy.x += (targetX - nappy.x) * 0.25;
        }

        // Clamp paddle position
        if (nappy.x < 10) nappy.x = 10;
        if (nappy.x + nappy.w > canvas.width - 10) nappy.x = canvas.width - nappy.w - 10;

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
