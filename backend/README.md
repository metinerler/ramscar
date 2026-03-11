# RAMSCAR - Backend API

NestJS ile geliştirilmiş RAMSCAR Backend API'si  
**RAMS PART FİLTRE OTOMOTİV SANAYİ VE TİCARET LİMİTED ŞİRKETİ**

## Teknolojiler

- **NestJS** - Node.js framework
- **TypeORM** - ORM (Object-Relational Mapping)
- **PostgreSQL** - Veritabanı
- **JWT** - Kimlik doğrulama
- **Passport** - Authentication middleware
- **Bcrypt** - Şifre hashleme

## Kurulum

### 1. Bağımlılıkları Yükle

```bash
npm install
```

### 2. PostgreSQL Veritabanı Oluştur

PostgreSQL'de yeni bir veritabanı oluşturun:

```sql
CREATE DATABASE ramscar_db;
```

### 3. Environment Variables

`.env` dosyasını düzenleyin ve veritabanı bilgilerinizi girin:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=ramscar_db

JWT_SECRET=ramscar-super-secret-key-2026
JWT_EXPIRES_IN=7d

PORT=4000
NODE_ENV=development

FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:5173
```

### 4. İlk Admin Kullanıcısı Oluştur

Uygulama ilk çalıştırıldığında otomatik olarak tablolar oluşturulacaktır.

İlk admin kullanıcısını oluşturmak için:

```bash
# Uygulamayı başlat
npm run start:dev

# Başka bir terminalde:
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@ramscar.com",
    "password": "admin123",
    "name": "Admin"
  }'
```

## Çalıştırma

### Development Mode

```bash
npm run start:dev
```

API şu adreste çalışacak: http://localhost:4000/api

### Production Build

```bash
npm run build
npm run start:prod
```

## API Endpoints

### Authentication

- `POST /api/auth/login` - Giriş yap
- `POST /api/auth/register` - Kayıt ol

### Blog

- `GET /api/blog` - Tüm blog yazılarını listele
- `GET /api/blog/:slug` - Tek blog yazısı
- `POST /api/blog` - Yeni blog oluştur (Auth gerekli)
- `PUT /api/blog/:id` - Blog güncelle (Auth gerekli)
- `DELETE /api/blog/:id` - Blog sil (Auth gerekli)

### Services

- `GET /api/services` - Tüm servisleri listele
- `GET /api/services/:id` - Tek servis
- `POST /api/services` - Yeni servis oluştur (Auth gerekli)
- `PUT /api/services/:id` - Servis güncelle (Auth gerekli)
- `DELETE /api/services/:id` - Servis sil (Auth gerekli)

### Contacts

- `POST /api/contacts` - İletişim formu gönder (Herkese açık)
- `GET /api/contacts` - Tüm mesajları listele (Auth gerekli)
- `GET /api/contacts/:id` - Tek mesaj (Auth gerekli)
- `PATCH /api/contacts/:id/read` - Mesajı okundu işaretle (Auth gerekli)
- `DELETE /api/contacts/:id` - Mesaj sil (Auth gerekli)

## Authentication

Korumalı endpoint'lere erişmek için JWT token kullanın:

```bash
# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@ramscar.com", "password": "admin123"}'

# Response
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "admin@ramscar.com",
    "name": "Admin",
    "role": "admin"
  }
}

# Token ile istek
curl -X GET http://localhost:4000/api/contacts \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Veritabanı Yapısı

### Users
- id (UUID)
- email (unique)
- password (hashed)
- name
- role
- isActive
- createdAt
- updatedAt

### Blog Posts
- id (UUID)
- title
- slug (unique)
- content (text)
- excerpt
- category
- image
- published (boolean)
- author
- createdAt
- updatedAt

### Services
- id (UUID)
- title
- slug (unique)
- description (text)
- icon
- image
- order
- active (boolean)
- createdAt
- updatedAt

### Contacts
- id (UUID)
- name
- email
- phone
- subject
- message (text)
- isRead (boolean)
- createdAt

## Geliştirme Notları

- TypeORM `synchronize: true` kullanıyor (sadece development için)
- Production'da migration kullanın
- Tüm şifreler bcrypt ile hashleniyor
- JWT token'lar 7 gün geçerli

## Sonraki Adımlar

1. Admin panel ile entegrasyon
2. File upload için multer ekleme
3. Email gönderimi (nodemailer)
4. Rate limiting
5. Logging sistemi
6. API documentation (Swagger)

## Lisans

MIT
