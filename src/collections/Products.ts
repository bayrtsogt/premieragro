import type { CollectionConfig } from 'payload'
import { img, lt, lta } from '../fields/helpers'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Бүтээгдэхүүн', plural: 'Бүтээгдэхүүн' },
  admin: { useAsTitle: 'title', group: 'Агуулга', defaultColumns: ['title', 'badge', 'category', 'order'] },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    lt('title', 'Нэр', { required: true }),
    { name: 'slug', label: 'URL нэр (латин, жишээ: khuleg)', type: 'text', required: true, unique: true, index: true },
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
    img('image', 'Зураг', { required: true }),
    lta('description', 'Тайлбар'),
    { name: 'order', label: 'Дараалал', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
