import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { createHash } from 'crypto'
import path from 'path'
import { buildConfig, type Field } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { Messages } from './collections/Messages'
import { News } from './collections/News'
import { Pages } from './collections/Pages'
import { Products } from './collections/Products'
import { Users } from './collections/Users'
import { mn } from './admin/mn'
import { allGlobals } from './globals'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Vercel's Neon integration provides DATABASE_URL (Neon may also name it POSTGRES_URL).
const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL || ''
// If PAYLOAD_SECRET is not set, derive a stable secret from the database credentials
// (anyone who can read DATABASE_URL already controls the data). Set PAYLOAD_SECRET explicitly to override.
const secret = process.env.PAYLOAD_SECRET || createHash('sha256').update(`payload-secret:${databaseUrl}`).digest('hex')

/** Give every array field a readable row title (see admin/RowLabel.tsx) */
function addRowLabels(fields: Field[]): Field[] {
  return fields.map((f) => {
    const field = { ...f } as Field & { fields?: Field[]; tabs?: { fields: Field[] }[]; admin?: Record<string, unknown> }
    if (field.type === 'array') {
      const admin = (field.admin || {}) as { components?: Record<string, unknown> }
      field.admin = { ...admin, components: { RowLabel: '/admin/RowLabel#RowLabel', ...(admin.components || {}) } }
    }
    if (field.fields) field.fields = addRowLabels(field.fields)
    if (field.tabs) field.tabs = field.tabs.map((t) => ({ ...t, fields: addRowLabels(t.fields) }))
    return field as Field
  })
}
function withRowLabels<T extends { fields: Field[] }>(configs: T[]): T[] {
  return configs.map((c) => ({ ...c, fields: addRowLabels(c.fields) }))
}

const config = buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' — Пример Агро', icons: [{ rel: 'icon', url: '/images/logo.png' }] },
    importMap: { baseDir: path.resolve(dirname) },
    dateFormat: 'yyyy-MM-dd HH:mm',
    components: {
      graphics: { Logo: '/admin/Graphics#Logo', Icon: '/admin/Graphics#Icon' },
      beforeDashboard: ['/admin/Welcome#Welcome'],
    },
  },
  // Admin UI in Mongolian. Payload only accepts its built-in language codes and has no "mn",
  // so the Mongolian translations are registered under the default slot.
  i18n: { supportedLanguages: { en: mn }, fallbackLanguage: 'en' },
  localization: {
    locales: [
      { label: 'Монгол', code: 'mn' },
      { label: 'English', code: 'en' },
      { label: '中文', code: 'zh' },
    ],
    defaultLocale: 'mn',
    fallback: true,
  },
  collections: withRowLabels([News, Products, Pages, Media, Messages, Users]),
  globals: withRowLabels(allGlobals),
  editor: lexicalEditor(),
  secret,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: databaseUrl },
    // Schema changes always go through migrations (npm run migrate:create / npm run migrate), see README.
    push: false,
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // keep the DB schema identical with and without Blob (local dev vs Vercel)
      alwaysInsertFields: true,
      // serve images straight from the Vercel Blob CDN instead of proxying through /api/media
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})

/** Rich-text editor labels in Mongolian. Lexical writes its own English strings while the config is
 *  being built, so these are applied to the finished config. */
const LEXICAL_MN: Record<string, Record<string, unknown>> = {
  general: {
    placeholder: 'Бичиж эхэлнэ үү. Гарчиг, жагсаалт, зураг нэмэхдээ "/" дарна уу...',
    slashMenuBasicGroupLabel: 'Үндсэн',
    slashMenuListGroupLabel: 'Жагсаалт',
    toolbarItemsActive: '{{count}} идэвхтэй',
  },
  heading: { label: 'Гарчиг {{headingLevel}}' },
  align: { alignCenterLabel: 'Голлуулах', alignJustifyLabel: 'Тэгшлэх', alignLeftLabel: 'Зүүн тийш', alignRightLabel: 'Баруун тийш' },
  blockquote: { label: 'Ишлэл' },
  paragraph: { label: 'Догол мөр', label2: 'Энгийн текст' },
  relationship: { label: 'Холбоотой бичлэг' },
  upload: { label: 'Зураг / файл' },
  link: { label: 'Холбоос', loadingWithEllipsis: 'Ачаалж байна...' },
  orderedList: { label: 'Дугаартай жагсаалт' },
  unorderedList: { label: 'Цэгтэй жагсаалт' },
  checklist: { label: 'Чагттай жагсаалт' },
  indent: { decreaseLabel: 'Догол багасгах', increaseLabel: 'Догол нэмэх' },
  horizontalRule: { label: 'Хэвтээ зураас' },
  textState: { defaultStyle: 'Үндсэн загвар' },
  blocks: { label: 'Блокууд', inlineBlocks: { create: '{{label}} үүсгэх', edit: '{{label}} засах', label: 'Мөр доторх блок', remove: '{{label}} хасах' } },
}

export default config.then((c) => {
  const t = c.i18n.translations as Record<string, Record<string, Record<string, unknown>>>
  const lex = ((t.en ||= {}).lexical ||= {}) as Record<string, Record<string, unknown>>
  for (const [k, v] of Object.entries(LEXICAL_MN)) lex[k] = { ...(lex[k] || {}), ...v }
  return c
})
