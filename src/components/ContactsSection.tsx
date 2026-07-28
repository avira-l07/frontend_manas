import React, { useState } from 'react';
import { Sparkles, MapPin, Phone, Mail, Clock, Send, ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { EditableSection } from './EditableSection';

const ADDRESS_STRING = '1st Floor, Nanaksar Kota Stone, In Front of ICICI Bank, AB Road, Dewas Naka, Indore, Madhya Pradesh';
const ENCODED_DIRECTIONS_URL = `https://maps.google.com/?q=${encodeURIComponent(ADDRESS_STRING)}`;

export const ContactsSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    companyName: '',
    serviceRequired: 'Van Advertising',
    projectDetails: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverFeedback, setServerFeedback] = useState<{ type: 'success' | 'error'; message: string; id?: string } | null>(null);

  const validateClientSide = () => {
    const errs: Record<string, string> = {};

    const name = formData.fullName.trim();
    if (!name) {
      errs.fullName = 'Full Name is required';
    } else if (name.length < 2 || name.length > 80) {
      errs.fullName = 'Full Name must be between 2 and 80 characters';
    }

    const phone = formData.phone.trim();
    const phoneRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]{7,15}$/;
    if (!phone) {
      errs.phone = 'Phone Number is required';
    } else if (!phoneRegex.test(phone)) {
      errs.phone = 'Please enter a valid phone number (e.g. +91 98272 06185)';
    }

    const email = formData.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      errs.email = 'Email Address is required';
    } else if (!emailRegex.test(email)) {
      errs.email = 'Please enter a valid email address';
    }

    const details = formData.projectDetails.trim();
    if (!details) {
      errs.projectDetails = 'Project details are required';
    } else if (details.length < 10) {
      errs.projectDetails = 'Please provide at least 10 characters of project details';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerFeedback(null);

    if (!validateClientSide()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setServerFeedback({
          type: 'success',
          message: 'Thank you! Your enquiry has been received successfully. Our team will contact you shortly.',
          id: result.enquiryId,
        });

        setFormData({
          fullName: '',
          phone: '',
          email: '',
          companyName: '',
          serviceRequired: 'Van Advertising',
          projectDetails: '',
        });
        setErrors({});
      } else {
        setServerFeedback({
          type: 'error',
          message: result.message || 'Failed to submit enquiry. Please try again or call us directly.',
        });
      }
    } catch (err) {
      console.error('Network Error during Enquiry submission:', err);
      setServerFeedback({
        type: 'error',
        message: 'Network connection issue. Please check your internet connection or call +91 98272 06185.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <EditableSection id="contact" rgbColor="239, 246, 255" className="my-0 text-slate-900 font-['DM_Sans',sans-serif]">
      
      {/* Background Soft Sky Blue Ambient Glow Accents */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-sky-200/50 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[350px] bg-blue-200/60 blur-[110px] pointer-events-none rounded-full" />

      {/* Top Header */}
      <div className="text-center space-y-3 mb-16 relative z-10">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-sky-400/80 bg-white shadow-[0_0_20px_rgba(56,189,248,0.35)] backdrop-blur-md transition-shadow hover:shadow-[0_0_25px_rgba(56,189,248,0.5)]">
          <svg viewBox="0 0 450 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0 drop-shadow-[0_0_6px_rgba(56,189,248,0.8)]">
            <g>
              <path d="M 225,20 L 268,75 L 225,200 L 225,20 Z" fill="#0284c7" />
              <path d="M 225,20 L 315,115 L 242,192 L 225,20 Z" fill="#0369a1" />
              <path d="M 225,20 L 358,160 L 272,192 L 225,20 Z" fill="#38bdf8" />
              <path d="M 225,20 L 388,208 L 318,198 L 225,20 Z" fill="#0284c7" />
              <path d="M 225,20 L 418,245 L 362,205 L 225,20 Z" fill="#0369a1" />
              <path d="M 225,20 L 182,75 L 225,200 L 225,20 Z" fill="#0284c7" />
              <path d="M 225,20 L 135,115 L 208,192 L 225,20 Z" fill="#0369a1" />
              <path d="M 225,20 L 92,160 L 178,192 L 225,20 Z" fill="#38bdf8" />
              <path d="M 225,20 L 62,208 L 132,198 L 225,20 Z" fill="#0284c7" />
              <path d="M 225,20 L 32,245 L 88,205 L 225,20 Z" fill="#0369a1" />
            </g>
          </svg>
          <span className="text-xs font-black uppercase tracking-widest text-slate-900">
            Let’s Showcase Your Brand
          </span>
        </div>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
          Let’s Start Working Together
        </h2>
        <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
          Whether you need vehicle advertising, shop branding, promotional printing, outdoor displays, or customized marketing materials, our team is ready to turn your ideas into impactful advertising.
        </p>
      </div>

      {/* Main Grid: Left Inquiry Form & Right Map / Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-16 relative z-10">

        {/* Left Column: Direct Quote / Enquiry Form (WHITE BOX THEME PRESERVED) */}
        <div className="lg:col-span-6 bg-white border border-sky-200/80 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-xl text-slate-900">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">Request a Free Campaign Quote</h3>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            Fill out your details below and our advertising specialists will contact you with custom pricing and recommendations.
          </p>

          {/* Feedback live region */}
          {serverFeedback && (
            <div
              aria-live="polite"
              className={`p-4 rounded-2xl mb-6 text-sm flex items-start gap-3 border ${serverFeedback.type === 'success'
                  ? 'bg-sky-50 border-sky-300 text-sky-900'
                  : 'bg-red-50 border-red-300 text-red-900'
                }`}
            >
              {serverFeedback.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-bold">{serverFeedback.message}</p>
                {serverFeedback.id && (
                  <p className="text-xs text-sky-700 mt-1">Reference ID: {serverFeedback.id}</p>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* 1. Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-xs font-bold text-sky-900 uppercase tracking-wider mb-1.5">
                Full Name <span className="text-sky-600">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                required
                placeholder="e.g. Rajesh Sharma"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className={`w-full bg-slate-50 border ${errors.fullName ? 'border-red-500' : 'border-sky-200'
                  } rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors`}
              />
              {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
            </div>

            {/* 2 & 3. Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-xs font-bold text-sky-900 uppercase tracking-wider mb-1.5">
                  Phone Number <span className="text-sky-600">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+91 98272 06185"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full bg-slate-50 border ${errors.phone ? 'border-red-500' : 'border-sky-200'
                    } rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors`}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold text-sky-900 uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-sky-600">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="enquiry@manasadvertising.in"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full bg-slate-50 border ${errors.email ? 'border-red-500' : 'border-sky-200'
                    } rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors`}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* 4. Business or Company Name (Optional) */}
            <div>
              <label htmlFor="companyName" className="block text-xs font-bold text-sky-900 uppercase tracking-wider mb-1.5">
                Business or Company Name <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                id="companyName"
                type="text"
                placeholder="e.g. Sharma Enterprises"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full bg-slate-50 border border-sky-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
              />
            </div>

            {/* 5. Service Required */}
            <div>
              <label htmlFor="serviceRequired" className="block text-xs font-bold text-sky-900 uppercase tracking-wider mb-1.5">
                Service Required <span className="text-sky-600">*</span>
              </label>
              <select
                id="serviceRequired"
                value={formData.serviceRequired}
                onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                className="w-full bg-slate-50 border border-sky-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
              >
                <option value="Van Advertising" className="bg-white text-slate-900">Van Advertising</option>
                <option value="Flex & Vinyl Printing" className="bg-white text-slate-900">Flex &amp; Vinyl Printing</option>
                <option value="In-Shop Branding" className="bg-white text-slate-900">In-Shop Branding</option>
                <option value="Print Media" className="bg-white text-slate-900">Print Media</option>
                <option value="Promotional Umbrellas and Canopies" className="bg-white text-slate-900">Promotional Umbrellas and Canopies</option>
                <option value="Promotional Kiosks and Stalls" className="bg-white text-slate-900">Promotional Kiosks and Stalls</option>
                <option value="Billboard and Outdoor Advertising" className="bg-white text-slate-900">Billboard and Outdoor Advertising</option>
                <option value="Corporate Gifting" className="bg-white text-slate-900">Corporate Gifting</option>
                <option value="Other" className="bg-white text-slate-900">Other</option>
              </select>
            </div>

            {/* 6. Project Details */}
            <div>
              <label htmlFor="projectDetails" className="block text-xs font-bold text-sky-900 uppercase tracking-wider mb-1.5">
                Project Details <span className="text-sky-600">*</span>
              </label>
              <textarea
                id="projectDetails"
                rows={3}
                required
                placeholder="Describe your advertising requirement, location preferences, quantity, or timeline..."
                value={formData.projectDetails}
                onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                className={`w-full bg-slate-50 border ${errors.projectDetails ? 'border-red-500' : 'border-sky-200'
                  } rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors resize-none`}
              />
              {errors.projectDetails && <p className="text-xs text-red-500 mt-1">{errors.projectDetails}</p>}
            </div>

            {/* 7. Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:from-sky-500 hover:to-blue-600 transition-all shadow-md shadow-sky-500/20 hover:shadow-lg active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Enquiry...</span>
                </>
              ) : (
                <>
                  <span>Submit Enquiry</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: Google Map & Location Marker (WHITE BOX THEME PRESERVED) */}
        <div className="lg:col-span-6 space-y-6">

          {/* Map Heading above map */}
          <div className="bg-white border border-sky-200 p-4 rounded-2xl flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-sky-600 animate-pulse" />
              <h4 className="font-bold text-sm text-slate-900">Manas Advertising — Dewas Naka, Indore</h4>
            </div>
            <a
              href={ENCODED_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-sky-700 hover:text-sky-900 font-semibold inline-flex items-center gap-1"
            >
              <span>Get Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="relative w-full h-[360px] sm:h-[400px] rounded-3xl border border-sky-200 overflow-hidden shadow-xl bg-slate-100">
            {/* Light Map Vector Overlay */}
            <div className="absolute inset-0 bg-sky-50/90">
              <svg className="w-full h-full opacity-60" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="indoreMapGridLight" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#bae6fd" strokeWidth="0.8" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#indoreMapGridLight)" />

                {/* AB Road & Dewas Naka Highway Paths */}
                <path d="M -50 180 L 800 180" stroke="#0284c7" strokeWidth="12" opacity="0.3" />
                <path d="M -50 180 L 800 180" stroke="#0369a1" strokeWidth="3" opacity="0.8" />

                <path d="M 280 -50 L 280 500" stroke="#38bdf8" strokeWidth="8" opacity="0.4" />
                <path d="M 280 -50 L 280 500" stroke="#0284c7" strokeWidth="2" opacity="0.7" />

                <path d="M -50 320 C 150 320, 300 220, 700 380" stroke="#94a3b8" strokeWidth="4" opacity="0.5" />

                {/* Map Landmarks */}
                <text x="300" y="150" fill="#0369a1" fontSize="14" fontWeight="bold">Dewas Naka Square</text>
                <text x="80" y="160" fill="#475569" fontSize="12">AB Road Highway</text>
                <text x="300" y="220" fill="#475569" fontSize="12">In Front of ICICI Bank</text>
                <text x="300" y="240" fill="#0f172a" fontSize="13" fontWeight="bold">Nanaksar Kota Stone</text>
              </svg>
            </div>

            {/* Center Map Pin Location Marker */}
            <div className="absolute top-[45%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-20">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-14 h-14 bg-sky-400/40 rounded-full animate-ping" />
                <div className="absolute w-10 h-10 bg-sky-500/50 rounded-full blur-sm" />
                <div className="relative w-12 h-12 rounded-full bg-gradient-to-tr from-sky-600 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-500/50 border-2 border-white">
                  <MapPin className="w-6 h-6 text-white fill-white" />
                </div>
              </div>
              <div className="mt-2 bg-white/95 border border-sky-300 px-4 py-1.5 rounded-full backdrop-blur-md shadow-lg flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-sky-600 animate-pulse" />
                <span className="text-xs font-bold text-slate-900 tracking-wide">Manas Advertising — Dewas Naka, Indore</span>
              </div>
            </div>

            {/* Direct Directions Button Link */}
            <div className="absolute bottom-4 right-4 z-20">
              <a
                href={ENCODED_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl backdrop-blur-md transition-colors shadow-md"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Direct Call / Email Action Cards (WHITE BOX THEME PRESERVED) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="tel:+919827206185"
              className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-sky-200 hover:border-sky-400 hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-100/90 border border-sky-200 flex items-center justify-center text-sky-800 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">Call Primary</span>
                <span className="text-sm font-bold text-slate-900">+91 98272 06185</span>
              </div>
            </a>

            <a
              href="tel:+917470562475"
              className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-sky-200 hover:border-sky-400 hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-100/90 border border-sky-200 flex items-center justify-center text-sky-800 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">Call Secondary</span>
                <span className="text-sm font-bold text-slate-900">+91 74705 62475</span>
              </div>
            </a>
          </div>

        </div>

      </div>
    </EditableSection>
  );
};
