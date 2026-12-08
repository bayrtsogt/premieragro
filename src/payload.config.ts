import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en } from '@payloadcms/translations/languages/en'
import { ru } from '@payloadcms/translations/languages/ru'
import { createHash } from 'crypto'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { Messages } from './collections/Messages'
import { News } from './collections/News'
import { Pages } from './collections/Pages'
import { Products } from './collections/Products'
import { Users } from './collections/Users'
import { allGlobals } from './globals'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Vercel's Neon integration provides DATABASE_URL (Neon may also name it POSTGRES_URL).
const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL || ''
// If PAYLOAD_SECRET is not set, derive a stable secret from the database credentials
// (anyone who can read DATABASE_URL already controls the data). Set PAYLOAD_SECRET explicitly to override.
const secret = process.env.PAYLOAD_SECRET || createHash('sha256').update(`payload-secret:${databaseUrl}`).digest('hex')

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' — Premier Agro admin' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  i18n: { supportedLanguages: { en, ru }, fallbackLanguage: 'en' },
  localization: {
    locales: [
      { label: 'Монгол', code: 'mn' },
      { label: 'English', code: 'en' },
      { label: '中文', code: 'zh' },
    ],
    defaultLocale: 'mn',
    fallback: true,
  },
  collections: [News, Products, Pages, Media, Messages, Users],
  globals: allGlobals,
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
      disablePayloadAccessControl: true,
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})
