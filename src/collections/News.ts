import type { CollectionConfig } from 'payload'
import { img, lt, lta, slugField } from '../fields/helpers'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: 'Мэдээ', plural: 'Мэдээ мэдээлэл' },
  admin: {
    useAsTitle: 'title',
    group: 'Агуулга',
    defaultColumns: ['title', 'publishedAt', '_status'],
    description: 'Мэдээ нэмэх: баруун дээд "Шинээр үүсгэх". Бэлэн болмогц "Нийтлэх" дарна — "Ноорог хадгалах" нь сайтад гаргахгүй.',
    hideAPIURL: true,
    preview: (doc, { locale }) => `/${locale || 'mn'}/news/${doc.slug}`,
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  defaultSort: '-publishedAt',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    lt('title', 'Гарчиг', { required: true }),
    slugField(),
    lt('category', 'Ангилал', { admin: { description: 'Жижиг шошго, жишээ: Үйл явдал, Сургалт, COP17' } }),
    lta('excerpt', 'Товч тайлбар', { admin: { description: 'Жагсаалт болон нүүр хуудсанд харагдах 1-2 өгүүлбэр' } }),
    img('cover', 'Нүүр зураг', { admin: { description: 'Хэвтээ зураг (≈ 16:10), 1600px орчим өргөнтэй' } }),
    { name: 'content', label: 'Агуулга', type: 'richText', localized: true, admin: { description: 'Гарчиг, жагсаалт, холбоос, зураг нэмэхдээ мөрийн эхэнд "/" бичих эсвэл текстээ сонгоно уу.' } },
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
