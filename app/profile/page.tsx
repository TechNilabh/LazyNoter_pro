"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProfileSetupView } from '@/features/onboarding/views/ProfileSetupView';
import { Brainstorming } from '@/components/ui/Brainstorming';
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
      <Brainstorming
        title="Opening your profile..."
        detail="Nappy is checking your sign-in."
        status="Checking access"
      />
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="py-8 bg-[#F9F9F7]">
      <ProfileSetupView />
    </div>
  );
}
