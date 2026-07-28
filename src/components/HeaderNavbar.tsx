import React, { useState } from 'react';
import { Search, Home, Menu, X, Leaf } from 'lucide-react';

interface HeaderNavbarProps {
  logoText: string;
  navLinks: string[];
  isEditable?: boolean;
  onTextChange?: (field: string, value: string) => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  logoText,
  navLinks,
  isEditable = false,
  onTextChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState(0);

  return (
    <header className="w-full max-w-6xl mx-auto pt-4 px-4 sm:px-6">
      <div className="bg-black text-white border border-white/20 rounded-full px-6 py-3.5 flex items-center justify-between shadow-2xl backdrop-blur-md">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center bg-white/10">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          {isEditable ? (
            <input
              type="text"
              value={logoText}
              onChange={(e) => onTextChange?.('logoText', e.target.value)}
              className="font-bold text-xl sm:text-2xl tracking-tight bg-transparent text-white border-b border-dashed border-white/50 focus:outline-none focus:border-white px-1"
            />
          ) : (
            <span className="font-bold text-xl sm:text-2xl tracking-tight text-white select-none">
              {logoText}
            </span>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => setActiveNav(idx)}
              className={`text-sm font-medium transition-all duration-200 hover:text-white ${
                activeNav === idx
                  ? 'text-white border-b-2 border-white pb-0.5'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Right Action Icons & Button */}
        <div className="flex items-center gap-3">
          <button
            aria-label="Search"
            className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          <button className="hidden sm:flex items-center justify-center gap-2 bg-white text-black font-medium text-sm px-5 py-2 rounded-full hover:bg-white/90 transition-all hover:scale-105 active:scale-95 shadow-lg">
            <span>Get Touch</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-black border border-white/20 rounded-2xl p-4 flex flex-col gap-3 text-center">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveNav(idx);
                setMobileMenuOpen(false);
              }}
              className="py-2 text-white/90 hover:text-white font-medium text-sm border-b border-white/10 last:border-none"
            >
              {link}
            </button>
          ))}
          <button className="mt-2 w-full bg-white text-black font-medium text-sm py-2.5 rounded-full">
            Get Touch
          </button>
        </div>
      )}
    </header>
  );
};
