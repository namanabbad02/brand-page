import React from 'react';

interface EmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Emblem: React.FC<EmblemProps> = ({ size = 'md', className = '' }) => {
  const dimensionClass = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  }[size];

  const fontSizeClass = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  }[size];

  return (
    <div className={`relative inline-flex items-center justify-center ${dimensionClass} ${className}`}>
      {/* Outer subtle gold ring */}
      <div className="absolute inset-0 rounded-full border border-[#B99247]/30 scale-100" />
      {/* Inner delicate ring */}
      <div className="absolute inset-[3px] rounded-full border border-[#1C1C1C]/10 scale-95" />
      
      {/* Monogram Monolith */}
      <span className={`font-serif-luxury ${fontSizeClass} font-semibold text-[#1C1C1C] tracking-tighter select-none z-10`}>
        E
      </span>
      
      {/* Muted Gold Accent Dot */}
      <div className="absolute bottom-[18%] w-1.5 h-1.5 rounded-full bg-[#B99247] z-10" />
    </div>
  );
};
