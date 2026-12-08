import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Зураг / файл', plural: 'Зураг, файлууд' },
  admin: { group: 'Агуулга', hideAPIURL: true, description: 'Сайтад ашиглагдаж буй бүх зураг. Шинэ зургийг энд эсвэл шууд талбар дээрээс хуулж болно.' },
  access: { read: () => true },
  fields: [
    { name: 'alt', label: 'Тайлбар текст (alt)', type: 'text', localized: true },
    // original path from the old static site; used by the seed script to avoid duplicate uploads
    { name: 'sourcePath', type: 'text', index: true, admin: { hidden: true } },
  ],
  upload: {
    mimeTypes: ['image/*', 'video/*', 'application/pdf'],
    imageSizes: [
      { name: 'card', width: 900 },
      { name: 'hero', width: 1920 },
    ],
    adminThumbnail: 'card',
  },
}
