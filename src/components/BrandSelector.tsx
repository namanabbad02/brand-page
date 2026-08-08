import React from 'react';
import { motion } from 'framer-motion';
import { BRANDS } from '../config/brands';
import { BrandArtwork } from './BrandArtwork';
import { ArrowRight, Sparkles } from 'lucide-react';

interface BrandSelectorProps {
  onSelectBrand: (brandId: 'embellish' | 'shreeSilver') => void;
}

export const BrandSelector: React.FC<BrandSelectorProps> = ({ onSelectBrand }) => {
  const embellish = BRANDS.embellish;
  const shreeSilver = BRANDS.shreeSilver;

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#1C1C1C] flex flex-col justify-between selection:bg-[#B99247] selection:text-white">
      {/* Minimal Top Header */}
      <header className="py-6 px-6 border-b border-[#1C1C1C]/5 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B99247] animate-pulse" />
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#1C1C1C]/60">
            Maison Digital Showcase
          </span>
        </div>
        <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#1C1C1C]/40 hidden sm:inline">
          Exhibition Edition
        </span>
      </header>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 px-6 text-center max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.3em] uppercase text-[#B99247] px-3 py-1 bg-[#F3EFE6] rounded-full border border-[#B99247]/20">
            <Sparkles className="w-3 h-3" />
            Curated Fine Jewellery Houses
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-normal font-serif text-[#1C1C1C] leading-[1.15] tracking-tight">
            Two expressions of jewellery.<br />
            <span className="italic font-light text-[#B99247]">One passion for craftsmanship.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#1C1C1C]/65 max-w-xl mx-auto font-light leading-relaxed">
            Select a brand house below to enter its dedicated digital experience, swipeable showcase, and concierge.
          </p>
        </motion.div>
      </section>

      {/* Two Large Visually Distinct Brand Showcase Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 w-full mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          
          {/* BRAND 01: EMBELLISH JEWELL */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-[#FAF8F5] rounded-3xl p-8 sm:p-10 border border-[#B99247]/20 shadow-luxury-card hover:border-[#B99247]/50 transition-all duration-500 flex flex-col justify-between overflow-hidden"
          >
            {/* Soft Warm Champagne Accent Background Layer */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#F3EFE6] to-transparent opacity-60 rounded-full blur-2xl pointer-events-none" />

            <div>
              {/* Brand Header */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1 rounded-full bg-[#F3EFE6] text-[#B99247] border border-[#B99247]/20">
                  House 01 • Handcrafted
                </span>
                <span className="font-serif italic text-sm text-[#B99247]">Est. Jewellery</span>
              </div>

              {/* Official Brand Logo Display */}
              <div className="w-full py-8 px-6 mb-6 rounded-2xl bg-white/90 border border-[#B99247]/15 backdrop-blur-sm flex items-center justify-center min-h-[180px] group-hover:scale-[1.02] transition-transform duration-500 shadow-sm">
                <img
                  src={embellish.logo}
                  alt={embellish.name}
                  className="max-h-28 sm:max-h-32 w-auto object-contain select-none"
                />
              </div>

              {/* Brand Copy */}
              <h2 className="text-2xl sm:text-3xl font-serif text-[#1C1C1C] mb-2 font-normal tracking-tight">
                {embellish.name}
              </h2>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B99247] uppercase mb-4">
                {embellish.tagline}
              </p>
              <p className="text-xs sm:text-sm text-[#1C1C1C]/70 leading-relaxed font-light mb-8">
                {embellish.description}
              </p>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => onSelectBrand('embellish')}
              className="w-full py-4 px-6 rounded-2xl bg-[#1C1C1C] text-[#FAF8F5] font-medium text-sm sm:text-base tracking-wide flex items-center justify-center gap-3 hover:bg-[#B99247] transition-all duration-300 shadow-md group-hover:shadow-lg"
            >
              <span>{embellish.ctaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* BRAND 02: SHREE SILVER */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-[#F8FAFC] rounded-3xl p-8 sm:p-10 border border-[#94A3B8]/25 shadow-silver-card hover:border-[#64748B]/50 transition-all duration-500 flex flex-col justify-between overflow-hidden"
          >
            {/* Soft Cool Slate Accent Background Layer */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#E2E8F0] to-transparent opacity-60 rounded-full blur-2xl pointer-events-none" />

            <div>
              {/* Brand Header */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1 rounded-full bg-[#E2E8F0] text-[#475569] border border-[#94A3B8]/30">
                  House 02 • 925 Silver
                </span>
                <span className="font-shree-heading text-xs uppercase tracking-widest text-[#64748B]">Modern Silver</span>
              </div>

              {/* Official Brand Logo Display */}
              <div className="w-full py-8 px-6 mb-6 rounded-2xl bg-white/90 border border-[#94A3B8]/20 backdrop-blur-sm flex items-center justify-center min-h-[180px] group-hover:scale-[1.02] transition-transform duration-500 shadow-sm">
                <img
                  src={shreeSilver.logo}
                  alt={shreeSilver.name}
                  className="max-h-28 sm:max-h-32 w-auto object-contain select-none"
                />
              </div>

              {/* Brand Copy */}
              <h2 className="text-2xl sm:text-3xl font-shree-heading text-[#0F172A] mb-2 font-bold tracking-tight uppercase">
                {shreeSilver.name}
              </h2>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#64748B] uppercase mb-4 font-shree-body">
                {shreeSilver.tagline}
              </p>
              <p className="text-xs sm:text-sm text-[#0F172A]/70 leading-relaxed font-light mb-8 font-shree-body">
                {shreeSilver.description}
              </p>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => onSelectBrand('shreeSilver')}
              className="w-full py-4 px-6 rounded-2xl bg-[#0F172A] text-[#F8FAFC] font-medium text-sm sm:text-base tracking-wide flex items-center justify-center gap-3 hover:bg-[#475569] transition-all duration-300 shadow-md group-hover:shadow-lg font-shree-body"
            >
              <span>{shreeSilver.ctaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

        </div>
      </section>

      {/* Minimal Footer Notice */}
      <footer className="py-6 px-6 border-t border-[#1C1C1C]/5 text-center text-xs text-[#1C1C1C]/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Embellish Jewell & Shree Silver. All rights reserved.</span>
          <span>Digital Exhibition Experience</span>
        </div>
      </footer>
    </div>
  );
};
