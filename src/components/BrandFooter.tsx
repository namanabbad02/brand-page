import React from 'react';
import { BrandConfig, BRANDS } from '../config/brands';
import { MessageCircle } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './Icons';

interface BrandFooterProps {
  currentBrand: BrandConfig;
  onSelectBrand: (brandId: 'embellish' | 'shreeSilver') => void;
  onReturnLanding: () => void;
}

export const BrandFooter: React.FC<BrandFooterProps> = ({
  currentBrand,
  onSelectBrand,
  onReturnLanding,
}) => {
  const isEmbellish = currentBrand.id === 'embellish';
  const otherBrandKey = isEmbellish ? 'shreeSilver' : 'embellish';
  const otherBrand = BRANDS[otherBrandKey];

  return (
    <footer className={`w-full py-10 px-6 border-t ${
      isEmbellish ? 'border-[#1C1C1C]/10 bg-[#FAF8F5]' : 'border-[#0F172A]/10 bg-[#F8FAFC]'
    } transition-colors duration-500`}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Copyright & Logo */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <img
            src={currentBrand.logo}
            alt={currentBrand.name}
            className="h-7 sm:h-8 w-auto object-contain select-none max-w-[140px]"
          />
          <p className="text-xs text-[#1C1C1C]/50 font-light">
            © {new Date().getFullYear()} All rights reserved. Digital Showcase.
          </p>
        </div>

        {/* Brand Switcher Action */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
          <button
            onClick={onReturnLanding}
            className="hover:underline text-[#1C1C1C]/70"
          >
            All Houses
          </button>
          <span className="opacity-30">•</span>
          <button
            onClick={() => onSelectBrand(otherBrand.id)}
            className={`hover:underline font-semibold ${
              isEmbellish ? 'text-[#B99247]' : 'text-[#64748B]'
            }`}
          >
            Explore {otherBrand.name}
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-5">
          <a
            href={currentBrand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white shadow-sm border border-[#1C1C1C]/5 hover:scale-110 transition-transform text-[#E1306C]"
            title={`Follow ${currentBrand.name} on Instagram`}
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href={currentBrand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white shadow-sm border border-[#1C1C1C]/5 hover:scale-110 transition-transform text-[#25D366]"
            title={`Connect with ${currentBrand.name} on WhatsApp`}
          >
            <MessageCircle className="w-4 h-4 fill-[#25D366]" />
          </a>
        </div>

      </div>
    </footer>
  );
};
