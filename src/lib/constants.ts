// App-wide constants for KidsGrow website

export const SITE_CONFIG = {
  name: "KidsGrow",
  title: "KidsGrow - Nurturing Young Talents",
  description: "Helping children discover their passion and grow through sports and extracurricular activities",
  url: "https://kidsgrow.com", // Update with actual domain
  ogImage: "/og-image.jpg",
  keywords: [
    "children sports",
    "extracurricular activities",
    "kids development",
    "youth sports",
    "child growth",
    "passion discovery"
  ]
} as const;

export const NAVIGATION_ITEMS = [
  { name: "Home", href: "/" },
  { name: "Activities", href: "/activities" },
  { name: "About", href: "/about" },
  { name: "Success Stories", href: "/testimonials" },
  { name: "Contact", href: "/contact" }
] as const;

export const BREAKPOINTS = {
  mobile: "320px",
  tablet: "768px",
  desktop: "1024px",
  largeDesktop: "1440px"
} as const;

export const ANIMATION_DURATION = {
  fast: "0.2s",
  normal: "0.3s",
  slow: "0.5s"
} as const;

export const CONTACT_INFO = {
  email: "hello@kidsgrow.com",
  phone: "+1 (555) 123-4567",
  address: "123 Growth Street, Development City, DC 12345"
} as const;
