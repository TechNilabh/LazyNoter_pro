'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Cloud, User as UserIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { sessionBase } from '@/lib/apiConfig';

interface User {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
}

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check auth state on mount/pathname change
  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await fetch(`${sessionBase()}/api/v1/auth/me`, {
          credentials: 'include'
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, [pathname]);

  const isLinkActive = (path: string) => pathname === path;

  // Intercept Security Check: redirect unauthenticated users trying to access profile
  const handleProfileClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!user) {
      router.push('/login');
    } else {
      router.push('/profile');
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#F9F9F7] border-b-[2.5px] border-[#111111] shadow-[0_4px_0_0_#111111] px-6 py-4 md:px-16">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group select-none">
          <div className="w-10 h-10 bg-[#6366F1] border-[2.5px] border-[#111111] shadow-[3px_3px_0_0_#111111] flex items-center justify-center text-white transition-transform group-hover:scale-105 active:translate-x-0.5 active:translate-y-0.5">
            <Cloud className="w-5 h-5 fill-white" />
          </div>
          <span className="font-headline text-2xl font-extrabold tracking-tighter text-[#6366F1]">
            LazyNoter
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-body font-bold">
          <Link
            href="/how-to"
            className={`transition-colors duration-100 relative py-1 ${
              isLinkActive('/how-to')
                ? 'text-[#6366F1] after:content-[""] after:absolute after:bottom-0 after:left-0 after:width-full after:h-[2.5px] after:bg-[#6366F1]'
                : 'text-[#494454] hover:text-[#6366F1]'
            }`}
          >
            How-to
          </Link>
          <Link
            href="/about"
            className={`transition-colors duration-100 relative py-1 ${
              isLinkActive('/about')
                ? 'text-[#6366F1] after:content-[""] after:absolute after:bottom-0 after:left-0 after:width-full after:h-[2.5px] after:bg-[#6366F1]'
                : 'text-[#494454] hover:text-[#6366F1]'
            }`}
          >
            About
          </Link>
          <Link
            href="/workstation"
            className={`transition-colors duration-100 relative py-1 ${
              isLinkActive('/workstation')
                ? 'text-[#6366F1] after:content-[""] after:absolute after:bottom-0 after:left-0 after:width-full after:h-[2.5px] after:bg-[#6366F1]'
                : 'text-[#494454] hover:text-[#6366F1]'
            }`}
          >
            Workstation
          </Link>
        </div>

        {/* Action Button & Avatar */}
        <div className="flex items-center gap-4">
          <a
            href="/profile"
            onClick={handleProfileClick}
            className="w-10 h-10 border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] bg-white hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#111111] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_#111111] transition-all duration-75 flex items-center justify-center rounded-none"
          >
            {user?.avatarUrl ? (
              <img
                alt="Profile"
                className="w-full h-full object-cover"
                src={user.avatarUrl}
              />
            ) : (
              <UserIcon className="w-5 h-5 text-[#111111]" />
            )}
          </a>
          
          <Link href="/profile" onClick={handleProfileClick} className="no-underline">
            <Button variant="primary" size="sm" className="hidden sm:inline-flex rounded-none">
              Add to Chrome
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};
