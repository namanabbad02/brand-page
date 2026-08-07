import React from 'react';
import { motion } from 'framer-motion';

export const BrandStory: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto px-4 my-16 sm:my-24">
      <div className="bg-[#F3EFE6]/50 rounded-3xl p-6 sm:p-12 border border-[#1C1C1C]/10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Showcase Image Column */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5 relative aspect-square rounded-2xl overflow-hidden shadow-luxury-card border border-[#1C1C1C]/10"
        >
          <img
            src="/jewellery_showcase.png"
            alt="Handcrafted luxury gold ring by Embellish by Nakul"
            className="w-full h-full object-cover select-none"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-[#1C1C1C]/10 rounded-2xl pointer-events-none" />
        </motion.div>

        {/* Narrative Text Column */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 flex flex-col justify-center space-y-4"
        >
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#B99247]">
            Artisanal Craftsmanship
          </span>

          <h2 className="font-serif-luxury text-2xl sm:text-3xl text-[#1C1C1C] font-normal leading-snug">
            Where Modern Elegance Meets Heirloom Artistry
          </h2>

          <p className="text-xs sm:text-sm text-[#1C1C1C]/75 font-light leading-relaxed">
            Every creation at Embellish by Nakul is meticulously crafted by master artisans. 
            Blending timeless heritage techniques with contemporary design, we transform precious metals and rare gemstones into personalized statements of luxury.
          </p>

          <div className="pt-2 flex items-center gap-6">
            <div>
              <p className="font-serif-luxury text-lg text-[#1C1C1C]">100%</p>
              <p className="text-[10px] font-medium text-[#1C1C1C]/60 uppercase tracking-wider">Handcrafted</p>
            </div>
            <div className="w-[1px] h-8 bg-[#1C1C1C]/15" />
            <div>
              <p className="font-serif-luxury text-lg text-[#1C1C1C]">Bespoke</p>
              <p className="text-[10px] font-medium text-[#1C1C1C]/60 uppercase tracking-wider">Styling</p>
            </div>
            <div className="w-[1px] h-8 bg-[#1C1C1C]/15" />
            <div>
              <p className="font-serif-luxury text-lg text-[#1C1C1C]">Ethical</p>
              <p className="text-[10px] font-medium text-[#1C1C1C]/60 uppercase tracking-wider">Sourcing</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
