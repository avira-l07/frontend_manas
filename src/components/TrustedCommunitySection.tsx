import React from 'react';
import { Users2, Wifi, Truck, ArrowRight } from 'lucide-react';

export const TrustedCommunitySection: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 text-white bg-black">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        
        {/* TOP ROW (2 Columns - Tighter Centered Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Top Left: Headline & Referral Box */}
          <div className="lg:col-span-6 space-y-5 flex flex-col items-start">
            <div className="space-y-2.5">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                Trusted Outdoor & <br />
                <span className="text-white">Print Advertising Partner</span>
              </h2>
              <p className="text-white/70 text-sm sm:text-base font-normal leading-relaxed max-w-md">
                Over 9+ years of experience helping businesses, retail brands, and institutions connect with their audience across Indore and Madhya Pradesh.
              </p>
            </div>

            {/* Partner Program Card */}
            <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 max-w-md w-full backdrop-blur-md hover:bg-white/[0.06] transition-all">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-md shadow-orange-500/30">
                <Users2 className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-sm text-white">Agency & Corporate Partner Program</h4>
                <p className="text-xs text-white/60 leading-relaxed font-normal">
                  Special retainer packages for event organizers, retailers, and marketing agencies seeking reliable execution.
                </p>
              </div>
            </div>
          </div>

          {/* Top Right: 3D Dark Pillars Visual */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md h-[260px] sm:h-[280px] rounded-2xl bg-neutral-950 border border-white/10 p-4 flex items-center justify-center overflow-hidden shadow-xl">
              
              {/* Background Subtle Gear/Orbit Pattern */}
              <div className="absolute -top-12 -right-12 w-64 h-64 border border-white/5 rounded-full pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-64 h-64 border border-white/5 rounded-full pointer-events-none" />

              {/* 3D Pillars Render SVG */}
              <svg className="w-full h-full max-w-[310px]" viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  {/* Top Amber Crystal Glow Gradient */}
                  <linearGradient id="crystalTop" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff7700" />
                    <stop offset="100%" stopColor="#ff4400" />
                  </linearGradient>
                  {/* Dark Pillar Body Gradient */}
                  <linearGradient id="pillarSideLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#262626" />
                    <stop offset="100%" stopColor="#0d0d0d" />
                  </linearGradient>
                  <linearGradient id="pillarSideRight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1a1a1a" />
                    <stop offset="100%" stopColor="#050505" />
                  </linearGradient>
                </defs>

                {/* Back Left Tall Pillar */}
                <g transform="translate(180, 20)">
                  <path d="M 0,40 L 40,20 L 80,40 L 80,220 L 40,240 L 0,220 Z" fill="url(#pillarSideLeft)" />
                  <path d="M 40,20 L 80,40 L 80,220 L 40,240 Z" fill="url(#pillarSideRight)" />
                  <polygon points="40,5 80,25 40,45 0,25" fill="url(#crystalTop)" />
                  <polygon points="40,5 80,25 40,29 0,25" fill="#ffffff" opacity="0.4" />
                </g>

                {/* Left Middle Pillar */}
                <g transform="translate(120, 90)">
                  <path d="M 0,35 L 35,18 L 70,35 L 70,180 L 35,195 L 0,180 Z" fill="url(#pillarSideLeft)" />
                  <path d="M 35,18 L 70,35 L 70,180 L 35,195 Z" fill="url(#pillarSideRight)" />
                  <polygon points="35,5 70,22 35,40 0,22" fill="url(#crystalTop)" />
                  <polygon points="35,5 70,22 35,26 0,22" fill="#ffffff" opacity="0.4" />
                </g>

                {/* Right Middle Pillar */}
                <g transform="translate(235, 120)">
                  <path d="M 0,35 L 35,18 L 70,35 L 70,160 L 35,175 L 0,160 Z" fill="url(#pillarSideLeft)" />
                  <path d="M 35,18 L 70,35 L 70,160 L 35,175 Z" fill="url(#pillarSideRight)" />
                  <polygon points="35,5 70,22 35,40 0,22" fill="#2a2a2a" />
                </g>

                {/* Front Middle Low Pillar */}
                <g transform="translate(170, 160)">
                  <path d="M 0,30 L 30,15 L 60,30 L 60,120 L 30,135 L 0,120 Z" fill="url(#pillarSideLeft)" />
                  <path d="M 30,15 L 60,30 L 60,120 L 30,135 Z" fill="url(#pillarSideRight)" />
                  <polygon points="30,2 60,18 30,34 0,18" fill="url(#crystalTop)" />
                  <polygon points="30,2 60,18 30,22 0,18" fill="#ffffff" opacity="0.4" />
                </g>

                {/* Front Right Small Dark Block */}
                <g transform="translate(220, 200)">
                  <path d="M 0,25 L 25,12 L 50,25 L 50,90 L 25,102 L 0,90 Z" fill="url(#pillarSideLeft)" />
                  <path d="M 25,12 L 50,25 L 50,90 L 25,102 Z" fill="url(#pillarSideRight)" />
                  <polygon points="25,2 50,15 25,28 0,15" fill="#202020" />
                </g>
              </svg>

            </div>
          </div>

        </div>

        {/* BOTTOM ROW (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2 sm:pt-4">
          
          {/* Bottom Left: Stacked 3D Credit Cards Visual */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-sm h-[200px] sm:h-[220px] flex items-center justify-center">
              
              {/* Background Orange Card (Offset) */}
              <div 
                className="absolute w-[240px] sm:w-[280px] h-[140px] sm:h-[165px] rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-xl p-4 flex flex-col justify-between text-white"
                style={{
                  transform: 'rotate(-4deg) translate(20px, 15px) scale(0.95)',
                }}
              >
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-lg tracking-tight">MANAS</span>
                  <Wifi className="w-4 h-4 opacity-80 rotate-90" />
                </div>
                <div className="text-[10px] font-mono tracking-widest text-white/90 uppercase">
                  OUTDOOR BRANDING PASS
                </div>
                <div className="text-[9px] font-bold">INDORE &bull; MADHYA PRADESH</div>
              </div>

              {/* Foreground Matte Black Card */}
              <div 
                className="absolute w-[240px] sm:w-[280px] h-[140px] sm:h-[165px] rounded-xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-black border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.85)] p-4 flex flex-col justify-between text-white transition-transform duration-500 hover:scale-105 cursor-pointer z-10"
                style={{
                  transform: 'rotate(-8deg) translate(-8px, -8px)',
                }}
              >
                {/* Top Row: Brand & Contactless Icon */}
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-lg tracking-tight text-white">MANAS</span>
                  <Truck className="w-5 h-5 text-orange-400" />
                </div>

                {/* Card Digits */}
                <div className="font-mono text-xs sm:text-sm tracking-widest text-white/90">
                  VAN &bull; PRINT &bull; OOH &bull; MEDIA
                </div>

                {/* Bottom Row: Name, Expiry & Logo */}
                <div className="flex justify-between items-end">
                  <div className="space-y-0.5">
                    <div className="text-[8px] font-mono text-white/40 uppercase">AGENCY EXPERIENCE</div>
                    <div className="font-mono text-[10px] font-bold tracking-wider text-white">9+ YEARS TRUST</div>
                  </div>

                  <div className="space-y-0.5">
                    <div className="text-[8px] font-mono text-white/40 uppercase">LOCATION</div>
                    <div className="font-mono text-[10px] font-bold tracking-wider text-white">INDORE, MP</div>
                  </div>

                  {/* Overlapping Circles Logo */}
                  <div className="flex -space-x-1.5">
                    <div className="w-5 h-5 rounded-full bg-orange-500/80" />
                    <div className="w-5 h-5 rounded-full bg-amber-400/60" />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Right: Headline & Download/Action Buttons */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2.5">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15]">
                Your Brand Deserves <br />
                <span className="text-white">Maximum Visibility & Impact</span>
              </h2>
              <p className="text-white/70 text-sm sm:text-base font-normal leading-relaxed max-w-md">
                Don’t put your campaign growth on hold. Connect with Manas Advertising today to launch your customized outdoor branding.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* Primary Action Button */}
              <button 
                onClick={scrollToContact}
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg hover:shadow-orange-500/25 active:scale-95 cursor-pointer"
              >
                <span>Request Campaign Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Call Direct Button */}
              <a 
                href="tel:+919827206185"
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all active:scale-95"
              >
                <span>Call +91 98272 06185</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};


