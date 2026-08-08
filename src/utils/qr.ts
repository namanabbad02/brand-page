import QRCode from 'qrcode';

export interface QROptions {
  size?: number;
  margin?: number;
  darkColor?: string;
  lightColor?: string;
  accentColor?: string;
  emblemText?: string;
  fontFamily?: string;
}

/**
 * Ensures URL has proper protocol prefix for valid QR codes and navigation.
 */
export function formatUrlForNavigation(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Generate high-resolution PNG Canvas with embedded monogram badge (E for Embellish, S for Shree Silver).
 */
export async function generateQRCanvas(
  url: string,
  options: QROptions = {}
): Promise<string> {
  const {
    size = 1000,
    margin = 2,
    darkColor = '#1C1C1C',
    lightColor = '#FFFFFF',
    accentColor = '#B99247',
    emblemText = 'E',
    fontFamily = "'Playfair Display', Georgia, serif",
  } = options;

  const formattedUrl = formatUrlForNavigation(url);

  // Offscreen canvas
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  await QRCode.toCanvas(canvas, formattedUrl, {
    errorCorrectionLevel: 'H', // High error correction level allows overlay without breaking scan
    width: size,
    margin,
    color: {
      dark: darkColor,
      light: lightColor,
    },
  });

  const ctx = canvas.getContext('2d');
  if (ctx) {
    const badgeSize = size * 0.22;
    const center = size / 2;
    const badgeX = center - badgeSize / 2;
    const badgeY = center - badgeSize / 2;
    const borderRadius = badgeSize * 0.24;

    ctx.save();

    // Soft drop shadow under central monogram badge
    ctx.shadowColor = 'rgba(0, 0, 0, 0.12)';
    ctx.shadowBlur = size * 0.015;
    ctx.shadowOffsetY = size * 0.005;

    // Draw background rounded square for emblem
    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY, badgeSize, badgeSize, borderRadius);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Reset shadow for border & text
    ctx.shadowColor = 'transparent';

    // Accent border around center badge
    ctx.lineWidth = size * 0.008;
    ctx.strokeStyle = accentColor;
    ctx.stroke();

    // Draw Monogram character in center
    ctx.fillStyle = darkColor;
    ctx.font = `600 ${badgeSize * 0.52}px ${fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emblemText, center, center - badgeSize * 0.02);

    // Accent dot underneath monogram
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.arc(center, center + badgeSize * 0.29, badgeSize * 0.035, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  return canvas.toDataURL('image/png');
}

/**
 * Trigger download of QR code image (PNG)
 */
export function downloadQRImage(dataUrl: string, filename: string = 'jewellery-brand-qr.png') {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
