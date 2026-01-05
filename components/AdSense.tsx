"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

// Client-side environment variables
// Next.js'te NEXT_PUBLIC_ prefix'li değişkenler client-side'da kullanılabilir
const getAdSenseId = () => {
  if (typeof window === "undefined") {
    // Server-side'da boş döndür
    return "";
  }
  // Client-side'da environment variables'a erişim
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || "";
  
  if (clientId) return clientId;
  if (publisherId) {
    // Eğer zaten ca-pub- ile başlıyorsa olduğu gibi döndür
    if (publisherId.startsWith("ca-pub-")) {
      return publisherId;
    }
    // Değilse ekle
    return `ca-pub-${publisherId}`;
  }
  return "";
};

interface AdSenseProps {
  adSlot?: string;
  adFormat?: "auto" | "rectangle" | "vertical" | "horizontal";
  style?: React.CSSProperties;
  className?: string;
  fullWidthResponsive?: boolean;
}

export default function AdSense({
  adSlot,
  adFormat = "auto",
  style,
  className = "",
  fullWidthResponsive = true,
}: AdSenseProps) {
  const adClientId = getAdSenseId();
  const adInitialized = useRef(false);

  useEffect(() => {
    // Sadece bir kez çalıştır
    if (adInitialized.current) return;
    
    try {
      if (typeof window !== "undefined" && window.adsbygoogle && adClientId) {
        // Element'in DOM'da olduğundan emin ol
        const adElement = document.querySelector(`.adsbygoogle[data-ad-client="${adClientId}"]`);
        if (adElement && !adElement.hasAttribute("data-adsbygoogle-status")) {
          window.adsbygoogle.push({});
          adInitialized.current = true;
        }
      }
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, [adClientId]);

  // AdSense ID yoksa reklam gösterme
  if (!adClientId) {
    return null; // Reklam yoksa hiçbir şey gösterme (production'da)
  }

  return (
    <div className={`adsense-container ${className}`} style={style}>
      <ins
        className="adsbygoogle"
        style={{
          display: "block",
          ...(fullWidthResponsive && { width: "100%" }),
          ...style,
        }}
        data-ad-client={adClientId}
        data-ad-slot={adSlot || undefined}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}

// Banner reklam component
export function BannerAd({ className = "" }: { className?: string }) {
  return (
    <div className={`my-4 ${className}`}>
      <AdSense
        adFormat="horizontal"
        fullWidthResponsive={true}
        className="min-h-[90px] w-full"
      />
    </div>
  );
}

// Sidebar reklam component
export function SidebarAd({ className = "" }: { className?: string }) {
  return (
    <div className={`my-4 ${className}`}>
      <AdSense
        adFormat="vertical"
        fullWidthResponsive={true}
        className="min-h-[250px] w-full"
      />
    </div>
  );
}

// Responsive reklam component
export function ResponsiveAd({ className = "" }: { className?: string }) {
  return (
    <div className={`my-6 ${className}`}>
      <AdSense
        adFormat="auto"
        fullWidthResponsive={true}
        className="min-h-[100px] w-full"
      />
    </div>
  );
}
