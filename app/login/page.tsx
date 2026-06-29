'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Logging in with email: ${email}`);
  };

  return (
    <div className="min-h-[calc(100vh-88px)] flex flex-col md:flex-row items-stretch">
      {/* Left Column: Form */}
      <section className="flex-1 bg-[#F9F9F7] flex flex-col items-center justify-center p-8 md:p-16 border-t-4 md:border-t-0 md:border-r-[2.5px] border-[#111111]">
        <div className="w-full max-w-sm flex flex-col gap-8">
          <div>
            <h1 className="font-headline text-3xl text-[#111111] mb-2 uppercase leading-none">
              Welcome Back
            </h1>
            <p className="font-body text-sm text-[#494454]">
              Log in to sync your napping brain to your second brain.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {/* Google Auth */}
            <button className="w-full bg-white border-[2.5px] border-[#111111] py-3 px-4 flex items-center justify-center gap-3 shadow-[4px_4px_0px_#111111] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#111111] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[4px_4px_0px_#111111] transition-all cursor-pointer font-mono text-xs font-bold uppercase select-none">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqhCFsbJwFe0v49pcGpBptWG7otvxhiuIKRBjIl42lVpbZgmKIlg8jCBsG6SouXocOggJgT5_FRX8aBrlPNZgmBNQ2c13sAl2Hq0h1ZCuIUBM1ty186ssoNURBACNAQLng3n1pxubVapN3PyHZEAQ2RaMx-KnP5dH9s64Vk4nrFzRqrspisdcNRoCULpTQEu1AnXr6ZKGqNxEUNt7hQ3IZ_TaTZTryU1q1FAX-ms_is5vOEejmnjVnHHyWn-zcVfx1i7O_Hc1OHhLe"
                alt="Google"
                className="w-5 h-5"
              />
              <span>Continue with Google</span>
            </button>

            {/* GitHub Auth */}
            <button className="w-full bg-white border-[2.5px] border-[#111111] py-3 px-4 flex items-center justify-center gap-3 shadow-[4px_4px_0px_#111111] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#111111] active:translate-x-[0px] active:translate-y-[0px] active:shadow-[4px_4px_0px_#111111] transition-all cursor-pointer font-mono text-xs font-bold uppercase select-none">
              <svg className="w-5 h-5 fill-[#111111]" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.805.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
              </svg>
              <span>Continue with GitHub</span>
            </button>
          </div>

          <div className="flex items-center gap-4 py-2">
            <div className="h-[2px] flex-grow bg-[#111111]/10"></div>
            <span className="font-mono text-xs font-bold text-[#494454]/40">OR</span>
            <div className="h-[2px] flex-grow bg-[#111111]/10"></div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              id="email"
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center px-1">
                <label className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111]/80">
                  Password
                </label>
                <a href="#" className="font-mono text-xs font-bold text-[#6366F1] hover:underline">
                  Forgot?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" variant="black" className="w-full mt-2">
              Log In
            </Button>
          </form>

          <p className="text-center font-body text-sm text-[#494454] mt-2">
            Don't have an account?{' '}
            <Link href="/signup" className="text-[#6366F1] font-bold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </section>

      {/* Right Column: Branding */}
      <section className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#eaedff] to-[#6366F1]/20 flex flex-col items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-white/40"></div>
        <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center gap-6">
          <div className="relative w-40 h-32 bg-[#6366F1] border-[2.5px] border-[#111111] rounded-xl flex items-center justify-center shadow-[6px_6px_0px_#111111]">
            <span className="material-symbols-outlined text-6xl text-white">cloud_queue</span>
          </div>
          <h2 className="font-headline text-3xl text-[#111111] uppercase tracking-tight leading-none mt-4">
            AWAKEN YOUR POTENTIAL.
          </h2>
          <p className="font-body text-base text-[#494454]/80 max-w-sm">
            Join thousands of thinkers who capture every spark of genius automatically. Your second brain is waiting to be activated.
          </p>
        </div>
      </section>
    </div>
  );
}
