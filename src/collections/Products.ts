import type { CollectionConfig } from 'payload'
import { img, lt, lta, slugField } from '../fields/helpers'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Бүтээгдэхүүн', plural: 'Бүтээгдэхүүн' },
  admin: {
    useAsTitle: 'title',
    group: 'Агуулга',
    defaultColumns: ['title', 'badge', 'category', 'order'],
    description: '"Бүтээгдэхүүн" хуудсанд харагдах бүтээгдэхүүнүүд. Дарааллыг "Дараалал" тоогоор тогтооно (бага нь эхэнд).',
    hideAPIURL: true,
    preview: (doc, { locale }) => `/${locale || 'mn'}/products/${doc.slug}`,
  },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    lt('title', 'Нэр', { required: true }),
    slugField(),
    lt('badge', 'Брэнд тэмдэг (ХҮЛЭГ гэх мэт)'),
    {
      name: 'category',
      label: 'Ангилал',
      type: 'select',
      required: true,
      defaultValue: 'feed',
      options: [
        { label: 'Тэжээл', value: 'feed' },
        { label: 'Үр', value: 'seed' },
      ],
    },
    img('image', 'Зураг', { required: true, admin: { description: 'Шуудайн зураг, босоо (≈ 2:3), PNG эсвэл JPG' } }),
    lta('description', 'Тайлбар'),
    { name: 'order', label: 'Дараалал', type: 'number', defaultValue: 0, admin: { position: 'sidebar', description: 'Бага тоо нь эхэнд харагдана' } },
  ],
}
