export interface PropertyCardData {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  imageAlt: string;
}

export interface BannerConfig {
  logoText: string;
  navLinks: string[];
  heroBadgeText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  searchOption1: string;
  searchOption2: string;
  searchButtonText: string;
  welcomeTitle: string;
  welcomeText: string;
  welcomeButtonText: string;
  section3Title: string;
  cards: PropertyCardData[];
}

export interface FluxoraConfig {
  logoText: string;
  navLinks: string[];
  ctaButtonText: string;
  eyebrowText: string;
  headlineLine1: string;
  headlineLine2: string;
  headlineLine3Prefix: string;
  headlineItalicWord: string;
  subtitle: string;
  getStartedBtnText: string;
  socialProofCount: string;
  socialProofLabel: string;
  stat1Number: string;
  stat1Label: string;
  stat2Number: string;
  stat2Label: string;
  rightStatNumber: string;
  rightStatLabel: string;
  rightImpactTitle: string;
  rightImpactDesc: string;
  bgImageUrl?: string;
  partners: { name: string; iconType: string }[];
}

export interface KineticCardData {
  id: string;
  tag: string;
  title: string;
  description: string;
  variant: 'dark' | 'glow-orange' | 'glow-red' | 'light';
}

export interface KineticStudioConfig {
  eyebrowText: string;
  studioName: string;
  agencyDesc: string;
  subParagraph: string;
  cards: KineticCardData[];
}

export interface PillarCard {
  number: string;
  title: string;
  description: string;
  isHighlighted?: boolean;
}

export interface ProgramSectionConfig {
  topHeadlinePrefix: string;
  topHeadlineHighlight1: string;
  topHeadlineMid: string;
  topHeadlineHighlight2: string;
  topHeadlineSuffix: string;
  topDescription: string;
  topStats: { value: string; label: string }[];
  programEyebrow: string;
  programTitleLine1: string;
  programTitleLine2: string;
  pillars: PillarCard[];
  aiCardTitle: string;
  aiCardHeadingHighlight: string;
  aiCardHeadingRest: string;
  aiCardDescription: string;
  aiButtonText: string;
}
