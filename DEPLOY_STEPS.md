# 🚀 Hızlı Deploy Adımları

## ⚡ Hızlı Başlangıç (5 Dakika)

### 1. Commit ve Push

```bash
# qr-app klasörüne gidin
cd qr-app

# Commit yapın
git commit -m "feat: QR Pro Plus - Tam özellikli QR kod üretici

✨ Özellikler:
- QR kod oluşturma ve özelleştirme
- Logo/ikon ekleme
- Dark theme sistemi
- Google AdSense entegrasyonu
- Canlı istatistikler
- SEO optimizasyonu
- Responsive tasarım"

# GitHub'da repository oluşturun (aşağıdaki adımlara bakın)
# Sonra push edin:
git remote add origin https://github.com/KULLANICI_ADI/qr-pro-plus.git
git branch -M main
git push -u origin main
```

### 2. GitHub Repository Oluştur

1. https://github.com/new adresine gidin
2. Repository adı: `qr-pro-plus`
3. Description: "Modern QR kod üretici - QR Pro Plus"
4. Public veya Private seçin
5. **"Create repository"** tıklayın
6. URL'yi kopyalayın (yukarıdaki komutta kullanın)

### 3. Vercel Deploy

1. https://vercel.com/new adresine gidin
2. GitHub ile giriş yapın
3. Repository'nizi seçin (`qr-pro-plus`)
4. **"Import"** tıklayın
5. **Environment Variables** ekleyin (aşağıya bakın)
6. **"Deploy"** tıklayın

### 4. Environment Variables (Vercel)

Vercel dashboard'da **Settings → Environment Variables** bölümüne gidin ve ekleyin:

```
NEXT_PUBLIC_ADSENSE_PUBLISHER_ID = ca-pub-XXXXXXXXXXXXXX
```

**ÖNEMLİ:** Environment variable ekledikten sonra **"Redeploy"** yapın!

## ✅ Tamamlandı!

Artık siteniz canlıda: `https://qr-pro-plus.vercel.app`

Her GitHub push'unda otomatik deploy olur! 🎉
