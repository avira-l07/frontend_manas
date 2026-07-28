import React from 'react';
import { Truck, Printer, Store, FileText, Umbrella, Megaphone, Tv, Gift, Sparkles } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'van-advertising',
    title: 'Van Advertising',
    description:
      'Transform commercial vehicles into moving advertisements that promote your brand across busy streets and local markets.',
    icon: <Truck className="w-6 h-6 text-purple-400" />,
  },
  {
    id: 'flex-vinyl-printing',
    title: 'Flex & Vinyl Printing',
    description:
      'High-quality flex and vinyl printing for banners, shop displays, promotional campaigns, events, and outdoor advertising.',
    icon: <Printer className="w-6 h-6 text-purple-400" />,
  },
  {
    id: 'in-shop-branding',
    title: 'In-Shop Branding',
    description:
      'Create an attractive and consistent retail environment using branded walls, counters, product displays, signboards, and promotional graphics.',
    icon: <Store className="w-6 h-6 text-purple-400" />,
  },
  {
    id: 'print-media',
    title: 'Print Media',
    description:
      'Professional printing of visiting cards, brochures, flyers, posters, catalogues, envelopes, and other business materials.',
    icon: <FileText className="w-6 h-6 text-purple-400" />,
  },
  {
    id: 'promotional-umbrellas-canopies',
    title: 'Promotional Umbrellas and Canopies',
    description:
      'Customized umbrellas, tents, and outdoor canopies for product promotions, events, stalls, and roadside campaigns.',
    icon: <Umbrella className="w-6 h-6 text-purple-400" />,
  },
  {
    id: 'promotional-kiosks-stalls',
    title: 'Promotional Kiosks and Stalls',
    description:
      'Custom-designed kiosks and promotional booths for exhibitions, product launches, retail campaigns, and customer engagement activities.',
    icon: <Megaphone className="w-6 h-6 text-purple-400" />,
  },
  {
    id: 'billboard-outdoor',
    title: 'Billboard and Outdoor Advertising',
    description:
      'Large-format advertising solutions designed to deliver strong visibility in high-traffic locations.',
    icon: <Tv className="w-6 h-6 text-purple-400" />,
  },
  {
    id: 'corporate-gifting',
    title: 'Corporate Gifting',
    description:
      'Customized promotional products and branded gifts that help businesses strengthen customer and employee relationships.',
    icon: <Gift className="w-6 h-6 text-purple-400" />,
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 text-white bg-black font-['DM_Sans',sans-serif]"
    >
      {/* Section Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/40 bg-purple-950/40 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
            Our Advertising Specialties
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Complete Outdoor &amp; Print Advertising Solutions
        </h2>

        <p className="text-white/70 text-base sm:text-lg leading-relaxed font-normal">
          Complete indoor, outdoor, printing, vehicle branding, and promotional solutions created to give your business a strong and consistent identity.
        </p>
      </div>

      {/* 8 Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES_LIST.map((service) => (
          <div
            key={service.id}
            tabIndex={0}
            className="group relative rounded-3xl p-6 bg-neutral-950/90 border border-white/15 hover:border-purple-500/60 hover:bg-purple-950/20 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer shadow-xl hover:-translate-y-1"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-950/60 border border-purple-500/40 flex items-center justify-center group-hover:scale-110 group-hover:border-purple-400 transition-all shadow-md shadow-purple-950/50">
                {service.icon}
              </div>

              <h3 className="font-bold text-xl text-white tracking-tight group-hover:text-purple-300 transition-colors">
                {service.title}
              </h3>

              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-normal">
                {service.description}
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between text-xs font-semibold text-purple-400 group-hover:text-purple-300">
              <span>Learn More</span>
              <span className="text-lg leading-none transition-transform group-hover:translate-x-1">&rarr;</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
