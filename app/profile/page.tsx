"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProfileSetupView } from '@/features/onboarding/views/ProfileSetupView';
import { API_BASE_URL } from '@/lib/apiConfig';

export default function Profile() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/v1/auth/me`, {
          credentials: 'include'
        });
        if (res.ok) {
          setIsAuthenticated(true);
        } else {
          router.push('/login');
        }
      } catch (err) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F9F7] flex items-center justify-center">
        <div className="font-mono text-xs uppercase tracking-wider font-extrabold text-[#111111] animate-pulse">
          Validating Security Credentials...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="py-8 bg-[#F9F9F7]">
      <ProfileSetupView />
    </div>
  );
}
