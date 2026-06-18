export interface CareerItem {
  id: string;
  role: string;
  period: string;
  organization: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  major: string;
  degree?: string;
  period?: string;
}

export interface CertificateItem {
  name: string;
  issuer?: string;
  date?: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  subtitle: string;
  bulletTitle1: string;
  bulletDesc1: string;
  bulletTitle2: string;
  bulletDesc2: string;
  bulletTitle3: string;
  bulletDesc3: string;
  svgType: "spiral" | "burst" | "bento";
  linkText: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  description: string;
  imageTheme: "orange-bubbles" | "blue-circles" | "blue-waves" | "teal-windmills" | "green-shirts";
  backgroundGradient: string;
  achievements: string[];
  challenge: string;
  solution: string;
  result: string;
  cushionBefore?: string; // Showcase of communication cushion tone examples
  cushionAfter?: string;
}

export interface InsightItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  content: string;
  readTime: string;
  date: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  relationship: string;
}

export interface ContactInfo {
  name: string;
  title: string;
  roleDescription: string;
  email: string;
  organization: string;
  available: string;
  location: string;
}
