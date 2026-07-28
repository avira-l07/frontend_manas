import React from 'react';
import { Sparkles } from 'lucide-react';
import { KineticStudioConfig } from '../types';
import { MovableBoxWrapper } from './MovableBoxWrapper';
import { EditableSection } from './EditableSection';

interface KineticStudioSectionProps {
  config?: KineticStudioConfig;
  isEditable?: boolean;
  onTextChange?: (field: string, value: string) => void;
  onCardTextChange?: (cardId: string, field: string, value: string) => void;
}

export const KineticStudioSection: React.FC<KineticStudioSectionProps> = () => {
  return (
    <EditableSection id="about" rgbColor="237, 233, 254" className="my-0 text-slate-900 font-['DM_Sans',sans-serif]">
      
      {/* Soft Ambient Light Purple Radial Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-200/50 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-indigo-100/60 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* ---------------- TOP HEADER BLOCK ---------------- */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6 pt-2">

        {/* Eyebrow Label with Logo SVG */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-300 bg-white shadow-[0_0_20px_rgba(168,85,247,0.25)] backdrop-blur-md">
          <svg viewBox="0 0 450 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 shrink-0">
            <g>
              <path d="M 225,20 L 268,75 L 225,200 L 225,20 Z" fill="#8b5cf6" />
              <path d="M 225,20 L 315,115 L 242,192 L 225,20 Z" fill="#7c3aed" />
              <path d="M 225,20 L 358,160 L 272,192 L 225,20 Z" fill="#a855f7" />
              <path d="M 225,20 L 388,208 L 318,198 L 225,20 Z" fill="#8b5cf6" />
              <path d="M 225,20 L 418,245 L 362,205 L 225,20 Z" fill="#7c3aed" />
              <path d="M 225,20 L 182,75 L 225,200 L 225,20 Z" fill="#8b5cf6" />
              <path d="M 225,20 L 135,115 L 208,192 L 225,20 Z" fill="#7c3aed" />
              <path d="M 225,20 L 92,160 L 178,192 L 225,20 Z" fill="#a855f7" />
              <path d="M 225,20 L 62,208 L 132,198 L 225,20 Z" fill="#8b5cf6" />
              <path d="M 225,20 L 32,245 L 88,205 L 225,20 Z" fill="#7c3aed" />
            </g>
          </svg>
          <span className="text-purple-900 text-xs font-black uppercase tracking-widest">
            About Manas Advertising
          </span>
        </div>

        {/* Dynamic Typography Headline */}
        <div className="space-y-4">
          <h2 className="font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.12] text-slate-900 max-w-4xl mx-auto">
            More Than{' '}
            <span className="bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
              9 Years
            </span>{' '}
            of Turning Ideas Into{' '}
            <span className="bg-gradient-to-r from-indigo-700 via-purple-600 to-violet-600 bg-clip-text text-transparent">
              Visible Brands
            </span>
          </h2>

          {/* Main Description */}
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-3xl mx-auto">
            Manas Advertising has more than <strong className="text-purple-700 font-bold">9 years</strong> of experience helping businesses, entrepreneurs, and individuals build strong brand identities. We provide customized <strong className="text-purple-700 font-semibold">advertising</strong>, printing, and promotional solutions designed to increase <strong className="text-indigo-700 font-semibold">visibility</strong> and connect brands with the right audience.
          </p>

          {/* Secondary Description */}
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            From concept and creative design to printing and final installation, we deliver high-quality branding materials for indoor and outdoor advertising campaigns.
          </p>
        </div>

      </div>

      {/* ---------------- 4 STAGGERED FEATURE CARDS GRID ---------------- */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end pt-4">

        {/* Card 1: Strategy */}
        <MovableBoxWrapper id="about-card-1" label="Strategy Card">
          <div className="rounded-3xl p-7 flex flex-col justify-between transition-all duration-500 relative overflow-hidden group border bg-purple-50/70 border-purple-200/80 min-h-[380px] sm:min-h-[420px] text-slate-900 hover:bg-white hover:border-purple-400 hover:shadow-xl">
            <div className="relative z-10 flex items-center justify-start">
              <span className="inline-block text-xs font-semibold tracking-wide px-3.5 py-1 rounded-full border border-purple-300 bg-purple-100 text-purple-900 font-bold">
                Strategy
              </span>
            </div>
            <div className="relative z-10 space-y-4 pt-12">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <h3 className="font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 leading-snug">
                Bold strategies that shape identities
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                We craft concepts that define unique brands and strengthen their presence.
              </p>
            </div>
          </div>
        </MovableBoxWrapper>

        {/* Card 2: Growth */}
        <MovableBoxWrapper id="about-card-2" label="Growth Card">
          <div className="rounded-3xl p-7 flex flex-col justify-between transition-all duration-500 relative overflow-hidden group border bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-700 border-purple-500 min-h-[320px] sm:min-h-[350px] text-white shadow-xl hover:shadow-2xl">
            <div className="relative z-10 flex items-center justify-start">
              <span className="inline-block text-xs font-semibold tracking-wide px-3.5 py-1 rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md font-bold">
                Growth
              </span>
            </div>
            <div className="relative z-10 space-y-4 pt-10">
              <Sparkles className="w-6 h-6 text-purple-200" />
              <h3 className="font-extrabold text-2xl sm:text-3xl tracking-tight text-white leading-snug">
                Driving measurable growth through impact
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-purple-100 font-normal">
                Focused on reach, engagement, and real sales — not empty noise.
              </p>
            </div>
          </div>
        </MovableBoxWrapper>

        {/* Card 3: Creative */}
        <MovableBoxWrapper id="about-card-3" label="Creative Card">
          <div className="rounded-3xl p-7 flex flex-col justify-between transition-all duration-500 relative overflow-hidden group border bg-purple-50/70 border-purple-200/80 min-h-[380px] sm:min-h-[420px] text-slate-900 hover:bg-white hover:border-purple-400 hover:shadow-xl">
            <div className="relative z-10 flex items-center justify-start">
              <span className="inline-block text-xs font-semibold tracking-wide px-3.5 py-1 rounded-full border border-purple-300 bg-purple-100 text-purple-900 font-bold">
                Creative
              </span>
            </div>
            <div className="relative z-10 space-y-4 pt-12">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <h3 className="font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 leading-snug">
                Creative processes with rapid delivery
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                Ideas turn into results fast, without losing quality or relevance.
              </p>
            </div>
          </div>
        </MovableBoxWrapper>

        {/* Card 4: Powerful */}
        <MovableBoxWrapper id="about-card-4" label="Powerful Card">
          <div className="rounded-3xl p-7 flex flex-col justify-between transition-all duration-500 relative overflow-hidden group border bg-white border-purple-200/80 min-h-[330px] sm:min-h-[365px] text-slate-900 shadow-xl hover:shadow-2xl">
            <div className="relative z-10 flex items-center justify-start">
              <span className="inline-block text-xs font-semibold tracking-wide px-3.5 py-1 rounded-full border border-purple-200 bg-purple-50 text-purple-900 font-bold">
                Powerful
              </span>
            </div>
            <div className="relative z-10 space-y-4 pt-10">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <h3 className="font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 leading-snug">
                A dedicated team behind success
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                Our experts guide every step, from launch to scale.
              </p>
            </div>
          </div>
        </MovableBoxWrapper>

      </div>

    </EditableSection>
  );
};
