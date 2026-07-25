export interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface TrackingConfig {
  whatsappNumber: string; // E.g., '5511999999999' or '5511987654321'
  defaultMessage: string;
  gtmId: string;
  googleAdsId: string;
  googleAdsLabel: string;
  ga4Id: string;
  metaPixelId: string;
}

export interface ProblemCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  badge: string;
  ctaText: string;
  prefilledMsg: string;
}

export interface ServiceDetail {
  title: string;
  description: string;
  situations: string[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  shortDesc: string;
  details: ServiceDetail[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'pensao' | 'guarda' | 'geral';
}
