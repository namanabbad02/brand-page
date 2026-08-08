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
  subName?: string;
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
}

export type BrandKey = 'embellish' | 'shreeSilver';

export const BRANDS: Record<BrandKey, BrandConfig> = {
  embellish: {
    id: 'embellish',
    slug: 'embellish',
    name: 'EMBELLISH JEWELL',
    subName: 'Handcrafted Fine Jewellery',
    tagline: 'Jewellery that celebrates individuality.',
    description: 'Discover handcrafted jewellery, natural stones and timeless pieces designed to become part of your story.',
    statement: 'Handcrafted fine jewellery, bespoke gemstone art & timeless heirloom pieces.',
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
    ctaText: 'Discover Embellish'
  },

  shreeSilver: {
    id: 'shreeSilver',
    slug: 'shree-silver',
    name: 'SHREE SILVER',
    subName: '925 Sterling Silver',
    tagline: 'Timeless silver. Modern expression.',
    description: 'Discover a refined collection of silver jewellery created for everyday elegance and effortless style.',
    statement: '925 Sterling silver collections, contemporary minimalism & architectural lines.',
    monogram: 'S',
    logo: '/shree_silver.jpg',
    whatsapp: 'https://wa.me/917899926321',
    instagram: 'https://www.instagram.com/shree__silver/',
    website: 'https://shree-silver.com/',
    phoneDisplay: '+91 86184 86616',
    instagramHandle: '@shreesilver.official',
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
    ctaText: 'Discover Shree Silver'
  }
};
