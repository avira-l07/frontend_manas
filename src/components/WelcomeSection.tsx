import React from 'react';
import { Home, ArrowRight, ShieldCheck, Sparkles, Building, Compass } from 'lucide-react';

interface WelcomeSectionProps {
  welcomeTitle: string;
  welcomeText: string;
  welcomeButtonText: string;
  isEditable?: boolean;
  onTextChange?: (field: string, value: string) => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  welcomeTitle,
  welcomeText,
  welcomeButtonText,
  isEditable = false,
  onTextChange,
}) => {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center bg-black border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl">
        
        {/* Left Column: Property Mockup Frame in Monochrome Black and White */}
        <div className="md:col-span-5 relative">
          <div className="relative rounded-2xl border border-white/30 bg-black p-4 overflow-hidden group shadow-xl">
            
            {/* Top Attached Badge Badge */}
            <div className="absolute top-6 left-6 z-20 flex items-center gap-2 bg-black/90 border border-white/40 text-white px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md">
              <div className="w-4 h-4 rounded-full bg-white text-black flex items-center justify-center">
                <Home className="w-2.5 h-2.5 text-black" />
              </div>
              <span>Featured Home</span>
            </div>

            {/* Visual Frame - Minimalist White Architectural Line Art & House Layout */}
            <div className="w-full h-64 sm:h-72 rounded-xl bg-black border border-white/20 flex flex-col items-center justify-center relative p-6 overflow-hidden">
              <svg className="w-full h-full text-white stroke-current fill-none stroke-[1]" viewBox="0 0 300 200">
                <rect x="20" y="20" width="260" height="160" rx="8" strokeDasharray="2 2" strokeOpacity="0.4" />
                {/* Modern Architecture House Silhouette */}
                <path d="M 60,160 L 60,90 L 150,40 L 240,90 L 240,160 Z" className="stroke-white" />
                <path d="M 150,40 L 150,160" className="stroke-white/40" />
                <rect x="90" y="100" width="35" height="60" className="stroke-white" />
                <rect x="175" y="100" width="40" height="35" className="stroke-white" />
                <circle cx="150" cy="70" r="10" className="stroke-white" />
                <line x1="40" y1="160" x2="260" y2="160" className="stroke-white" />
              </svg>

              {/* Bottom Right Floating Emblem Badge */}
              <div className="absolute bottom-4 right-4 z-20 w-10 h-10 rounded-full border border-white/40 bg-black flex items-center justify-center shadow-lg">
                <Compass className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Subtext info pill */}
            <div className="mt-3 flex items-center justify-between text-xs text-white/70 px-1">
              <span className="font-medium text-white">Modern Villa No. 04</span>
              <span className="text-white/60">Eco Living Verified</span>
            </div>
          </div>
        </div>

        {/* Right Column: Text & CTA */}
        <div className="md:col-span-7 flex flex-col justify-center space-y-6 text-left">
          
          {/* Section Title */}
          {isEditable ? (
            <input
              type="text"
              value={welcomeTitle}
              onChange={(e) => onTextChange?.('welcomeTitle', e.target.value)}
              className="font-bold text-3xl sm:text-4xl text-white bg-transparent border-b border-dashed border-white/50 focus:outline-none focus:border-white py-1"
            />
          ) : (
            <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
              {welcomeTitle}
            </h2>
          )}

          {/* Description */}
          {isEditable ? (
            <textarea
              value={welcomeText}
              onChange={(e) => onTextChange?.('welcomeText', e.target.value)}
              rows={4}
              className="w-full text-white/80 text-sm sm:text-base leading-relaxed bg-transparent border border-dashed border-white/40 p-2 rounded-xl focus:outline-none"
            />
          ) : (
            <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              {welcomeText}
            </p>
          )}

          {/* Actions */}
          <div className="flex items-center gap-4 pt-2">
            <button className="inline-flex items-center gap-2 bg-white text-black font-medium text-sm px-7 py-3 rounded-full hover:bg-white/90 transition-all shadow-lg hover:scale-105 active:scale-95">
              <span>{welcomeButtonText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button className="text-sm font-medium text-white/80 hover:text-white underline underline-offset-4 px-3 py-2 transition-colors">
              View Details
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
