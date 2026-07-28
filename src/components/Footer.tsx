import React from 'react';
import { MapPin, Phone, Mail, Sparkles, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#0B1120] border-t border-[#38BDF8]/20 text-[#F8FAFC] font-['DM_Sans',sans-serif]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16">
        
        {/* Main Grid: 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#38BDF8]/15">
          
          {/* Col 1: Brand & Description (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center">
                <svg
                  viewBox="0 0 450 260"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-9 w-auto drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                >
                  <g>
                    <path d="M 225,20 L 268,75 L 225,200 L 225,20 Z" fill="#38BDF8" />
                    <path d="M 225,20 L 315,115 L 242,192 L 225,20 Z" fill="#0284C7" />
                    <path d="M 225,20 L 358,160 L 272,192 L 225,20 Z" fill="#60A5FA" />
                    <path d="M 225,20 L 388,208 L 318,198 L 225,20 Z" fill="#38BDF8" />
                    <path d="M 225,20 L 418,245 L 362,205 L 225,20 Z" fill="#0284C7" />
                    <path d="M 225,20 L 182,75 L 225,200 L 225,20 Z" fill="#38BDF8" />
                    <path d="M 225,20 L 135,115 L 208,192 L 225,20 Z" fill="#0284C7" />
                    <path d="M 225,20 L 92,160 L 178,192 L 225,20 Z" fill="#60A5FA" />
                    <path d="M 225,20 L 62,208 L 132,198 L 225,20 Z" fill="#38BDF8" />
                    <path d="M 225,20 L 32,245 L 88,205 L 225,20 Z" fill="#0284C7" />
                  </g>
                </svg>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-[#F8FAFC]">
                Manas Advertising
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm font-normal">
              Manas Advertising provides professional vehicle branding, printing, outdoor advertising, shop branding, promotional displays, and customized marketing solutions.
            </p>

            <div className="pt-2">
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 bg-[#0284C7]/20 hover:bg-[#0284C7]/40 border border-[#38BDF8]/40 text-[#F8FAFC] font-semibold text-xs px-4 py-2.5 rounded-full transition-all"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8]" />
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-medium">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-[#38BDF8] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-[#38BDF8] transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('why-us')} className="hover:text-[#38BDF8] transition-colors">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('our-work')} className="hover:text-[#38BDF8] transition-colors">
                  Our Work
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-[#38BDF8] transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Advertising Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Our Specialties
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-medium">
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#38BDF8] transition-colors">
                  Van Advertising
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#38BDF8] transition-colors">
                  Flex &amp; Vinyl Printing
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#38BDF8] transition-colors">
                  In-Shop Branding
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#38BDF8] transition-colors">
                  Print Media
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#38BDF8] transition-colors">
                  Outdoor Advertising
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#38BDF8] transition-colors">
                  Promotional Kiosks
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-[#38BDF8] transition-colors">
                  Corporate Gifting
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Details (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Contact Info
            </h4>

            <div className="space-y-3 text-xs text-slate-300 font-normal">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>1st Floor, Nanaksar Kota Stone, In Front of ICICI Bank, AB Road, Dewas Naka, Indore, MP</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919827206185" className="hover:text-[#38BDF8] font-bold text-[#F8FAFC]">+91 98272 06185</a>
                  <a href="tel:+917470562475" className="hover:text-[#38BDF8] font-bold text-[#F8FAFC]">+91 74705 62475</a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a href="mailto:enquiry@manasadvertising.in" className="hover:text-[#38BDF8] break-all font-medium text-[#F8FAFC]">
                  enquiry@manasadvertising.in
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>&copy; {new Date().getFullYear()} Manas Advertising. All Rights Reserved.</p>
          <p>Indore, Madhya Pradesh &bull; Creative Outdoor &amp; Print Agency</p>
        </div>

      </div>
    </footer>
  );
};
