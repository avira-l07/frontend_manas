import React, { useState, useEffect } from 'react';
import { BannerConfig, FluxoraConfig, KineticStudioConfig, ProgramSectionConfig, PropertyCardData } from './types';
import { HeaderNavbar } from './components/HeaderNavbar';
import { HeroSection } from './components/HeroSection';
import { WelcomeSection } from './components/WelcomeSection';
import { CardsGridSection } from './components/CardsGridSection';
import { FluxoraHero } from './components/FluxoraHero';
import { FluxoraHeader } from './components/FluxoraHeader';
import { KineticStudioSection } from './components/KineticStudioSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { OurWorkCarousel } from './components/OurWorkCarousel';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { SectionGlassTransition } from './components/SectionGlassTransition';
import { FreedomProgramSection } from './components/FreedomProgramSection';
import { MoveBoxesProvider } from './context/MoveBoxesContext';

const INITIAL_MANAS_CONFIG: FluxoraConfig = {
  logoText: 'Manas Advertising',
  navLinks: ['Home', 'About Us', 'Our Services', 'Why Choose Us', 'Our Work', 'Ongoing Campaigns', 'Contact Us'],
  ctaButtonText: 'Contact us',
  eyebrowText: 'Creative Advertising & Branding Since 2017',
  headlineLine1: 'Building Brands Through',
  headlineLine2: 'Creative Advertising',
  headlineLine3Prefix: 'For',
  headlineItalicWord: 'Growing Brands',
  subtitle:
    'Manas Advertising delivers creative advertising, printing, vehicle branding, promotional, and outdoor branding solutions that help businesses stand out and connect with the right audience.',
  getStartedBtnText: 'Consult With Us',
  socialProofCount: '9+ Years Experience',
  socialProofLabel: 'Trusted in MP',
  stat1Number: '500+',
  stat1Label: 'Successful Campaigns',
  stat2Number: '99%',
  stat2Label: 'Client Satisfaction',
  rightStatNumber: '100%',
  rightStatLabel: 'Visibility Impact',
  rightImpactTitle: 'Real Brand Growth',
  rightImpactDesc: 'Delivering results with targeted locations, premium printing materials, and complete execution.',
  bgImageUrl: '/hero-bg-studio-4k.png',
  partners: [],
};

const INITIAL_ECO_REAL_ESTATE_CONFIG: BannerConfig = {
  logoText: 'Poulls Eco',
  navLinks: ['Home', 'Find', 'Real Estate', 'Contact'],
  heroBadgeText: 'Eco Homes',
  heroTitle: 'Find Eco-Friendly Homes Easily',
  heroSubtitle: 'Featured place on stop to find your ideal residences for eco living home.',
  heroButtonText: 'Explore Homes',
  searchOption1: 'Option line of sale',
  searchOption2: 'Connected Homes',
  searchButtonText: 'Search',
  welcomeTitle: 'Welcome to Eco Living?',
  welcomeText:
    'Discover exceptional eco-friendly homes designed for sustainability, luxury, and modern living. We bring together energy-efficient architectures with eco-conscious materials.',
  welcomeButtonText: 'Explore',
  section3Title: 'Reasons to Choose Eco Homes',
  cards: [
    {
      id: '1',
      title: 'Well Eco-Friendly Homes',
      description:
        'Enjoy thoughtful amenities and eco-conscious architectural design for your ideal sustainable home.',
      buttonText: 'Learn More',
      imageAlt: 'Well Eco-Friendly House',
    },
    {
      id: '2',
      title: 'Sustainably Living Homes',
      description:
        'Pro-environmental living with lower carbon energy footprint and smart energy-saving features.',
      buttonText: 'Agent Cards',
      imageAlt: 'Sustainably Living House',
    },
    {
      id: '3',
      title: 'Comfortable Living',
      description:
        'Focusing on wellness, clean air quality, natural lighting, and long-term architectural durability.',
      buttonText: 'Agent Cards',
      imageAlt: 'Comfortable Living House',
    },
  ],
};

