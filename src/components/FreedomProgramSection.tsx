import React, { useState } from 'react';
import { ProgramSectionConfig } from '../types';
import {
  Filter,
  Feather,
  Megaphone,
  Sparkles,
  Bot,
  ArrowRight,
  CheckCircle,
  Layers,
  FileText,
  Mail,
  Workflow,
  PenTool,
} from 'lucide-react';

interface FreedomProgramSectionProps {
  config: ProgramSectionConfig;
  isEditable?: boolean;
  onTextChange?: (field: string, value: string) => void;
}

export const FreedomProgramSection: React.FC<FreedomProgramSectionProps> = ({
  config,
  isEditable = false,
  onTextChange,
}) => {
  const [activePrompt, setActivePrompt] = useState<string>('Sales Page');

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8 bg-black text-white font-['DM_Sans',sans-serif]">
      
      {/* ------------------ TOP CARD: FREEDOM & INCOME BANNER ------------------ */}
      <div className="bg-black border border-white/20 rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl relative overflow-hidden backdrop-blur-xl">
        {/* Subtle background ambient radial glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white">
              The{' '}
              <span className="text-[#f97316] font-bold">
                {config.topHeadlineHighlight1}
              </span>{' '}
              {config.topHeadlineMid}. The{' '}
              <span className="text-[#f97316] font-bold">
                {config.topHeadlineHighlight2}
              </span>{' '}
              {config.topHeadlineSuffix}
            </h2>

            {isEditable ? (
              <textarea
                value={config.topDescription}
                onChange={(e) => onTextChange?.('topDescription', e.target.value)}
                rows={3}
                className="w-full text-white/80 text-sm sm:text-base leading-relaxed bg-transparent border border-dashed border-white/40 p-2 rounded-xl focus:outline-none"
              />
            ) : (
              <p className="text-white/70 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                {config.topDescription}
              </p>
            )}
          </div>

          {/* Right Metrics Grid (4 Stats) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 sm:gap-8 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/15 lg:pl-8">
            {config.topStats.map((stat, idx) => (
              <div key={idx} className="space-y-1 text-left">
                <div className="font-bold text-3xl sm:text-4xl text-[#f97316]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/70 leading-snug font-normal">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ------------------ BOTTOM CARD: THREE PILLARS & LEANNE AI ------------------ */}
      <div className="bg-black border border-white/20 rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl space-y-12 relative overflow-hidden backdrop-blur-xl">
        
        {/* --- Top Row: Three Pillars Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Title Column */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[11px] font-semibold tracking-widest text-[#f97316] uppercase block">
              {config.programEyebrow}
            </span>
            <h3 className="font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white leading-[1.1]">
              <span className="block">{config.programTitleLine1}</span>
              <span className="block">{config.programTitleLine2}</span>
            </h3>
          </div>

          {/* Right 3 Pillar Cards Column */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {config.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between min-h-[240px] relative overflow-hidden ${
                  pillar.isHighlighted
                    ? 'bg-gradient-to-b from-[#2a1308] via-black to-[#1a0b04] border-[#f97316]/60 shadow-2xl scale-[1.02] sm:-translate-y-2'
                    : 'bg-white/[0.03] border-white/15 hover:border-white/30'
                }`}
              >
                {/* Glow effect on highlighted card */}
                {pillar.isHighlighted && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-[#f97316]"></div>
                )}

                <div className="space-y-4">
                  {/* Icon & Number */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/50">
                      {pillar.number}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        pillar.isHighlighted
                          ? 'border-[#f97316]/50 bg-[#f97316]/20 text-[#f97316]'
                          : 'border-white/20 bg-white/5 text-white/80'
                      }`}
                    >
                      {idx === 0 && <Filter className="w-5 h-5 text-[#f97316]" />}
                      {idx === 1 && <Feather className="w-5 h-5 text-[#f97316]" />}
                      {idx === 2 && <Megaphone className="w-5 h-5 text-[#f97316]" />}
                    </div>
                  </div>

                  {/* Title */}
                  <h4 className="font-bold text-lg sm:text-xl text-white">
                    {pillar.title}
                  </h4>
                </div>

                {/* Subtitle / Description */}
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-normal mt-4">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10"></div>

        {/* --- Bottom Row: Leanne AI Showcase --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side: Mock AI Interface Container */}
          <div className="lg:col-span-6 border border-white/20 rounded-2xl bg-black p-5 sm:p-6 shadow-2xl relative overflow-hidden">
            
            {/* Ambient Galaxy Orb background artwork */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-25 flex items-center justify-center">
              <svg className="w-full h-full text-[#f97316] stroke-current fill-none stroke-[1]" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="80" strokeDasharray="3 3" />
                <circle cx="100" cy="100" r="60" />
                <ellipse cx="100" cy="100" rx="90" ry="30" transform="rotate(30 100 100)" />
                <ellipse cx="100" cy="100" rx="90" ry="30" transform="rotate(-30 100 100)" />
                <circle cx="100" cy="100" r="8" fill="#f97316" />
              </svg>
            </div>

            <div className="relative z-10 space-y-4">
              
              {/* Card Header & Status */}
              <div className="flex items-center justify-between">
                <div className="font-bold text-sm tracking-wider text-white uppercase">
                  LEANNE AI
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#f97316]/40 bg-[#f97316]/10 text-[#f97316] text-[11px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse"></span>
                  <span>AI Assistant Active</span>
                </div>
              </div>

              {/* Prompt Query */}
              <p className="text-xs sm:text-sm text-white/80 font-medium pt-1">
                What would you like to create today?
              </p>

              {/* Option List Pills */}
              <div className="space-y-2 max-w-xs pt-1">
                {[
                  { name: 'Sales Page', icon: FileText },
                  { name: 'Email Sequence', icon: Mail },
                  { name: 'Funnel Blueprint', icon: Layers },
                  { name: 'Ad Copy', icon: PenTool },
                  { name: 'Automation Workflow', icon: Workflow },
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  const isSelected = activePrompt === item.name;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActivePrompt(item.name)}
                      className={`w-full flex items-center justify-between text-left text-xs font-medium px-3.5 py-2 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-[#f97316]/20 border-[#f97316] text-white shadow-md'
                          : 'bg-white/5 border-white/10 text-white/70 hover:text-white hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <IconComp className="w-3.5 h-3.5 text-[#f97316]" />
                        <span>{item.name}</span>
                      </div>
                      {isSelected && <CheckCircle className="w-3.5 h-3.5 text-[#f97316]" />}
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Right Side: Description & CTA */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className="font-bold text-3xl sm:text-4xl text-white tracking-tight leading-[1.15]">
              <span className="text-[#f97316] font-bold">
                {config.aiCardHeadingHighlight}
              </span>{' '}
              {config.aiCardHeadingRest}
            </h3>

            {isEditable ? (
              <textarea
                value={config.aiCardDescription}
                onChange={(e) => onTextChange?.('aiCardDescription', e.target.value)}
                rows={3}
                className="w-full text-white/80 text-sm sm:text-base leading-relaxed bg-transparent border border-dashed border-white/40 p-2 rounded-xl focus:outline-none"
              />
            ) : (
              <p className="text-white/70 text-sm sm:text-base leading-relaxed font-normal">
                {config.aiCardDescription}
              </p>
            )}

            <div className="pt-2">
              <button className="inline-flex items-center gap-3 bg-black border border-white/30 hover:border-white text-white font-medium text-sm px-6 py-3 rounded-full transition-all hover:bg-white/10">
                <span>{config.aiButtonText}</span>
                <Sparkles className="w-4 h-4 text-[#f97316]" />
              </button>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
