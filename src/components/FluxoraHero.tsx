import React from 'react';
import { ArrowRight, Sparkles, Award, CheckCircle2, Megaphone, Truck, Printer, Store, Tv } from 'lucide-react';
import { FluxoraConfig } from '../types';
import { FluxoraHeader } from './FluxoraHeader';
import { EditableSection } from './EditableSection';

interface FluxoraHeroProps {
  config: FluxoraConfig;
  isEditable?: boolean;
  onTextChange?: (field: string, value: string) => void;
}

export const FluxoraHero: React.FC<FluxoraHeroProps> = ({
  config,
  isEditable = false,
  onTextChange,
}) => {
  const bgImage = config.bgImageUrl || '/hero-bg-studio-4k.png';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <EditableSection id="home" rgbColor="224, 242, 254" className="my-0 text-white bg-slate-900/90 border border-sky-200/80 shadow-2xl">
      
      {/* Pure High-Quality Background Image */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden rounded-none">
        <img
          src={bgImage}
          alt="Manas Advertising Studio Office Background"
          className="w-full h-full object-cover object-center opacity-100 transition-opacity duration-500"
          style={{
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/hero-bg-studio-4k.png';
          }}
          referrerPolicy="no-referrer"
        />
        {/* Gradient overlay ensuring text readability while maintaining image vibrancy */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/50 to-slate-900/20"></div>
      </div>

      {/* Pure Transparent Header floating over hero background image */}
      <div className="relative z-30">
        <FluxoraHeader
          logoText={config.logoText}
          ctaButtonText={config.ctaButtonText}
          isEditable={isEditable}
          onTextChange={onTextChange}
        />
      </div>

      {/* Main Layout: Content over Background Image */}
      <div className="relative z-10 min-h-[480px] flex items-center px-4 sm:px-8 pt-20 sm:pt-24 pb-20">
        
        {/* Content Column */}
        <div className="max-w-3xl flex flex-col justify-center space-y-8 py-4">
          
          <div className="space-y-6">
            {/* Eyebrow Tag */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-400/40 bg-cyan-950/50 backdrop-blur-md shadow-[0_0_15px_rgba(56,189,248,0.3)]">
              <svg viewBox="0 0 450 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 drop-shadow-[0_0_8px_rgba(56,189,248,0.8)] shrink-0">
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
              {isEditable ? (
                <input
                  type="text"
                  value={config.eyebrowText || 'Creative Advertising & Branding Since 2017'}
                  onChange={(e) => onTextChange?.('eyebrowText', e.target.value)}
                  className="bg-transparent text-sky-200 text-xs font-semibold tracking-wide border-b border-dashed border-white/50 focus:outline-none"
                />
              ) : (
                <span className="text-sky-200 text-xs sm:text-sm font-semibold tracking-wide">
                  {config.eyebrowText || 'Creative Advertising & Branding Since 2017'}
                </span>
              )}
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-white drop-shadow-xl">
                {isEditable ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={config.headlineLine1 || 'Building Brands Through'}
                      onChange={(e) => onTextChange?.('headlineLine1', e.target.value)}
                      className="bg-transparent border border-dashed border-white/40 p-1 w-full"
                    />
                    <input
                      type="text"
                      value={config.headlineLine2 || 'Creative Advertising'}
                      onChange={(e) => onTextChange?.('headlineLine2', e.target.value)}
                      className="bg-transparent border border-dashed border-white/40 p-1 w-full"
                    />
                  </div>
                ) : (
                  <>
                    <span className="block text-white">{config.headlineLine1 || 'Building Brands Through'}</span>
                    <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                      {config.headlineLine2 || 'Creative Advertising'}
                    </span>
                  </>
                )}
              </h1>
            </div>

            {/* Subtitle / Description */}
            <p className="text-white/90 text-base sm:text-lg font-normal leading-relaxed max-w-2xl drop-shadow-md">
              {config.subtitle ||
                'Manas Advertising delivers creative advertising, printing, vehicle branding, promotional, and outdoor branding solutions that help businesses stand out and connect with the right audience.'}
            </p>

            {/* Action Buttons & Verified Badge */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button 
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-sm px-8 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(2,132,199,0.6)] hover:shadow-[0_0_35px_rgba(2,132,199,0.9)] hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>{config.getStartedBtnText || 'Consult With Us'}</span>
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </button>

              <button 
                onClick={() => scrollToSection('our-work')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm px-7 py-3.5 rounded-full transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>View Our Work</span>
              </button>

              {/* Verified Quality Badge */}
              <div className="flex items-center gap-2.5 bg-black/60 border border-white/20 rounded-full px-4 py-2 backdrop-blur-md">
                <Award className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-medium text-white/90">9+ Years Excellence</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Key Advertising Specialties Bar (Fully Stretched Edge-to-Edge at Bottom Boundary, Height +15%) */}
      <div className="absolute bottom-0 left-0 right-0 w-full px-6 sm:px-10 lg:px-14 py-5 sm:py-[22px] border-t border-white/20 bg-slate-950/95 backdrop-blur-xl flex flex-wrap items-center justify-between gap-6 z-20">
        <span className="text-xs sm:text-sm font-black text-sky-400 uppercase tracking-widest flex items-center gap-2.5">
          <CheckCircle2 className="w-4.5 h-4.5 text-sky-400" />
          Our Key Specialties
        </span>

        <div className="flex flex-wrap items-center gap-6 sm:gap-8 lg:gap-10 text-xs sm:text-sm font-bold text-white/95">
          <div className="flex items-center gap-2 hover:text-sky-300 transition-colors">
            <Truck className="w-4.5 h-4.5 text-sky-400" />
            <span>Van Advertising</span>
          </div>
          <div className="flex items-center gap-2 hover:text-sky-300 transition-colors">
            <Printer className="w-4.5 h-4.5 text-sky-400" />
            <span>Flex &amp; Vinyl Printing</span>
          </div>
          <div className="flex items-center gap-2 hover:text-sky-300 transition-colors">
            <Store className="w-4.5 h-4.5 text-sky-400" />
            <span>In-Shop Branding</span>
          </div>
          <div className="flex items-center gap-2 hover:text-sky-300 transition-colors">
            <Tv className="w-4.5 h-4.5 text-sky-400" />
            <span>Billboard &amp; Outdoor</span>
          </div>
          <div className="flex items-center gap-2 hover:text-sky-300 transition-colors">
            <Megaphone className="w-4.5 h-4.5 text-sky-400" />
            <span>Promotional Kiosks &amp; Canopies</span>
          </div>
        </div>
      </div>

    </EditableSection>
  );
};
