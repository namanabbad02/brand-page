import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateQRCanvas, downloadQRImage } from '../utils/qr';
import { Download, Sparkles } from 'lucide-react';

interface QRCardProps {
  activeUrl: string;
  activePlatformTitle: string;
}

export const QRCard: React.FC<QRCardProps> = ({ activeUrl, activePlatformTitle }) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    setIsGenerating(true);

    generateQRCanvas(activeUrl, {
      size: 800,
      margin: 2,
      darkColor: '#1C1C1C',
      lightColor: '#FFFFFF',
      emblemText: 'E',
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
  }, [activeUrl]);

  const handleDownload = () => {
    if (qrDataUrl) {
      const filename = `embellish-${activePlatformTitle.toLowerCase().replace(/\s+/g, '-')}-qr.png`;
      downloadQRImage(qrDataUrl, filename);
    }
  };

  return (
    <section className="flex flex-col items-center justify-center my-8 sm:my-12 px-4">
      {/* Large Premium White QR Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm sm:max-w-md bg-white rounded-3xl p-6 sm:p-8 border border-[#1C1C1C]/10 shadow-luxury-qr flex flex-col items-center text-center relative overflow-hidden"
      >
        {/* Subtle Luxury Corner Accents */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#B99247]/40 pointer-events-none" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#B99247]/40 pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#B99247]/40 pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#B99247]/40 pointer-events-none" />

        {/* Maison Subhead inside card */}
        <div className="mb-4">
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#B99247]">
            Maison Digital Pass
          </span>
          <h3 className="font-serif-luxury text-xl sm:text-2xl text-[#1C1C1C] font-normal mt-0.5">
            {activePlatformTitle}
          </h3>
        </div>

        {/* QR Code Container with Smooth Fade Transition */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-2 bg-white rounded-2xl p-3 flex items-center justify-center border border-[#FAF8F5]">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center text-[#B99247]"
              >
                <Sparkles className="w-8 h-8 animate-pulse" />
              </motion.div>
            ) : (
              <motion.img
                key={activeUrl}
                src={qrDataUrl}
                alt={`QR code to connect via ${activePlatformTitle}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-contain rounded-xl select-none pointer-events-none"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Scan instruction below QR */}
        <p className="mt-4 text-xs sm:text-sm font-medium text-[#1C1C1C]/70 tracking-wide">
          Scan to connect with Embellish.
        </p>

        {/* Quick Printable Download Button */}
        <button
          onClick={handleDownload}
          title="Save QR Code image for print or offline sharing"
          className="mt-4 text-[11px] font-medium text-[#B99247] hover:text-[#1C1C1C] transition-colors flex items-center gap-1.5 py-1 px-3 rounded-full hover:bg-[#FAF8F5]"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Printable QR</span>
        </button>
      </motion.div>
    </section>
  );
};
