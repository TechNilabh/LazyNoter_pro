'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { PlayCircle, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HeroMascotView } from '@/features/tracking/views/HeroMascotView';
import { StickyNoteScroller } from '@/features/animation/components/StickyNoteScroller';

export default function Home() {
  // Simple scroll reveal triggers
  useEffect(() => {
    const handleScrollReveal = () => {
      const reveals = document.querySelectorAll('.scroll-reveal');
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 120;
        if (elementTop < windowHeight - elementVisible) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScrollReveal);
    handleScrollReveal(); // Trigger once on mount

    return () => {
      window.removeEventListener('scroll', handleScrollReveal);
    };
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="container max-w-7xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-88px)]">
        <div className="lg:col-span-7 flex flex-col items-start gap-8 scroll-reveal active">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#111111] leading-[1.05] uppercase">
            Attend. Zone out. Still get perfect <span className="text-[#6366F1] bg-[#6366F1]/10 px-3 py-1 rounded-lg">Notes</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-[#494454] max-w-xl font-medium">
            The Chrome extension that captures visual context, builds chronological timelines, and injects structured wisdom directly into your Notion workspace while you nap.
          </p>
          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <Link href="/profile" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Install Free Extension
              </Button>
            </Link>
            <button className="btn-brutal bg-transparent shadow-none border-none hover:translate-x-0.5 hover:translate-y-0.5 flex items-center gap-2 font-headline font-bold text-[#111111] py-3 px-6 cursor-pointer">
              <PlayCircle className="w-6 h-6 text-[#111111]" />
              Watch Demo
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 flex justify-center relative scroll-reveal active">
          <HeroMascotView />
        </div>
      </section>

      {/* Bento Features Section */}
      <section className="container max-w-7xl mx-auto px-6 py-20">
        <div className="mb-12 scroll-reveal">
          <h2 className="font-headline text-3xl md:text-5xl text-[#111111] mb-2">
            Sophisticatedly Lazy.
          </h2>
          <p className="font-body text-lg text-[#494454]">
            Three pillars of automated brilliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Bento Left Card */}
          <div className="md:col-span-7 scroll-reveal">
            <Card className="h-full flex flex-col justify-between p-8 bg-[#eaedff]">
              <div>
                <span className="w-12 h-12 rounded-lg bg-white border-[2px] border-[#111111] flex items-center justify-center text-[#6366F1]">
                  <ImageIcon className="w-6 h-6 fill-[#6366F1]/10" />
                </span>
                <h3 className="font-headline text-xl md:text-2xl text-[#111111] mt-6 mb-3">
                  Visual Slide Anchor
                </h3>
                <p className="font-body text-[#494454] max-w-md text-sm md:text-base">
                  Our AI identifies visual shifts in meetings and records them as high-res snapshots. No more "what was on that slide?" panic.
                </p>
              </div>
              <div className="border-[2.5px] border-[#111111] bg-white rounded-lg p-2 mt-8 overflow-hidden aspect-video max-h-[220px] shadow-[3px_3px_0px_#111111]">
                <img
                  className="w-full h-full object-cover border-[1.5px] border-[#111111] rounded"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_BOYrk9e8opqePqIQc7vcYoA9n83gl3k9geRzXPha2f6DTMbH-sQmXhcn1DIuJ4hJLaYd69RJ6su7p3sGgmgup0VolidcdbZzARm3WHnAI3qSuPR385pJvYtVQPfHMtJi3WW-cUD0fTd1AEdRR9-iH7yFiO77HdgcZepmQfIuq3p058tos1BXU-eXzGbY8O-trnrCC45-c-8OGQ1J8xkjT_9z9ojYW29mTHQPvurN-7ypjkDU8XY3jPcvte9jMoVVPk2f6WVExbh8"
                  alt="Visual Slide Anchor slide capture interface"
                />
              </div>
            </Card>
          </div>

          {/* Bento Right Column */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {/* Right Top Card */}
            <div className="flex-1 scroll-reveal">
              <Card className="h-full flex flex-col justify-center bg-[#e2e7ff] p-8">
                <span className="font-headline text-sm font-bold text-[#FFB000] uppercase tracking-wider mb-2">
                  Timeline
                </span>
                <h3 className="font-headline text-lg md:text-xl text-[#111111] mb-2">
                  Chronological Timelines
                </h3>
                <p className="font-body text-xs md:text-sm text-[#494454] mb-4">
                  Every word, every moment, perfectly indexed by time.
                </p>
                <div className="flex gap-2.5 overflow-x-auto pb-2">
                  <span className="border-[2px] border-[#111111] bg-white px-3 py-1 rounded-full text-xs font-bold font-mono whitespace-nowrap shadow-[2px_2px_0px_#111111]">
                    02:14 - Intro
                  </span>
                  <span className="border-[2px] border-[#111111] bg-white px-3 py-1 rounded-full text-xs font-bold font-mono whitespace-nowrap shadow-[2px_2px_0px_#111111]">
                    15:42 - Q3 Goals
                  </span>
                  <span className="border-[2px] border-[#111111] bg-white px-3 py-1 rounded-full text-xs font-bold font-mono whitespace-nowrap shadow-[2px_2px_0px_#111111]">
                    22:00 - Q&A
                  </span>
                </div>
              </Card>
            </div>

            {/* Right Bottom Card */}
            <div className="flex-1 scroll-reveal">
              <Card className="h-full flex flex-col justify-center bg-[#FFE5B4] p-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-headline text-sm font-bold text-[#6366F1] uppercase tracking-wider">
                    Integration
                  </span>
                  <span className="font-mono text-[9px] font-bold text-white bg-[#111111] px-2 py-0.5 rounded-full flex items-center gap-1.5 shadow-[1.5px_1.5px_0px_#6366F1]">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></span> LIVE
                  </span>
                </div>
                <h3 className="font-headline text-lg md:text-xl text-[#111111] mb-2">
                  Notion Automated Flow
                </h3>
                <p className="font-body text-xs md:text-sm text-[#494454]">
                  Syncs instantly with your database. Tags, dates, and blocks created on autopilot.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Messes Marquee Section */}
      <section className="bg-[#111111]/5 border-y-[2.5px] border-[#111111] py-20 overflow-hidden">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="scroll-reveal text-center mb-12">
            <h2 className="font-headline text-3xl md:text-5xl text-[#111111] uppercase tracking-tight">
              Built for Structured Messes
            </h2>
          </div>
        </div>

        {/* Scrolling Marquee */}
        <div className="w-full border-y-[2px] border-[#111111] bg-white py-4 relative">
          <div className="animate-scrobble flex w-max gap-12 select-none">
            <div className="flex items-center gap-8 font-mono text-xs md:text-sm font-bold text-[#111111]">
              <span className="text-[#6366F1] flex items-center gap-2">
                <span className="w-2 h-2 bg-[#6366F1] rounded-full"></span> 08:00 TEAM SYNC STARTED
              </span>
              <span className="opacity-20">|</span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">image</span> VISUAL SLIDE CAPTURED
              </span>
              <span className="opacity-20">|</span>
              <span className="text-[#FFB000] flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">assignment_turned_in</span> ACTION ITEM: UPDATE CRM
              </span>
              <span className="opacity-20">|</span>
              <span>12:30 ROADMAP FINALIZED</span>
              <span className="opacity-20">|</span>
            </div>
            <div className="flex items-center gap-8 font-mono text-xs md:text-sm font-bold text-[#111111]">
              <span className="text-[#6366F1] flex items-center gap-2">
                <span className="w-2 h-2 bg-[#6366F1] rounded-full"></span> 08:00 TEAM SYNC STARTED
              </span>
              <span className="opacity-20">|</span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">image</span> VISUAL SLIDE CAPTURED
              </span>
              <span className="opacity-20">|</span>
              <span className="text-[#FFB000] flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">assignment_turned_in</span> ACTION ITEM: UPDATE CRM
              </span>
              <span className="opacity-20">|</span>
              <span>12:30 ROADMAP FINALIZED</span>
              <span className="opacity-20">|</span>
            </div>
          </div>
        </div>

        {/* 4-Card Bento Messes Grid */}
        <div className="container max-w-7xl mx-auto px-6 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1 */}
          <div className="md:col-span-8 scroll-reveal">
            <Card className="h-full flex flex-col justify-between p-8 min-h-[320px] bg-white">
              <div>
                <span className="text-[#6366F1] text-3xl block mb-4">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    auto_awesome
                  </span>
                </span>
                <h3 className="font-headline text-2xl md:text-3xl text-[#111111] mb-4">
                  Zero-Touch Automation
                </h3>
                <p className="font-body text-sm md:text-base text-[#494454] max-w-xl">
                  We listen to the meeting audio and transcribe it directly into your Notion workspace, including action items and summaries.
                </p>
              </div>
              <div className="border-t-[1.5px] border-[#111111]/10 pt-4 mt-6">
                <Link href="/how-to" className="text-[#6366F1] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between group">
                  LEARN MORE 
                  <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </Card>
          </div>

          {/* Card 2 */}
          <div className="md:col-span-4 scroll-reveal">
            <Card className="h-full flex flex-col justify-between p-6 bg-[#FFE5B4]">
              <div className="border-[2.5px] border-[#111111] bg-white rounded-lg aspect-video p-3 flex items-center justify-center shadow-[3px_3px_0px_#111111] mb-6">
                <div className="w-full h-full bg-[#F9F9F7] rounded border border-[#111111]/10 p-3 flex flex-col justify-between">
                  <div className="h-1.5 w-4/5 bg-[#111111]/15 rounded-full"></div>
                  <div className="h-1 w-1/2 bg-[#111111]/10 rounded-full"></div>
                  <div className="flex-grow mt-2 border-2 border-dashed border-[#111111]/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#111111]/20">extension</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-headline text-lg text-[#111111] mb-2 uppercase">Browser Extension</h4>
                <p className="font-body text-xs text-[#494454]">One-click activation on Zoom, Meet, and Teams.</p>
              </div>
            </Card>
          </div>

          {/* Card 3 */}
          <div className="md:col-span-4 scroll-reveal">
            <Card className="h-full flex flex-col justify-center p-8 bg-[#6366F1] text-white min-h-[280px]">
              <h2 className="font-headline text-5xl md:text-6xl text-white leading-none mb-2">99%</h2>
              <h4 className="font-headline text-lg text-white mb-3 uppercase">Accuracy Rate</h4>
              <p className="font-body text-xs text-white/80 font-bold">Better than your intern. Guaranteed.</p>
            </Card>
          </div>

          {/* Card 4 */}
          <div className="md:col-span-8 scroll-reveal">
            <Card className="h-full flex flex-col justify-between p-8 bg-[#E5E7EB] min-h-[280px]">
              <div className="max-w-md flex flex-col gap-3">
                <h3 className="font-headline text-2xl text-[#111111] uppercase">Deep Notion Sync</h3>
                <p className="font-body text-sm text-[#494454]">
                  Connect your database. LazyNoter finds the right page and adds the notes exactly where they belong.
                </p>
              </div>
              <div className="flex flex-wrap justify-between items-end gap-6 mt-6">
                <Button variant="black" size="sm">Sync Now</Button>
                <div className="flex items-center gap-3">
                  <div className="border-[2px] border-[#111111] w-14 h-16 bg-white flex items-center justify-center shadow-[3px_3px_0px_#111111] rounded">
                    <span className="material-symbols-outlined text-[#6366F1] text-3xl">description</span>
                  </div>
                  <div className="w-6 h-[2px] bg-[#111111]/30"></div>
                  <div className="border-[2px] border-[#111111] w-14 h-16 bg-[#FFB000] flex items-center justify-center shadow-[3px_3px_0px_#111111] rounded">
                    <span className="material-symbols-outlined text-[#111111] text-3xl">database</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="container max-w-7xl mx-auto px-6 py-20">
        <Card className="bg-[#111111] text-white p-12 md:p-20 rounded-2xl text-center shadow-[8px_8px_0px_#6366F1]">
          <h2 className="font-headline text-3xl md:text-5xl text-white mb-4">
            Trusted by 50,000+ Chronic Nappers.
          </h2>
          <p className="font-body text-sm md:text-base text-white/60 max-w-lg mx-auto mb-12">
            Our automated brain handles the heavy meetings so you can get the shut-eye you deserve.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-md">
              <div className="font-headline text-4xl md:text-5xl text-[#6366F1] mb-2">2.4M</div>
              <div className="font-mono text-[10px] font-bold text-white/70 uppercase tracking-wider">
                Meetings Captured
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-md">
              <div className="font-headline text-4xl md:text-5xl text-[#FFB000] mb-2">98%</div>
              <div className="font-mono text-[10px] font-bold text-white/70 uppercase tracking-wider">
                Accuracy Rate
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-md">
              <div className="font-headline text-4xl md:text-5xl text-white mb-2">150k</div>
              <div className="font-mono text-[10px] font-bold text-white/70 uppercase tracking-wider">
                Notion Pages Built
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Scroll Crumple Section */}
      <section className="container max-w-7xl mx-auto px-6">
        <StickyNoteScroller />
      </section>
    </div>
  );
}
