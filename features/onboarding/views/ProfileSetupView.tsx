'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { MascotCard } from '../components/MascotCard';
import { Info, History, Bolt, Eye, Check } from 'lucide-react';

export const ProfileSetupView: React.FC = () => {
  const [selectedMascot, setSelectedMascot] = useState<'nappy' | 'wakey' | 'drowsy'>('nappy');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('');
  const [notionUrl, setNotionUrl] = useState('');
  const [focusMode, setFocusMode] = useState(true);
  const [instantSync, setInstantSync] = useState(false);

  const handleInitialize = () => {
    // Show a quick success alert
    alert(`Mascot: ${selectedMascot.toUpperCase()}\nName: ${fullName}\nRole: ${role}\nNotion URL: ${notionUrl}\nFocus Mode: ${focusMode}\nInstant Sync: ${instantSync}\n\nPersona Initialized Successfully!`);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Title Section */}
      <div className="mb-12">
        <h1 className="font-headline text-3xl md:text-4xl text-[#111111] tracking-tight mb-2">
          Configure Your <span className="text-[#6366F1]">Sleep-Mode</span> Persona
        </h1>
        <p className="font-body text-base text-[#494454]">
          Setup your automated intelligence profile to sync effortlessly with your Notion databases.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Fields */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Identity Token Upload */}
          <Card className="flex items-center gap-6">
            <div className="w-24 h-24 border-[2.5px] border-dashed border-[#111111] rounded bg-[#f2f3ff] flex flex-col items-center justify-center cursor-pointer hover:bg-[#eaedff] transition-colors select-none group">
              <span className="material-symbols-outlined text-3xl text-[#111111]/70 group-hover:scale-105 transition-transform" style={{ fontVariationSettings: "'FILL' 0" }}>
                add_a_photo
              </span>
              <span className="text-[9px] font-mono font-bold mt-2 uppercase tracking-wide">
                Drop Image
              </span>
            </div>
            <div className="flex-1">
              <p className="font-body text-xs italic text-[#494454] mb-2 leading-relaxed">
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
                <p className="font-body text-xs text-[#494454]">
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
                <p className="font-body text-xs text-[#494454]">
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
                <h2 className="font-headline text-xl text-[#111111]">Mascot Selector Hub</h2>
                <p className="font-body text-xs text-[#494454]">Choose your digital representative.</p>
              </div>
              <span className="font-mono text-xs font-bold text-[#6366F1] border-[2px] border-[#6366F1] px-2.5 py-1 uppercase bg-white">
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

            <div className="mt-6 bg-white p-4 border-[2px] border-[#111111] rounded-md flex items-start gap-3">
              <Info className="w-5 h-5 text-[#6366F1] flex-shrink-0 mt-0.5" />
              <p className="font-body text-xs text-[#494454]">
                "Your mascot will appear in your Notion logs and the Chrome Extension dashboard to indicate status."
              </p>
            </div>
          </Card>

          {/* Sync History */}
          <Card className="bg-white">
            <div className="flex justify-between items-center mb-6 border-b-[2px] border-[#111111]/10 pb-3">
              <h2 className="font-headline text-lg text-[#111111] uppercase tracking-wide">
                Recent Sync History
              </h2>
              <History className="w-5 h-5 text-[#111111]" />
            </div>

            <div className="flex flex-col gap-4 divide-y divide-[#111111]/10">
              {/* Log Item 1 */}
              <div className="flex justify-between items-center pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#eaedff] border-[1.5px] border-[#111111] flex items-center justify-center text-[#6366F1]">
                    <span className="material-symbols-outlined text-sm">description</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-bold text-[#111111]">Q3 Roadmap Sync</p>
                    <p className="font-body text-[10px] text-[#494454]">2 hours ago</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 border-[1.5px] border-[#111111] px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-sm">
                  Success
                </span>
              </div>

              {/* Log Item 2 */}
              <div className="flex justify-between items-center pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#eaedff] border-[1.5px] border-[#111111] flex items-center justify-center text-[#6366F1]">
                    <span className="material-symbols-outlined text-sm">forum</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-bold text-[#111111]">Client Feedback: Project X</p>
                    <p className="font-body text-[10px] text-[#494454]">Yesterday, 4:20 PM</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 border-[1.5px] border-[#111111] px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-sm">
                  Success
                </span>
              </div>

              {/* Log Item 3 */}
              <div className="flex justify-between items-center pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#eaedff] border-[1.5px] border-[#111111] flex items-center justify-center text-[#6366F1]">
                    <span className="material-symbols-outlined text-sm">lightbulb</span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-bold text-[#111111]">Product Brainstorm</p>
                    <p className="font-body text-[10px] text-[#494454]">Sep 28, 10:15 AM</p>
                  </div>
                </div>
                <span className="bg-[#ffe5b4] text-orange-800 border-[1.5px] border-[#111111] px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-sm">
                  Pending
                </span>
              </div>
            </div>

            <button className="w-full mt-6 py-2 border-[2px] border-[#111111] bg-[#eaedff] hover:bg-[#e2e7ff] font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer">
              View All Activity
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
};
