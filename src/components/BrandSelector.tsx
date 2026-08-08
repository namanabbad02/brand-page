import React from 'react';
import { motion } from 'framer-motion';
import { BRANDS } from '../config/brands';
import { ArrowRight, Sparkles } from 'lucide-react';

interface BrandSelectorProps {
  onSelectBrand: (brandId: 'embellish' | 'shreeSilver') => void;
}

export const BrandSelector: React.FC<BrandSelectorProps> = ({ onSelectBrand }) => {
  const embellish = BRANDS.embellish;
  const shreeSilver = BRANDS.shreeSilver;

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#1C1C1C] flex flex-col justify-between selection:bg-[#B99247] selection:text-white">
      
      {/* 1. Minimal Refined Header */}
      <header className="py-6 px-6 sm:px-12 border-b border-[#1C1C1C]/5 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B99247]" />
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#1C1C1C]/70 font-sans">
            THE JEWELLERY EDIT
          </span>
        </div>
        <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#1C1C1C]/40 hidden sm:inline">
          MAISON DIGITAL SHOWCASE
        </span>
      </header>

      {/* 2. Compact Editorial Hero */}
      <section className="pt-10 pb-8 sm:pt-14 sm:pb-10 px-6 text-center max-w-3xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#B99247] block">
            DUAL HOUSE SELECTION
          </span>
          <h1 className="text-3xl sm:text-5xl font-normal font-serif text-[#1C1C1C] leading-[1.12] tracking-tight">
            Two worlds.<br />
            <span className="italic font-light text-[#B99247]">One love for jewellery.</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#1C1C1C]/65 max-w-md mx-auto font-light leading-relaxed">
            Discover the distinct expressions of Embellish Jewell and Shree Silver.
          </p>
        </motion.div>
      </section>

      {/* 3. Choose Your World Section Header */}
      <div className="text-center mb-6 px-4">
        <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-[#1C1C1C]/40 relative inline-block pb-1 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-8 after:h-[1px] after:bg-[#B99247]/40">
          Choose Your World
        </span>
      </div>

      {/* 4. Editorial Brand Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 w-full mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* ================================================= */}
          {/* BRAND 01: EMBELLISH JEWELL (Lifestyle & Expression) */}
          {/* ================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onSelectBrand('embellish')}
            className="group cursor-pointer relative bg-[#FAF8F5] rounded-3xl p-8 sm:p-10 border border-[#B99247]/25 shadow-luxury-card hover:border-[#B99247]/60 transition-all duration-500 flex flex-col justify-between overflow-hidden"
          >
            {/* Soft Warm Champagne Accent Ambient Layer */}
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#F3EFE6] opacity-70 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />

            <div>
              {/* Category Header */}
              <div className="flex items-center justify-between mb-8 z-10 relative">
                <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#B99247]">
                  {embellish.category}
                </span>
                <span className="text-xs font-serif italic text-[#1C1C1C]/40">01</span>
              </div>

              {/* Official Logo Presentation with Generous Whitespace */}
              <div className="w-full py-8 px-6 mb-8 rounded-2xl bg-white/80 border border-[#B99247]/15 backdrop-blur-sm flex items-center justify-center min-h-[190px] group-hover:shadow-md transition-all duration-500">
                <img
                  src={embellish.logo}
                  alt={embellish.name}
                  className="max-h-24 sm:max-h-28 w-auto object-contain select-none group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Editorial Copy */}
              <div className="space-y-3 mb-8">
                <h2 className="text-2xl sm:text-3xl font-serif text-[#1C1C1C] font-normal tracking-tight">
                  &ldquo;{embellish.tagline}&rdquo;
                </h2>
                <p className="text-xs sm:text-sm text-[#1C1C1C]/75 font-light leading-relaxed">
                  {embellish.description}
                </p>
              </div>

              {/* Editorial Features Text with Dots */}
              <div className="text-[11px] font-medium text-[#B99247] tracking-wider uppercase mb-8 flex flex-wrap items-center gap-2">
                {embellish.features.map((feature, i) => (
                  <React.Fragment key={feature}>
                    <span>{feature}</span>
                    {i < embellish.features.length - 1 && <span className="opacity-40 font-serif">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Refined Editorial CTA Link */}
            <div className="pt-4 border-t border-[#1C1C1C]/5 flex items-center justify-between z-10 relative">
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#1C1C1C] group-hover:text-[#B99247] transition-colors flex items-center gap-2">
                <span>{embellish.ctaText}</span>
              </span>
              <div className="w-8 h-8 rounded-full bg-[#1C1C1C] text-white flex items-center justify-center group-hover:bg-[#B99247] transition-colors duration-300">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </motion.div>

          {/* ================================================= */}
          {/* BRAND 02: SHREE SILVER (925 Fine Sterling Silver) */}
          {/* ================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onSelectBrand('shreeSilver')}
            className="group cursor-pointer relative bg-[#F8FAFC] rounded-3xl p-8 sm:p-10 border border-[#94A3B8]/30 shadow-silver-card hover:border-[#64748B]/60 transition-all duration-500 flex flex-col justify-between overflow-hidden"
          >
            {/* Soft Cool Slate Accent Ambient Layer */}
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#E2E8F0] opacity-70 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />

            <div>
              {/* Category Header */}
              <div className="flex items-center justify-between mb-8 z-10 relative">
                <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#475569] font-shree-body">
                  {shreeSilver.category}
                </span>
                <span className="text-xs font-shree-heading italic text-[#0F172A]/40">02</span>
              </div>

              {/* Official Logo Presentation with Generous Whitespace */}
              <div className="w-full py-8 px-6 mb-8 rounded-2xl bg-white/90 border border-[#94A3B8]/20 backdrop-blur-sm flex items-center justify-center min-h-[190px] group-hover:shadow-md transition-all duration-500">
                <img
                  src={shreeSilver.logo}
                  alt={shreeSilver.name}
                  className="max-h-24 sm:max-h-28 w-auto object-contain select-none group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Editorial Copy */}
              <div className="space-y-3 mb-8">
                <h2 className="text-2xl sm:text-3xl font-shree-heading text-[#0F172A] font-bold tracking-tight">
                  &ldquo;{shreeSilver.tagline}&rdquo;
                </h2>
                <p className="text-xs sm:text-sm text-[#0F172A]/75 font-light leading-relaxed font-shree-body">
                  {shreeSilver.description}
                </p>
              </div>

              {/* Editorial Features Text with Dots */}
              <div className="text-[11px] font-medium text-[#475569] tracking-wider uppercase mb-8 flex flex-wrap items-center gap-2 font-shree-body">
                {shreeSilver.features.map((feature, i) => (
                  <React.Fragment key={feature}>
                    <span>{feature}</span>
                    {i < shreeSilver.features.length - 1 && <span className="opacity-40">·</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Refined Editorial CTA Link */}
            <div className="pt-4 border-t border-[#0F172A]/5 flex items-center justify-between z-10 relative">
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#0F172A] group-hover:text-[#475569] transition-colors flex items-center gap-2 font-shree-body">
                <span>{shreeSilver.ctaText}</span>
              </span>
              <div className="w-8 h-8 rounded-full bg-[#0F172A] text-white flex items-center justify-center group-hover:bg-[#475569] transition-colors duration-300">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 5. Minimal Footer Notice */}
      <footer className="py-6 px-6 border-t border-[#1C1C1C]/5 text-center text-xs text-[#1C1C1C]/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Embellish Jewell & Shree Silver. All rights reserved.</span>
          <span>Digital Exhibition Showcase</span>
        </div>
      </footer>
    </div>
  );
};
