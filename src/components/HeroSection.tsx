import React from 'react';
import { User, Search, Home, ChevronDown, Sparkles, Building2, ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  heroBadgeText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  searchOption1: string;
  searchOption2: string;
  searchButtonText: string;
  isEditable?: boolean;
  onTextChange?: (field: string, value: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroBadgeText,
  heroTitle,
  heroSubtitle,
  heroButtonText,
  searchOption1,
  searchOption2,
  searchButtonText,
  isEditable = false,
  onTextChange,
}) => {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16">
      {/* Hero Container with Pure Black Background and Clean White Wireframe / Silhouette Graphic */}
      <div className="relative rounded-3xl border border-white/20 bg-black p-8 sm:p-12 md:p-16 overflow-hidden min-h-[480px] flex flex-col justify-between shadow-2xl">
        
        {/* Architectural Pure White Graphic Canvas Art (Replacing complex photo background with clean plane black + white architectural lines) */}
        <div className="absolute inset-0 pointer-events-none opacity-20 flex justify-end items-center pr-6 overflow-hidden">
          <svg className="w-full max-w-xl h-full text-white stroke-current fill-none stroke-[0.75]" viewBox="0 0 500 400">
            {/* House Architectural Lines */}
            <path d="M 200,320 L 200,200 L 320,120 L 440,200 L 440,320 Z" />
            <path d="M 320,120 L 320,320" />
            <path d="M 230,230 L 290,230 L 290,290 L 230,290 Z" />
            <path d="M 350,230 L 410,230 L 410,290 L 350,290 Z" />
            <line x1="200" y1="320" x2="440" y2="320" />
            {/* Sun Rays / Mountain outline */}
            <circle cx="320" cy="80" r="35" strokeDasharray="3 3" />
            <path d="M 50,320 Q 150,250 250,320" />
            <path d="M 0,320 Q 200,180 380,320" strokeDasharray="4 4" />
          </svg>
        </div>

        {/* Content Top */}
        <div className="relative z-10 max-w-2xl space-y-6">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/30 bg-white/5 backdrop-blur-md">
            <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
              <Building2 className="w-3 h-3 text-black" />
            </div>
            {isEditable ? (
              <input
                type="text"
                value={heroBadgeText}
                onChange={(e) => onTextChange?.('heroBadgeText', e.target.value)}
                className="bg-transparent text-white text-xs font-medium tracking-wide uppercase border-b border-dashed border-white/50 focus:outline-none"
              />
            ) : (
              <span className="text-white text-xs font-medium tracking-wide uppercase">
                {heroBadgeText}
              </span>
            )}
          </div>

          {/* Title */}
          {isEditable ? (
            <textarea
              value={heroTitle}
              onChange={(e) => onTextChange?.('heroTitle', e.target.value)}
              rows={2}
              className="w-full font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.1] text-white bg-transparent border border-dashed border-white/40 p-2 rounded-xl focus:outline-none focus:border-white"
            />
          ) : (
            <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.1] text-white">
              {heroTitle}
            </h1>
          )}

          {/* Subtitle */}
          {isEditable ? (
            <textarea
              value={heroSubtitle}
              onChange={(e) => onTextChange?.('heroSubtitle', e.target.value)}
              rows={2}
              className="w-full text-white/80 text-base sm:text-lg font-normal leading-relaxed bg-transparent border border-dashed border-white/40 p-2 rounded-xl focus:outline-none focus:border-white"
            />
          ) : (
            <p className="text-white/85 text-base sm:text-lg font-normal leading-relaxed max-w-lg">
              {heroSubtitle}
            </p>
          )}

          {/* Action Button */}
          <div className="pt-2">
            <button className="inline-flex items-center gap-3 bg-white text-black font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-white/90 transition-all shadow-xl hover:scale-105 active:scale-95">
              <span>{heroButtonText}</span>
              <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>
        </div>

        {/* Search Bar Floating Widget - Exactly as in reference image layout */}
        <div className="relative z-10 mt-12 sm:mt-16 w-full max-w-3xl mx-auto">
          <div className="bg-black/90 border border-white/30 rounded-2xl sm:rounded-full p-2.5 sm:p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xl backdrop-blur-xl">
            
            {/* Input / Filter 1 */}
            <div className="flex-1 w-full px-4 py-2 border-b sm:border-b-0 sm:border-r border-white/20 flex items-center justify-between gap-2">
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-white/50 uppercase font-semibold tracking-wider">Location / Option</span>
                {isEditable ? (
                  <input
                    type="text"
                    value={searchOption1}
                    onChange={(e) => onTextChange?.('searchOption1', e.target.value)}
                    className="text-sm font-medium text-white bg-transparent focus:outline-none border-b border-white/30"
                  />
                ) : (
                  <span className="text-sm font-medium text-white truncate">{searchOption1}</span>
                )}
              </div>
              <ChevronDown className="w-4 h-4 text-white/60 shrink-0" />
            </div>

            {/* Input / Filter 2 */}
            <div className="flex-1 w-full px-4 py-2 border-b sm:border-b-0 sm:border-r border-white/20 flex items-center justify-between gap-2">
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-white/50 uppercase font-semibold tracking-wider">Property Type</span>
                {isEditable ? (
                  <input
                    type="text"
                    value={searchOption2}
                    onChange={(e) => onTextChange?.('searchOption2', e.target.value)}
                    className="text-sm font-medium text-white bg-transparent focus:outline-none border-b border-white/30"
                  />
                ) : (
                  <span className="text-sm font-medium text-white truncate">{searchOption2}</span>
                )}
              </div>
              <ChevronDown className="w-4 h-4 text-white/60 shrink-0" />
            </div>

            {/* Icons & Action Button */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end px-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white bg-white/5">
                  <User className="w-4 h-4" />
                </div>
                <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white bg-white/5 relative">
                  <Search className="w-4 h-4" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-white text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    1
                  </span>
                </div>
              </div>

              <button className="bg-white text-black font-semibold text-sm px-6 py-3 rounded-full hover:bg-white/90 transition-all flex items-center gap-2 shadow-lg">
                <span>{searchButtonText}</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
