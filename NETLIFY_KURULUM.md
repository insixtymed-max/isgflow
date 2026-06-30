# İSGFlow'u Netlify'de Yayınlama

## Önerilen yöntem: GitHub üzerinden

1. Bu klasörün içeriğini yeni bir GitHub deposuna yükleyin. `.env` dosyası yüklemeyin.
2. Netlify'de **Add new project → Import an existing project → GitHub** yolunu açın.
3. Depoyu seçin. `netlify.toml` ayarları otomatik okuyacaktır:
   - Publish directory: `public`
   - Functions directory: `netlify/functions`
   - Build command: boş
4. İlk deploy tamamlandıktan sonra **Project configuration → Environment variables** bölümüne gidin.
5. Aşağıdaki değişkenleri ekleyin:
   - `MISTRAL_API_KEY`: yeni Mistral anahtarınız
   - `MISTRAL_MODEL`: `mistral-small-latest`
   - `MISTRAL_TIMEOUT_MS`: `55000`
6. **Deploys → Trigger deploy → Deploy site** ile yeniden yayınlayın.
7. Sitede Entegrasyon ekranında yeşil durum göstergesini kontrol edin.

## Netlify CLI ile

```bash
npm install
npm install -g netlify-cli
netlify login
netlify init
netlify env:set MISTRAL_API_KEY "YENI_ANAHTARINIZ"
netlify env:set MISTRAL_MODEL "mistral-small-latest"
netlify env:set MISTRAL_TIMEOUT_MS "55000"
netlify deploy --build --prod
```

## Önemli

- API anahtarını HTML, JavaScript veya GitHub deposuna yazmayın.
- Daha önce konuşmada paylaşılan anahtarı iptal edip yeni anahtar oluşturun.
- Netlify Functions istek boyutu nedeniyle fotoğraflar tarayıcıda sıkıştırılır. Çok sayıda fotoğraf gönderirken toplam yük aşılırsa uygulama uyarı verir.
- Netlify Drop'a yalnızca `public` klasörünü sürüklemek arayüzü yayınlar ancak Mistral fonksiyonu çalışmaz. Tam uygulama için Git bağlantısı veya Netlify CLI kullanın.
