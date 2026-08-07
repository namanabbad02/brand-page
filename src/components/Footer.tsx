import React from 'react';
import { WhatsAppIcon, InstagramIcon } from './Icons';
import { SOCIAL_LINKS } from '../config/social';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-[#1C1C1C]/10 bg-[#FAF8F5] py-10 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-4">
        {/* Brand Header */}
        <div>
          <h3 className="font-serif-luxury text-xl text-[#1C1C1C] font-normal tracking-tight">
            Embellish by Nakul
          </h3>
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B99247] mt-0.5">
            Fine Handcrafted Jewellery
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-5 pt-2">
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Collection"
            className="w-9 h-9 rounded-full bg-[#F3EFE6] hover:bg-[#1C1C1C] hover:text-white text-[#1C1C1C] flex items-center justify-center transition-all duration-300 border border-[#1C1C1C]/10"
          >
            <InstagramIcon className="w-4 h-4 text-[#B99247] hover:text-white" />
          </a>
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Concierge"
            className="w-9 h-9 rounded-full bg-[#F3EFE6] hover:bg-[#1C1C1C] hover:text-white text-[#1C1C1C] flex items-center justify-center transition-all duration-300 border border-[#1C1C1C]/10"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#B99247] hover:text-white" />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs font-light text-[#1C1C1C]/50 pt-2">
          © {new Date().getFullYear()} Embellish by Nakul. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
