# QR Pro Plus - QR Kod Üretici

Modern ve kullanıcı dostu QR kod üretici uygulaması. Metin, URL veya herhangi bir veri için özelleştirilebilir QR kodlar oluşturun.

## Özellikler

- ✅ Gerçek zamanlı QR kod oluşturma
- ✅ Özelleştirilebilir boyut ve renkler
- ✅ Logo/ikon ekleme desteği
- ✅ PNG formatında indirme
- ✅ WiFi, telefon, URL gibi hızlı örnekler
- ✅ Dark mode desteği
- ✅ Mobil uyumlu tasarım
- ✅ Google AdSense entegrasyonu

## Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
npm install
# veya
yarn install
# veya
pnpm install
```

### 2. Google AdSense Yapılandırması (Opsiyonel)

Reklam göstermek için `.env.local` dosyası oluşturun:

```bash
# .env.local dosyası oluşturun
touch .env.local
```

`.env.local` dosyasına AdSense bilgilerinizi ekleyin:

```env
# AdSense Publisher ID (ca-pub- ile başlayan)
NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-1234567890123456

# Alternatif olarak Client ID
# NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-1234567890123456
```

**AdSense ID'nizi Nasıl Bulursunuz?**

1. [Google AdSense](https://www.google.com/adsense) hesabınıza giriş yapın
2. Hesap → Hesap bilgileri bölümüne gidin
3. Publisher ID'nizi kopyalayın (ca-pub- ile başlayan)

### 3. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

## Reklam Yerleştirme

Uygulama aşağıdaki konumlarda reklam gösterir:

1. **Header Altı**: Sayfa başında banner reklam
2. **Sidebar (Desktop)**: QR kod yanında dikey reklam (sadece büyük ekranlarda)
3. **İçerik Arası**: Mobil ve desktop için responsive reklamlar
4. **Footer Üstü**: Sayfa sonunda banner reklam

Reklamlar otomatik olarak responsive'dir ve AdSense kurallarına uygundur.

## Proje Yapısı

```
qr-app/
├── app/
│   ├── page.tsx          # Ana sayfa (QR kod üretici)
│   ├── layout.tsx        # Root layout (AdSense script)
│   └── globals.css       # Global stiller
├── components/
│   └── AdSense.tsx       # AdSense reklam componentleri
├── lib/
│   └── adsense.ts        # AdSense yapılandırması
└── package.json
```

## Teknolojiler

- **Next.js 16.1.1** - React framework
- **React 19.2.3** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **qrcode.react** - QR kod üretimi
- **Google AdSense** - Reklam entegrasyonu

## 🚀 Deploy

Detaylı deployment talimatları için [DEPLOYMENT.md](./DEPLOYMENT.md) dosyasına bakın.

### Hızlı Başlangıç

1. **GitHub'a Yükle:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/KULLANICI_ADI/qr-pro-plus.git
   git push -u origin main
   ```

2. **Vercel'de Deploy:**
   - [Vercel](https://vercel.com) hesabınıza giriş yapın
   - "Add New Project" → GitHub repo'nuzu seçin
   - Environment variables ekleyin (aşağıya bakın)
   - "Deploy" butonuna tıklayın

### Environment Variables (Vercel)

Vercel dashboard'da şu environment variables'ları ekleyin:

**Gerekli:**
- `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` = AdSense Publisher ID'niz (ca-pub-...)

**İsteğe Bağlı:**
- `NEXT_PUBLIC_ADSENSE_CLIENT_ID` = AdSense Client ID
- `NEXT_PUBLIC_ADSENSE_HEADER_BANNER` = Header banner ad slot ID
- `NEXT_PUBLIC_ADSENSE_SIDEBAR` = Sidebar ad slot ID
- `NEXT_PUBLIC_ADSENSE_FOOTER_BANNER` = Footer banner ad slot ID
- `NEXT_PUBLIC_ADSENSE_IN_CONTENT` = In-content ad slot ID

**Not:** Environment variables ekledikten sonra "Redeploy" yapmanız gerekir.

## Lisans

Bu proje özel bir projedir.
