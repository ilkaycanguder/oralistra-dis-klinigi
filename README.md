# 🦷 Oralistra Diş Kliniği — Online Randevu Sistemi

---

## Proje Açıklaması

**Oralistra Diş Kliniği** — küçük ölçekli bir diş kliniği için hizmet tanıtımı ve online randevu alımını otomatikleştiren modern bir full-stack web uygulamasıdır. Hizmetler, fiyatlar ve galeri sunumunun yanı sıra randevu formu, Firestore veritabanı, Google Sheets senkronizasyonu ve n8n ile otomatik e-posta akışları ile entegre çalışır.

---

## ✨ Özellikler

| Özellik               | Açıklama                                                                 |
| --------------------- | ------------------------------------------------------------------------ |
| 📄 **Hizmetler**      | Diş muayenesi, beyazlatma, implant, ortodonti vb. hizmet tanıtım sayfası |
| 💰 **Fiyatlar**       | Güncel fiyat listesi ve şeffaf bilgilendirme                             |
| 🖼️ **Galeri**         | Kliniğe ait görseller ve mekân tanıtımı                                  |
| 📅 **Online Randevu** | Telefon formatı doğrulamalı (0538 xxx xx xx) randevu formu               |
| 🔥 **Firestore**      | Randevu verilerinin anlık kaydı                                          |
| 📊 **Google Sheets**  | Randevu verilerinin tabloya aktarımı                                     |
| 📧 **Onay Maili**     | Randevu sonrası otomatik müşteri onay e-postası (n8n)                    |
| ⏰ **Hatırlatma**     | Randevudan 1 gün önce otomatik hatırlatma maili (n8n)                    |
| 🤖 **AI Chatbot**     | OpenAI GPT destekli canlı destek (n8n webhook)                           |
| 📱 **Responsive**     | Mobile-first tasarım, tüm cihazlarda uyumlu                              |

---

## 📸 Ekran Görüntüleri

![Hero](./assets/screenshoots/hero.png)
![Prices](./assets/screenshoots/services.png)
![Company](./assets/screenshoots/company.png)
![Form](./assets/screenshoots/form.png)
![Chatbot](./assets/screenshoots/chatbot.png)

---

## 🚀 Kurulum (Getting Started)

### Gereksinimler

- **Node.js** 18+
- **npm** veya **yarn**
- **Firebase** hesabı
- **n8n** hesabı (cloud veya self-hosted)
- **OpenAI** API anahtarı

### Kurulum Adımları

1. **Repoyu klonla**

```bash
git clone https://github.com/your-username/oralistra-dis-klinigi.git
cd oralistra-dis-klinigi
```

2. **Bağımlılıkları yükle**

```bash
npm install
```

3. **Ortam değişkenlerini ayarla**

Proje kök dizininde `.env.local` dosyası oluştur ve aşağıdaki değişkenleri doldur:

```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

4. **Firebase yapılandırması**

- [Firebase Console](https://console.firebase.google.com/) üzerinden proje oluştur
- Firestore Database etkinleştir
- `.env.local` içindeki değerleri proje ayarlarından al

5. **Geliştirme sunucusunu başlat**

```bash
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

---

## 🔧 n8n Workflow Kurulumu

`n8n-workflows/` klasöründeki JSON dosyalarını n8n'e import ederek otomasyonları aktifleştirebilirsiniz:

1. n8n arayüzünde **Import Workflow** seçeneğine tıklayın
2. İlgili JSON dosyasını yükleyin (örn. `randevu-onay.json`, `hatirlatma.json`, `chatbot.json`)
3. **Credentials** bölümünden Gmail, OpenAI vb. bağlantılarınızı güncelleyin
4. Webhook URL'lerini kendi n8n instance adresinize göre güncelleyin
5. Workflow'u **Active** konumuna alarak tetiklenmesini sağlayın

> ⚠️ `app/api/randevu/route.js` ve `app/api/chat/route.ts` içindeki webhook URL'lerini kendi n8n webhook adreslerinizle değiştirmeyi unutmayın.

---

## 🏗️ Mimari Diyagram

```
┌─────────────┐
│   Kullanıcı  │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│                      Next.js (Vercel)                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐   │
│  │   Randevu   │  │   Chat API  │  │   Static Pages      │   │
│  │   Form      │  │   (chatbot) │  │   Hizmetler/Fiyat   │   │
│  └──────┬──────┘  └──────┬──────┘  └─────────────────────┘   │
└─────────┼────────────────┼──────────────────────────────────┘
          │                │
          ▼                ▼
┌─────────────────┐  ┌─────────────────────────────────────────┐
│ Firebase        │  │              n8n Webhook                  │
│ Firestore       │  │  ┌───────────────────────────────────┐ │
│ (randevular)    │  │  │  Randevu Webhook                   │ │
└────────┬────────┘  │  │  → Google Sheets                   │ │
         │           │  │  → Onay Maili (Gmail)               │ │
         │           │  │  → Hatırlatma Maili (1 gün önce)    │ │
         │           │  └───────────────────────────────────┘ │
         │           │  ┌───────────────────────────────────┐ │
         │           │  │  Chat Webhook                      │ │
         │           │  │  → OpenAI GPT                      │ │
         │           │  └───────────────────────────────────┘ │
         │           └─────────────────────────────────────────┘
         │
         ▼
┌─────────────────┐
│ Google Sheets   │
│ (opsiyonel)     │
└─────────────────┘
```

---

## 📁 Proje Yapısı

```
oralistra-dis-klinigi/
├── app/
│   ├── components/          # React bileşenleri
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Prices.tsx
│   │   ├── Gallery.tsx
│   │   ├── AppointmentForm.tsx
│   │   ├── Footer.tsx
│   │   └── Chatbot.tsx
│   ├── api/
│   │   ├── randevu/        # Randevu webhook proxy
│   │   │   └── route.js
│   │   └── chat/           # Chatbot webhook proxy
│   │       └── route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── lib/
│   └── firebase.js         # Firebase/Firestore yapılandırması
├── n8n-workflows/         # n8n workflow JSON dosyaları
├── public/
│   └── gallery/           # Galeri görselleri
├── .env.local             # Ortam değişkenleri (git'e eklenmez)
├── firebase.json
├── firestore.rules
└── package.json
```

---

## 📜 Lisans

MIT License — detaylar için [LICENSE](LICENSE) dosyasına bakın.
