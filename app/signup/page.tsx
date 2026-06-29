'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Settings, Sparkles, BedDouble } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Mascot mouse tracking state
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const mascotContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);

    return () => clearInterval(blinkInterval);
  }, []);

  const getTrackingStyles = () => {
    if (!mascotContainerRef.current) return { pupilX: 0, pupilY: 0, bodyRotateX: 0, bodyRotateY: 0, bodyX: 0, bodyY: 0 };
    const rect = mascotContainerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = mousePos.x - centerX;
    const dy = mousePos.y - centerY;
    const angle = Math.atan2(dy, dx);

    const maxPupilMove = 5;
    const maxBodyTilt = 3.5;
    const maxBodyMove = 6;

    const pupilX = Math.cos(angle) * maxPupilMove;
    const pupilY = Math.sin(angle) * maxPupilMove;

    const bodyRotateX = (dy / window.innerHeight) * maxBodyTilt * -1;
    const bodyRotateY = (dx / window.innerWidth) * maxBodyTilt;
    const bodyX = (dx / window.innerWidth) * maxBodyMove;
    const bodyY = (dy / window.innerHeight) * maxBodyMove;

    return {
      pupilX,
      pupilY,
      bodyRotateX,
      bodyRotateY,
      bodyX,
      bodyY,
    };
  };

  const { pupilX, pupilY, bodyRotateX, bodyRotateY, bodyX, bodyY } = getTrackingStyles();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      alert("Please agree to the Terms & Conditions.");
      return;
    }
    alert(`Account created for ${fullName} (${email})`);
  };

  return (
    <div className="min-h-[calc(100vh-88px)] flex flex-col md:flex-row items-stretch">
      
      {/* Left Panel: Interactive Mascot & Branding (50% Width - Restored) */}
      <section className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#eaedff] to-[#6366F1]/20 flex flex-col items-center justify-center p-12 border-b-[2.5px] md:border-b-0 md:border-r-[2.5px] border-[#111111]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-white/40"></div>
        
        <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center gap-8">
          {/* Mascot Wrapper */}
          <div ref={mascotContainerRef} className="relative w-64 h-64 mb-2 select-none">
            <div className="absolute inset-0 bg-white/30 backdrop-blur-md rounded-full border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111]" />
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-4 -right-4 text-[#111111]/75"
            >
              <Settings className="w-10 h-10" />
            </motion.div>
            <div className="absolute top-1/4 -left-8 text-[#FFB000]">
              <Sparkles className="w-8 h-8 fill-[#FFB000]" />
            </div>
            <div className="absolute bottom-1/4 -right-10 text-[#6366F1]">
              <BedDouble className="w-7 h-7" />
            </div>

            {/* Mascot Body */}
            <motion.div
              style={{
                x: bodyX,
                y: bodyY,
                rotateX: bodyRotateX,
                rotateY: bodyRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0 flex items-center justify-center p-6"
            >
              <div className="relative w-36 h-36 bg-[#6366F1] border-[3px] border-[#111111] rounded-xl flex items-center justify-center shadow-[6px_6px_0px_#111111] overflow-visible">
                {/* Ears */}
                <div className="absolute -top-5 -left-3.5 w-10 h-7 bg-[#6366F1] border-[3px] border-[#111111] rounded-t-full -rotate-12 -z-10" />
                <div className="absolute -top-5 -right-3.5 w-10 h-7 bg-[#6366F1] border-[3px] border-[#111111] rounded-t-full rotate-12 -z-10" />
                
                {/* Eye Visor */}
                <div className="absolute top-7 w-full h-10 bg-[#111111] flex items-center justify-center gap-5">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden relative">
                    <motion.div
                      style={{ x: pupilX, y: pupilY }}
                      animate={isBlinking ? { scaleY: 0.1 } : { scaleY: 1 }}
                      className="w-4 h-4 bg-[#111111] rounded-full absolute"
                    />
                  </div>
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden relative">
                    <motion.div
                      style={{ x: pupilX, y: pupilY }}
                      animate={isBlinking ? { scaleY: 0.1 } : { scaleY: 1 }}
                      className="w-4 h-4 bg-[#111111] rounded-full absolute"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <h2 className="font-headline text-3xl md:text-5xl text-[#111111] uppercase tracking-tighter leading-[0.95] font-extrabold">
            AWAKEN YOUR <br /> POTENTIAL.
          </h2>
          <p className="font-body text-sm md:text-base text-[#494454] max-w-xs font-semibold">
            Join thousands of thinkers who capture every spark of genius automatically. Your second brain is waiting to be activated.
          </p>
        </div>
      </section>

      {/* Right Panel: Form (50% Width) */}
      <section className="flex-1 bg-[#F9F9F7] flex flex-col items-center justify-center p-8 md:p-16">
        <div className="w-full max-w-sm flex flex-col gap-6">
          <div>
            <h1 className="font-headline text-3xl text-[#111111] mb-2 uppercase leading-none font-extrabold">
              Create your account
            </h1>
            <p className="font-body text-sm text-[#494454] font-semibold">
              Get started on autopilot. Zero effort.
            </p>
          </div>

          {/* OAuth Selector Buttons */}
          <div className="flex flex-col gap-2.5">
            {/* Google */}
            <button className="w-full bg-white border-[2.5px] border-[#111111] py-2.5 px-4 flex items-center justify-center gap-3 shadow-[3px_3px_0px_#111111] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#111111] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[3px_3px_0px_#111111] transition-all cursor-pointer font-mono text-[10px] font-extrabold uppercase select-none">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqhCFsbJwFe0v49pcGpBptWG7otvxhiuIKRBjIl42lVpbZgmKIlg8jCBsG6SouXocOggJgT5_FRX8aBrlPNZgmBNQ2c13sAl2Hq0h1ZCuIUBM1ty186ssoNURBACNAQLng3n1pxubVapN3PyHZEAQ2RaMx-KnP5dH9s64Vk4nrFzRqrspisdcNRoCULpTQEu1AnXr6ZKGqNxEUNt7hQ3IZ_TaTZTryU1q1FAX-ms_is5vOEejmnjVnHHyWn-zcVfx1i7O_Hc1OHhLe"
                alt="Google"
                className="w-4.5 h-4.5"
              />
              <span>Continue with Google</span>
            </button>

            {/* GitHub */}
            <button className="w-full bg-white border-[2.5px] border-[#111111] py-2.5 px-4 flex items-center justify-center gap-3 shadow-[3px_3px_0px_#111111] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#111111] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[3px_3px_0px_#111111] transition-all cursor-pointer font-mono text-[10px] font-extrabold uppercase select-none">
              <svg className="w-4.5 h-4.5 fill-[#111111]" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.805.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
              </svg>
              <span>Continue with GitHub</span>
            </button>

            {/* Facebook (OAuth Recovery) */}
            <button className="w-full bg-white border-[2.5px] border-[#111111] py-2.5 px-4 flex items-center justify-center gap-3 shadow-[3px_3px_0px_#111111] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#111111] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[3px_3px_0px_#111111] transition-all cursor-pointer font-mono text-[10px] font-extrabold uppercase select-none">
              <svg className="w-4.5 h-4.5 text-[#1877F2] fill-[#1877F2]" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Continue with Facebook</span>
            </button>
          </div>

          <div className="flex items-center gap-4 py-1">
            <div className="h-[2px] flex-grow bg-[#111111]/10"></div>
            <span className="font-mono text-xs font-bold text-[#494454]/40">OR</span>
            <div className="h-[2px] flex-grow bg-[#111111]/10"></div>
          </div>

          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <Input
              id="fullName"
              label="Full Name"
              placeholder="John Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              id="email"
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            
            <div className="flex items-center gap-2.5 py-1">
              <input
                type="checkbox"
                id="agreeTerms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-5 h-5 border-[2.5px] border-[#111111] text-[#6366F1] focus:ring-0 focus:ring-offset-0 rounded-none cursor-pointer"
              />
              <label htmlFor="agreeTerms" className="font-body text-xs text-[#494454] select-none font-semibold">
                I agree to the{' '}
                <a href="#" className="text-[#6366F1] font-bold hover:underline">
                  Terms
                </a>{' '}
                and{' '}
                <a href="#" className="text-[#6366F1] font-bold hover:underline">
                  Privacy Policy
                </a>
              </label>
            </div>

            <Button type="submit" variant="black" className="w-full mt-1">
              Join the Collective
            </Button>
          </form>

          <p className="text-center font-body text-sm text-[#494454] font-semibold">
            Already a member?{' '}
            <Link href="/login" className="text-[#6366F1] font-bold hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
