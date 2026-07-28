import React from 'react';
import { Sparkles, Calendar } from 'lucide-react';

export interface CampaignData {
  id: string;
  title: string;
  category: string;
  location?: string;
  imageUrl?: string;
  description: string;
}

interface OngoingCampaignsSectionProps {
  campaigns?: CampaignData[];
}

export const OngoingCampaignsSection: React.FC<OngoingCampaignsSectionProps> = ({ campaigns = [] }) => {
  return (
    <section
      id="campaigns"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 text-white bg-black font-['DM_Sans',sans-serif]"
    >
      {/* Section Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-950/40 backdrop-blur-md">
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
          <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
            Current Activations
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Ongoing Advertising Campaigns
        </h2>

        <p className="text-white/70 text-base sm:text-lg leading-relaxed font-normal">
          Explore advertising and promotional campaigns currently being executed by Manas Advertising across vehicle branding, retail promotion, outdoor displays, and local market activation.
        </p>
      </div>

      {/* Campaigns Grid or Clean Professional Empty State */}
      {campaigns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((camp) => (
            <div
              key={camp.id}
              className="bg-neutral-950 border border-white/15 rounded-3xl p-6 hover:border-purple-500/50 transition-all shadow-xl space-y-4"
            >
              {camp.imageUrl && (
                <div className="w-full h-48 rounded-2xl overflow-hidden bg-black/40">
                  <img
                    src={camp.imageUrl}
                    alt={camp.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="space-y-2">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                  {camp.category}
                </span>
                <h3 className="font-bold text-lg text-white">{camp.title}</h3>
                {camp.location && (
                  <p className="text-xs text-white/50">{camp.location}</p>
                )}
                <p className="text-xs text-white/70 leading-relaxed">{camp.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-xl mx-auto rounded-3xl bg-neutral-950/80 border border-white/15 p-10 text-center space-y-4 backdrop-blur-xl shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-purple-950/60 border border-purple-500/40 flex items-center justify-center mx-auto text-purple-400">
            <Calendar className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white">Campaign updates will be added soon.</h3>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-md mx-auto">
            We regularly update our showcase with live photographs and details of active outdoor and vehicle branding campaigns across Madhya Pradesh.
          </p>
        </div>
      )}
    </section>
  );
};