const INITIAL_TREOPPS_CONFIG: ProgramSectionConfig = {
  topHeadlinePrefix: 'The',
  topHeadlineHighlight1: 'Freedom',
  topHeadlineMid: 'to Grow',
  topHeadlineHighlight2: 'Income',
  topHeadlineSuffix: 'to Scale',
  topDescription: 'Build predictable digital channels and automated publishing workflows that drive enterprise reach.',
  topStats: [
    { value: '10x', label: 'Faster Execution' },
    { value: '99.9%', label: 'Uptime Reliability' },
    { value: '500+', label: 'Deployments' },
    { value: '24/7', label: 'Automated Operations' },
  ],
  programEyebrow: 'LEANNE SYSTEM',
  programTitleLine1: 'Three Pillars of',
  programTitleLine2: 'Modern Growth',
  pillars: [
    {
      number: '01',
      title: 'Audience Funnels',
      description: 'Precision targeting and customer journey mapping.',
      isHighlighted: false,
    },
    {
      number: '02',
      title: 'Content Engine',
      description: 'High-converting copy and automated publishing workflows.',
      isHighlighted: true,
    },
    {
      number: '03',
      title: 'Omnichannel Reach',
      description: 'Multi-platform distribution and real-time tracking.',
      isHighlighted: false,
    },
  ],
  aiCardTitle: 'LEANNE AI',
  aiCardHeadingHighlight: 'AI Assistant',
  aiCardHeadingRest: 'Engineered for Digital Creators',
  aiCardDescription: 'Generate high-converting landing pages, email sequences, and ad copy in seconds with AI.',
  aiButtonText: 'Try Leanne AI',
};

