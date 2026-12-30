"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import OtpVerificationModal from '@/features/onboarding/components/OtpVerificationModal';
import { API_BASE_URL } from '@/lib/apiConfig';

export default function SignUp() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  
  // OTP Modal State
  const [isOtpOpen, setIsOtpOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Mascot tracking state
  const [pupilStyle, setPupilStyle] = useState({ transform: 'translate(0px, 0px)' });
  const [bodyStyle, setBodyStyle] = useState({ transform: 'translate(0px, 0px) rotateX(0deg) rotateY(0deg)' });
  const [blink, setBlink] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const mascotCenterX = rect.left + rect.width / 2;
      const mascotCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - mascotCenterX;
      const dy = e.clientY - mascotCenterY;
      const angle = Math.atan2(dy, dx);

      // Pupil movement (max 6px)
      const maxPupilMove = 6;
      const pMoveX = Math.cos(angle) * maxPupilMove;
      const pMoveY = Math.sin(angle) * maxPupilMove;
      setPupilStyle({ transform: `translate(${pMoveX}px, ${pMoveY}px)` });

      // Body tilt (max 3 degrees, 6px translation)
      const maxBodyTilt = 3;
      const maxBodyMove = 6;
      const bTiltX = (dy / window.innerHeight) * maxBodyTilt * -1;
      const bTiltY = (dx / window.innerWidth) * maxBodyTilt;
      const bMoveX = (dx / window.innerWidth) * maxBodyMove;
      const bMoveY = (dy / window.innerHeight) * maxBodyMove;
      setBodyStyle({
        transform: `translate(${bMoveX}px, ${bMoveY}px) rotateX(${bTiltX}deg) rotateY(${bTiltY}deg)`
      });
    };

    window.addEventListener('mousemove', handleMouseMove as any);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove as any);
    };
  }, []);

  // Blinking logic
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const triggerBlink = () => {
      setBlink(true);
      setTimeout(() => setBlink(false), 250);
      
      const nextBlink = Math.floor(Math.random() * 3000) + 3000;
      timeoutId = setTimeout(triggerBlink, nextBlink);
    };

    timeoutId = setTimeout(triggerBlink, 2000);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <main className="min-h-[calc(100vh-74px)] pt-20 flex flex-col md:flex-row items-stretch">
      
      {/* Left Column: Form */}
      <section className="flex-1 bg-[#FAF9F6] flex flex-col items-center justify-center p-6 md:p-16 border-b-4 md:border-b-0 md:border-r-4 border-[#0F172A]">
        <div className="w-full max-w-sm">
          <div className="mb-10">
            <h1 className="font-headline text-3xl md:text-4xl text-[#0F172A] mb-2 uppercase font-extrabold tracking-tight">
              Create your account
            </h1>
            <p className="font-body text-sm text-[#0F172A]/60 font-semibold">
              Log in to sync your napping brain to your second brain.
            </p>
          </div>

          <div className="space-y-4">
            {/* Google Auth */}
            <button
              onClick={() => { window.location.href = `${API_BASE_URL}/api/v1/auth/google`; }}
              className="w-full bg-white border-2 border-[#0F172A] py-3 px-6 flex items-center justify-center gap-3 retro-shadow retro-shadow-hover retro-shadow-active transition-all group cursor-pointer"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              <span className="font-mono text-[11px] tracking-wider font-extrabold uppercase text-[#0F172A]">
                Continue with Google
              </span>
            </button>

            {/* GitHub Auth */}
            <button
              onClick={() => { window.location.href = `${API_BASE_URL}/api/v1/auth/github`; }}
              className="w-full bg-white border-2 border-[#0F172A] py-3 px-6 flex items-center justify-center gap-3 retro-shadow retro-shadow-hover retro-shadow-active transition-all group cursor-pointer"
            >
              <svg className="w-5 h-5 fill-[#0F172A]" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.805.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
              </svg>
              <span className="font-mono text-[11px] tracking-wider font-extrabold uppercase text-[#0F172A]">
                Continue with GitHub
              </span>
            </button>

            {/* Facebook Auth */}
            <button
              onClick={() => { window.location.href = `${API_BASE_URL}/api/v1/auth/facebook`; }}
              className="w-full bg-white border-2 border-[#0F172A] py-3 px-6 flex items-center justify-center gap-3 retro-shadow retro-shadow-hover retro-shadow-active transition-all group cursor-pointer"
            >
              <svg className="w-5 h-5 fill-[#1877F2]" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
              </svg>
              <span className="font-mono text-[11px] tracking-wider font-extrabold uppercase text-[#0F172A]">
                Continue with Facebook
              </span>
            </button>

            <div className="flex items-center gap-3 py-2">
              <div className="h-[2px] flex-1 bg-[#0F172A]/10"></div>
              <span className="font-mono text-[10px] font-extrabold text-[#0F172A]/40">OR</span>
              <div className="h-[2px] flex-1 bg-[#0F172A]/10"></div>
            </div>

            {submitError && (
              <div className="w-full bg-[#FFE4E6] border-2 border-[#E11D48] text-[#E11D48] p-3 font-semibold text-xs text-center">
                {submitError}
              </div>
            )}

            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!email) {
                  setSubmitError('Email address is required.');
                  return;
                }
                setIsSubmitting(true);
                setSubmitError(null);
                try {
                  const res = await fetch(`${API_BASE_URL}/api/v1/auth/request-otp`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email }),
                    credentials: 'include',
                  });
                  const data = await res.json();
                  if (!res.ok) {
                    throw new Error(data.error || 'Failed to send OTP.');
                  }
                  setIsOtpOpen(true);
                } catch (err: any) {
                  setSubmitError(err.message || 'An error occurred.');
                } finally {
                  setIsSubmitting(false);
                }
              }}
            >
              <div className="space-y-1">
                <label className={`font-mono text-[10px] font-extrabold tracking-wider uppercase transition-colors duration-150 block px-1 ${nameFocused ? 'text-[#8b5cf6]' : 'text-[#0F172A]/80'}`}>
                  Full Name
                </label>
                <input
                  className="w-full bg-white border-2 border-[#0F172A] p-3 font-body text-sm text-[#0F172A] placeholder:text-[#0F172A]/30 focus:outline-none focus:retro-shadow transition-shadow rounded-none"
                  placeholder="John Doe"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setNameFocused(true)}
                  onBlur={() => setNameFocused(false)}
                />
              </div>

              <div className="space-y-1">
                <label className={`font-mono text-[10px] font-extrabold tracking-wider uppercase transition-colors duration-150 block px-1 ${emailFocused ? 'text-[#8b5cf6]' : 'text-[#0F172A]/80'}`}>
                  Email Address
                </label>
                <input
                  className="w-full bg-white border-2 border-[#0F172A] p-3 font-body text-sm text-[#0F172A] placeholder:text-[#0F172A]/30 focus:outline-none focus:retro-shadow transition-shadow rounded-none"
                  placeholder="you@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  required
                />
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className={`font-mono text-[10px] font-extrabold tracking-wider uppercase transition-colors duration-150 block px-1 ${passwordFocused ? 'text-[#8b5cf6]' : 'text-[#0F172A]/80'}`}>
                    Password
                  </label>
                </div>
                <input
                  className="w-full bg-white border-2 border-[#0F172A] p-3 font-body text-sm text-[#0F172A] placeholder:text-[#0F172A]/30 focus:outline-none focus:retro-shadow transition-shadow rounded-none"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                />
              </div>

              <div className="flex items-center gap-2 py-2">
                <input
                  type="checkbox"
                  id="terms"
                  className="w-5 h-5 border-2 border-[#0F172A] text-[#8b5cf6] focus:ring-0 focus:ring-offset-0 rounded-none cursor-pointer"
                />
                <label htmlFor="terms" className="font-body text-sm text-[#0F172A]/70 font-semibold cursor-pointer">
                  I agree to the <a href="#" className="text-[#8b5cf6] hover:underline">Terms</a> and <a href="#" className="text-[#8b5cf6] hover:underline">Privacy Policy</a>
                </label>
              </div>

              <button
                disabled={isSubmitting}
                className="w-full bg-[#0F172A] text-[#FAF9F6] py-3 px-6 font-mono text-[11px] font-extrabold tracking-wider border-2 border-[#0F172A] retro-shadow retro-shadow-hover retro-shadow-active mt-4 uppercase cursor-pointer"
                type="submit"
              >
                {isSubmitting ? 'Sending verification...' : 'Join the collective'}
              </button>
            </form>

            <OtpVerificationModal
              isOpen={isOtpOpen}
              email={email}
              onClose={() => setIsOtpOpen(false)}
              onSuccess={(token) => {
                setIsOtpOpen(false);
                router.push('/workstation');
              }}
            />

            <p className="text-center font-body text-sm text-[#0F172A]/60 pt-4 font-semibold">
              Already a member?{' '}
              <Link className="text-[#8b5cf6] font-bold hover:underline" href="/login">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Right Column: Narrative/Animation (Mascot Update) */}
      <section className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#eaedff] to-[#8b5cf6]/20 flex flex-col items-center justify-center p-10 md:p-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-white/40"></div>
        
        <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center">
          {/* Mascot Wrapper */}
          <div ref={containerRef} className="relative w-64 h-64 mb-10" id="mascot-container">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-white/30 backdrop-blur-md rounded-full border-4 border-[#0F172A] retro-shadow"></div>
            
            {/* Gear */}
            <div className="absolute -top-4 -right-4 animate-spin-gear">
              <span className="material-symbols-outlined text-4xl text-[#0F172A]">settings</span>
            </div>
            
            {/* Star */}
            <div className="absolute top-1/4 -left-8 animate-float" style={{ animationDelay: '-1s' }}>
              <span className="material-symbols-outlined text-3xl text-[#FF6B00]" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
            </div>
            
            {/* Bedtime Moon */}
            <div className="absolute bottom-1/4 -right-10 animate-float" style={{ animationDelay: '-2s' }}>
              <span className="material-symbols-outlined text-2xl text-[#8b5cf6]" style={{ fontVariationSettings: "'FILL' 1" }}>
                bedtime
              </span>
            </div>

            {/* Mascot Body Wrapper */}
            <div className="absolute inset-0 flex items-center justify-center p-6 transition-transform duration-150 ease-out" style={bodyStyle}>
              <div className="relative w-40 h-40 bg-[#8b5cf6] border-4 border-[#0F172A] rounded-xl flex items-center justify-center overflow-visible shadow-[8px_8px_0px_0px_#0F172A]">
                {/* Left Ear */}
                <div className="absolute -top-6 -left-4 w-12 h-8 bg-[#8b5cf6] border-4 border-[#0F172A] rounded-t-full -rotate-12 -z-10"></div>
                {/* Right Ear */}
                <div className="absolute -top-6 -right-4 w-12 h-8 bg-[#8b5cf6] border-4 border-[#0F172A] rounded-t-full rotate-12 -z-10"></div>
                
                {/* Mask Area for Eyes */}
                <div className="absolute top-8 w-full h-12 bg-[#0F172A] flex items-center justify-center gap-6">
                  {/* Left Eye */}
                  <div className={`w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden relative ${blink ? 'animate-blink' : ''}`}>
                    <div className="w-4 h-4 bg-[#0F172A] rounded-full absolute transition-transform duration-100 ease-out" style={pupilStyle}></div>
                  </div>
                  {/* Right Eye */}
                  <div className={`w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden relative ${blink ? 'animate-blink' : ''}`}>
                    <div className="w-4 h-4 bg-[#0F172A] rounded-full absolute transition-transform duration-100 ease-out" style={pupilStyle}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="font-headline text-3xl md:text-4xl text-[#0F172A] mb-4 uppercase font-extrabold tracking-tight">
            AWAKEN YOUR POTENTIAL.
          </h2>
          <p className="font-body text-base text-[#0F172A]/70 max-w-sm font-semibold">
            Join thousands of thinkers who capture every spark of genius automatically. Your second brain is waiting to be activated.
          </p>
        </div>

        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
      </section>
      
    </main>
  );
}
