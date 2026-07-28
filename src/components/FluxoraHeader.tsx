import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface FluxoraHeaderProps {
  logoText: string;
  navLinks?: string[];
  ctaButtonText?: string;
  isEditable?: boolean;
  onTextChange?: (field: string, value: string) => void;
}

const DEFAULT_NAV = [
  { label: 'Home', target: 'home' },
  { label: 'About Us', target: 'about' },
  { label: 'Why Choose Us', target: 'why-us' },
  { label: 'Our Work', target: 'our-work' },
  { label: 'Contact Us', target: 'contact' },
];

export const FluxoraHeader: React.FC<FluxoraHeaderProps> = ({
  logoText = 'Manas Advertising',
  ctaButtonText = 'Contact us',
  isEditable = false,
  onTextChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(0);

  // Dynamic Scroll-Spy: Track currently visible section and highlight exact active link
  useEffect(() => {
    const sectionIds = ['home', 'about', 'why-us', 'our-work', 'contact'];

    const handleScroll = () => {
      // If at or near top of the page, explicitly set to Home (index 0)
      if (window.scrollY < 100) {
        setActiveNav(0);
        return;
      }

      const scrollPosition = window.scrollY + 220;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveNav(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Trigger initial state detection
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Escape key handler to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (targetId: string, idx: number) => {
    setActiveNav(idx);
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pt-2 sm:pt-3 pb-2 bg-transparent transition-all duration-300 pointer-events-none">
      {/* Responsive Freely Floating Header Container */}
      <div className="flex items-center justify-between gap-3 sm:gap-6 pointer-events-auto px-2 py-1">

        {/* Left: Prominent & Responsive Logo (+20% Size, Positioned Downward) */}
        <div 
          onClick={() => scrollToSection('home', 0)}
          className="flex items-center gap-3 sm:gap-4 cursor-pointer group shrink-0 transform translate-y-5 sm:translate-y-7 lg:translate-y-9 transition-transform"
          role="button"
          tabIndex={0}
          aria-label="Manas Advertising Home"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              scrollToSection('home', 0);
            }
          }}
        >
          {/* Prominent Vector Emblem (+20% Larger) */}
          <div className="relative flex items-center justify-center transition-all group-hover:scale-105">
            <svg
              viewBox="0 0 450 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-[52px] sm:h-[64px] lg:h-[72px] w-auto drop-shadow-[0_0_20px_rgba(56,189,248,0.85)]"
            >
              <defs>
                <linearGradient id="hdrCyan1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00bfff" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
                <linearGradient id="hdrCyan2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0369a1" />
                </linearGradient>
                <linearGradient id="hdrCyan3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
              </defs>
              <g>
                <path d="M 225,20 L 268,75 L 225,200 L 225,20 Z" fill="url(#hdrCyan1)" />
                <path d="M 225,20 L 315,115 L 242,192 L 225,20 Z" fill="url(#hdrCyan2)" />
                <path d="M 225,20 L 358,160 L 272,192 L 225,20 Z" fill="url(#hdrCyan3)" />
                <path d="M 225,20 L 388,208 L 318,198 L 225,20 Z" fill="url(#hdrCyan1)" />
                <path d="M 225,20 L 418,245 L 362,205 L 225,20 Z" fill="url(#hdrCyan2)" />
                <path d="M 225,20 L 182,75 L 225,200 L 225,20 Z" fill="url(#hdrCyan1)" />
                <path d="M 225,20 L 135,115 L 208,192 L 225,20 Z" fill="url(#hdrCyan2)" />
                <path d="M 225,20 L 92,160 L 178,192 L 225,20 Z" fill="url(#hdrCyan3)" />
                <path d="M 225,20 L 62,208 L 132,198 L 225,20 Z" fill="url(#hdrCyan1)" />
                <path d="M 225,20 L 32,245 L 88,205 L 225,20 Z" fill="url(#hdrCyan2)" />
              </g>
              <g stroke="#000000" strokeWidth="4" strokeLinejoin="round">
                <line x1="225" y1="20" x2="225" y2="200" />
                <line x1="225" y1="20" x2="268" y2="75" />
                <line x1="225" y1="20" x2="315" y2="115" />
                <line x1="225" y1="20" x2="358" y2="160" />
                <line x1="225" y1="20" x2="388" y2="208" />
                <line x1="225" y1="20" x2="182" y2="75" />
                <line x1="225" y1="20" x2="135" y2="115" />
                <line x1="225" y1="20" x2="92" y2="160" />
                <line x1="225" y1="20" x2="62" y2="208" />
                <path d="M 32,245 L 88,205 L 132,198 L 178,192 L 208,192 L 225,200 L 242,192 L 272,192 L 318,198 L 362,205 L 418,245" fill="none" stroke="#000000" strokeWidth="5" />
              </g>
            </svg>
          </div>
          {isEditable ? (
            <input
              type="text"
              value={logoText}
              onChange={(e) => onTextChange?.('logoText', e.target.value)}
              className="font-black text-xl sm:text-3xl lg:text-[2.6rem] tracking-tight bg-transparent text-white border-b border-dashed border-white/50 focus:outline-none px-1"
            />
          ) : (
            <span className="font-black text-xl sm:text-3xl lg:text-[2.6rem] tracking-tight bg-gradient-to-r from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent select-none drop-shadow-md">
              {logoText}
            </span>
          )}
        </div>

        {/* Center: Responsive Navigation Links (Visible on lg and up) */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Main Navigation">
          {DEFAULT_NAV.map((nav, idx) => {
            const isActive = activeNav === idx;

            return (
              <div key={nav.target} className="relative flex flex-col items-center">
                <button
                  onClick={() => scrollToSection(nav.target, idx)}
                  className={`text-xs sm:text-sm lg:text-base font-bold tracking-wide transition-colors duration-200 flex items-center gap-1 py-1 whitespace-nowrap ${isActive ? 'text-white font-extrabold' : 'text-white/80 hover:text-white'
                    }`}
                >
                  <span>{nav.label}</span>
                </button>

                {/* Active Section Underline Indicator */}
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-7 h-[3px] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-[0_0_12px_rgba(56,189,248,0.9)] transition-all duration-300" />
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          {/* Mobile/Tablet Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/25 bg-slate-950/70 backdrop-blur-md flex items-center justify-center text-white focus:outline-none focus:ring-2 focus:ring-sky-400 shadow-md"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile & Tablet Nav Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden mt-3 pointer-events-auto bg-slate-950/95 border border-white/20 rounded-2xl p-4 flex flex-col gap-2 text-center shadow-2xl backdrop-blur-xl animate-fade-in"
        >
          {DEFAULT_NAV.map((nav, idx) => (
            <button
              key={nav.target}
              onClick={() => scrollToSection(nav.target, idx)}
              className={`py-3 font-bold text-base border-b border-white/10 last:border-none flex items-center justify-center gap-1.5 ${activeNav === idx ? 'text-sky-400 font-extrabold' : 'text-white/85 hover:text-white'
                }`}
            >
              <span>{nav.label}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
