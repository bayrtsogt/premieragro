import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Хэрэглэгч', plural: 'Хэрэглэгчид' },
  admin: { useAsTitle: 'email', group: 'Тохиргоо', hideAPIURL: true, description: 'Admin-д нэвтрэх эрхтэй хүмүүс. Шинэ хүн нэмэхдээ и-мэйл, түр нууц үг өгнө.' },
  auth: true,
  fields: [{ name: 'name', label: 'Нэр', type: 'text' }],
}
