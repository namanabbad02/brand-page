import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { WhatsAppIcon, InstagramIcon } from './Icons';
import { SOCIAL_LINKS } from '../config/social';

export type PlatformType = 'whatsapp' | 'instagram';

interface PlatformSelectorProps {
  activePlatform: PlatformType;
  onSelectPlatform: (platform: PlatformType) => void;
}

export const PlatformSelector: React.FC<PlatformSelectorProps> = ({
  activePlatform,
  onSelectPlatform,
}) => {
  const platforms = [
    {
      id: 'whatsapp' as PlatformType,
      title: 'WhatsApp Concierge',
      handle: SOCIAL_LINKS.phoneDisplay || '+91 86184 86616',
      description: 'Speak directly with our jewellery specialist.',
      buttonText: 'Open WhatsApp',
      url: SOCIAL_LINKS.whatsapp,
      Icon: WhatsAppIcon,
    },
    {
      id: 'instagram' as PlatformType,
      title: 'Instagram Collection',
      handle: SOCIAL_LINKS.instagramHandle || '@embellish.jewell',
      description: 'Explore our latest handcrafted collections.',
      buttonText: 'View Instagram',
      url: SOCIAL_LINKS.instagram,
      Icon: InstagramIcon,
    },
  ];

  return (
    <section className="max-w-3xl mx-auto px-4 my-8 sm:my-12">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="font-serif-luxury text-xl sm:text-2xl text-[#1C1C1C] font-normal">
          Select Digital Destination
        </h2>
        <p className="text-xs sm:text-sm text-[#1C1C1C]/60 font-light mt-1">
          Choose a channel below to update the QR pass or tap to connect immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {platforms.map((platform) => {
          const isActive = activePlatform === platform.id;
          const IconComponent = platform.Icon;

          return (
            <motion.div
              key={platform.id}
              onClick={() => onSelectPlatform(platform.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              className={`cursor-pointer rounded-2xl p-6 sm:p-7 border transition-all duration-300 relative flex flex-col justify-between ${
                isActive
                  ? 'bg-white border-[#B99247] shadow-luxury-card'
                  : 'bg-[#F3EFE6]/60 border-[#1C1C1C]/10 hover:bg-white hover:border-[#1C1C1C]/20'
              }`}
            >
              {/* Active Selection Badge */}
              {isActive && (
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-[#FAF8F5] px-2.5 py-1 rounded-full border border-[#B99247]/30 text-[10px] font-semibold text-[#B99247] uppercase tracking-wider">
                  <Check className="w-3 h-3 text-[#B99247]" />
                  <span>Active QR</span>
                </div>
              )}

              <div>
                {/* Platform Icon & Header */}
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isActive ? 'bg-[#FAF8F5] text-[#1C1C1C]' : 'bg-white/80 text-[#1C1C1C]/70'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 text-[#B99247]" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-lg text-[#1C1C1C] font-semibold leading-tight">
                      {platform.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[#B99247]">
                      {platform.handle}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#1C1C1C]/70 font-light leading-relaxed mb-6 mt-3">
                  {platform.description}
                </p>
              </div>

              {/* Direct Open Button */}
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className={`w-full py-3 px-4 rounded-xl text-xs font-medium tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                  isActive
                    ? 'bg-[#1C1C1C] text-white hover:bg-[#B99247] shadow-sm'
                    : 'bg-white text-[#1C1C1C] border border-[#1C1C1C]/15 hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white'
                }`}
              >
                <span>{platform.buttonText}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
