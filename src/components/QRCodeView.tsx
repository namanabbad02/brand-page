import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandConfig } from '../config/brands';
import { generateQRCanvas, downloadQRImage } from '../utils/qr';
import { Download, ExternalLink, ArrowLeft, Sparkles, MessageCircle } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './Icons';

interface QRCodeViewProps {
  brand: BrandConfig;
  platform: 'whatsapp' | 'instagram';
  onBack: () => void;
}

export const QRCodeView: React.FC<QRCodeViewProps> = ({ brand, platform, onBack }) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(true);

  const isEmbellish = brand.id === 'embellish';
  const targetUrl = platform === 'whatsapp' ? brand.whatsapp : brand.instagram;
  const platformTitle = platform === 'whatsapp' ? 'WhatsApp Concierge' : 'Instagram Collection';
  const handleText = platform === 'whatsapp' ? brand.phoneDisplay : brand.instagramHandle;

  useEffect(() => {
    let isMounted = true;
    setIsGenerating(true);

    generateQRCanvas(targetUrl, {
      size: 900,
      margin: 2,
      darkColor: brand.textColor,
      lightColor: '#FFFFFF',
      accentColor: brand.accentColor,
      emblemText: brand.monogram,
      fontFamily: isEmbellish ? "'Playfair Display', Georgia, serif" : "'Syne', sans-serif",
    })
      .then((dataUrl) => {
        if (isMounted) {
          setQrDataUrl(dataUrl);
          setIsGenerating(false);
        }
      })
      .catch((err) => {
        console.error('Failed to generate QR code:', err);
        if (isMounted) setIsGenerating(false);
      });

    return () => {
      isMounted = false;
    };
  }, [targetUrl, brand, isEmbellish]);

  const handleDownload = () => {
    if (qrDataUrl) {
      const filename = `${brand.slug}-${platform}-qr.png`;
      downloadQRImage(qrDataUrl, filename);
    }
  };

  const handleOpenDirectly = () => {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full min-h-[80vh] flex flex-col items-center justify-center my-6 px-4"
    >
      {/* Return to Card Back Button */}
      <button
        onClick={onBack}
        className={`mb-6 px-4 py-2 rounded-full text-xs font-medium border flex items-center gap-2 transition-all duration-300 ${
          isEmbellish
            ? 'bg-white hover:bg-[#F3EFE6] text-[#1C1C1C] border-[#1C1C1C]/10'
            : 'bg-white hover:bg-[#E2E8F0] text-[#0F172A] border-[#0F172A]/10'
        }`}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Card</span>
      </button>

      {/* Exhibition QR Card Container */}
      <div
        className={`w-full max-w-sm sm:max-w-md bg-white rounded-3xl p-6 sm:p-8 pt-8 border ${
          isEmbellish ? 'border-[#B99247]/30 shadow-luxury-qr' : 'border-[#94A3B8]/30 shadow-silver-qr'
        } flex flex-col items-center text-center relative z-10`}
      >
        {/* Subtle Corner Accents */}
        <div className={`absolute top-4 left-4 w-4 h-4 border-t border-l ${isEmbellish ? 'border-[#B99247]/40' : 'border-[#64748B]/40'}`} />
        <div className={`absolute top-4 right-4 w-4 h-4 border-t border-r ${isEmbellish ? 'border-[#B99247]/40' : 'border-[#64748B]/40'}`} />
        <div className={`absolute bottom-4 left-4 w-4 h-4 border-b border-l ${isEmbellish ? 'border-[#B99247]/40' : 'border-[#64748B]/40'}`} />
        <div className={`absolute bottom-4 right-4 w-4 h-4 border-b border-r ${isEmbellish ? 'border-[#B99247]/40' : 'border-[#64748B]/40'}`} />

        {/* Brand Header & Logo inside QR view */}
        <div className="mb-4 space-y-2 flex flex-col items-center">
          <img
            src={brand.logo}
            alt={brand.name}
            className="h-10 sm:h-12 w-auto object-contain max-w-[180px] select-none mb-1"
          />
          <div className="flex items-center justify-center gap-1.5">
            {platform === 'whatsapp' ? (
              <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
            ) : (
              <InstagramIcon className="w-4 h-4 text-[#E1306C]" />
            )}
            <span className={`text-[10px] font-bold tracking-[0.25em] uppercase ${
              isEmbellish ? 'text-[#B99247]' : 'text-[#64748B]'
            }`}>
              {platformTitle}
            </span>
          </div>
          <h3 className={`text-xl sm:text-2xl font-normal ${
            isEmbellish ? 'font-serif text-[#1C1C1C]' : 'font-shree-heading text-[#0F172A]'
          }`}>
            Scan to Connect
          </h3>
          <p className="text-xs text-[#1C1C1C]/60 font-light">
            {handleText}
          </p>
        </div>

        {/* QR Code Graphic Box */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-3 bg-white rounded-2xl p-3 flex items-center justify-center border border-[#1C1C1C]/5 shadow-inner">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center"
              >
                <Sparkles className={`w-8 h-8 animate-pulse ${isEmbellish ? 'text-[#B99247]' : 'text-[#64748B]'}`} />
              </motion.div>
            ) : (
              <motion.img
                key={targetUrl}
                src={qrDataUrl}
                alt={`QR code for ${brand.name} ${platformTitle}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-contain rounded-xl select-none"
              />
            )}
          </AnimatePresence>
        </div>

        <p className="mt-2 text-xs text-[#1C1C1C]/60 font-medium">
          Point smartphone camera or QR reader at code
        </p>

        {/* Primary Action Buttons */}
        <div className="w-full mt-6 space-y-3">
          <button
            onClick={handleOpenDirectly}
            className={`w-full py-3.5 px-6 rounded-2xl font-medium text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 text-white transition-all duration-300 shadow-md ${
              platform === 'whatsapp'
                ? 'bg-[#25D366] hover:bg-[#20bd5a]'
                : 'bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] hover:opacity-95'
            }`}
          >
            <span>Open {platform === 'whatsapp' ? 'WhatsApp' : 'Instagram'} Directly</span>
            <ExternalLink className="w-4 h-4" />
          </button>

          <button
            onClick={handleDownload}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-medium transition-colors flex items-center justify-center gap-1.5 ${
              isEmbellish
                ? 'text-[#B99247] hover:bg-[#F3EFE6]'
                : 'text-[#475569] hover:bg-[#E2E8F0]'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Printable QR Pass</span>
          </button>
        </div>

      </div>
    </motion.section>
  );
};
