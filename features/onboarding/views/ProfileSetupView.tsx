'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { MascotCard } from '../components/MascotCard';
import { Info, History, Bolt } from 'lucide-react';

export const ProfileSetupView: React.FC = () => {
  const [selectedMascot, setSelectedMascot] = useState<'nappy' | 'wakey' | 'drowsy'>('nappy');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('');
  const [notionUrl, setNotionUrl] = useState('');
  const [focusMode, setFocusMode] = useState(true);
  const [instantSync, setInstantSync] = useState(false);

  const handleInitialize = () => {
    alert(`Mascot: ${selectedMascot.toUpperCase()}\nName: ${fullName}\nRole: ${role}\nNotion URL: ${notionUrl}\nFocus Mode: ${focusMode}\nInstant Sync: ${instantSync}\n\nPersona Initialized Successfully!`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Title Section */}
      <div className="mb-12">
        <h1 className="font-headline text-3xl md:text-4xl text-[#111111] tracking-tight mb-2 uppercase font-extrabold">
          Configure Your <span className="text-[#6366F1]">Sleep-Mode</span> Persona
        </h1>
        <p className="font-body text-base text-[#494454] font-semibold">
          Setup your automated intelligence profile to sync effortlessly with your Notion databases.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Fields */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Identity Token Upload */}
          <Card className="flex items-center gap-6">
            <div className="w-20 h-20 border-[2.5px] border-dashed border-[#111111] rounded bg-[#f2f3ff] flex flex-col items-center justify-center cursor-pointer hover:bg-[#eaedff] transition-colors select-none group">
              <span className="material-symbols-outlined text-2xl text-[#111111]/70 group-hover:scale-105 transition-transform">
                add_a_photo
              </span>
              <span className="text-[8px] font-mono font-bold mt-1 uppercase tracking-wide">
                Drop Image
              </span>
            </div>
            <div className="flex-1">
              <p className="font-body text-xs italic text-[#494454] mb-2 leading-relaxed font-semibold">
                "A placeholder for the human behind the automation."
              </p>
              <button className="text-[#6366F1] font-headline text-xs font-bold uppercase hover:underline">
                Upload from disk
              </button>
            </div>
          </Card>

          {/* Text Inputs */}
          <div className="flex flex-col gap-4">
            <Card className="p-4 bg-white">
              <Input
                id="fullName"
                label="Full Name"
                placeholder="e.g. Satoshi Nakamoto"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </Card>
            <Card className="p-4 bg-white">
              <Input
                id="role"
                label="Professional Role"
                placeholder="Academic / Corporate Overlord"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </Card>
            <Card className="p-4 bg-white">
              <Input
                id="notionUrl"
                label="Notion Database URL"
                placeholder="https://notion.so/my-workspace/..."
                type="url"
                value={notionUrl}
                onChange={(e) => setNotionUrl(e.target.value)}
              />
            </Card>
          </div>

          {/* Toggle Controls */}
          <Card className="flex flex-col gap-6">
            {/* Toggle 1 */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-headline text-xs font-extrabold text-[#111111] uppercase tracking-wider">
                  Focus Mode
                </h4>
                <p className="font-body text-xs text-[#494454] font-semibold">
                  Silence notifications during active syncing.
                </p>
              </div>
              <label className="toggle-container">
                <input
                  type="checkbox"
                  checked={focusMode}
                  onChange={(e) => setFocusMode(e.target.checked)}
                  className="toggle-input"
                />
                <div className="toggle-track">
                  <div className="toggle-handle" />
                </div>
              </label>
            </div>

            {/* Toggle 2 */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-headline text-xs font-extrabold text-[#111111] uppercase tracking-wider">
                  Instant Sync
                </h4>
                <p className="font-body text-xs text-[#494454] font-semibold">
                  Upload notes immediately as they are processed.
                </p>
              </div>
              <label className="toggle-container">
                <input
                  type="checkbox"
                  checked={instantSync}
                  onChange={(e) => setInstantSync(e.target.checked)}
                  className="toggle-input"
                />
                <div className="toggle-track">
                  <div className="toggle-handle" />
                </div>
              </label>
            </div>
          </Card>

          {/* Submit Button */}
          <Button variant="black" onClick={handleInitialize} className="w-full justify-center">
            Initialize Persona <Bolt className="w-4 h-4 ml-1 fill-white" />
          </Button>
        </div>

        {/* Right Column: Mascot Selector & History */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Mascot Selection Hub */}
          <Card className="bg-[#eaedff]">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="font-headline text-xl text-[#111111] font-extrabold uppercase">Mascot Selector Hub</h2>
                <p className="font-body text-xs text-[#494454] font-semibold">Choose your digital representative.</p>
              </div>
              <span className="font-mono text-xs font-bold text-[#6366F1] border-[2px] border-[#6366F1] px-2.5 py-1 uppercase bg-white shadow-[2px_2px_0px_#6366F1]">
                3 Options
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MascotCard
                id="nappy"
                title="Nappy"
                description="The Original Slacker. Minimum effort, maximum result."
                selected={selectedMascot === 'nappy'}
                onSelect={() => setSelectedMascot('nappy')}
              />
              <MascotCard
                id="wakey"
                title="Wakey"
                description="The Alert Achiever. Energetic, focused, caffeine-fueled."
                selected={selectedMascot === 'wakey'}
                onSelect={() => setSelectedMascot('wakey')}
              />
              <MascotCard
                id="drowsy"
                title="Drowsy"
                description="The Deep Dreamer. Heavy eyelids, slow syncing in REM phase."
                selected={selectedMascot === 'drowsy'}
                onSelect={() => setSelectedMascot('drowsy')}
              />
            </div>

            <div className="mt-6 bg-white p-4 border-[2px] border-[#111111] rounded-md flex items-start gap-3 shadow-[2.5px_2.5px_0px_#111111]">
              <Info className="w-5 h-5 text-[#6366F1] flex-shrink-0 mt-0.5" />
              <p className="font-body text-xs text-[#494454] font-semibold">
                "Your mascot will appear in your Notion logs and the Chrome Extension dashboard to indicate status."
              </p>
            </div>
          </Card>

          {/* Sync History Table Row Cards (Restoring image_af819c.png) */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center mb-2 px-1">
              <h2 className="font-headline text-lg text-[#111111] uppercase tracking-wide font-extrabold">
                Recent Sync History
              </h2>
              <History className="w-5 h-5 text-[#111111]" />
            </div>

            <div className="flex flex-col gap-3">
              {/* Row Card 1 */}
              <div className="flex justify-between items-center bg-white border-[2.5px] border-[#111111] p-4 rounded-lg shadow-[3px_3px_0px_#111111] transition-transform hover:translate-y-[-1px]">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#eaedff] border-[2px] border-[#111111] flex items-center justify-center text-[#6366F1] rounded">
                    <span className="material-symbols-outlined text-lg">description</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-extrabold text-[#111111] leading-tight">Q3 Roadmap Sync</p>
                    <p className="font-body text-[10px] text-[#494454] font-semibold">2 hours ago</p>
                  </div>
                </div>
                {/* Hard-shadowed pill button indicator */}
                <button className="bg-[#22C55E] text-white px-3.5 py-1.5 font-mono text-[9px] font-extrabold border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] uppercase tracking-wider hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1.5px_1.5px_0px_#111111] transition-all">
                  Success
                </button>
              </div>

              {/* Row Card 2 */}
              <div className="flex justify-between items-center bg-white border-[2.5px] border-[#111111] p-4 rounded-lg shadow-[3px_3px_0px_#111111] transition-transform hover:translate-y-[-1px]">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#eaedff] border-[2px] border-[#111111] flex items-center justify-center text-[#6366F1] rounded">
                    <span className="material-symbols-outlined text-lg">forum</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-extrabold text-[#111111] leading-tight">Client Feedback: Project X</p>
                    <p className="font-body text-[10px] text-[#494454] font-semibold">Yesterday, 4:20 PM</p>
                  </div>
                </div>
                {/* Hard-shadowed pill button indicator */}
                <button className="bg-[#22C55E] text-white px-3.5 py-1.5 font-mono text-[9px] font-extrabold border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] uppercase tracking-wider hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1.5px_1.5px_0px_#111111] transition-all">
                  Success
                </button>
              </div>

              {/* Row Card 3 */}
              <div className="flex justify-between items-center bg-white border-[2.5px] border-[#111111] p-4 rounded-lg shadow-[3px_3px_0px_#111111] transition-transform hover:translate-y-[-1px]">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#eaedff] border-[2px] border-[#111111] flex items-center justify-center text-[#6366F1] rounded">
                    <span className="material-symbols-outlined text-lg">lightbulb</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-extrabold text-[#111111] leading-tight">Product Brainstorm</p>
                    <p className="font-body text-[10px] text-[#494454] font-semibold">Sep 28, 10:15 AM</p>
                  </div>
                </div>
                {/* Hard-shadowed pill button indicator */}
                <button className="bg-[#FFB000] text-[#111111] px-3.5 py-1.5 font-mono text-[9px] font-extrabold border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_#111111] uppercase tracking-wider hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1.5px_1.5px_0px_#111111] transition-all">
                  Pending
                </button>
              </div>
            </div>

            <button className="w-full mt-4 py-3 border-[2.5px] border-[#111111] bg-[#eaedff] hover:bg-[#e2e7ff] font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_#111111] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_#111111] active:translate-x-0 active:translate-y-0 active:shadow-[3px_3px_0px_#111111] cursor-pointer">
              View All Activity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
