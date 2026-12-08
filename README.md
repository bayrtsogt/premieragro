# Premier Agro — premieragro.mn

Пример Агро ХХК-ийн вэб сайт. **Next.js 16 + Payload CMS 3 + PostgreSQL**.
Анхны статик сайтын (premieragro.mn) загвар, текст, зураг гурван хэлээр (МН / EN / 中文) бүрэн шилжсэн бөгөөд одоо бүх агуулгыг **admin panel**-аас засна.

| | |
|---|---|
| Сайт | `/mn`, `/en`, `/zh` |
| Admin | `/admin` |
| API | `/api/...` (Payload REST) |

## Admin-аас юу засах вэ

- **Мэдээ мэдээлэл**: мэдээ нэмэх, засах, ноорог/нийтлэх. Нүүр хуудсанд сүүлийн 3 мэдээ, `/mn/news` дээр бүгд харагдана.
- **Бүтээгдэхүүн**: нэр, брэнд, ангилал (Тэжээл/Үр), зураг, тайлбар, дараалал.
- **Нэмэлт хуудсууд**: шинэ хуудас үүсгэнэ (`/mn/<url-нэр>`) → **Цэс** дээр "Нэмэлт хуудас" төрлөөр холбоно.
- **Цэс**: толгой болон хөлийн цэс — нэмэх, хасах, чирж дарааллыг солих, гадаад холбоос.
- **Хуудсууд**: Нүүр, Бүтээгдэхүүн, Тэжээл тарьяа, COP17, Бидний тухай, Холбоо барих, Мэдээ — хэсэг бүрийн текст, зураг, тоо.
- **Сайтын тохиргоо**: лого (хэл бүрээр), холбоо барих мэдээлэл, хөл хэсэг, харилцагчдын лого, SEO.
- **Ирсэн мессежүүд**: Холбоо барих маягтаар ирсэн хүсэлтүүд.

Хэл солих: admin-ийн баруун дээд буланд **Locale: Монгол / English / 中文**. Орчуулаагүй талбар монгол хэлээрээ харагдана.
Засвар хадгалмагц сайт автоматаар шинэчлэгдэнэ.

## Локал дээр ажиллуулах

Шаардлага: Node.js 20.9+ (22 зөвлөнө), Docker (эсвэл өөрийн Postgres).

```bash
cp .env.example .env
npm install
npm run db:up                 # Postgres (docker)
npm run migrate               # хүснэгтүүд үүсгэнэ
npm run seed                  # анхны сайтын агуулга + admin хэрэглэгч (нууц үг консолд гарна)
npm run dev                   # http://localhost:3000/mn , http://localhost:3000/admin
```

## Vercel + Neon дээр байршуулах

1. **Vercel** → *Add New → Project* → энэ GitHub repo-г import → Deploy.
2. Project → **Storage**:
   - **Create Database → Neon** → project-той холбоно (`DATABASE_URL` автоматаар нэмэгдэнэ).
   - **Create → Blob** → project-той холбоно (`BLOB_READ_WRITE_TOKEN` автоматаар нэмэгдэнэ). Vercel-ийн файлын систем зөвхөн уншигддаг тул зураг upload хийхэд заавал хэрэгтэй.
3. **Redeploy** хийнэ. `vercel-build` скрипт эхлээд `payload migrate`, дараа нь build ажиллуулна.
4. `https://<domain>/admin` руу орж **анхны admin хэрэглэгчийг** өөрийн и-мэйл, нууц үгээр үүсгэнэ.
5. **Анхны агуулга (нэг удаа):** admin-д нэвтэрсэн хэвээр хөтчийн console дээр:
   ```js
   await fetch('/next/seed', { method: 'POST' }).then(r => r.json())   // { ok: true }
   ```
   Анхны сайтын бүх текст, зураг, бүтээгдэхүүн, цэс гурван хэлээр орно (~1 минут).
6. Домэйн: Vercel → *Settings → Domains* → `premieragro.mn`.

`PAYLOAD_SECRET` тохируулаагүй бол `DATABASE_URL`-ээс автоматаар гаргана. Тусад нь тохируулах бол `openssl rand -hex 32`. Тохируулсны дараа өөрчилбөл бүх хэрэглэгч дахин нэвтрэх шаардлагатай болно.

## Өгөгдлийн бүтэц өөрчлөх (developer)

Collection/global-д талбар нэмсэн бол:

```bash
npm run migrate:create -- <нэр>   # src/migrations/ дотор migration үүснэ — commit хийнэ
npm run migrate                    # локал DB-д хэрэглэнэ
npm run generate:types
```

Production дээр дараагийн deploy-д автоматаар хэрэгжинэ.

## Бүтэц

```
src/
  app/(frontend)/[locale]/   сайтын хуудсууд (home, products, fodder, cop17, about, contact, news, [slug])
  app/(frontend)/site.css    анхны сайтын CSS (өөрчлөлтгүй)
  app/(frontend)/news.css    шинэ хэсгүүдийн CSS (мэдээ, нэмэлт хуудас)
  app/(payload)/             admin panel
  collections/               News, Products, Pages, Media, Messages, Users
  globals/                   Цэс, Сайтын тохиргоо, хуудас бүрийн агуулга
  components/                client.tsx (анимаци, цэс, табууд) · site.tsx
  seed/                      анхны сайтаас гаргаж авсан агуулга (content.json, messages.*.json)
  migrations/
public/                      видео, фонт, анхны зургууд
```
