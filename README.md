# RAMSCAR

**RAMS PART FİLTRE OTOMOTİV SANAYİ VE TİCARET LİMİTED ŞİRKETİ**  
Hava, yağ, yakıt ve kabin filtresi üretimi ile otomotiv sektörüne toptan tedarik hizmeti.  
Nuxt 3, Vue 3, Bootstrap 5 ve NestJS ile geliştirilmiştir.

## 🚀 Teknolojiler

- **Frontend Framework:** Nuxt 3
- **UI Framework:** Vue 3
- **CSS Framework:** Bootstrap 5
- **Styling:** SCSS
- **Backend:** Strapi (Headless CMS)
- **Language:** TypeScript

## 📋 Özellikler

- ✅ Modern ve minimalist tasarım
- ✅ Responsive (mobil uyumlu)
- ✅ SEO optimizasyonu
- ✅ Hızlı yükleme süresi
- ✅ Blog yönetim sistemi (Strapi)
- ✅ İletişim formu
- ✅ Dinamik içerik yönetimi

## 🛠️ Kurulum

### Gereksinimler
- Node.js 18+ 
- npm veya yarn

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

Uygulama `http://localhost:3000` adresinde çalışacaktır.

## 📁 Proje Yapısı

```
.
├── assets/
│   └── scss/           # SCSS stil dosyaları
├── components/         # Vue bileşenleri
├── composables/        # Composition fonksiyonlar
├── layouts/           # Layout şablonları
├── pages/             # Sayfa bileşenleri
└── nuxt.config.ts     # Nuxt yapılandırması
```

## 🎨 Tasarım

### Renkler
- Primary Navy: #1a3a5c
- Primary Blue: #2c5f8d
- Light Gray: #f8f9fa

### Sayfalar
- Ana Sayfa (/)
- Hakkımızda (/hakkimizda)
- Blog (/blog)
- İletişim (/iletisim)

## 🔌 Strapi Backend

`.env` dosyası:
```env
STRAPI_URL=http://localhost:1337
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
