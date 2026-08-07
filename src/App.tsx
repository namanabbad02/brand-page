import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { QRCard } from './components/QRCard';
import { PlatformSelector, PlatformType } from './components/PlatformSelector';
import { BrandStory } from './components/BrandStory';
import { Footer } from './components/Footer';
import { SOCIAL_LINKS } from './config/social';

export function App() {
  const [activePlatform, setActivePlatform] = useState<PlatformType>('whatsapp');

  const activeUrl = SOCIAL_LINKS[activePlatform] || SOCIAL_LINKS.whatsapp;
  const activeTitle =
    activePlatform === 'whatsapp' ? 'WhatsApp Concierge' : 'Instagram Collection';

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1C1C] flex flex-col font-sans selection:bg-[#B99247] selection:text-white antialiased">
      
      {/* Top Header / Subtle Brand Bar */}
      <header className="py-6 border-b border-[#1C1C1C]/5">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-center">
          <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#1C1C1C]/80">
            Embellish by Nakul • Maison Digital Showroom
          </span>
        </div>
      </header>

      {/* Main Luxury Content Flow */}
      <main className="flex-1 w-full">
        {/* 1. Brand Hero Section */}
        <Hero />

        {/* 2. Focal Hero QR Section */}
        <QRCard activeUrl={activeUrl} activePlatformTitle={activeTitle} />

        {/* 3. Platform Selection Cards (WhatsApp / Instagram) */}
        <PlatformSelector
          activePlatform={activePlatform}
          onSelectPlatform={setActivePlatform}
        />

        {/* 4. Editorial Brand Story & Artisanal Craftsmanship Showcase */}
        <BrandStory />
      </main>

      {/* 5. Minimal Sophisticated Footer */}
      <Footer />
    </div>
  );
}

export default App;
