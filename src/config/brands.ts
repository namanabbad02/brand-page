/**
 * Maison Digital Showcase - Brand Configuration
 * 
 * Local, static configuration for both jewellery brands.
 * Purely frontend-driven, secure, and easily editable by developers.
 */

export interface BrandConfig {
  id: 'embellish' | 'shreeSilver';
  slug: string;
  name: string;
  subName: string;
  category: string;
  tagline: string;
  description: string;
  statement: string;
  monogram: string;
  logo: string;
  whatsapp: string;
  instagram: string;
  website: string | null;
  phoneDisplay: string;
  instagramHandle: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  cardBg: string;
  badgeBg: string;
  headingFont: string;
  bodyFont: string;
  shadowClass: string;
  qrShadowClass: string;
  theme: 'warm' | 'silver';
  ctaText: string;
  features: string[];
}

export type BrandKey = 'embellish' | 'shreeSilver';

export const BRANDS: Record<BrandKey, BrandConfig> = {
  embellish: {
    id: 'embellish',
    slug: 'embellish',
    name: 'EMBELLISH JEWELL',
    subName: 'Handcrafted Lifestyle Jewellery',
    category: 'LIFESTYLE JEWELLERY',
    tagline: 'Jewellery for every expression.',
    description: 'Discover natural stone bracelets, anti-tarnish jewellery, earrings, phone charms and everyday pieces designed to bring a little more personality to your style.',
    statement: 'Natural stone bracelets, anti-tarnish pieces & everyday accessories created for individual styling.',
    monogram: 'E',
    logo: '/embellish_jewell.jpg',
    whatsapp: 'https://wa.me/918618486616',
    instagram: 'https://www.instagram.com/embellish.jewell/',
    website: null,
    phoneDisplay: '+91 86184 86616',
    instagramHandle: '@embellish.jewell',
    accentColor: '#B99247',
    bgColor: '#FAF8F5',
    textColor: '#1C1C1C',
    cardBg: '#FFFFFF',
    badgeBg: '#F3EFE6',
    headingFont: 'font-embellish-heading',
    bodyFont: 'font-embellish-body',
    shadowClass: 'shadow-luxury-card',
    qrShadowClass: 'shadow-luxury-qr',
    theme: 'warm',
    ctaText: 'Discover Embellish →',
    features: ['Natural Stones', 'Anti-Tarnish', 'Everyday Pieces', 'Phone Charms']
  },

  shreeSilver: {
    id: 'shreeSilver',
    slug: 'shree-silver',
    name: 'SHREE SILVER',
    subName: '925 Sterling Silver',
    category: '925 SILVER JEWELLERY',
    tagline: 'Pure silver. Timelessly yours.',
    description: 'Explore genuine 925 silver jewellery, from elegant rings and earrings to necklaces, pendants and gemstone-set pieces crafted for lasting elegance.',
    statement: 'Pure 925 sterling silver, precious gemstone settings & timeless architectural elegance.',
    monogram: 'S',
    logo: '/shree_silver.jpg',
    whatsapp: 'https://wa.me/917899926321',
    instagram: 'https://www.instagram.com/shree__silver/',
    website: 'https://shree-silver.com/',
    phoneDisplay: '+91 78999 26321',
    instagramHandle: '@shree__silver',
    accentColor: '#475569',
    bgColor: '#F8FAFC',
    textColor: '#0F172A',
    cardBg: '#FFFFFF',
    badgeBg: '#F1F5F9',
    headingFont: 'font-shree-heading',
    bodyFont: 'font-shree-body',
    shadowClass: 'shadow-silver-card',
    qrShadowClass: 'shadow-silver-qr',
    theme: 'silver',
    ctaText: 'Discover Shree Silver →',
    features: ['925 Silver', 'Gemstones', 'Fine Jewellery', 'Rings & Necklaces']
  }
};
