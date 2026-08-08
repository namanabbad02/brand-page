import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRANDS, BrandKey, BrandConfig } from './config/brands';
import { BrandSelector } from './components/BrandSelector';
import { BrandHeader } from './components/BrandHeader';
import { SwipeCard } from './components/SwipeCard';
import { QRCodeView } from './components/QRCodeView';
import { BrandFooter } from './components/BrandFooter';
import { BrandArtwork } from './components/BrandArtwork';

export function App() {
  const [selectedBrandKey, setSelectedBrandKey] = useState<BrandKey | null>(null);
  const [activePlatform, setActivePlatform] = useState<'whatsapp' | 'instagram' | null>(null);

  // Sync state with browser URL path (/embellish, /shree-silver, /)
  useEffect(() => {
    const parsePath = () => {
      const path = window.location.pathname.toLowerCase().replace(/^\/|\/$/g, '');
      if (path === 'embellish') {
        setSelectedBrandKey('embellish');
      } else if (path === 'shree-silver' || path === 'shreesilver') {
        setSelectedBrandKey('shreeSilver');
      } else {
        setSelectedBrandKey(null);
      }
    };

    parsePath();
    window.addEventListener('popstate', parsePath);
    return () => window.removeEventListener('popstate', parsePath);
  }, []);

  const handleSelectBrand = (key: BrandKey) => {
    setSelectedBrandKey(key);
    setActivePlatform(null);
    const slug = BRANDS[key].slug;
    window.history.pushState({}, '', `/${slug}`);
  };

  const handleReturnLanding = () => {
    setSelectedBrandKey(null);
    setActivePlatform(null);
    window.history.pushState({}, '', '/');
  };

  const handleSwipeCard = (platform: 'whatsapp' | 'instagram') => {
    setActivePlatform(platform);
  };

  const currentBrand: BrandConfig | null = selectedBrandKey ? BRANDS[selectedBrandKey] : null;

  return (
    <div className="min-h-screen flex flex-col font-sans antialiased selection:bg-[#B99247] selection:text-white transition-colors duration-500">
      <AnimatePresence mode="wait">
        {!currentBrand ? (
          /* LANDING PAGE - BRAND HOUSE SELECTOR */
          <motion.div
            key="brand-selector"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full min-h-screen"
          >
            <BrandSelector onSelectBrand={handleSelectBrand} />
          </motion.div>
        ) : (
          /* DEDICATED BRAND EXPERIENCE */
          <motion.div
            key={currentBrand.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full min-h-screen flex flex-col justify-between ${
              currentBrand.id === 'embellish' ? 'theme-embellish' : 'theme-shree-silver'
            }`}
          >
            {/* 1. Header with Wordmark & Brand Switch Control */}
            <BrandHeader brand={currentBrand} onSwitchBrand={handleReturnLanding} />

            {/* 2. Main Brand Showcase Container */}
            <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center justify-center">
              
              <AnimatePresence mode="wait">
                {!activePlatform ? (
                  /* CARD EXPERIENCE VIEW */
                  <motion.div
                    key="card-view"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex flex-col items-center"
                  >
                    {/* Brand Banner Hero Header */}
                    <div className="text-center max-w-xl mx-auto mb-6 space-y-3 flex flex-col items-center">
                      <span className={`text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1 rounded-full border ${
                        currentBrand.id === 'embellish'
                          ? 'bg-[#F3EFE6] text-[#B99247] border-[#B99247]/20'
                          : 'bg-[#E2E8F0] text-[#475569] border-[#94A3B8]/30 font-shree-body'
                      }`}>
                        {currentBrand.category}
                      </span>
                      <img
                        src={currentBrand.logo}
                        alt={currentBrand.name}
                        className="h-12 sm:h-16 w-auto object-contain max-w-[240px] select-none my-1"
                      />
                      <h2 className={`text-xl sm:text-2xl font-serif font-normal ${
                        currentBrand.id === 'embellish' ? 'text-[#1C1C1C]' : 'font-shree-heading text-[#0F172A]'
                      }`}>
                        &ldquo;{currentBrand.tagline}&rdquo;
                      </h2>
                      <p className={`text-xs sm:text-sm max-w-md mx-auto font-light leading-relaxed ${
                        currentBrand.id === 'embellish' ? 'text-[#1C1C1C]/75' : 'text-[#0F172A]/75 font-shree-body'
                      }`}>
                        {currentBrand.description}
                      </p>
                    </div>

                    {/* Swipeable Invitation Card Component */}
                    <SwipeCard brand={currentBrand} onSwipe={handleSwipeCard} />
                  </motion.div>
                ) : (
                  /* DEDICATED QR / CONNECTION VIEW */
                  <motion.div
                    key="qr-view"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex justify-center"
                  >
                    <QRCodeView
                      brand={currentBrand}
                      platform={activePlatform}
                      onBack={() => setActivePlatform(null)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

            </main>

            {/* 3. Minimal Brand Footer */}
            <BrandFooter
              currentBrand={currentBrand}
              onSelectBrand={handleSelectBrand}
              onReturnLanding={handleReturnLanding}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
