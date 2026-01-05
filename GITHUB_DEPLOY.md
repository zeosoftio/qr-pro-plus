# 🚀 GitHub ve Vercel Deployment Adımları

## 1️⃣ GitHub'a Yükleme

### Adım 1: Tüm Değişiklikleri Commit Et

```bash
cd qr-app
git add .
git commit -m "feat: QR Pro Plus - Tam özellikli QR kod üretici

- QR kod oluşturma ve özelleştirme
- Logo/ikon ekleme desteği
- Dark theme sistemi
- Google AdSense entegrasyonu
- Canlı istatistikler
- SEO optimizasyonu
- Responsive tasarım"
```

### Adım 2: GitHub'da Repository Oluştur

1. https://github.com adresine gidin
2. Sağ üstteki **"+"** butonuna tıklayın
3. **"New repository"** seçin
4. Repository bilgilerini doldurun:
   - **Name:** `qr-pro-plus` (veya istediğiniz isim)
   - **Description:** "Modern QR kod üretici uygulaması - QR Pro Plus"
   - **Visibility:** Public veya Private seçin
   - **Initialize repository:** ❌ İşaretlemeyin (zaten dosyalar var)
5. **"Create repository"** butonuna tıklayın

### Adım 3: GitHub'a Push Et

GitHub'da oluşturduğunuz repository'nin URL'sini kopyalayın (örn: `https://github.com/kullanici-adi/qr-pro-plus.git`)

```bash
# Remote ekle (URL'yi kendi repository URL'inizle değiştirin)
git remote add origin https://github.com/KULLANICI_ADI/qr-pro-plus.git

# Branch'i main olarak ayarla
git branch -M main

# GitHub'a push et
git push -u origin main
```

**Not:** İlk kez push ediyorsanız GitHub kullanıcı adı ve şifre/token isteyebilir.

## 2️⃣ Vercel'de Deploy

### Adım 1: Vercel Hesabı

1. https://vercel.com adresine gidin
2. **"Sign Up"** butonuna tıklayın
3. **GitHub ile giriş yapın** (önerilir - otomatik entegrasyon için)

### Adım 2: Projeyi İçe Aktar

1. Vercel dashboard'da **"Add New..."** → **"Project"** seçin
2. GitHub repository'nizi listeden seçin (`qr-pro-plus`)
3. **"Import"** butonuna tıklayın

### Adım 3: Proje Ayarları

Vercel otomatik olarak Next.js'i algılayacak. Ayarları kontrol edin:

- **Framework Preset:** Next.js ✅
- **Root Directory:** `qr-app` (eğer proje root'ta değilse)
- **Build Command:** `npm run build` (otomatik)
- **Output Directory:** `.next` (otomatik)
- **Install Command:** `npm install` (otomatik)

### Adım 4: Environment Variables

**ÖNEMLİ:** Deploy etmeden önce environment variables ekleyin!

1. **"Environment Variables"** bölümüne gidin
2. Şu değişkenleri ekleyin:

#### AdSense için (Gerekli):
```
NEXT_PUBLIC_ADSENSE_PUBLISHER_ID
Değer: ca-pub-XXXXXXXXXXXXXX
Environment: Production, Preview, Development (hepsini seçin)
```

#### İsteğe Bağlı AdSense Ayarları:
```
NEXT_PUBLIC_ADSENSE_CLIENT_ID
NEXT_PUBLIC_ADSENSE_HEADER_BANNER
NEXT_PUBLIC_ADSENSE_SIDEBAR
NEXT_PUBLIC_ADSENSE_FOOTER_BANNER
NEXT_PUBLIC_ADSENSE_IN_CONTENT
```

### Adım 5: Deploy

1. **"Deploy"** butonuna tıklayın
2. Build işlemi başlayacak (2-3 dakika sürebilir)
3. Deploy tamamlandığında otomatik bir URL alacaksınız:
   - Production: `qr-pro-plus.vercel.app`
   - Her commit için preview URL'i oluşturulur

## 3️⃣ İlk Deploy Sonrası

### Environment Variables Kontrolü

Environment variables ekledikten sonra **mutlaka "Redeploy"** yapın:

1. Vercel dashboard'da projenize gidin
2. **"Deployments"** sekmesine gidin
3. En son deployment'ın yanındaki **"..."** menüsünden **"Redeploy"** seçin

### Domain Ayarları (İsteğe Bağlı)

1. **"Settings"** → **"Domains"** bölümüne gidin
2. Kendi domain'inizi ekleyin
3. DNS ayarlarını yapın (Vercel size talimat verecek)

## 4️⃣ Otomatik Deploy

Artık her GitHub'a push yaptığınızda Vercel otomatik olarak yeni bir deploy başlatır:

```bash
# Değişiklik yaptıktan sonra
git add .
git commit -m "Yeni özellik eklendi"
git push
```

Vercel otomatik olarak:
- Yeni deployment başlatır
- Build yapar
- Production'a deploy eder
- Preview URL'i oluşturur

## ✅ Kontrol Listesi

- [ ] Git repository oluşturuldu
- [ ] Tüm dosyalar commit edildi
- [ ] GitHub'a push edildi
- [ ] Vercel hesabı oluşturuldu
- [ ] Vercel'de proje import edildi
- [ ] Environment variables eklendi
- [ ] İlk deploy tamamlandı
- [ ] Site çalışıyor (URL'yi test edin)
- [ ] AdSense reklamları görünüyor (eğer eklediyseniz)

## 🎉 Tamamlandı!

Artık projeniz canlıda! Her değişiklik otomatik olarak deploy edilecek.

**Production URL:** `https://qr-pro-plus.vercel.app` (veya kendi domain'iniz)
