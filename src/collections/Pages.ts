import type { CollectionConfig } from 'payload'
import { img, lt, lta } from '../fields/helpers'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

/** Free-form pages the admin can create and link from the menu: /mn/<slug> */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Нэмэлт хуудас', plural: 'Нэмэлт хуудсууд' },
  admin: {
    useAsTitle: 'title',
    group: 'Агуулга',
    description: 'Шинэ хуудас үүсгээд "Цэс" хэсгээс холбоос нэмнэ. Хаяг нь /mn/<URL нэр> болно.',
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    lt('title', 'Гарчиг', { required: true }),
    {
      name: 'slug',
      label: 'URL нэр (латин)',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (v: unknown) =>
        typeof v === 'string' && /^[a-z0-9-]+$/.test(v) &&
        !['products', 'fodder', 'cop17', 'about', 'contact', 'news'].includes(v)
          ? true
          : 'Зөвхөн жижиг латин үсэг, тоо, зураас. Үндсэн хуудасны нэр давхардахгүй.',
    },
    lt('eyebrow', 'Жижиг гарчиг'),
    lta('lede', 'Тайлбар'),
    img('cover', 'Зураг'),
    { name: 'content', label: 'Агуулга', type: 'richText', localized: true },
  ],
}
