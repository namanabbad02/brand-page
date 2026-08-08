import React from 'react';

interface BrandArtworkProps {
  brandId: 'embellish' | 'shreeSilver';
  variant?: 'hero' | 'card' | 'banner';
  className?: string;
}

export const BrandArtwork: React.FC<BrandArtworkProps> = ({
  brandId,
  variant = 'card',
  className = '',
}) => {
  if (brandId === 'embellish') {
    return (
      <div className={`relative overflow-hidden flex items-center justify-center ${className}`}>
        {/* Soft Warm Champagne Radial Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#F5EFE0] via-[#FAF8F5] to-[#EFE7D5] opacity-90" />
        
        {/* Handcrafted Gemstone & Gold Monogram Art */}
        <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center">
          <svg
            viewBox="0 0 200 200"
            className={variant === 'hero' ? 'w-48 h-48 sm:w-64 sm:h-64' : 'w-36 h-36 sm:w-44 sm:h-44'}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4B06A" />
                <stop offset="50%" stopColor="#B99247" />
                <stop offset="100%" stopColor="#8C6721" />
              </linearGradient>
              <radialGradient id="emeraldGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1B4D3E" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0B2820" stopOpacity="0" />
              </radialGradient>
              <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Outer Artisanal Circle */}
            <circle cx="100" cy="100" r="88" stroke="url(#goldGrad)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
            <circle cx="100" cy="100" r="78" stroke="#B99247" strokeWidth="1" opacity="0.3" />

            {/* Emerald/Ruby Gemstone Accent Facets */}
            <polygon points="100,28 120,48 100,68 80,48" fill="#1B4D3E" opacity="0.85" />
            <polygon points="100,28 120,48 100,68 80,48" stroke="url(#goldGrad)" strokeWidth="1" />
            <circle cx="100" cy="48" r="4" fill="#D4B06A" />

            {/* Sunburst Filigree Lines */}
            <path d="M100 75 V125 M75 100 H125 M82 82 L118 118 M118 82 L82 118" stroke="url(#goldGrad)" strokeWidth="0.8" opacity="0.4" />

            {/* Center Monogram Emblem E */}
            <circle cx="100" cy="100" r="34" fill="#FAF8F5" stroke="url(#goldGrad)" strokeWidth="1.5" />
            <text
              x="100"
              y="107"
              fontFamily="'Playfair Display', Georgia, serif"
              fontSize="28"
              fontWeight="600"
              fill="#1C1C1C"
              textAnchor="middle"
            >
              E
            </text>

            {/* Bottom Artisanal Gem Drops */}
            <circle cx="68" cy="142" r="6" fill="#A83232" opacity="0.75" />
            <circle cx="68" cy="142" r="6" stroke="url(#goldGrad)" strokeWidth="0.8" />
            <circle cx="132" cy="142" r="6" fill="#A83232" opacity="0.75" />
            <circle cx="132" cy="142" r="6" stroke="url(#goldGrad)" strokeWidth="0.8" />
            <circle cx="100" cy="156" r="8" fill="#1B4D3E" opacity="0.9" />
            <circle cx="100" cy="156" r="8" stroke="url(#goldGrad)" strokeWidth="1" />
          </svg>
          {variant === 'card' && (
            <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#B99247] mt-2">
              Bespoke Handcrafted
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden flex items-center justify-center ${className}`}>
      {/* Soft Cool Slate Silver Radial Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#EEF2F6] via-[#F8FAFC] to-[#E2E8F0] opacity-90" />

      {/* Modern Architectural Silver Monogram Art */}
      <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center">
        <svg
          viewBox="0 0 200 200"
          className={variant === 'hero' ? 'w-48 h-48 sm:w-64 sm:h-64' : 'w-36 h-36 sm:w-44 sm:h-44'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="platGrad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
          </defs>

          {/* Precision Diamond Lattice Grid */}
          <polygon points="100,16 180,96 100,176 20,96" stroke="url(#silverGrad)" strokeWidth="1.2" fill="none" opacity="0.4" />
          <polygon points="100,32 164,96 100,160 36,96" stroke="#94A3B8" strokeWidth="0.8" fill="none" opacity="0.3" />

          {/* Minimal Platinum Facet Corner Nodes */}
          <circle cx="100" cy="16" r="3" fill="#475569" />
          <circle cx="180" cy="96" r="3" fill="#475569" />
          <circle cx="100" cy="176" r="3" fill="#475569" />
          <circle cx="20" cy="96" r="3" fill="#475569" />

          {/* Concentric Geometric Rings */}
          <circle cx="100" cy="96" r="54" stroke="url(#platGrad)" strokeWidth="1" fill="none" opacity="0.6" />

          {/* Center Monogram Emblem S */}
          <circle cx="100" cy="96" r="34" fill="#F8FAFC" stroke="url(#silverGrad)" strokeWidth="1.5" />
          <text
            x="100"
            y="103"
            fontFamily="'Syne', 'Plus Jakarta Sans', sans-serif"
            fontSize="26"
            fontWeight="700"
            fill="#0F172A"
            textAnchor="middle"
          >
            S
          </text>

          {/* Sleek Diamond Star Accent */}
          <path d="M100 48 L103 56 L111 59 L103 62 L100 70 L97 62 L89 59 L97 56 Z" fill="#64748B" opacity="0.8" />
          <path d="M100 122 L103 130 L111 133 L103 136 L100 144 L97 136 L89 133 L97 130 Z" fill="#64748B" opacity="0.8" />
        </svg>
        {variant === 'card' && (
          <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#64748B] mt-2">
            925 Sterling Fine Silver
          </span>
        )}
      </div>
    </div>
  );
};
