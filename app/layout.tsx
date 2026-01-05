import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ADSENSE_PUBLISHER_ID, ADSENSE_CLIENT_ID } from "@/lib/adsense";
import {
  defaultSEO,
  generateStructuredData,
  generateFAQStructuredData,
  generateBreadcrumbStructuredData,
} from "@/lib/seo";
import { ThemeProvider } from "@/contexts/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const adClientId = ADSENSE_CLIENT_ID || (ADSENSE_PUBLISHER_ID ? `ca-pub-${ADSENSE_PUBLISHER_ID}` : "");

export const metadata: Metadata = {
  title: {
    default: defaultSEO.title,
    template: `%s | ${defaultSEO.title}`,
  },
  description: defaultSEO.description,
  keywords: defaultSEO.keywords,
  authors: [{ name: "QR Pro Plus" }],
  creator: "QR Pro Plus",
  publisher: "QR Pro Plus",
  metadataBase: new URL(defaultSEO.url || "https://qrproplus.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: defaultSEO.type || "website",
    locale: "tr_TR",
    url: defaultSEO.url,
    title: defaultSEO.title,
    description: defaultSEO.description,
    siteName: "QR Pro Plus",
    images: [
      {
        url: defaultSEO.image || "/og-image.png",
        width: 1200,
        height: 630,
        alt: "QR Pro Plus - QR Kod Üretici",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultSEO.title,
    description: defaultSEO.description,
    images: [defaultSEO.image || "/og-image.png"],
    creator: "@qrproplus",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Google Search Console verification code buraya eklenecek
    // google: "verification-code",
  },
  ...(adClientId && {
    other: {
      "google-adsense-account": adClientId,
    },
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          {/* Structured Data for SEO */}
          <Script
            id="structured-data-app"
            type="application/ld+json"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateStructuredData()),
            }}
          />
          <Script
            id="structured-data-faq"
            type="application/ld+json"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateFAQStructuredData()),
            }}
          />
          <Script
            id="structured-data-breadcrumb"
            type="application/ld+json"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(generateBreadcrumbStructuredData()),
            }}
          />

          {adClientId && (
            <>
              <Script
                id="adsbygoogle-init"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                  __html: `
                    try {
                      (window.adsbygoogle = window.adsbygoogle || []).push({
                        google_ad_client: "${adClientId}",
                        enable_page_level_ads: true
                      });
                    } catch (e) {
                      console.error("AdSense init error:", e);
                    }
                  `,
                }}
              />
              <Script
                async
                src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClientId}`}
                crossOrigin="anonymous"
                strategy="afterInteractive"
              />
            </>
          )}
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
