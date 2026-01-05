# ⚡ Hızlı Push Çözümü

## 🔑 Personal Access Token ile Push

### 1. Token Oluşturun (2 dakika)

1. https://github.com/settings/tokens adresine gidin
2. **"Generate new token"** → **"Generate new token (classic)"**
3. **Token name:** `qr-pro-plus-push`
4. **Expiration:** 90 days
5. **Scopes:** ✅ **`repo`** (tüm kutuyu işaretleyin)
6. **"Generate token"** tıklayın
7. **Token'ı kopyalayın** (örn: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`)

### 2. Token ile Push Edin

Token'ı aldıktan sonra şu komutu çalıştırın:

```powershell
cd C:\Users\zelih\Desktop\qrproplus\qr-app
git push https://TOKEN_BURAYA@github.com/zeosoftio/qr-pro-plus.git main
```

**Örnek:**
```powershell
git push https://ghp_abc123xyz456@github.com/zeosoftio/qr-pro-plus.git main
```

## ✅ Başarılı!

Push başarılı olduktan sonra:
- GitHub repository'nizde dosyalar görünecek
- Vercel deployment yapabilirsiniz

---

**Token'ı aldıktan sonra bana söyleyin, push komutunu sizin için hazırlayabilirim!**
