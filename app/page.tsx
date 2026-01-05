"use client";

import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { usePathname } from "next/navigation";
import { BannerAd, SidebarAd, ResponsiveAd } from "@/components/AdSense";
import { PremiumBadge, PlanBadge } from "@/components/PremiumBadge";
import { ContentSection } from "@/components/ContentSection";
import { StatsSection } from "@/components/StatsSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getCurrentPlan, hasFeatureAccess } from "@/lib/subscription";

export default function Home() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(256);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [fgColor, setFgColor] = useState("#000000");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoSize, setLogoSize] = useState(60);
  const pathname = usePathname();
  
  const currentPlan = getCurrentPlan();
  const isPremium = currentPlan !== "free";

  // Dynamic metadata update for SEO
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Update page title dynamically
      document.title = text
        ? `QR Kod: ${text.substring(0, 50)}${text.length > 50 ? "..." : ""} | QR Pro Plus`
        : "QR Kod Üretici - Ücretsiz QR Kod Oluştur | QR Pro Plus";

      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute(
          "content",
          text
            ? `QR kod oluşturuldu: ${text.substring(0, 150)}${text.length > 150 ? "..." : ""}`
            : "Ücretsiz, hızlı ve kolay QR kod oluşturma aracı. Logo ekleyin, renkleri özelleştirin ve yüksek kaliteli QR kodlar oluşturun."
        );
      }

      // Update canonical URL
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute("href", `${window.location.origin}${pathname}`);
      }
    }
  }, [text, pathname]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Sadece resim dosyalarını kabul et
    if (!file.type.startsWith("image/")) {
      alert("Lütfen bir resim dosyası seçin");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setLogoUrl(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeLogo = () => {
    setLogoUrl(null);
  };

  const downloadQR = () => {
    const svg = document.getElementById("qr-code-svg");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    canvas.width = size;
    canvas.height = size;

    const triggerDownload = (pngFile: string) => {
      try {
        const downloadLink = document.createElement("a");
        downloadLink.download = `qr-code-${Date.now()}.png`;
        downloadLink.href = pngFile;
        downloadLink.style.display = "none";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        
        // Link'i güvenli bir şekilde kaldır
        setTimeout(() => {
          if (downloadLink.parentNode) {
            downloadLink.parentNode.removeChild(downloadLink);
          }
        }, 100);
      } catch (err) {
        console.error("Download error:", err);
        // Fallback: URL oluştur
        const url = pngFile;
        const link = document.createElement("a");
        link.href = url;
        link.download = `qr-code-${Date.now()}.png`;
        link.click();
      }
    };

    img.onload = () => {
      if (!ctx) return;
      
      ctx.drawImage(img, 0, 0);
      
      // Logo varsa onu da ekle
      if (logoUrl) {
        const logoImg = new Image();
        logoImg.crossOrigin = "anonymous";
        logoImg.onload = () => {
          const logoX = (size - logoSize) / 2;
          const logoY = (size - logoSize) / 2;
          ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
          
          const pngFile = canvas.toDataURL("image/png");
          triggerDownload(pngFile);
        };
        logoImg.onerror = () => {
          // Logo yüklenemezse logo olmadan indir
          const pngFile = canvas.toDataURL("image/png");
          triggerDownload(pngFile);
        };
        logoImg.src = logoUrl;
      } else {
        const pngFile = canvas.toDataURL("image/png");
        triggerDownload(pngFile);
      }
    };

    img.onerror = () => {
      console.error("QR kod görüntüsü yüklenemedi");
    };

    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-200/50 bg-white/80 backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-900/80">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 dark:text-slate-50">QR Pro Plus</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Developer Edition</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <PlanBadge plan={currentPlan} />
              {!isPremium && <PremiumBadge />}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Canlı İstatistikler */}
        <StatsSection />

        {/* Header Altı Reklam - Sadece içerikli sayfalarda göster */}
        <BannerAd className="my-6" />

        <div className="rounded-2xl border border-slate-200/50 bg-white/50 p-6 shadow-2xl backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-900/50 sm:p-8 lg:p-12">
          {/* Header */}
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
              QR Kod Üretici
            </h2>
            <p className="mb-4 text-lg text-slate-600 dark:text-slate-400">
              Metin, URL veya herhangi bir veri için profesyonel QR kodlar oluşturun
            </p>
            <p className="mx-auto max-w-2xl text-sm text-slate-500 dark:text-slate-400">
              Ücretsiz, hızlı ve kolay QR kod oluşturma aracı. Logo ekleyin, renkleri özelleştirin ve yüksek kaliteli QR kodlar oluşturun. 
              Kayıt gerektirmez, gizlilik odaklı - tüm işlemler tarayıcınızda gerçekleşir.
            </p>
          </div>

          {/* İçerik Arası Reklam (Mobil) - İçerik arasında */}
          <ResponsiveAd className="mb-6 lg:hidden" />

          <div className="grid gap-8 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px]">
            {/* Input Section */}
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="qr-text"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  <span>QR Kod İçeriği</span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">data</span>
                </label>
                <textarea
                  id="qr-text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="// Metin, URL veya veri girin..."
                  className="font-mono w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 backdrop-blur-sm transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-50 dark:placeholder-slate-500 dark:focus:border-blue-400 dark:focus:bg-slate-800 dark:focus:ring-blue-400/20"
                  rows={4}
                />
              </div>

              {/* Size Control */}
              <div>
                <label
                  htmlFor="qr-size"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  <span>Boyut</span>
                  <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">{size}px</span>
                </label>
                <input
                  id="qr-size"
                  type="range"
                  min="128"
                  max="512"
                  step="32"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-700 accent-blue-500"
                  style={{
                    background: `linear-gradient(to right, rgb(59 130 246) 0%, rgb(59 130 246) ${((size - 128) / (512 - 128)) * 100}%, rgb(226 232 240) ${((size - 128) / (512 - 128)) * 100}%, rgb(226 232 240) 100%)`,
                  }}
                />
                <div className="mt-1 flex justify-between font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span>128</span>
                  <span>512</span>
                </div>
              </div>

              {/* Color Controls */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="bg-color"
                    className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
                  >
                    <span>Arka Plan</span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">bg</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="bg-color"
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="h-10 w-20 cursor-pointer rounded-lg border-2 border-slate-300 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700"
                    />
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="font-mono flex-1 rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 backdrop-blur-sm transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-50 dark:focus:border-blue-400 dark:focus:bg-slate-800 dark:focus:ring-blue-400/20"
                      placeholder="#ffffff"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="fg-color"
                    className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
                  >
                    <span>Ön Plan</span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">fg</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="fg-color"
                      type="color"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="h-10 w-20 cursor-pointer rounded-lg border-2 border-slate-300 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700"
                    />
                    <input
                      type="text"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="font-mono flex-1 rounded-lg border border-slate-300 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 backdrop-blur-sm transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-50 dark:focus:border-blue-400 dark:focus:bg-slate-800 dark:focus:ring-blue-400/20"
                      placeholder="#000000"
                    />
                  </div>
                </div>
              </div>

              {/* Logo Upload */}
              <div>
                <label
                  htmlFor="logo-upload"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  <span>Logo/İkon</span>
                  {logoUrl && (
                    <span className="font-mono text-xs text-green-600 dark:text-green-400">✓ loaded</span>
                  )}
                </label>
                <div className="space-y-3">
                  {logoUrl ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 rounded-lg border border-zinc-300 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-800">
                        <img
                          src={logoUrl}
                          alt="Logo önizleme"
                          className="h-12 w-12 rounded object-contain"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            Logo yüklendi
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Boyut: {logoSize}px
                          </p>
                        </div>
                        <button
                          onClick={removeLogo}
                          className="rounded-lg bg-red-100 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
                        >
                          Kaldır
                        </button>
                      </div>
                      <div>
                        <label
                          htmlFor="logo-size"
                          className="mb-1 block text-xs text-zinc-600 dark:text-zinc-400"
                        >
                          Logo Boyutu: {logoSize}px
                        </label>
                        <input
                          id="logo-size"
                          type="range"
                          min="30"
                          max={Math.min(size * 0.3, 120)}
                          step="5"
                          value={logoSize}
                          onChange={(e) => setLogoSize(Number(e.target.value))}
                          className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 dark:bg-zinc-700"
                        />
                      </div>
                    </div>
                  ) : (
                    <label
                      htmlFor="logo-upload"
                      className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-white p-8 transition-all hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-md dark:border-slate-700 dark:from-slate-800/50 dark:to-slate-900/50 dark:hover:border-blue-500 dark:hover:bg-blue-950/20"
                    >
                      <svg
                        className="mb-2 h-8 w-8 text-zinc-400 dark:text-zinc-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                        Logo yüklemek için tıklayın
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-500">
                        PNG, JPG, SVG (max 2MB)
                      </span>
                    </label>
                  )}
                  <input
                    id="logo-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            {/* QR Code Display Section */}
            <div className="flex flex-col items-center justify-center space-y-6">
              <div className="flex items-center justify-center rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 shadow-inner dark:border-slate-800 dark:from-slate-900 dark:to-slate-800">
                {text ? (
                  <div id="qr-code-container" className="relative rounded-xl bg-white p-4 shadow-2xl dark:bg-slate-950">
                    <QRCodeSVG
                      id="qr-code-svg"
                      value={text}
                      size={size}
                      bgColor={bgColor}
                      fgColor={fgColor}
                      level="M"
                      includeMargin={true}
                      imageSettings={
                        logoUrl
                          ? {
                              src: logoUrl,
                              height: logoSize,
                              width: logoSize,
                              excavate: true,
                            }
                          : undefined
                      }
                    />
                  </div>
                ) : (
                  <div className="flex h-64 w-64 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/50 dark:border-slate-700 dark:bg-slate-800/30">
                    <div className="text-center">
                      <svg className="mx-auto mb-3 h-12 w-12 text-slate-400 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                      </svg>
                      <p className="font-mono text-sm text-slate-500 dark:text-slate-400">
                        // QR kod önizlemesi
                        <br />
                        <span className="text-slate-400 dark:text-slate-500">yukarıdaki alana veri girin</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {text && (
                <button
                  onClick={downloadQR}
                  className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/40 active:scale-[0.98]"
                >
                  <span className="relative flex items-center justify-center gap-2">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    QR Kodu İndir (PNG)
                  </span>
                </button>
              )}
            </div>

            {/* Sidebar Reklam (Desktop) */}
            <div className="hidden lg:block">
              <div className="sticky top-4">
                <SidebarAd />
                {/* İçerik Arası Reklam (Desktop) */}
                <ResponsiveAd className="mt-4" />
              </div>
            </div>
          </div>

          {/* Quick Examples */}
          <div className="mt-10 border-t border-slate-200/50 pt-8 dark:border-slate-800/50">
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
              <span>Hızlı Örnekler</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">examples</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "URL", value: "https://example.com" },
                { label: "Text", value: "Merhaba Dünya!" },
                { label: "WiFi", value: "WIFI:T:WPA;S:MyNetwork;P:password123;;" },
                { label: "Phone", value: "tel:+905551234567" },
              ].map((example) => (
                <button
                  key={example.value}
                  onClick={() => setText(example.value)}
                  className="group rounded-lg border border-slate-300 bg-white/50 px-3 py-2 text-xs font-medium text-slate-700 backdrop-blur-sm transition-all hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:bg-blue-950/30 dark:hover:text-blue-400"
                >
                  <span className="font-mono text-[10px] text-slate-400 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400">
                    {example.label}:
                  </span>{" "}
                  <span className="font-mono">
                    {example.value.length > 18 ? `${example.value.substring(0, 18)}...` : example.value}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Değerli İçerik Bölümleri - AdSense politikalarına uygun */}
        <ContentSection />

        {/* Footer Üstü Reklam - İçerik sonrası */}
        <BannerAd className="mt-8" />
      </main>
    </div>
  );
}
