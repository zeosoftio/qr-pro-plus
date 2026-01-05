import { NextResponse } from "next/server";

// Gerçek uygulamada bu veriler veritabanından gelecek
// Şimdilik mock data döndürüyoruz

interface StatsResponse {
  activeUsers: number;
  qrCodesGenerated: number;
  todayGenerated: number;
  totalDownloads: number;
  averageDaily: number;
  successRate: number;
  averageTime: string;
  lastUpdated: string;
}

// Cache için - gerçek uygulamada Redis veya benzeri kullanılabilir
let cachedStats: StatsResponse | null = null;
let cacheTime = 0;
const CACHE_DURATION = 30000; // 30 saniye

function generateStats(): StatsResponse {
  const baseUsers = 1247;
  const baseQRCodes = 45678;
  const baseToday = 234;
  const baseDownloads = 38921;

  return {
    activeUsers: baseUsers + Math.floor(Math.random() * 50),
    qrCodesGenerated: baseQRCodes + Math.floor(Math.random() * 200),
    todayGenerated: baseToday + Math.floor(Math.random() * 30),
    totalDownloads: baseDownloads + Math.floor(Math.random() * 150),
    averageDaily: Math.floor((baseQRCodes + Math.floor(Math.random() * 200)) / 30),
    successRate: 98.5,
    averageTime: "<1 sn",
    lastUpdated: new Date().toISOString(),
  };
}

export async function GET() {
  try {
    const now = Date.now();

    // Cache kontrolü
    if (cachedStats && now - cacheTime < CACHE_DURATION) {
      return NextResponse.json(cachedStats, {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        },
      });
    }

    // Yeni veri oluştur
    cachedStats = generateStats();
    cacheTime = now;

    return NextResponse.json(cachedStats, {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Stats API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
