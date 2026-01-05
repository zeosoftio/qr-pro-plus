# Deployment Guide - QR Pro Plus

Bu doküman, QR Pro Plus projesini GitHub'a yüklemek ve Vercel'de deploy etmek için adım adım talimatlar içerir.

## 📋 Ön Gereksinimler

- GitHub hesabı
- Vercel hesabı (ücretsiz)
- Node.js 18+ yüklü
- Git yüklü

## 🚀 GitHub'a Yükleme

### 1. Git Repository Oluştur

```bash
cd qr-app
git init
git add .
git commit -m "Initial commit: QR Pro Plus - QR Kod Üretici"
```

### 2. GitHub'da Yeni Repository Oluştur

1. [GitHub](https://github.com) hesabınıza giriş yapın
2. Sağ üstteki "+" butonuna tıklayın
3. "New repository" seçin
4. Repository adını girin (örn: `qr-pro-plus`)
5. Public veya Private seçin
6. "Create repository" butonuna tıklayın

### 3. Local Repository'yi GitHub'a Bağla

GitHub'da oluşturduğunuz repository'nin URL'sini kopyalayın ve şu komutları çalıştırın:

```bash
git remote add origin https://github.com/KULLANICI_ADI/qr-pro-plus.git
git branch -M main
git push -u origin main
```

**Not:** `KULLANICI_ADI` yerine GitHub kullanıcı adınızı yazın.

## ☁️ Vercel'de Deploy

### 1. Vercel Hesabı Oluştur

1. [Vercel](https://vercel.com) sitesine gidin
2. "Sign Up" butonuna tıklayın
3. GitHub hesabınızla giriş yapın (önerilir)

### 2. Projeyi İçe Aktar

1. Vercel dashboard'a gidin
2. "Add New..." → "Project" seçin
3. GitHub repository'nizi seçin
4. "Import" butonuna tıklayın

### 3. Proje Ayarları

Vercel otomatik olarak Next.js projesini algılayacaktır. Ayarları kontrol edin:

- **Framework Preset:** Next.js
- **Root Directory:** `qr-app` (eğer proje root'ta değilse)
- **Build Command:** `npm run build` (otomatik)
- **Output Directory:** `.next` (otomatik)
- **Install Command:** `npm install` (otomatik)

### 4. Environment Variables Ekle

Vercel'de proje ayarlarına gidin ve "Environment Variables" bölümüne şunları ekleyin:

#### Gerekli (AdSense için):
```
NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-XXXXXXXXXXXXXX
```

veya

```
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXX
```

#### İsteğe Bağlı:
```
NEXT_PUBLIC_ADSENSE_HEADER_BANNER=1234567890
NEXT_PUBLIC_ADSENSE_SIDEBAR=1234567890
NEXT_PUBLIC_ADSENSE_FOOTER_BANNER=1234567890
NEXT_PUBLIC_ADSENSE_IN_CONTENT=1234567890
```

**Önemli:** 
- Environment variables'ı ekledikten sonra **"Redeploy"** yapmanız gerekir
- Production, Preview ve Development için ayrı ayrı ekleyebilirsiniz

### 5. Deploy

1. "Deploy" butonuna tıklayın
2. Build işlemi tamamlanana kadar bekleyin (2-3 dakika)
3. Deploy tamamlandığında otomatik bir URL alacaksınız (örn: `qr-pro-plus.vercel.app`)

## 🔄 Güncellemeler

Her GitHub'a push yaptığınızda Vercel otomatik olarak yeni bir deploy başlatır:

```bash
git add .
git commit -m "Yeni özellik eklendi"
git push
```

## 🌐 Custom Domain (İsteğe Bağlı)

1. Vercel dashboard'da projenize gidin
2. "Settings" → "Domains" bölümüne gidin
3. Domain adresinizi ekleyin
4. DNS ayarlarını yapın (Vercel size talimat verecek)

## 📊 Monitoring

Vercel dashboard'da şunları takip edebilirsiniz:
- Deploy geçmişi
- Analytics
- Logs
- Performance metrikleri

## 🔧 Sorun Giderme

### Build Hatası
- Environment variables'ları kontrol edin
- `npm run build` komutunu local'de test edin
- Vercel logs'u kontrol edin

### AdSense Reklamları Görünmüyor
- Environment variable'ın doğru eklendiğinden emin olun
- AdSense hesabınızın onaylandığından emin olun
- Domain'in AdSense'de doğrulandığından emin olun

### Theme Çalışmıyor
- Cookie ayarlarını kontrol edin
- Browser console'da hata var mı kontrol edin

## 📝 Notlar

- Vercel ücretsiz planında sınırsız deploy yapabilirsiniz
- Production URL'i her zaman aktif kalır
- Her commit için preview URL'i oluşturulur
- Analytics ve monitoring özellikleri mevcuttur

## 🆘 Destek

Sorun yaşarsanız:
1. Vercel dokümantasyonunu kontrol edin: https://vercel.com/docs
2. GitHub Issues açın
3. Vercel support'a ulaşın
