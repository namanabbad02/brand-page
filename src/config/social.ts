/**
 * Embellish by Nakul - Social Media & Contact Links Configuration
 * 
 * Edit this single configuration file to update social links across the microsite.
 */

export interface SocialConfig {
  whatsapp: string;
  instagram: string;
  phoneDisplay?: string;
  instagramHandle?: string;
}

export const SOCIAL_LINKS: SocialConfig = {
  whatsapp: "https://wa.me/918618486616",
  instagram: "https://www.instagram.com/embellish.jewell/",
  phoneDisplay: "+91 86184 86616",
  instagramHandle: "@embellish.jewell"
};
