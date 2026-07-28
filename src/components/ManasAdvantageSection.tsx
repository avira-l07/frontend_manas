import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Award } from 'lucide-react';

export const ManasAdvantageSection: React.FC = () => {
  return (
    <section id="advantage" className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-20 text-white overflow-hidden bg-black font-['DM_Sans',sans-serif]">
      
      {/* Central Ambient Deep Purple Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/25 blur-[160px] pointer-events-none rounded-full" />

      {/* Main Glassmorphic Advantage Card Banner */}
      <div className="relative z-10 max-w-5xl mx-auto rounded-3xl border border-purple-500/30 bg-[#0a0714]/90 p-8 sm:p-12 lg:p-14 backdrop-blur-xl shadow-[0_0_50px_rgba(168,85,247,0.25)] text-center space-y-8">
        
        {/* Eyebrow Label with Logo SVG */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/40 bg-purple-950/50 backdrop-blur-md">
          <svg viewBox="0 0 450 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 shrink-0 drop-shadow-[0_0_6px_rgba(56,189,248,0.8)]">
            <g>
              <path d="M 225,20 L 268,75 L 225,200 L 225,20 Z" fill="#00bfff" />
              <path d="M 225,20 L 315,115 L 242,192 L 225,20 Z" fill="#38bdf8" />
              <path d="M 225,20 L 358,160 L 272,192 L 225,20 Z" fill="#7dd3fc" />
              <path d="M 225,20 L 388,208 L 318,198 L 225,20 Z" fill="#00bfff" />
              <path d="M 225,20 L 418,245 L 362,205 L 225,20 Z" fill="#38bdf8" />
              <path d="M 225,20 L 182,75 L 225,200 L 225,20 Z" fill="#00bfff" />
              <path d="M 225,20 L 135,115 L 208,192 L 225,20 Z" fill="#38bdf8" />
              <path d="M 225,20 L 92,160 L 178,192 L 225,20 Z" fill="#7dd3fc" />
              <path d="M 225,20 L 62,208 L 132,198 L 225,20 Z" fill="#00bfff" />
              <path d="M 225,20 L 32,245 L 88,205 L 225,20 Z" fill="#38bdf8" />
            </g>
          </svg>
          <span className="text-purple-300 text-xs font-bold uppercase tracking-widest">
            THE MANAS ADVANTAGE
          </span>
        </div>

        {/* Main Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-3xl mx-auto text-white">
          Advertising That Goes Beyond{' '}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
            Visibility
          </span>
        </h2>

        {/* Body Description Paragraph */}
        <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal max-w-3xl mx-auto">
          From creative planning and professional printing to final installation and campaign execution, we manage every stage with care and precision. Our goal is to create advertising that attracts attention, communicates clearly, and gives your brand a strong and memorable presence.
        </p>

        {/* Bottom Key Highlights Bar */}
        <div className="pt-6 border-t border-purple-500/20 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-semibold uppercase tracking-wider text-purple-300">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-purple-400" />
            <span>9+ Years of Experience</span>
          </div>

          <span className="hidden sm:inline text-purple-500">•</span>

          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>8 Advertising Specialties</span>
          </div>

          <span className="hidden sm:inline text-purple-500">•</span>

          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span>Complete Project Execution</span>
          </div>
        </div>

      </div>

    </section>
  );
};
