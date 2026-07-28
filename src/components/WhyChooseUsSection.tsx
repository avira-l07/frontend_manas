import React, { useState } from 'react';
import { Award, Target, ShieldCheck, Store, TrendingUp, Palette, Handshake, Clock, Sparkles, CheckCircle2 } from 'lucide-react';
import { MovableBoxWrapper } from './MovableBoxWrapper';
import { CentralQuestionMarkGraphic } from './CentralQuestionMarkGraphic';
import { EditableSection } from './EditableSection';

interface FeatureCardProps {
  icon: React.ReactNode;
  whiteTitle: string;
  purpleTitle: string;
  description: string;
  align?: 'left' | 'right';
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  whiteTitle,
  purpleTitle,
  description,
  align = 'left',
  isActive,
  onHover,
  onLeave,
}) => {
  const isLeft = align === 'left';

  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`relative group p-4 sm:p-5 lg:p-6 rounded-[20px] lg:rounded-[24px] w-full h-full min-h-[125px] sm:min-h-[145px] lg:min-h-[155px] transition-all duration-300 ease-out cursor-pointer border ${isActive
        ? 'bg-white border-emerald-500 shadow-xl shadow-emerald-200/50 scale-[1.02] z-50'
        : 'bg-white border-emerald-200/80 hover:border-emerald-400 hover:bg-emerald-50/60 hover:shadow-xl shadow-md z-30'
        } flex items-center justify-between gap-4`}
    >
      <div
        className={`flex items-center gap-4 w-full ${isLeft ? 'flex-row text-left' : 'flex-row-reverse text-right'
          }`}
      >
        {/* Icon Box */}
        <div
          className={`shrink-0 w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] lg:w-[52px] lg:h-[52px] rounded-[16px] flex items-center justify-center border transition-all duration-300 ${isActive
            ? 'bg-gradient-to-br from-emerald-600 to-teal-600 border-emerald-400 text-white shadow-md shadow-emerald-500/40'
            : 'bg-emerald-100/80 border-emerald-300 text-emerald-700 group-hover:border-emerald-400 group-hover:bg-emerald-600 group-hover:text-white'
            }`}
        >
          {icon}
        </div>

        {/* Text Details */}
        <div className="space-y-1 flex-1 overflow-hidden">
          <h3 className="font-extrabold text-xs sm:text-sm tracking-wide">
            <span className="text-slate-900">{whiteTitle}</span>{' '}
            <span className="text-emerald-700">{purpleTitle}</span>
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export const WhyChooseUsSection: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  const cardPositions: Record<string, { left: string; top: string }> = {
    'why-card-1': {
      left: '32%',
      top: '14%',
    },
    'why-card-5': {
      left: '68%',
      top: '14%',
    },
    'why-card-2': {
      left: '18%',
      top: '39%',
    },
    'why-card-6': {
      left: '82%',
      top: '39%',
    },
    'why-card-3': {
      left: '18%',
      top: '64%',
    },
    'why-card-7': {
      left: '82%',
      top: '64%',
    },
    'why-card-4': {
      left: '32%',
      top: '86%',
    },
    'why-card-8': {
      left: '68%',
      top: '86%',
    },
  };

  const features = [
    {
      id: 1,
      boxId: 'why-card-1',
      whiteTitle: '9+ Years',
      purpleTitle: 'Experience',
      description: 'Industry expertise across van branding, outdoor OOH, and print media.',
      icon: <Award className="w-5 h-5 sm:w-6 sm:h-6" />,
      align: 'left' as const,
    },
    {
      id: 2,
      boxId: 'why-card-2',
      whiteTitle: 'Tailored',
      purpleTitle: 'Strategy',
      description: 'Custom campaign planning and location selection for maximum brand reach.',
      icon: <Target className="w-5 h-5 sm:w-6 sm:h-6" />,
      align: 'left' as const,
    },
    {
      id: 3,
      boxId: 'why-card-3',
      whiteTitle: 'Quality',
      purpleTitle: 'Materials',
      description: 'Durable, vibrant vinyl and premium finishes built to stand out and last.',
      icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />,
      align: 'left' as const,
    },
    {
      id: 4,
      boxId: 'why-card-4',
      whiteTitle: 'Indoor & Outdoor',
      purpleTitle: 'Branding',
      description: 'Complete branding solutions for shops, vehicles, events, and public displays.',
      icon: <Store className="w-5 h-5 sm:w-6 sm:h-6" />,
      align: 'left' as const,
    },
    {
      id: 5,
      boxId: 'why-card-5',
      whiteTitle: 'More',
      purpleTitle: 'Visibility',
      description: 'Eye-catching vehicle wraps and high-impact outdoor displays.',
      icon: <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />,
      align: 'right' as const,
    },
    {
      id: 6,
      boxId: 'why-card-6',
      whiteTitle: 'Creative',
      purpleTitle: 'Design',
      description: 'Innovative visual concepts tailored to your brand and audience.',
      icon: <Palette className="w-5 h-5 sm:w-6 sm:h-6" />,
      align: 'right' as const,
    },
    {
      id: 7,
      boxId: 'why-card-7',
      whiteTitle: 'Reliable',
      purpleTitle: 'Service',
      description: 'Clear communication, responsible execution, and practical support every step of the way.',
      icon: <Handshake className="w-5 h-5 sm:w-6 sm:h-6" />,
      align: 'right' as const,
    },
    {
      id: 8,
      boxId: 'why-card-8',
      whiteTitle: 'Timely',
      purpleTitle: 'Execution',
      description: 'From design to printing and mounting — on-time delivery, every time.',
      icon: <Clock className="w-5 h-5 sm:w-6 sm:h-6" />,
      align: 'right' as const,
    },
  ];

  return (
    <EditableSection id="why-us" rgbColor="236, 253, 245" className="my-0 text-slate-900 font-['DM_Sans',sans-serif]">
      {/* Central Ambient Soft Emerald Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-200/60 blur-[160px] pointer-events-none rounded-full" />

      {/* Header Section Title Block */}
      <div className="text-center max-w-4xl mx-auto mb-16 relative z-10 space-y-4 px-4 sm:px-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-300 bg-white shadow-[0_0_20px_rgba(16,185,129,0.25)] backdrop-blur-md">
          <svg viewBox="0 0 450 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 shrink-0">
            <g>
              <path d="M 225,20 L 268,75 L 225,200 L 225,20 Z" fill="#059669" />
              <path d="M 225,20 L 315,115 L 242,192 L 225,20 Z" fill="#047857" />
              <path d="M 225,20 L 358,160 L 272,192 L 225,20 Z" fill="#10b981" />
              <path d="M 225,20 L 388,208 L 318,198 L 225,20 Z" fill="#059669" />
              <path d="M 225,20 L 418,245 L 362,205 L 225,20 Z" fill="#047857" />
              <path d="M 225,20 L 182,75 L 225,200 L 225,20 Z" fill="#059669" />
              <path d="M 225,20 L 135,115 L 208,192 L 225,20 Z" fill="#047857" />
              <path d="M 225,20 L 92,160 L 178,192 L 225,20 Z" fill="#10b981" />
              <path d="M 225,20 L 62,208 L 132,198 L 225,20 Z" fill="#059669" />
              <path d="M 225,20 L 32,245 L 88,205 L 225,20 Z" fill="#047857" />
            </g>
          </svg>
          <span className="text-emerald-900 text-xs font-black uppercase tracking-widest">
            THE MANAS ADVANTAGE
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 uppercase leading-none">
          WHY CHOOSE US <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 bg-clip-text text-transparent">!!</span>
        </h2>

        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 pt-1">
          Advertising That Goes{' '}
          <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-cyan-700 bg-clip-text text-transparent">
            Beyond Visibility
          </span>
        </h3>

        <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-3xl mx-auto pt-2">
          From creative planning and professional printing to final installation and campaign execution, we manage every stage with care and precision. Our goal is to create advertising that attracts attention, communicates clearly, and gives your brand a strong and memorable presence.
        </p>
      </div>

      {/* Desktop Layout Container */}
      <div className="hidden lg:block relative mx-auto w-full max-w-[1440px] min-h-[900px] overflow-visible z-10">

        {/* Concentric Orbital Rings */}
        <div
          className="absolute rounded-full border border-emerald-400/25 pointer-events-none z-0"
          style={{
            left: '50%',
            top: '50%',
            width: '440px',
            height: '440px',
            transform: 'translate(-50%, -50%)',
          }}
        />
        <div
          className="absolute rounded-full border border-emerald-400/15 pointer-events-none z-0"
          style={{
            left: '50%',
            top: '50%',
            width: '550px',
            height: '550px',
            transform: 'translate(-50%, -50%)',
          }}
        />
        <div
          className="absolute rounded-full border border-emerald-400/10 pointer-events-none z-0"
          style={{
            left: '50%',
            top: '50%',
            width: '660px',
            height: '660px',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Central Graphic */}
        <div
          className="absolute z-0"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <MovableBoxWrapper id="why-question-mark" label="Central Question Mark" className="w-fit">
            <CentralQuestionMarkGraphic />
          </MovableBoxWrapper>
        </div>

        {/* All 8 Cards Positioned Absolutely */}
        {features.map((feat) => {
          const pos = cardPositions[feat.boxId];
          return (
            <div
              key={feat.id}
              className="absolute z-30 w-[355px] min-h-[155px]"
              style={{
                left: pos.left,
                top: pos.top,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <MovableBoxWrapper
                id={feat.boxId}
                label={`${feat.whiteTitle} ${feat.purpleTitle}`}
                className="w-full"
              >
                <FeatureCard
                  icon={feat.icon}
                  whiteTitle={feat.whiteTitle}
                  purpleTitle={feat.purpleTitle}
                  description={feat.description}
                  align={feat.align}
                  isActive={activeFeature === feat.id}
                  onHover={() => setActiveFeature(feat.id)}
                  onLeave={() => setActiveFeature(null)}
                />
              </MovableBoxWrapper>
            </div>
          );
        })}
      </div>

      {/* Tablet Fallback Layout */}
      <div className="hidden sm:block lg:hidden px-6 space-y-8 max-w-3xl mx-auto relative z-10">
        <div className="flex justify-center py-4">
          <MovableBoxWrapper id="why-question-mark-tablet" label="Central Question Mark">
            <CentralQuestionMarkGraphic />
          </MovableBoxWrapper>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {features.map((feat) => (
            <MovableBoxWrapper
              key={feat.id}
              id={`${feat.boxId}-tablet`}
              label={`${feat.whiteTitle} ${feat.purpleTitle}`}
              className="w-full"
            >
              <FeatureCard
                icon={feat.icon}
                whiteTitle={feat.whiteTitle}
                purpleTitle={feat.purpleTitle}
                description={feat.description}
                align="left"
                isActive={activeFeature === feat.id}
                onHover={() => setActiveFeature(feat.id)}
                onLeave={() => setActiveFeature(null)}
              />
            </MovableBoxWrapper>
          ))}
        </div>
      </div>

      {/* Mobile Fallback Layout */}
      <div className="block sm:hidden px-4 space-y-6 max-w-[360px] mx-auto relative z-10">
        <div className="flex justify-center py-4">
          <MovableBoxWrapper id="why-question-mark-mobile" label="Central Question Mark">
            <CentralQuestionMarkGraphic />
          </MovableBoxWrapper>
        </div>
        <div className="flex flex-col space-y-4">
          {features.map((feat) => (
            <MovableBoxWrapper
              key={feat.id}
              id={`${feat.boxId}-mobile`}
              label={`${feat.whiteTitle} ${feat.purpleTitle}`}
              className="w-full"
            >
              <FeatureCard
                icon={feat.icon}
                whiteTitle={feat.whiteTitle}
                purpleTitle={feat.purpleTitle}
                description={feat.description}
                align="left"
                isActive={activeFeature === feat.id}
                onHover={() => setActiveFeature(feat.id)}
                onLeave={() => setActiveFeature(null)}
              />
            </MovableBoxWrapper>
          ))}
        </div>
      </div>

      {/* Horizontal Highlight Line Bar */}
      <div className="relative z-10 mt-16 pt-8 border-t border-emerald-200 max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-4 sm:gap-10 text-xs sm:text-sm font-semibold uppercase tracking-wider text-emerald-800">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-emerald-600" />
          <span>9+ YEARS OF EXPERIENCE</span>
        </div>

        <span className="text-emerald-400 font-bold">•</span>

        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>8 ADVERTISING SPECIALTIES</span>
        </div>

        <span className="text-emerald-400 font-bold">•</span>

        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>COMPLETE PROJECT EXECUTION</span>
        </div>
      </div>
    </EditableSection>
  );
};