export default function App() {
  const [activeTemplate, setActiveTemplate] = useState<'manas-advertising' | 'eco-real-estate' | 'treopps'>(() => {
    try {
      const saved = sessionStorage.getItem('active-template');
      if (saved === 'manas-advertising' || saved === 'eco-real-estate' || saved === 'treopps') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'manas-advertising'; // Default template
  });

  const [manasConfig, setManasConfig] = useState<FluxoraConfig>(() => {
    try {
      const saved = sessionStorage.getItem('manas-advertising-config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.bgImageUrl || parsed.bgImageUrl.includes('unsplash') || parsed.bgImageUrl === '/hero-bg-studio.jpg') {
          parsed.bgImageUrl = '/hero-bg-studio-4k.png';
        }
        return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_MANAS_CONFIG;
  });

  const [ecoRealEstateConfig, setEcoRealEstateConfig] = useState<BannerConfig>(() => {
    try {
      const saved = sessionStorage.getItem('eco-real-estate-config');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_ECO_REAL_ESTATE_CONFIG;
  });

  const [treoppsConfig, setTreoppsConfig] = useState<ProgramSectionConfig>(() => {
    try {
      const saved = sessionStorage.getItem('treopps-config');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_TREOPPS_CONFIG;
  });

  const [isEditable, setIsEditable] = useState<boolean>(false);

  // Save active template and isolated configs to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem('active-template', activeTemplate);
    } catch {
      // ignore
    }
  }, [activeTemplate]);

  useEffect(() => {
    try {
      sessionStorage.setItem('manas-advertising-config', JSON.stringify(manasConfig));
    } catch {
      // ignore
    }
  }, [manasConfig]);

  useEffect(() => {
    try {
      sessionStorage.setItem('eco-real-estate-config', JSON.stringify(ecoRealEstateConfig));
    } catch {
      // ignore
    }
  }, [ecoRealEstateConfig]);

  useEffect(() => {
    try {
      sessionStorage.setItem('treopps-config', JSON.stringify(treoppsConfig));
    } catch {
      // ignore
    }
  }, [treoppsConfig]);

  const handleManasTextChange = (field: string, value: string) => {
    setManasConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEcoTextChange = (field: string, value: string) => {
    setEcoRealEstateConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEcoCardTextChange = (cardId: string, field: keyof PropertyCardData, value: string) => {
    setEcoRealEstateConfig((prev) => ({
      ...prev,
      cards: prev.cards.map((card) => (card.id === cardId ? { ...card, [field]: value } : card)),
    }));
  };

  const handleTreoppsTextChange = (field: string, value: string) => {
    setTreoppsConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Reset ONLY the active template's session storage & state
  const handleResetActiveTemplate = () => {
    if (activeTemplate === 'manas-advertising') {
      setManasConfig(INITIAL_MANAS_CONFIG);
      try {
        sessionStorage.removeItem('manas-advertising-config');
      } catch {
        // ignore
      }
    } else if (activeTemplate === 'eco-real-estate') {
      setEcoRealEstateConfig(INITIAL_ECO_REAL_ESTATE_CONFIG);
      try {
        sessionStorage.removeItem('eco-real-estate-config');
      } catch {
        // ignore
      }
    } else if (activeTemplate === 'treopps') {
      setTreoppsConfig(INITIAL_TREOPPS_CONFIG);
      try {
        sessionStorage.removeItem('treopps-config');
      } catch {
        // ignore
      }
    }
  };

  return (
    <MoveBoxesProvider>
      <div className="min-h-screen bg-white text-slate-900 font-['DM_Sans',sans-serif] selection:bg-blue-600 selection:text-white flex flex-col justify-between">
        
        {/* Main Canvas Area */}
        <main className="flex-1 w-full">
          
          {activeTemplate === 'manas-advertising' && (
            /* Official Production Template: Manas Advertising Seamless Connected System */
            <div className="py-0 my-0 space-y-0 relative w-full">
              <FluxoraHero
                config={manasConfig}
                isEditable={isEditable}
                onTextChange={handleManasTextChange}
              />

              <KineticStudioSection />

              <WhyChooseUsSection />

              <OurWorkCarousel />

              <ContactsSection />

              <Footer />
            </div>
          )}

          {activeTemplate === 'eco-real-estate' && (
            /* Alternative Template 1: Eco Real Estate */
            <div className="space-y-6">
              <HeaderNavbar
                logoText={ecoRealEstateConfig.logoText}
                navLinks={ecoRealEstateConfig.navLinks}
                isEditable={isEditable}
                onTextChange={handleEcoTextChange}
              />

              <HeroSection
                heroBadgeText={ecoRealEstateConfig.heroBadgeText}
                heroTitle={ecoRealEstateConfig.heroTitle}
                heroSubtitle={ecoRealEstateConfig.heroSubtitle}
                heroButtonText={ecoRealEstateConfig.heroButtonText}
                searchOption1={ecoRealEstateConfig.searchOption1}
                searchOption2={ecoRealEstateConfig.searchOption2}
                searchButtonText={ecoRealEstateConfig.searchButtonText}
                isEditable={isEditable}
                onTextChange={handleEcoTextChange}
              />

              <WelcomeSection
                welcomeTitle={ecoRealEstateConfig.welcomeTitle}
                welcomeText={ecoRealEstateConfig.welcomeText}
                welcomeButtonText={ecoRealEstateConfig.welcomeButtonText}
                isEditable={isEditable}
                onTextChange={handleEcoTextChange}
              />

              <CardsGridSection
                sectionTitle={ecoRealEstateConfig.section3Title}
                cards={ecoRealEstateConfig.cards}
                isEditable={isEditable}
                onTextChange={handleEcoTextChange}
                onCardTextChange={handleEcoCardTextChange}
              />
            </div>
          )}

          {activeTemplate === 'treopps' && (
            /* Alternative Template 2: Treopps */
            <div className="space-y-6">
              <HeaderNavbar
                logoText="Treopps System"
                navLinks={['Home', 'Pillars', 'Leanne AI', 'Contact']}
                isEditable={isEditable}
              />

              <FreedomProgramSection
                config={treoppsConfig}
                isEditable={isEditable}
                onTextChange={handleTreoppsTextChange}
              />
            </div>
          )}

        </main>

      </div>
    </MoveBoxesProvider>
  );
}
