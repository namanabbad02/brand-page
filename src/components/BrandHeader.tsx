import React from 'react';
import { BrandConfig } from '../config/brands';
import { RefreshCw, ChevronLeft } from 'lucide-react';

interface BrandHeaderProps {
  brand: BrandConfig;
  onSwitchBrand: () => void;
}

export const BrandHeader: React.FC<BrandHeaderProps> = ({ brand, onSwitchBrand }) => {
  const isEmbellish = brand.id === 'embellish';

  return (
    <header className={`w-full py-5 px-4 sm:px-8 border-b ${isEmbellish ? 'border-[#1C1C1C]/5 bg-[#FAF8F5]/90' : 'border-[#0F172A]/5 bg-[#F8FAFC]/90'} backdrop-blur-md sticky top-0 z-40 transition-colors duration-500`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Brand Official Logo */}
        <div className="flex items-center gap-3">
          <img
            src={brand.logo}
            alt={brand.name}
            className="h-9 sm:h-11 w-auto object-contain max-w-[160px] sm:max-w-[200px] select-none"
          />
        </div>

        {/* Subtle Switch Brand Button */}
        <button
          onClick={onSwitchBrand}
          className={`px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-2 transition-all duration-300 ${
            isEmbellish
              ? 'bg-white/80 hover:bg-[#F3EFE6] text-[#1C1C1C]/80 border-[#1C1C1C]/10 hover:border-[#B99247]/40'
              : 'bg-white/80 hover:bg-[#E2E8F0] text-[#0F172A]/80 border-[#0F172A]/10 hover:border-[#64748B]/40'
          }`}
          title="Return to brand selection"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Switch Brand</span>
          <span className="sm:hidden">Switch</span>
        </button>

      </div>
    </header>
  );
};
