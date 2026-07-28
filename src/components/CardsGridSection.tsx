import React from 'react';
import { PropertyCardData } from '../types';
import { Building2, Trees, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface CardsGridSectionProps {
  sectionTitle: string;
  cards: PropertyCardData[];
  isEditable?: boolean;
  onTextChange?: (field: string, value: string) => void;
  onCardTextChange?: (cardId: string, field: keyof PropertyCardData, value: string) => void;
}

export const CardsGridSection: React.FC<CardsGridSectionProps> = ({
  sectionTitle,
  cards,
  isEditable = false,
  onTextChange,
  onCardTextChange,
}) => {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 bg-white rounded-3xl border border-slate-200 shadow-xl">

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        {isEditable ? (
          <input
            type="text"
            value={sectionTitle}
            onChange={(e) => onTextChange?.('section3Title', e.target.value)}
            className="w-full font-bold text-3xl sm:text-4xl text-center text-white bg-transparent border-b border-dashed border-white/50 focus:outline-none"
          />
        ) : (
          <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            {sectionTitle}
          </h2>
        )}
      </div>

      {/* 3-Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((card, idx) => (
          <div
            key={card.id || idx}
            className="bg-black border border-white/20 rounded-3xl p-5 flex flex-col justify-between hover:border-white/50 transition-all duration-300 shadow-xl group"
          >
            {/* Image Placeholder Frame - Clean Pure Black + White Line Art Architecture */}
            <div className="w-full h-48 rounded-2xl border border-white/20 bg-black flex items-center justify-center relative overflow-hidden mb-5">
              <svg className="w-full h-full text-white stroke-current fill-none stroke-[1] p-4" viewBox="0 0 200 140">
                <rect x="10" y="10" width="180" height="120" rx="6" strokeDasharray="3 3" opacity="0.3" />
                {idx === 0 && (
                  <g>
                    <path d="M 40,110 L 40,65 L 100,30 L 160,65 L 160,110 Z" />
                    <rect x="75" y="70" width="20" height="40" />
                    <rect x="110" y="70" width="25" height="25" />
                    <line x1="20" y1="110" x2="180" y2="110" />
                  </g>
                )}
                {idx === 1 && (
                  <g>
                    <path d="M 30,110 L 30,50 L 170,50 L 170,110 Z" />
                    <path d="M 25,50 L 100,20 L 175,50" />
                    <rect x="50" y="65" width="30" height="30" />
                    <rect x="120" y="65" width="30" height="30" />
                    <rect x="90" y="75" width="20" height="35" />
                    <line x1="20" y1="110" x2="180" y2="110" />
                  </g>
                )}
                {idx === 2 && (
                  <g>
                    <path d="M 50,110 L 50,60 L 100,35 L 150,60 L 150,110 Z" />
                    <path d="M 100,35 L 180,60 L 180,110 L 150,110" />
                    <rect x="80" y="75" width="18" height="35" />
                    <circle cx="100" cy="52" r="6" />
                    <line x1="30" y1="110" x2="190" y2="110" />
                  </g>
                )}
              </svg>
              <div className="absolute top-3 right-3 bg-black/80 border border-white/30 text-white text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full font-semibold">
                Eco Residence
              </div>
            </div>

            {/* Title & Description */}
            <div className="space-y-3 mb-6 text-left">
              {isEditable ? (
                <input
                  type="text"
                  value={card.title}
                  onChange={(e) => onCardTextChange?.(card.id, 'title', e.target.value)}
                  className="font-bold text-xl text-white bg-transparent border-b border-dashed border-white/50 focus:outline-none w-full"
                />
              ) : (
                <h3 className="font-bold text-xl text-white tracking-tight">
                  {card.title}
                </h3>
              )}

              {isEditable ? (
                <textarea
                  value={card.description}
                  onChange={(e) => onCardTextChange?.(card.id, 'description', e.target.value)}
                  rows={3}
                  className="w-full text-white/70 text-xs sm:text-sm bg-transparent border border-dashed border-white/40 p-1.5 rounded-lg focus:outline-none"
                />
              ) : (
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed font-normal">
                  {card.description}
                </p>
              )}
            </div>

            {/* Card Action Button */}
            <div>
              <button className="w-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/30 font-medium text-xs sm:text-sm py-2.5 px-4 rounded-full transition-all duration-200 flex items-center justify-center gap-2 group-hover:bg-white group-hover:text-black">
                {isEditable ? (
                  <input
                    type="text"
                    value={card.buttonText}
                    onChange={(e) => onCardTextChange?.(card.id, 'buttonText', e.target.value)}
                    className="bg-transparent text-center focus:outline-none"
                  />
                ) : (
                  <span>{card.buttonText}</span>
                )}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Pagination Dot Indicator */}
      <div className="flex items-center justify-center gap-2 mt-10">
        <div className="w-6 h-2 bg-white rounded-full"></div>
        <div className="w-2 h-2 bg-white/30 rounded-full"></div>
        <div className="w-2 h-2 bg-white/30 rounded-full"></div>
        <div className="w-2 h-2 bg-white/30 rounded-full"></div>
      </div>

    </section>
  );
};
