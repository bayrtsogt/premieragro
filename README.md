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
cp .env.example .env          # PAYLOAD_SECRET-ийг өөрчил
npm install
npm run db:up                 # Postgres (docker)
npm run migrate               # хүснэгтүүд үүсгэнэ
npm run seed                  # анхны сайтын агуулга + admin хэрэглэгч (нууц үг консолд гарна)
npm run dev                   # http://localhost:3000/mn , http://localhost:3000/admin
```

## Vercel + Neon дээр байршуулах

1. **Neon** (neon.tech) → шинэ project → *Connection string*-ийг **Pooled** сонголтоор хуулна.
2. **Vercel** → *Add New Project* → энэ GitHub repo-г import хийнэ.
3. **Storage → Blob** үүсгээд project-той холбоно (`BLOB_READ_WRITE_TOKEN` автоматаар нэмэгдэнэ). Vercel-ийн файлын систем зөвхөн уншигддаг тул зураг upload-д заавал хэрэгтэй.
4. *Settings → Environment Variables*:
   - `DATABASE_URL` — Neon pooled connection string
   - `PAYLOAD_SECRET` — урт санамсаргүй тэмдэгт мөр (`openssl rand -hex 32`)
   - `NEXT_PUBLIC_SERVER_URL` — `https://premieragro.mn`
5. Deploy. `vercel-build` скрипт эхлээд `payload migrate` ажиллуулаад дараа нь build хийнэ.
6. **Анхны агуулга (нэг удаа)** — өөрийн компьютерээс production өгөгдлийн сан руу:
   ```bash
   DATABASE_URL="<neon string>" BLOB_READ_WRITE_TOKEN="<token>" PAYLOAD_SECRET="<same secret>" npm run seed
   ```
   Дараа нь Vercel дээр **Redeploy** хийнэ (эсвэл admin-аас аль нэг хуудсыг хадгална).
7. `https://<domain>/admin` руу орж seed-ийн хэвлэсэн нууц үгээр нэвтэрч **нууц үгээ солино**.
8. Домэйн: Vercel → *Settings → Domains* → `premieragro.mn`.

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
