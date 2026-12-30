'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Brainstorming } from '@/components/ui/Brainstorming';
import { sessionBase } from '@/lib/apiConfig';

interface User {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
}

export default function WorkstationPage() {
  const [attempt, setAttempt] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // For interactive UI states in the Workstation History Hub
  const [chatInput, setChatInput] = useState('');
  const [mascotState, setMascotState] = useState(0); // 0: Sleep, 1: Active, 2: Drowsy

  // Fetch authentication state on mount
  useEffect(() => {
    const controller = new AbortController();
    const checkAuth = async () => {
      try {
        const res = await fetch(`${sessionBase()}/api/v1/auth/me`, {
          credentials: 'include',
          signal: controller.signal,
        });
        if (res.status === 401) return;
        if (!res.ok) throw new Error('Workstation unavailable');
        const data = await res.json();
        if (!data.user?.id) throw new Error('Missing user');
        if (!controller.signal.aborted) setUser(data.user);
      } catch {
        if (!controller.signal.aborted) setUnavailable(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    checkAuth();
    return () => controller.abort();
  }, [attempt]);

  // Mascot Cycle animation inside the Help Agent panel
  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => {
      setMascotState((prev) => (prev + 1) % 3);
    }, 8000);
    return () => clearInterval(interval);
  }, [user]);

  if (loading) {
    return (
      <Brainstorming
        title="Opening your workstation..."
        detail="Nappy is checking your sign-in."
        status="Checking access"
      />
    );
  }

  // ----------------------------------------------------
  // VIEW STATE 1: Workspace Locked (Unauthenticated)
  // ----------------------------------------------------
  if (!user) {
    return (
      <div className="min-h-[calc(100svh-88px)] flex items-center justify-center p-6 bg-[#FAF9F6] text-[#0F172A]">
        {/* Style block for hand-drawn designs inside this scope */}
        <style dangerouslySetInnerHTML={{ __html: `
          .organic-border {
            border: 3px solid #0F172A;
            border-radius: 255px 15px 225px 15px/15px 225px 15px 255px;
          }
          .paper-block-btn {
            position: relative;
            border: 3px solid #0F172A;
            background: #ffffff;
            box-shadow: 6px 6px 0px 0px #0F172A;
            transition: all 0.1s ease;
            font-family: monospace;
            border-radius: 4px 12px 4px 10px / 12px 4px 10px 4px;
            cursor: pointer;
          }
          .paper-block-btn:hover {
            transform: translate(-2px, -2px);
            box-shadow: 8px 8px 0px 0px #0F172A;
            background: #8b5cf6;
            color: #ffffff;
          }
          .sketchy-accent {
            background-image: repeating-linear-gradient(45deg, #6b38d4 0, #6b38d4 1px, transparent 0, transparent 50%);
            background-size: 8px 8px;
          }
        `}} />

        <div className="w-full max-w-4xl bg-white organic-border text-center shadow-lg relative overflow-hidden py-16 px-8" style={{ borderRadius: '253px 12px 229px / 12px 229px 12px 253px' }}>
          {/* Sketchy details */}
          <div className="absolute top-4 right-8 w-32 h-32 sketchy-accent opacity-20 pointer-events-none transform rotate-12"></div>
          <div className="absolute bottom-8 left-4 w-48 h-12 sketchy-accent opacity-20 pointer-events-none transform -rotate-6"></div>
          
          <div className="flex flex-col items-center">
            {/* Centerpiece Lock Animation (f1c75d6e152f4905bfb1e4c6ac026c6a.svg) */}
            <div className="w-48 h-48 mb-8">
              <svg viewBox="0 0 500 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <defs>
                  <radialGradient cx="50%" cy="50%" id="sleepGlow" r="50%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.1"></stop>
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"></stop>
                  </radialGradient>
                </defs>
                <circle cx="250" cy="250" fill="url(#sleepGlow)" r="200">
                  <animate attributeName="opacity" dur="4s" repeatCount="indefinite" values="0.3;0.6;0.3"></animate>
                </circle>
                <ellipse cx="250" cy="400" fill="black" opacity="0.05" rx="100" ry="15">
                  <animate attributeName="rx" dur="4s" repeatCount="indefinite" values="100;110;100"></animate>
                </ellipse>
                <g id="nappy-sleeping">
                  <animateTransform attributeName="transform" dur="4s" repeatCount="indefinite" type="translate" values="0 0; 0 -10; 0 0"></animateTransform>
                  <g transform="translate(205, 280)">
                    <path d="M10 -25 Q5 -45 25 -45 Q45 -45 40 -25" fill="#8b5cf6" stroke="#111111" strokeWidth="4"></path>
                    <path d="M70 -25 Q65 -45 85 -45 Q105 -45 100 -25" fill="#8b5cf6" stroke="#111111" strokeWidth="4"></path>
                    <path d="M5 0 Q0 0 0 10 L0 100 Q0 115 15 115 L95 115 Q110 115 110 100 L110 10 Q110 0 105 0 Z" fill="#8b5cf6" stroke="#111111" strokeWidth="4"></path>
                    <path d="M20 25 Q15 25 15 32 L15 65 Q15 72 20 72 L90 72 Q95 72 95 65 L95 32 Q95 25 90 25 Z" fill="#111111"></path>
                    <g stroke="white" strokeLinecap="round" strokeWidth="4">
                      <line x1="30" x2="45" y1="48" y2="48"></line>
                      <line x1="65" x2="80" y1="48" y2="48"></line>
                    </g>
                  </g>
                  <g transform="translate(330, 330)">
                    <path d="M10 0 Q10 -25 30 -25 Q50 -25 50 0 L50 15 L10 15" fill="none" stroke="#111111" strokeWidth="5"></path>
                    <rect fill="#facc15" height="50" rx="4" stroke="#111111" strokeWidth="4" width="60" x="0" y="15"></rect>
                    <circle cx="30" cy="40" fill="#111111" r="5"></circle>
                    <path d="M30 40 L30 55" stroke="#111111" strokeLinecap="round" strokeWidth="4"></path>
                  </g>
                </g>
                <g fill="#8b5cf6" fontFamily="sans-serif" fontWeight="bold">
                  <text fontSize="30" opacity="0" x="350" y="220">
                    Z
                    <animate attributeName="opacity" begin="0s" dur="4s" repeatCount="indefinite" values="0;1;0"></animate>
                    <animate attributeName="y" begin="0s" dur="4s" repeatCount="indefinite" values="220;140"></animate>
                    <animate attributeName="x" begin="0s" dur="4s" repeatCount="indefinite" values="350;380"></animate>
                  </text>
                  <text fontSize="20" opacity="0" x="380" y="200">
                    z
                    <animate attributeName="opacity" begin="1s" dur="4s" repeatCount="indefinite" values="0;1;0"></animate>
                    <animate attributeName="y" begin="1s" dur="4s" repeatCount="indefinite" values="200;120"></animate>
                    <animate attributeName="x" begin="1s" dur="4s" repeatCount="indefinite" values="380;410"></animate>
                  </text>
                </g>
              </svg>
            </div>
            
            <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-[#0F172A] uppercase mb-4 tracking-tight">{unavailable ? 'WORKSPACE OFFLINE' : 'WORKSPACE LOCKED'}</h1>
            <p className="font-body text-base text-[#494454] max-w-md mx-auto mb-8 font-semibold">
              {unavailable
                ? "We could not reach your workstation. Try connecting again."
                : "Nappy is fine-tuning your engine. Authenticate to unlock and join the active session."}
            </p>
            {unavailable ? (
              <button
                className="paper-block-btn px-10 py-4 text-xs font-bold uppercase tracking-wider"
                onClick={() => {
                  setLoading(true);
                  setUnavailable(false);
                  setAttempt(previous => previous + 1);
                }}
              >
                [ Retry ]
              </button>
            ) : (
              <Link href="/login" className="paper-block-btn inline-block px-10 py-4 text-xs font-bold uppercase tracking-wider">
                [ AUTHENTICATE & JOIN ]
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // VIEW STATE 2: Mastery History Hub (Authenticated)
  // ----------------------------------------------------
  const mascotSvgs = [
    // 0: Nappy Persona State (SVG ID: 1a719fbf2fff44f28cd0924eefa2822f.svg) - Light Purple, horizontal flat-line eyes
    <svg key="nappy" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <g id="nappy-napping">
        <animateTransform attributeName="transform" dur="3s" repeatCount="indefinite" type="translate" values="0 0; 0 -2; 0 0" />
        <rect fill="#8b5cf6" height="60" rx="8" stroke="#111111" strokeWidth="3" width="70" x="15" y="25" />
        <rect fill="#8b5cf6" height="20" rx="4" stroke="#111111" strokeWidth="3" width="20" x="20" y="10" />
        <rect fill="#8b5cf6" height="20" rx="4" stroke="#111111" strokeWidth="3" width="20" x="60" y="10" />
        <rect fill="#111111" height="25" rx="4" width="50" x="25" y="45" />
        <g stroke="white" strokeLinecap="round" strokeWidth="3">
          <line x1="35" y1="58" x2="45" y2="58" />
          <line x1="55" y1="58" x2="65" y2="58" />
        </g>
        <g fill="#8b5cf6" fontFamily="sans-serif" fontWeight="bold">
          <text fontSize="12" opacity="0" x="75" y="25">
            Z
            <animate attributeName="opacity" begin="0s" dur="4s" repeatCount="indefinite" values="0;1;0" />
            <animate attributeName="y" begin="0s" dur="4s" repeatCount="indefinite" values="25;10" />
          </text>
          <text fontSize="8" opacity="0" x="85" y="35">
            z
            <animate attributeName="opacity" begin="1s" dur="4s" repeatCount="indefinite" values="0;1;0" />
            <animate attributeName="y" begin="1s" dur="4s" repeatCount="indefinite" values="35;20" />
          </text>
        </g>
      </g>
    </svg>,
    // 1: Wakey Persona State (SVG ID: 772e3cd39beb4983a273597a5703169d.svg) - Light Yellow, default circular eyes
    <svg key="wakey" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" id="svg-772e3cd39beb4983a273597a5703169d">
      <defs>
        <radialGradient cx="50%" cy="50%" id="wakeyGlow" r="50%">
          <stop offset="0%" stopColor="#facc15" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" fill="url(#wakeyGlow)" r="180">
        <animate attributeName="r" dur="3s" repeatCount="indefinite" values="170;190;170" />
      </circle>
      <g id="wakey-active">
        <animateTransform attributeName="transform" dur="2s" repeatCount="indefinite" type="translate" values="0 0; 0 -5; 0 0" />
        <rect fill="#facc15" height="180" rx="20" stroke="#111111" strokeWidth="8" width="200" x="100" y="120" />
        <rect fill="#facc15" height="60" rx="10" stroke="#111111" strokeWidth="8" width="50" x="110" y="80" />
        <rect fill="#facc15" height="60" rx="10" stroke="#111111" strokeWidth="8" width="50" x="240" y="80" />
        <rect fill="#111111" height="70" rx="10" width="160" x="120" y="170" />
        <circle cx="165" cy="205" fill="white" r="22" />
        <circle cx="235" cy="205" fill="white" r="22" />
        <circle cx="165" cy="205" fill="#111111" r="8">
          <animate attributeName="cx" dur="4s" repeatCount="indefinite" values="160;170;160" />
        </circle>
        <circle cx="235" cy="205" fill="#111111" r="8">
          <animate attributeName="cx" dur="4s" repeatCount="indefinite" values="230;240;230" />
        </circle>
        <path d="M320 120 L330 140 L350 150 L330 160 L320 180 L310 160 L290 150 L310 140 Z" fill="#facc15" stroke="#111111" strokeWidth="2">
          <animate attributeName="opacity" dur="1s" repeatCount="indefinite" values="0;1;0" />
        </path>
      </g>
    </svg>,
    // 2: Drowsy Persona State (SVG ID: bcbecf819e7548d7a2fc4fa1af9aaca0.svg) - Light Blue, inverted heavy-lidded arches
    <svg key="drowsy" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" id="svg-bcbecf819e7548d7a2fc4fa1af9aaca0">
      <defs>
        <radialGradient cx="50%" cy="50%" id="drowsyGlow" r="50%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" fill="url(#drowsyGlow)" r="180" />
      <g id="drowsy-lidded">
        <animateTransform attributeName="transform" dur="5s" repeatCount="indefinite" type="translate" values="0 0; 2 0; 0 0" />
        <rect fill="#60a5fa" height="180" rx="20" stroke="#111111" strokeWidth="8" width="200" x="100" y="120" />
        <rect fill="#60a5fa" height="60" rx="10" stroke="#111111" strokeWidth="8" width="50" x="110" y="80" />
        <rect fill="#60a5fa" height="60" rx="10" stroke="#111111" strokeWidth="8" width="50" x="240" y="80" />
        <rect fill="#111111" height="70" rx="10" width="160" x="120" y="170" />
        <path d="M140 210 Q165 190 190 210" fill="none" stroke="white" strokeLinecap="round" strokeWidth="10" />
        <path d="M210 210 Q235 190 260 210" fill="none" stroke="white" strokeLinecap="round" strokeWidth="10" />
        <rect fill="#111111" height="30" width="120" x="140" y="190">
          <animate attributeName="height" dur="4s" repeatCount="indefinite" values="0;30;0" />
        </rect>
      </g>
    </svg>
  ];

  return (
    <div className="min-h-[calc(100svh-88px)] flex flex-col bg-[#FAF9F6] text-[#0F172A]">
      <style dangerouslySetInnerHTML={{ __html: `
        .hand-drawn-border {
          border: 3px solid #121c2a;
          border-radius: 255px 15px 225px 15px/15px 225px 15px 255px;
        }
        .hand-drawn-border-sm {
          border: 2px solid #121c2a;
          border-radius: 12px 4px 14px 5px/5px 14px 4px 12px;
        }
        .blob-shadow {
          box-shadow: 8px 8px 0px 0px rgba(18, 28, 42, 0.2);
        }
        .paper-button-small {
          border: 2px solid #0F172A;
          background: #ffffff;
          box-shadow: 3px 3px 0px 0px #0F172A;
          transition: all 0.1s ease;
          border-radius: 4px 12px 4px 10px / 12px 4px 10px 4px;
          cursor: pointer;
        }
        .paper-button-small:hover {
          transform: translate(1px, 1px);
          box-shadow: 1px 1px 0px 0px #0F172A;
          background: #f2f3ff;
        }
        /* Custom layout structures */
        @media (min-width: 1024px) {
          .workspace-grid { height: calc(100svh - 88px); }
        }
      `}} />

      <div className="flex-grow w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[25%_52%_23%] gap-0 workspace-grid overflow-hidden border-[#0f172a] border-t-2 border-x-2 shadow-[6px_6px_0_0_#0f172a]">
        {/* Col 1: Session History */}
        <aside className="border-r-2 border-[#0F172A] p-4 bg-[#f2f3ff] overflow-y-auto max-h-full flex flex-col gap-4">
          <div className="flex justify-between items-center pb-2 border-b-2 border-[#0F172A] border-dashed">
            <h2 className="font-headline text-lg font-bold italic uppercase">Session History</h2>
            <span className="material-symbols-outlined text-[#8b5cf6]">history</span>
          </div>
          <div className="space-y-4">
            <div className="hand-drawn-border bg-white p-4 blob-shadow cursor-pointer border-[#8b5cf6] hover:scale-[1.02] transition-transform">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-purple-100 border border-purple-400 rounded">Physics</span>
              </div>
              <h3 className="font-bold text-sm leading-tight">Mastering The Quantum Realm</h3>
              <p className="text-[10px] text-gray-500 italic mt-1">Captured 2 hours ago</p>
            </div>
            <div className="hand-drawn-border bg-white p-4 blob-shadow cursor-pointer opacity-70 hover:opacity-100 hover:scale-[1.02] transition-transform">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-yellow-100 border border-yellow-400 rounded">Biz</span>
              </div>
              <h3 className="font-bold text-sm leading-tight">SaaS Growth Frameworks</h3>
              <p className="text-[10px] text-gray-500 italic mt-1">Yesterday, 4:15 PM</p>
            </div>
            <div className="hand-drawn-border bg-white p-4 blob-shadow opacity-80 hover:opacity-100 hover:rotate-1 transition-transform">
              <span className="text-[10px] font-bold px-2 py-0.5 bg-green-100 border border-green-400 rounded">Dev</span>
              <h3 className="font-bold text-sm leading-tight mt-1">Rust Memory Safety Basics</h3>
              <p className="text-[10px] text-gray-500 italic mt-1">Oct 24, 2023</p>
            </div>
          </div>
        </aside>

        {/* Col 2: Notes Editor */}
        <section className="p-6 overflow-y-auto max-h-full flex flex-col gap-6 bg-white">
          <div className="hand-drawn-border bg-white p-6 blob-shadow relative overflow-hidden">
            <header className="border-b-2 border-gray-900 border-dashed pb-4 mb-4">
              <h1 className="text-3xl italic text-purple-700 font-extrabold font-headline">Mastering The Quantum Realm</h1>
              <div className="flex gap-4 mt-2">
                <span className="flex items-center gap-1 text-xs font-bold text-gray-500">
                  <span className="material-symbols-outlined text-sm">schedule</span> 42 min session
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-gray-500">
                  <span className="material-symbols-outlined text-sm">description</span> 1.2k words
                </span>
              </div>
            </header>
            <article className="text-sm space-y-4 font-medium text-gray-700 leading-relaxed font-body">
              <p>Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles.</p>
              <h4 className="font-bold text-lg italic mt-4 text-purple-900 font-headline">The Wave-Particle Duality</h4>
              <p>One of the most complex concepts captured in this session was the idea that every particle or quantum entity may be described as either a particle or a wave.</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Superposition:</strong> A fundamental principle of quantum mechanics where entities remain in all states until measured.</li>
                <li><strong>Entanglement:</strong> A physical phenomenon where states of multiple particles are linked instantaneously.</li>
              </ul>
            </article>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-4">
            <button className="hand-drawn-border bg-[#e9d5ff] p-4 blob-shadow text-center font-bold text-xs hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_rgba(18,28,42,0.2)] transition-all">
              🗺️ Create AI Roadmap
            </button>
            <button className="hand-drawn-border bg-[#ffdbcc] p-4 blob-shadow text-center font-bold text-xs hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_rgba(18,28,42,0.2)] transition-all">
              ❓ Important Questions
            </button>
            <button className="hand-drawn-border bg-[#ffdcbb] p-4 blob-shadow text-center font-bold text-xs hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_rgba(18,28,42,0.2)] transition-all">
              ⚡ Deep Insights Deck
            </button>
          </div>
        </section>

        {/* Col 3: Tutor Companion */}
        <aside className="border-l-2 border-[#0F172A] p-4 bg-[#fdf2f8] flex flex-col gap-4 overflow-y-auto max-h-full">
          <h3 className="font-headline font-bold italic text-sm pb-2 border-b border-gray-300 uppercase">AI Tutor Buddy</h3>
          <div className="flex-grow flex flex-col justify-between">
            <div className="hand-drawn-border bg-white p-3 blob-shadow relative mt-6">
              {/* Companion Mascot Box */}
              <div className={`absolute -top-7 -left-3 w-10 h-10 border-2 border-gray-900 ${
                mascotState === 0 ? 'bg-[#e9d5ff]' :
                mascotState === 1 ? 'bg-[#fef08a]' : 'bg-[#bfdbfe]'
              } flex items-center justify-center rounded transition-colors duration-300`}>
                <div className="w-8 h-8 flex items-center justify-center text-white">
                  {mascotSvgs[mascotState]}
                </div>
              </div>
              <p className="text-[11px] leading-relaxed font-semibold mt-2 text-gray-800">
                {mascotState === 0 && "Zzz... Nappy is compiling Quantum Realm notes..."}
                {mascotState === 1 && "Active! Ready to generate quizzes for Wave-Particle duality?"}
                {mascotState === 2 && "Drowsing off... Let me know if you need summaries."}
              </p>
            </div>
          </div>
          
          <div className="relative mt-2">
            <textarea
              className="w-full hand-drawn-border bg-white p-2 text-xs placeholder-gray-400 focus:outline-none"
              placeholder="Ask a question..."
              rows={3}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
            />
            <button
              onClick={() => {
                alert(`Tutor Buddy received question: ${chatInput}`);
                setChatInput('');
              }}
              className="absolute bottom-2 right-2 text-purple-600 font-bold text-xs hover:scale-105"
            >
              Send
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Quiz Me', 'Summarize'].map(action => (
              <button
                key={action}
                type="button"
                className="paper-button-small px-3 py-1.5 text-xs font-bold"
                onClick={() => {
                  setChatInput(action === 'Quiz Me' ? 'Quiz me on these notes.' : 'Summarize these notes.');
                  setMascotState(1);
                }}
              >
                {action}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
