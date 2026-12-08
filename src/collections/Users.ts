import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Хэрэглэгч', plural: 'Хэрэглэгчид' },
  admin: { useAsTitle: 'email', group: 'Тохиргоо' },
  auth: true,
  fields: [{ name: 'name', label: 'Нэр', type: 'text' }],
}
