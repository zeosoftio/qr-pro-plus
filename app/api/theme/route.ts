import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

// Theme preference API
// Gerçek uygulamada veritabanına kaydedilebilir

export async function GET() {
  try {
    const cookieStore = await cookies();
    const theme = cookieStore.get("theme")?.value || "system";

    return NextResponse.json(
      { theme },
      {
        headers: {
          "Cache-Control": "public, max-age=3600",
        },
      }
    );
  } catch (error) {
    console.error("Theme GET error:", error);
    return NextResponse.json(
      { theme: "system" },
      { status: 200 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { theme } = body;

    // Theme validation
    if (!["light", "dark", "system"].includes(theme)) {
      return NextResponse.json(
        { error: "Invalid theme value" },
        { status: 400 }
      );
    }

    const response = NextResponse.json({ success: true, theme });

    // Cookie'ye kaydet (1 yıl geçerli)
    response.cookies.set("theme", theme, {
      httpOnly: false, // Client-side erişim için
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 365, // 1 yıl
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Theme POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
