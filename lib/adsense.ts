// Google AdSense Configuration
// AdSense Publisher ID'nizi buraya ekleyin
// Örnek: "ca-pub-1234567890123456"
export const ADSENSE_PUBLISHER_ID = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || "";

// AdSense Auto Ads için
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

// Reklam birimleri için ID'ler (AdSense panelinden alınacak)
export const AD_UNITS = {
  // Header altı banner
  HEADER_BANNER: process.env.NEXT_PUBLIC_ADSENSE_HEADER_BANNER || "",
  // Sidebar reklam
  SIDEBAR: process.env.NEXT_PUBLIC_ADSENSE_SIDEBAR || "",
  // Footer üstü banner
  FOOTER_BANNER: process.env.NEXT_PUBLIC_ADSENSE_FOOTER_BANNER || "",
  // İçerik arası responsive
  IN_CONTENT: process.env.NEXT_PUBLIC_ADSENSE_IN_CONTENT || "",
};
