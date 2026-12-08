import type { CollectionConfig } from 'payload'

/** Contact form submissions from the website */
export const Messages: CollectionConfig = {
  slug: 'messages',
  labels: { singular: 'Ирсэн мессеж', plural: 'Ирсэн мессежүүд' },
  admin: {
    useAsTitle: 'name',
    group: 'Харилцагч',
    defaultColumns: ['name', 'email', 'phone', 'createdAt', 'handled'],
    description: 'Сайтын "Холбоо барих" маягтаар ирсэн хүсэлтүүд. Хариу өгсний дараа "Хариу өгсөн"-ийг чагтлаарай.',
    hideAPIURL: true,
  },
  defaultSort: '-createdAt',
  access: {
    create: () => true, // public contact form
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', label: 'Нэр', type: 'text', required: true, maxLength: 200 },
    { name: 'email', label: 'И-мэйл', type: 'email', required: true },
    { name: 'phone', label: 'Утас', type: 'text', maxLength: 50 },
    { name: 'message', label: 'Мессеж', type: 'textarea', required: true, maxLength: 5000 },
    { name: 'locale', label: 'Хэл', type: 'text', admin: { readOnly: true } },
    { name: 'handled', label: 'Хариу өгсөн', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
  timestamps: true,
}
