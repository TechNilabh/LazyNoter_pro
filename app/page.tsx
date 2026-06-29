'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { DataOrbCanvas } from '@/features/tracking/components/DataOrbCanvas';

export default function Home() {
  // Scroll reveal observer matching reference behavior
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[921px] px-6 md:px-16 flex flex-col md:grid md:grid-cols-2 items-center gap-12 overflow-hidden">
        <div className="z-20 flex flex-col items-start gap-8">
          <h1 className="font-headline text-[56px] md:text-7xl leading-none text-[#0F172A] font-extrabold uppercase">
            Attend. Zone out. Still get perfect <span className="text-[#8b5cf6]">Notes</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-[#494454] max-w-lg font-semibold">
            The Chrome extension that captures visual context, builds chronological timelines, and injects structured wisdom directly into your Notion workspace while you nap.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <Link href="/profile">
              <button className="bg-[#bef264] text-[#0F172A] px-8 py-4 font-headline text-[20px] font-extrabold uppercase retro-border hard-shadow hard-shadow-hover transition-all cursor-pointer">
                Install Free Extension
              </button>
            </Link>
            <button className="bg-transparent text-[#0F172A] border-2 border-[#0F172A] px-8 py-4 font-headline text-[20px] font-extrabold uppercase hover:bg-black/5 transition-all flex items-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined">play_circle</span>
              Watch Demo
            </button>
          </div>
        </div>
        
        {/* Mascot Container */}
        <div className="relative z-10 w-full flex justify-center" id="mascot-container">
          <DataOrbCanvas />
        </div>
      </section>

      {/* Bento Features Section (Section A) */}
      <section className="px-6 md:px-16 py-24 relative bg-[#FAF9F6]">
        <div className="mb-16">
          <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-[#0F172A] uppercase">
            Sophisticatedly Lazy.
          </h2>
          <p className="font-body text-lg text-[#494454] font-semibold">
            Three pillars of automated brilliance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[600px]">
          {/* Visual Slide Anchor */}
          <div className="md:col-span-7 group relative overflow-hidden bg-[#fee2e2] retro-border p-8 flex flex-col justify-between shadow-[8px_8px_0px_0px_#fca5a5]">
            <div className="z-10">
              <span className="material-symbols-outlined text-[48px] text-[#8b5cf6]" style={{ fontVariationSettings: "'FILL' 1" }}>
                frame_inspect
              </span>
              <h3 className="font-headline text-2xl font-extrabold uppercase mt-4">
                Visual Slide Anchor
              </h3>
              <p className="font-body text-sm md:text-base text-[#494454] mt-2 max-w-sm font-semibold">
                Our AI identifies visual shifts in meetings and records them as high-res snapshots. No more "what was on that slide?" panic.
              </p>
            </div>
            <div className="relative mt-8 h-48 md:h-64 overflow-hidden rounded-lg retro-border bg-white p-2">
              <img
                className="w-full h-full object-cover rounded"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_BOYrk9e8opqePqIQc7vcYoA9n83gl3k9geRzXPha2f6DTMbH-sQmXhcn1DIuJ4hJLaYd69RJ6su7p3sGgmgup0VolidcdbZzARm3WHnAI3qSuPR385pJvYtVQPfHMtJi3WW-cUD0fTd1AEdRR9-iH7yFiO77HdgcZepmQfIuq3p058tos1BXU-eXzGbY8O-trnrCC45-c-8OGQ1J8xkjT_9z9ojYW29mTHQPvurN-7ypjkDU8XY3jPcvte9jMoVVPk2f6WVExbh8"
                alt="Visual slide capture interface template"
              />
            </div>
          </div>

          {/* Right column */}
          <div className="md:col-span-5 flex flex-col gap-8">
            {/* Chronological Timelines */}
            <div className="h-1/2 bg-[#f3e8ff] retro-border p-8 flex flex-col justify-center shadow-[8px_8px_0px_0px_#e9d5ff]">
              <span className="material-symbols-outlined text-[32px] text-[#8b5cf6]">
                timeline
              </span>
              <h3 className="font-headline text-xl font-extrabold uppercase mt-2">
                Chronological Timelines
              </h3>
              <p className="font-body text-xs md:text-sm text-[#494454] font-semibold">
                Every word, every moment, perfectly indexed by time.
              </p>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                <span className="px-3 py-1 bg-white retro-border rounded-full text-xs font-extrabold font-mono whitespace-nowrap">
                  02:14 - Intro
                </span>
                <span className="px-3 py-1 bg-white retro-border rounded-full text-xs font-extrabold font-mono whitespace-nowrap">
                  15:42 - Q3 Goals
                </span>
                <span className="px-3 py-1 bg-white retro-border rounded-full text-xs font-extrabold font-mono whitespace-nowrap">
                  22:00 - Q&A
                </span>
              </div>
            </div>

            {/* Notion Automated Flow */}
            <div className="h-1/2 bg-[#ecfdf5] retro-border p-8 flex flex-col justify-center shadow-[8px_8px_0px_0px_#bef264]">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-[32px] text-[#22c55e]">
                  sync_alt
                </span>
                <div className="flex items-center gap-1.5 bg-[#0F172A] text-white px-3 py-1 rounded-full text-xs font-mono font-bold shadow-[1.5px_1.5px_0px_#8b5cf6]">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span> Live
                </div>
              </div>
              <h3 className="font-headline text-xl font-extrabold uppercase mt-2">
                Notion Automated Flow
              </h3>
              <p className="font-body text-xs md:text-sm text-[#494454] font-semibold">
                Syncs instantly with your database. Tags, dates, and blocks created on autopilot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Messes Grid Section (Section B) */}
      <section className="px-6 md:px-16 py-24 bg-[#F9F9F7] overflow-hidden border-t-2 border-[#0F172A]">
        <div className="mb-16 flex flex-col items-center">
          <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-[#0F172A] uppercase tracking-tight text-center">
            Built for Structured Messes
          </h2>
          <div className="w-full mt-12 overflow-hidden border-y-2.5 border-[#111111] py-4 relative">
            <div className="flex whitespace-nowrap animate-scrobble" id="scrobble-bar">
              <div className="flex items-center gap-8 px-4 font-mono text-xs md:text-sm font-bold text-[#0F172A]">
                <span className="flex items-center gap-2 text-[#8b5cf6]">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full"></span> 08:00 Team Sync Started
                </span>
                <span className="text-[#111111]/20">|</span>
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">image</span> Visual Slide Captured
                </span>
                <span className="text-[#111111]/20">|</span>
                <span className="flex items-center gap-2 text-[#FFB000]">
                  Action Item: Update CRM
                </span>
                <span className="text-[#111111]/20">|</span>
                <span>12:30 Roadmap Finalized</span>
                <span className="text-[#111111]/20">|</span>
              </div>
              <div className="flex items-center gap-8 px-4 font-mono text-xs md:text-sm font-bold text-[#0F172A]">
                <span className="flex items-center gap-2 text-[#8b5cf6]">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full"></span> 08:00 Team Sync Started
                </span>
                <span className="text-[#111111]/20">|</span>
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">image</span> Visual Slide Captured
                </span>
                <span className="text-[#111111]/20">|</span>
                <span className="flex items-center gap-2 text-[#FFB000]">
                  Action Item: Update CRM
                </span>
                <span className="text-[#111111]/20">|</span>
                <span>12:30 Roadmap Finalized</span>
                <span className="text-[#111111]/20">|</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Zero-Touch Automation */}
          <div className="md:col-span-8 bg-white thick-border hard-shadow p-10 reveal-on-scroll hard-shadow-hover flex flex-col justify-between min-h-[400px]">
            <div>
              <span className="material-symbols-outlined text-[#8b5cf6] text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>
                auto_awesome
              </span>
              <h3 className="font-headline text-3xl md:text-[56px] leading-[1.1] text-[#0F172A] uppercase mb-6 font-extrabold">
                Zero-Touch Automation
              </h3>
              <p className="font-body text-base md:text-lg text-[#494454] max-w-2xl mb-8 font-semibold">
                We listen to the meeting audio and transcribe it directly into your Notion workspace, including action items and summaries.
              </p>
            </div>
            <div>
              <div className="w-full h-[1px] bg-[#111111] mb-6"></div>
              <a className="flex items-center justify-between font-headline text-xs font-extrabold uppercase text-[#8b5cf6] group" href="#">
                LEARN MORE
                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          {/* Browser Extension */}
          <div className="md:col-span-4 bg-[#FFE5B4] thick-border hard-shadow p-8 reveal-on-scroll hard-shadow-hover flex flex-col">
            <div className="bg-white thick-border mb-6 aspect-video overflow-hidden p-4 flex items-center justify-center shadow-[2px_2px_0px_#111111] rounded">
              <div className="w-full h-full bg-[#f4f3f1] rounded flex flex-col p-2 border border-[#0F172A]/10 justify-between">
                <div className="h-3 w-3/4 bg-[#0F172A]/20 rounded mb-2"></div>
                <div className="h-2 w-1/2 bg-[#0F172A]/10 rounded mb-4"></div>
                <div className="flex-1 border-dashed border-2 border-[#0F172A]/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#0F172A]/20">
                    extension
                  </span>
                </div>
              </div>
            </div>
            <h4 className="font-headline text-xl font-extrabold uppercase mb-3">
              Browser Extension
            </h4>
            <p className="font-body text-sm text-[#494454] font-semibold">
              One-click activation on Zoom, Meet, and Teams.
            </p>
          </div>

          {/* 99% Accuracy Rate */}
          <div className="md:col-span-4 bg-[#8b5cf6] thick-border hard-shadow p-10 reveal-on-scroll hard-shadow-hover flex flex-col justify-center min-h-[280px]">
            <div className="font-headline text-white text-[72px] leading-none mb-2 font-extrabold">
              99%
            </div>
            <h4 className="font-headline text-white text-[24px] uppercase mb-4 font-extrabold">
              Accuracy Rate
            </h4>
            <p className="font-body text-xs font-bold text-white/80">
              Better than your intern. Guaranteed.
            </p>
          </div>

          {/* Deep Notion Sync */}
          <div className="md:col-span-8 bg-[#E5E7EB] thick-border hard-shadow p-10 reveal-on-scroll hard-shadow-hover flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h3 className="font-headline text-[32px] uppercase mb-4 font-extrabold text-[#0F172A]">
                Deep Notion Sync
              </h3>
              <p className="font-body text-sm text-[#494454] mb-8 font-semibold">
                Connect your database. LazyNoter finds the right page and adds the notes exactly where they belong.
              </p>
              <button className="bg-black text-white px-8 py-3 font-headline text-xs font-extrabold uppercase tracking-wider border-2 border-black hover:bg-slate-800 transition-colors cursor-pointer">
                Sync Now
              </button>
            </div>
            <div className="flex gap-4 items-center">
              <div className="w-16 h-20 bg-white thick-border flex items-center justify-center shadow-[4px_4px_0px_0px_#111111] rounded">
                <span className="material-symbols-outlined text-[#8b5cf6] text-3xl">
                  description
                </span>
              </div>
              <div className="w-8 h-[2px] bg-[#0F172A]/30"></div>
              <div className="w-16 h-20 bg-[#FFDCA8] thick-border flex items-center justify-center shadow-[4px_4px_0px_0px_#111111] rounded">
                <span className="material-symbols-outlined text-[#FFB000] text-3xl">
                  database
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section (Section C) */}
      <section className="px-6 md:px-16 py-24 border-t-2 border-[#0F172A]">
        <div className="relative bg-[#0F172A] p-12 md:p-24 rounded-3xl overflow-hidden flex flex-col items-center text-center shadow-[6px_6px_0px_#8b5cf6]">
          <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-white z-10 uppercase">
            Trusted by 50,000+ Chronic Nappers.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 z-10 w-full">
            <div className="glass-panel p-8 rounded-2xl border-white/20">
              <div className="font-headline text-4xl md:text-5xl text-white font-extrabold mb-2">2.4M</div>
              <div className="font-body text-xs font-bold text-white/70 uppercase tracking-wide">
                Meetings Captured
              </div>
            </div>
            <div className="glass-panel p-8 rounded-2xl border-white/20">
              <div className="font-headline text-4xl md:text-5xl text-white font-extrabold mb-2">98%</div>
              <div className="font-body text-xs font-bold text-white/70 uppercase tracking-wide">
                Accuracy Rate
              </div>
            </div>
            <div className="glass-panel p-8 rounded-2xl border-white/20">
              <div className="font-headline text-4xl md:text-5xl text-white font-extrabold mb-2">150k</div>
              <div className="font-body text-xs font-bold text-white/70 uppercase tracking-wide">
                Notion Pages Built
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section (Section D) */}
      <section className="px-6 md:px-16 py-24 flex flex-col items-center text-center gap-8 border-t-2 border-[#0F172A]">
        <div className="flex flex-col items-center gap-6" id="trash-anchor">
          <h2 className="font-headline text-4xl md:text-6xl font-extrabold text-[#0F172A] max-w-2xl uppercase leading-none">
            Stop writing. Start existing.
          </h2>
        </div>
        <p className="font-body text-base md:text-lg text-[#494454] max-w-lg font-semibold leading-relaxed">
          The best way to take notes is to let an AI do it while you focus on the vibes. Join the lazy revolution today.
        </p>
        <Link href="/profile">
          <button className="bg-[#8b5cf6] text-white px-12 py-6 font-headline text-[24px] font-extrabold uppercase retro-border shadow-[5px_5px_0px_#0F172A] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_#0F172A] active:translate-x-0 active:translate-y-0 active:shadow-[5px_5px_0px_#0F172A] transition-all cursor-pointer">
            Get LazyNoter Now
          </button>
        </Link>
      </section>

    </div>
  );
}
