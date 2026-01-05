// SEO Configuration and Dynamic Metadata

export interface SEOData {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
}

export const defaultSEO: SEOData = {
  title: "QR Kod Üretici - Ücretsiz QR Kod Oluştur | QR Pro Plus",
  description:
    "Ücretsiz, hızlı ve kolay QR kod oluşturma aracı. Logo ekleyin, renkleri özelleştirin ve yüksek kaliteli QR kodlar oluşturun. Kayıt gerektirmez, gizlilik odaklı.",
  keywords: [
    "qr kod",
    "qr kod oluştur",
    "ücretsiz qr kod",
    "qr code generator",
    "qr code maker",
    "türkiye qr kod",
    "logo qr kod",
    "özel qr kod",
    "qr kod indir",
    "hızlı qr kod",
  ],
  image: "/og-image.png",
  url: "https://qrproplus.com",
  type: "website",
};

export function generateStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "QR Pro Plus",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "TRY",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "1247",
    },
    description: defaultSEO.description,
    url: defaultSEO.url,
  };
}

export function generateFAQStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "QR kodlar ücretsiz mi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Evet, temel QR kod oluşturma özellikleri tamamen ücretsizdir. Kayıt olmadan kullanabilirsiniz.",
        },
      },
      {
        "@type": "Question",
        name: "Hangi formatlarda indirebilirim?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Şu anda PNG formatında yüksek kaliteli QR kodlar indirebilirsiniz. SVG ve PDF formatları yakında eklenecek.",
        },
      },
      {
        "@type": "Question",
        name: "Logo eklemek ücretsiz mi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Evet, temel logo ekleme özelliği ücretsizdir. Pro plan ile daha fazla özelleştirme seçeneği sunulmaktadır.",
        },
      },
      {
        "@type": "Question",
        name: "QR kodlarım güvende mi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Evet, tüm QR kodlar tarayıcınızda oluşturulur ve hiçbir veri sunucularımıza gönderilmez. Gizliliğiniz korunur.",
        },
      },
    ],
  };
}

export function generateBreadcrumbStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: defaultSEO.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "QR Kod Üretici",
        item: `${defaultSEO.url}/`,
      },
    ],
  };
}
