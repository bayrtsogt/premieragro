import type { CollectionConfig } from 'payload'
import { img, lt, lta } from '../fields/helpers'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: 'Мэдээ', plural: 'Мэдээ мэдээлэл' },
  admin: { useAsTitle: 'title', group: 'Агуулга', defaultColumns: ['title', 'publishedAt', '_status'] },
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  defaultSort: '-publishedAt',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    lt('title', 'Гарчиг', { required: true }),
    { name: 'slug', label: 'URL нэр (латин, жишээ: cop17-oroltsoo)', type: 'text', required: true, unique: true, index: true },
    lt('category', 'Ангилал (жишээ: Үйл явдал)'),
    lta('excerpt', 'Товч тайлбар'),
    img('cover', 'Нүүр зураг'),
    { name: 'content', label: 'Агуулга', type: 'richText', localized: true },
    {
      name: 'publishedAt',
      label: 'Нийтэлсэн огноо',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'yyyy-MM-dd' } },
    },
  ],
}
