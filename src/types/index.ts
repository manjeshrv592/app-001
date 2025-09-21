// Global TypeScript type definitions for KidsGrow website

export interface NavigationItem {
  name: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  category: ActivityCategory;
  ageRange: string;
  image: string;
  benefits: string[];
  featured?: boolean;
}

export type ActivityCategory = 
  | "sports"
  | "arts"
  | "music"
  | "academics"
  | "technology"
  | "outdoor";

export interface Testimonial {
  id: string;
  parentName: string;
  childName: string;
  childAge: number;
  activity: string;
  content: string;
  image?: string;
  rating: number;
}

export interface ContactForm {
  parentName: string;
  email: string;
  phone?: string;
  childName: string;
  childAge: number;
  interestedActivities: string[];
  message: string;
}

export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  primaryCTA: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
  backgroundImage?: string;
  features?: string[];
}

export interface SectionProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonVariant {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}
