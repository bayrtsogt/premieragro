import type { CollectionConfig } from 'payload'
import { img, lt, lta, slugField } from '../fields/helpers'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

/** Free-form pages the admin can create and link from the menu: /mn/<slug> */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Нэмэлт хуудас', plural: 'Нэмэлт хуудсууд' },
  admin: {
    useAsTitle: 'title',
    group: 'Агуулга',
    description: 'Шинэ хуудас үүсгээд "Цэс" хэсгээс "Нэмэлт хуудас" төрлөөр холбоно. Хаяг нь /mn/<URL нэр> болно.',
    hideAPIURL: true,
    preview: (doc, { locale }) => `/${locale || 'mn'}/${doc.slug}`,
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    lt('title', 'Гарчиг', { required: true }),
    slugField({
      validate: (v: unknown) =>
        !v || (typeof v === 'string' && !['products', 'fodder', 'cop17', 'about', 'contact', 'news', 'admin', 'api', 'next'].includes(v))
          ? true
          : 'Энэ нэр сайтын үндсэн хуудастай давхцаж байна. Өөр нэр оруулна уу.',
    }),
    lt('eyebrow', 'Жижиг гарчиг'),
    lta('lede', 'Тайлбар'),
    img('cover', 'Зураг'),
    { name: 'content', label: 'Агуулга', type: 'richText', localized: true },
  ],
}
