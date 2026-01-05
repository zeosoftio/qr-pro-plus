# 🚀 GitHub Push Talimatları

## ✅ Commit Tamamlandı!

Değişiklikler commit edildi. Şimdi GitHub'a push etmeniz gerekiyor.

## ⚠️ Mevcut Durum

Repository `zeosoftio` hesabına bağlı ama siz `zelihaaydogan` hesabıyla push etmeye çalışıyorsunuz.

## 🔧 Çözüm: Kendi Repository'nizi Oluşturun

### Adım 1: GitHub'da Yeni Repository Oluşturun

1. https://github.com/new adresine gidin
2. **Repository name:** `qr-pro-plus` (veya istediğiniz isim)
3. **Description:** "Modern QR kod üretici - QR Pro Plus"
4. **Public** veya **Private** seçin
5. **"Create repository"** butonuna tıklayın

### Adım 2: Remote'u Değiştirin ve Push Edin

GitHub'da repository oluşturduktan sonra şu komutları çalıştırın:

```bash
# Mevcut remote'u kaldır
git remote remove origin

# Yeni remote ekle (KULLANICI_ADI yerine kendi GitHub kullanıcı adınızı yazın)
git remote add origin https://github.com/KULLANICI_ADI/qr-pro-plus.git

# Branch'i main olarak ayarla
git branch -M main

# Push et
git push -u origin main
```

**Örnek:**
```bash
git remote remove origin
git remote add origin https://github.com/zelihaaydogan/qr-pro-plus.git
git branch -M main
git push -u origin main
```

## 🎯 Alternatif: Mevcut Repository'ye Push (Eğer İzin Varsa)

Eğer `zeosoftio` repository'sine yazma izniniz varsa, Personal Access Token kullanabilirsiniz:

1. https://github.com/settings/tokens adresine gidin
2. "Generate new token (classic)" tıklayın
3. Token oluşturun ve kopyalayın
4. Push ederken token kullanın:

```bash
git push https://TOKEN@github.com/zeosoftio/qr-pro-plus.git main
```

## ✅ Push Başarılı Olduktan Sonra

1. GitHub repository'nizde dosyaları kontrol edin
2. Vercel'e geçin (aşağıdaki adımlar)

## ☁️ Vercel Deployment

GitHub push başarılı olduktan sonra:

1. https://vercel.com/new adresine gidin
2. GitHub ile giriş yapın
3. Repository'nizi seçin
4. **Environment Variables** ekleyin:
   - `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` = AdSense ID'niz
5. **"Deploy"** tıklayın

---

**Not:** GitHub repository URL'inizi aldıktan sonra bana söyleyin, push komutlarını sizin için hazırlayabilirim!
