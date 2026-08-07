import React from 'react';
import { motion } from 'framer-motion';
import { Emblem } from './Emblem';

export const Hero: React.FC = () => {
  return (
    <section className="text-center pt-12 pb-8 sm:pt-16 sm:pb-12 max-w-3xl mx-auto px-4">
      {/* Brand Emblem */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex justify-center mb-6 sm:mb-8"
      >
        <Emblem size="lg" />
      </motion.div>

      {/* Brand Name */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1C1C1C] tracking-tight leading-tight"
      >
        Embellish by Nakul
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-3 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-[#B99247]"
      >
        Handcrafted Jewellery • Timeless Elegance
      </motion.p>

      {/* Luxury Description */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 text-base sm:text-lg text-[#1C1C1C]/75 font-light leading-relaxed max-w-2xl mx-auto"
      >
        Discover handcrafted jewellery designed to celebrate individuality. Connect with us to explore exclusive collections, bespoke creations, and personalized styling.
      </motion.p>

      {/* Subtle Separator */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-16 h-[1px] bg-[#B99247]/40 mx-auto mt-8 sm:mt-10"
      />
    </section>
  );
};
