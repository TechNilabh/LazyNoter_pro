"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { API_BASE_URL } from '@/lib/apiConfig';

interface OtpVerificationModalProps {
  email: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (token: string) => void;
}

export default function OtpVerificationModal({
  email,
  isOpen,
  onClose,
  onSuccess,
}: OtpVerificationModalProps) {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [resendTimer, setResendTimer] = useState(30);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Mascot states: 'idle' | 'typing' | 'success' | 'failure'
  const [mascotState, setMascotState] = useState<'idle' | 'typing' | 'success' | 'failure'>('idle');

  // Keep track of the typing timeout to revert back to idle
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 6 input references
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [resendTimer]);

  // Focus first input on mount
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputsRef.current[0]?.focus();
      }, 100);
      setOtp(Array(6).fill(''));
      setMascotState('idle');
      setErrorMessage(null);
    }
  }, [isOpen]);

  // Handle character input
  const handleChange = (value: string, index: number) => {
    // Only accept numeric digits
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    // Keep only the last character entered
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Trigger typing state for Nappy
    setMascotState('typing');
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    typingTimeoutRef.current = setTimeout(() => {
      setMascotState('idle');
    }, 1000);

    // Auto-advance if not empty
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  // Handle backspace key
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      const newOtp = [...otp];
      if (!otp[index] && index > 0) {
        // Current box is empty, go backward and clear
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputsRef.current[index - 1]?.focus();
      } else {
        // Clear current box
        newOtp[index] = '';
        setOtp(newOtp);
      }
      setMascotState('typing');
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        setMascotState('idle');
      }, 1000);
    }
  };

  // Handle paste capture
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const digits = pastedData.split('');
      setOtp(digits);
      // Focus the last input box
      inputsRef.current[5]?.focus();
      setMascotState('typing');
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        setMascotState('idle');
      }, 1000);
    }
  };

  // Submit OTP Verification
  const handleConfirm = async () => {
    const fullOtp = otp.join('');
    if (fullOtp.length < 6) {
      setErrorMessage('Please fill in all 6 digits.');
      setMascotState('failure');
      return;
    }

    setIsVerifying(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/auth/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          code: fullOtp,
        }),
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Verification failed');
      }

      // Success
      setMascotState('success');
      setTimeout(() => {
        setIsVerifying(false);
        onSuccess(data.token || '');
      }, 1500); // Wait for the success animation to finish
    } catch (err: any) {
      setIsVerifying(false);
      setErrorMessage(err.message || 'Incorrect verification code.');
      setMascotState('failure');
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (resendTimer > 0 || isResending) return;
    setIsResending(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/auth/request-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
        credentials: 'include',
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to resend code');
      }
      setResendTimer(30);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to resend code.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 backdrop-blur-md bg-[#111111]/40"
          />

          {/* Modal content box */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative z-10 w-full max-w-md bg-[#F9F9F7] border-[2.5px] border-[#111111] shadow-[6px_6px_0px_#111111] p-6 md:p-8 flex flex-col items-center"
          >
            {/* Close Modal X button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#111111] font-extrabold hover:scale-110 active:scale-95 transition-transform"
            >
              ✕
            </button>

            {/* Top Mascot Layer with Interactive State Animations */}
            <div className="w-full flex justify-center mb-6">
              <motion.div
                animate={
                  mascotState === 'failure'
                    ? { x: [-10, 10, -10, 10, -5, 5, 0] }
                    : mascotState === 'success'
                    ? {
                        scaleY: [1, 0.8, 1.25, 0.9, 1.05, 1],
                        scaleX: [1, 1.2, 0.85, 1.1, 0.95, 1],
                      }
                    : mascotState === 'idle'
                    ? { scale: [1, 1.03, 1] }
                    : {} // typing uses keyframe twitches
                }
                transition={
                  mascotState === 'idle'
                    ? { repeat: Infinity, duration: 3, ease: 'easeInOut' }
                    : { type: "keyframes", ease: "easeInOut", duration: 0.4 }
                }
                className="relative w-32 h-32 bg-[#8B5CF6] border-[2.5px] border-[#111111] rounded-2xl flex items-center justify-center overflow-visible shadow-[5px_5px_0px_#111111]"
              >
                {/* Left Ear */}
                <motion.div
                  animate={
                    mascotState === 'typing'
                      ? { rotate: [-12, -22, -12], y: [0, -4, 0] }
                      : {}
                  }
                  transition={{ type: "keyframes", ease: "easeInOut", duration: 0.4 }}
                  className="absolute -top-5 -left-3 w-9 h-6 bg-[#8B5CF6] border-[2.5px] border-[#111111] rounded-t-full -rotate-12 -z-10"
                />

                {/* Right Ear */}
                <motion.div
                  animate={
                    mascotState === 'typing'
                      ? { rotate: [12, 22, 12], y: [0, -4, 0] }
                      : {}
                  }
                  transition={{ type: "keyframes", ease: "easeInOut", duration: 0.4 }}
                  className="absolute -top-5 -right-3 w-9 h-6 bg-[#8B5CF6] border-[2.5px] border-[#111111] rounded-t-full rotate-12 -z-10"
                />

                {/* Sleeping Mask / Eye Area */}
                <motion.div
                  animate={
                    mascotState === 'success'
                      ? { y: -24 }
                      : mascotState === 'failure'
                      ? { backgroundColor: '#FF6B00' }
                      : { y: 0 }
                  }
                  transition={{ type: "keyframes", ease: "easeInOut", duration: 0.4 }}
                  className="absolute w-full h-9 bg-[#111111] flex items-center justify-center gap-4 overflow-visible"
                >
                  {/* Left Eye */}
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center overflow-hidden relative border-[1.5px] border-[#111111]">
                    {mascotState === 'success' ? (
                      // Wide-awake circular pupil
                      <div className="w-3.5 h-3.5 bg-[#111111] rounded-full" />
                    ) : mascotState === 'failure' ? (
                      // Glowing slit eye
                      <div className="w-4 h-1 bg-[#FF6B00] rotate-45" />
                    ) : (
                      // Sleeping closed/slanted eye lines
                      <div className="w-3 h-0.5 bg-[#111111] translate-y-0.5" />
                    )}
                  </div>

                  {/* Right Eye */}
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center overflow-hidden relative border-[1.5px] border-[#111111]">
                    {mascotState === 'success' ? (
                      // Wide-awake circular pupil
                      <div className="w-3.5 h-3.5 bg-[#111111] rounded-full" />
                    ) : mascotState === 'failure' ? (
                      // Glowing slit eye
                      <div className="w-4 h-1 bg-[#FF6B00] -rotate-45" />
                    ) : (
                      // Sleeping closed/slanted eye lines
                      <div className="w-3 h-0.5 bg-[#111111] translate-y-0.5" />
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Header / Titles */}
            <h2 className="text-[#111111] text-3xl font-extrabold tracking-tight mb-2 uppercase text-center font-[Syne,system-ui]">
              VERIFY YOUR BRAIN
            </h2>
            <p className="text-[#111111]/70 text-sm text-center font-medium mb-6 font-['Plus_Jakarta_Sans',system-ui] max-w-xs">
              We sent a 6-digit napping code to your email. Input it below to authenticate.
            </p>

            {/* Error Message Indicator */}
            {errorMessage && (
              <div className="w-full bg-[#FFE4E6] border-2 border-[#E11D48] text-[#E11D48] px-4 py-2 font-semibold text-xs mb-4 text-center">
                {errorMessage}
              </div>
            )}

            {/* 6-Digit Verification Code Matrix */}
            <div className="flex gap-2.5 mb-6 justify-center w-full">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={digit}
                  ref={(el) => {
                    inputsRef.current[i] = el;
                  }}
                  onChange={(e) => handleChange(e.target.value, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  onPaste={i === 0 ? handlePaste : undefined}
                  className="w-12 h-12 text-center bg-white border-[2.5px] border-[#111111] font-mono text-xl font-black text-[#111111] focus:outline-none focus:shadow-[3px_3px_0px_#111111] transition-shadow rounded-none"
                  disabled={isVerifying}
                />
              ))}
            </div>

            {/* Control Actions / Action 1 */}
            <button
              onClick={handleConfirm}
              disabled={isVerifying}
              className="w-full bg-[#6366F1] text-white border-[2.5px] border-[#111111] py-3.5 font-bold uppercase tracking-wider text-xs shadow-[4px_4px_0px_#111111] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#111111] active:translate-x-1 active:translate-y-1 active:shadow-[0px_0px_0px_#111111] transition-all cursor-pointer mb-4 flex items-center justify-center gap-2"
            >
              {isVerifying ? 'Authorizing...' : 'Confirm Authorization'}
            </button>

            {/* Resend Code Trigger / Action 2 */}
            <button
              onClick={handleResend}
              disabled={resendTimer > 0 || isResending}
              className={`font-mono text-xs font-extrabold uppercase transition-colors ${
                resendTimer > 0 || isResending
                  ? 'text-[#111111]/40 cursor-not-allowed'
                  : 'text-[#8B5CF6] hover:underline cursor-pointer'
              }`}
            >
              {resendTimer > 0
                ? `Resend available in ${resendTimer}s`
                : isResending
                ? 'Resending...'
                : 'Resend Code'}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
