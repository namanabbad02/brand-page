import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, useAnimation, AnimatePresence } from 'framer-motion';
import { BrandConfig } from '../config/brands';
import { BrandArtwork } from './BrandArtwork';
import { MessageCircle, Sparkles, ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './Icons';

interface SwipeCardProps {
  brand: BrandConfig;
  onSwipe: (platform: 'whatsapp' | 'instagram') => void;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({ brand, onSwipe }) => {
  const isEmbellish = brand.id === 'embellish';
  const controls = useAnimation();

  // Framer Motion Drag Motion Values
  const x = useMotionValue(0);
  
  // Transform mappings based on drag x offset
  const rotate = useTransform(x, [-250, 0, 250], [-10, 0, 10]);
  const scale = useTransform(x, [-200, 0, 200], [0.96, 1, 0.96]);

  // Right Drag (WhatsApp) Opacities & Tints
  const whatsappOpacity = useTransform(x, [10, 100, 200], [0, 0.7, 1]);
  const whatsappOverlayOpacity = useTransform(x, [0, 150], [0, 0.15]);

  // Left Drag (Instagram) Opacities & Tints
  const instagramOpacity = useTransform(x, [-10, -100, -200], [0, 0.7, 1]);
  const instagramOverlayOpacity = useTransform(x, [0, -150], [0, 0.15]);

  // Shadow strength transform
  const shadowSpread = useTransform(
    x,
    [-150, 0, 150],
    [
      '0 25px 60px -10px rgba(225, 48, 108, 0.25)',
      isEmbellish ? '0 16px 50px -12px rgba(28, 28, 28, 0.08)' : '0 16px 50px -12px rgba(15, 23, 42, 0.09)',
      '0 25px 60px -10px rgba(37, 211, 102, 0.25)',
    ]
  );

  const SWIPE_THRESHOLD = 100;

  // Handle Drag End physics
  const handleDragEnd = async (_: any, info: { offset: { x: number }; velocity: { x: number } }) => {
    const offsetX = info.offset.x;
    const velocityX = info.velocity.x;

    if (offsetX > SWIPE_THRESHOLD || velocityX > 400) {
      // Swiped Right -> WhatsApp
      await controls.start({
        x: 500,
        opacity: 0,
        rotate: 15,
        transition: { duration: 0.35, ease: 'easeOut' },
      });
      onSwipe('whatsapp');
    } else if (offsetX < -SWIPE_THRESHOLD || velocityX < -400) {
      // Swiped Left -> Instagram
      await controls.start({
        x: -500,
        opacity: 0,
        rotate: -15,
        transition: { duration: 0.35, ease: 'easeOut' },
      });
      onSwipe('instagram');
    } else {
      // Reset position with spring physics
      controls.start({
        x: 0,
        rotate: 0,
        opacity: 1,
        transition: { type: 'spring', stiffness: 400, damping: 25 },
      });
    }
  };

  // Direct Button Triggered Swipes
  const triggerSwipe = async (platform: 'whatsapp' | 'instagram') => {
    const direction = platform === 'whatsapp' ? 500 : -500;
    const targetRotate = platform === 'whatsapp' ? 15 : -15;

    await controls.start({
      x: direction,
      opacity: 0,
      rotate: targetRotate,
      transition: { duration: 0.35, ease: 'easeOut' },
    });
    onSwipe(platform);
  };

  return (
    <section className="w-full flex flex-col items-center justify-center my-6 sm:my-10 px-4 select-none">
      
      {/* Header & Instructions */}
      <div className="text-center max-w-md mx-auto mb-6 sm:mb-8 space-y-2">
        <h3 className={`text-xl sm:text-2xl font-normal tracking-tight ${
          isEmbellish ? 'font-serif text-[#1C1C1C]' : 'font-shree-heading text-[#0F172A]'
        }`}>
          Choose how you&apos;d like to connect.
        </h3>
        <p className={`text-xs sm:text-sm font-medium tracking-wide flex items-center justify-center gap-2 ${
          isEmbellish ? 'text-[#B99247]' : 'text-[#64748B]'
        }`}>
          <span className="inline-flex items-center gap-1">
            <ChevronLeft className="w-3.5 h-3.5" /> Instagram
          </span>
          <span className="opacity-40">•</span>
          <span className="inline-flex items-center gap-1">
            WhatsApp <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </p>
      </div>

      {/* Tactile Invitation Card Container */}
      <div className="relative w-full max-w-sm sm:max-w-md h-[460px] sm:h-[490px] flex items-center justify-center">
        
        {/* Dynamic Drag Overlay Badges (Absolute Floating Hints) */}
        
        {/* WhatsApp Overlay Indicator (Right Drag) */}
        <motion.div
          style={{ opacity: whatsappOpacity }}
          className="absolute top-6 right-6 z-30 bg-[#25D366] text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 font-semibold text-xs uppercase tracking-wider border border-white/20 pointer-events-none"
        >
          <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
          <span>WhatsApp Concierge</span>
        </motion.div>

        {/* Instagram Overlay Indicator (Left Drag) */}
        <motion.div
          style={{ opacity: instagramOpacity }}
          className="absolute top-6 left-6 z-30 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 font-semibold text-xs uppercase tracking-wider border border-white/20 pointer-events-none"
        >
          <InstagramIcon className="w-4 h-4" />
          <span>Explore Collection</span>
        </motion.div>

        {/* THE LUXURY INVITATION CARD */}
        <motion.div
          drag="x"
          dragDirectionLock={true}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.7}
          onDragEnd={handleDragEnd}
          animate={controls}
          style={{
            x,
            rotate,
            scale,
            boxShadow: shadowSpread,
          }}
          className={`w-full h-full rounded-3xl p-6 sm:p-8 border cursor-grab active:cursor-grabbing flex flex-col justify-between relative overflow-hidden transition-colors ${
            isEmbellish
              ? 'bg-white border-[#B99247]/30 text-[#1C1C1C]'
              : 'bg-white border-[#94A3B8]/30 text-[#0F172A]'
          }`}
        >
          {/* Real-time Color Glow Overlays */}
          <motion.div
            style={{ opacity: whatsappOverlayOpacity }}
            className="absolute inset-0 bg-[#25D366] pointer-events-none z-10"
          />
          <motion.div
            style={{ opacity: instagramOverlayOpacity }}
            className="absolute inset-0 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCB045] pointer-events-none z-10"
          />

          {/* Corner Brand Badge */}
          <div className="flex items-center justify-between z-20">
            <span className={`text-[10px] tracking-[0.25em] uppercase font-semibold px-2.5 py-1 rounded-full border ${
              isEmbellish 
                ? 'bg-[#F3EFE6] text-[#B99247] border-[#B99247]/20' 
                : 'bg-[#E2E8F0] text-[#475569] border-[#94A3B8]/30 font-shree-heading'
            }`}>
              {brand.name}
            </span>
            <Sparkles className={`w-4 h-4 opacity-50 ${isEmbellish ? 'text-[#B99247]' : 'text-[#64748B]'}`} />
          </div>

          {/* Central Official Brand Logo Showcase */}
          <div className="my-4 py-4 px-4 flex items-center justify-center z-20 bg-white/60 rounded-2xl border border-[#1C1C1C]/5 backdrop-blur-sm min-h-[150px]">
            <img
              src={brand.logo}
              alt={brand.name}
              className="max-h-28 sm:max-h-32 max-w-[220px] w-auto object-contain select-none pointer-events-none"
            />
          </div>

          {/* Card Statement & Swipe Hint */}
          <div className="text-center z-20 space-y-3">
            <p className={`text-xs sm:text-sm font-light leading-relaxed px-2 ${
              isEmbellish ? 'text-[#1C1C1C]/80 font-serif' : 'text-[#0F172A]/80 font-shree-body'
            }`}>
              &ldquo;{brand.statement}&rdquo;
            </p>

            {/* Tactile Swipe Bar Indicator */}
            <div className={`py-2 px-4 rounded-full border inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase ${
              isEmbellish
                ? 'bg-[#F3EFE6]/80 text-[#B99247] border-[#B99247]/20'
                : 'bg-[#F1F5F9]/80 text-[#475569] border-[#94A3B8]/20'
            }`}>
              <ChevronLeft className="w-3.5 h-3.5 animate-bounce-x-left" />
              <span>Swipe Card To Connect</span>
              <ChevronRight className="w-3.5 h-3.5 animate-bounce-x-right" />
            </div>
          </div>

        </motion.div>
      </div>

      {/* Accessible Desktop Quick Buttons */}
      <div className="mt-8 flex items-center justify-center gap-4 w-full max-w-sm sm:max-w-md">
        <button
          onClick={() => triggerSwipe('instagram')}
          className={`flex-1 py-3 px-4 rounded-2xl border text-xs font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
            isEmbellish
              ? 'bg-white hover:bg-[#F3EFE6] text-[#1C1C1C] border-[#1C1C1C]/10 shadow-sm'
              : 'bg-white hover:bg-[#E2E8F0] text-[#0F172A] border-[#0F172A]/10 shadow-sm'
          }`}
        >
          <InstagramIcon className="w-4 h-4 text-[#E1306C]" />
          <span>Explore Instagram</span>
        </button>

        <button
          onClick={() => triggerSwipe('whatsapp')}
          className={`flex-1 py-3 px-4 rounded-2xl border text-xs font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
            isEmbellish
              ? 'bg-white hover:bg-[#F3EFE6] text-[#1C1C1C] border-[#1C1C1C]/10 shadow-sm'
              : 'bg-white hover:bg-[#E2E8F0] text-[#0F172A] border-[#0F172A]/10 shadow-sm'
          }`}
        >
          <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
          <span>WhatsApp Concierge</span>
        </button>
      </div>

      {/* Subtle Secondary Website CTA (rendered ONLY if website is non-null) */}
      {brand.website && (
        <div className="mt-6 flex justify-center w-full max-w-sm sm:max-w-md">
          <a
            href={brand.website}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-xs font-medium tracking-wide flex items-center gap-1.5 py-2 px-5 rounded-full border transition-all duration-300 ${
              isEmbellish
                ? 'text-[#B99247] hover:text-[#1C1C1C] border-[#B99247]/20 hover:bg-[#F3EFE6]'
                : 'text-[#475569] hover:text-[#0F172A] border-[#94A3B8]/30 hover:bg-[#E2E8F0] font-shree-body'
            }`}
          >
            <span>Explore {brand.name}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

    </section>
  );
};
