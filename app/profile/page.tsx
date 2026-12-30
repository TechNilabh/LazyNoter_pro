'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProfileSetupView, type ProfileData } from '@/features/onboarding/views/ProfileSetupView';
import { Brainstorming } from '@/components/ui/Brainstorming';
import { Button } from '@/components/ui/Button';
import { API_BASE_URL } from '@/lib/apiConfig';

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<ProfileData | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const loadProfile = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/auth/me`, {
          credentials: 'include',
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (response.status === 401) {
          router.replace('/login');
          return;
        }
        if (response.status === 429) {
          setError('Too many requests. Wait a few minutes and try again.');
          return;
        }
        if (!response.ok) throw new Error('Profile unavailable');
        const data = await response.json();
        if (!data.user?.id) throw new Error('Missing profile');
        if (!controller.signal.aborted) setUser(data.user);
      } catch {
        if (!controller.signal.aborted) setError('We could not load your profile. Please try again.');
      }
    };
    loadProfile();
    return () => controller.abort();
  }, [router, attempt]);

  if (error) {
    return (
      <section className="grid min-h-[calc(100svh-88px)] place-items-center p-6">
        <div className="retro-border hard-shadow max-w-md rounded-xl bg-white p-8 text-center">
          <h1 className="font-headline text-2xl font-extrabold text-purple-800">Profile unavailable</h1>
          <p role="alert" className="my-5">{error}</p>
          <Button onClick={() => {
            setError('');
            setAttempt(value => value + 1);
          }}>
            Retry
          </Button>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <Brainstorming
        title="Opening your profile..."
        detail="Nappy is checking your sign-in."
        status="Checking access"
      />
    );
  }

  return (
    <div className="py-8 bg-[#F9F9F7]">
      <ProfileSetupView user={user} />
    </div>
  );
}
