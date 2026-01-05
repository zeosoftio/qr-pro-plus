# ⚠️ Token İzin Sorunu

## Sorun
Token ile push edilemiyor. "Permission denied" hatası alınıyor.

## Olası Nedenler

1. **Token Scope'ları Yetersiz:**
   - Token'ın `repo` scope'una sahip olduğundan emin olun
   - `write:packages`, `delete:packages` gibi ek izinler gerekebilir

2. **Repository Ayarları:**
   - Repository'de branch protection olabilir
   - Organization ayarları push'u engelliyor olabilir

3. **Token Formatı:**
   - GitHub'ın yeni token formatı `github_pat_` ile başlıyor (doğru)
   - Eski format `ghp_` ile başlıyor

## 🔧 Çözüm Önerileri

### 1. Token'ı Yeniden Oluşturun

1. https://github.com/settings/tokens adresine gidin
2. Mevcut token'ı silin
3. Yeni token oluşturun:
   - **Note:** `qr-pro-plus-full-access`
   - **Expiration:** 90 days
   - **Scopes:** 
     - ✅ **repo** (tüm kutuyu işaretleyin - Full control of private repositories)
     - ✅ **workflow** (eğer Actions kullanacaksanız)
   - **Generate token**

### 2. Repository Ayarlarını Kontrol Edin

1. https://github.com/zeosoftio/qr-pro-plus/settings adresine gidin
2. **Branches** sekmesine gidin
3. Branch protection kurallarını kontrol edin
4. Geçici olarak protection'ı kaldırın (push sonrası tekrar ekleyebilirsiniz)

### 3. Alternatif: SSH Key Kullanın

SSH key daha güvenli ve kolay olabilir:

```bash
# SSH key oluştur
ssh-keygen -t ed25519 -C "your_email@example.com"

# Public key'i kopyala
cat ~/.ssh/id_ed25519.pub

# GitHub'a ekle: https://github.com/settings/keys
# Sonra remote'u değiştir
git remote set-url origin git@github.com:zeosoftio/qr-pro-plus.git
git push -u origin main
```

### 4. GitHub Desktop Kullanın

En kolay yöntem:
1. https://desktop.github.com indirin
2. `zeosoftio` hesabıyla giriş yapın
3. Repository'yi açın
4. "Push origin" butonuna tıklayın

## ✅ Kontrol Listesi

- [ ] Token `repo` scope'una sahip mi?
- [ ] Token'ın expiration tarihi geçmemiş mi?
- [ ] Repository'de branch protection var mı?
- [ ] Organization ayarları push'u engelliyor mu?
- [ ] `zeosoftio` hesabıyla giriş yaptınız mı?

## 🎯 Hızlı Test

Token'ın çalışıp çalışmadığını test edin:

```bash
curl -H "Authorization: token YOUR_TOKEN_HERE" https://api.github.com/user
```

Bu komut kullanıcı bilgilerinizi döndürmelidir.
