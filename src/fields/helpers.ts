import type { Field } from 'payload'
import { autoSlug } from '../hooks/slug'

/** Localized text field */
export const lt = (name: string, label: string, extra: Partial<Field> = {}): Field =>
  ({ name, label, type: 'text', localized: true, ...extra }) as Field

/** Localized textarea field */
export const lta = (name: string, label: string, extra: Partial<Field> = {}): Field =>
  ({ name, label, type: 'textarea', localized: true, ...extra }) as Field

/** Image (upload to media) */
export const img = (name: string, label: string, extra: Partial<Field> = {}): Field =>
  ({ name, label, type: 'upload', relationTo: 'media', ...extra }) as Field

/** Array of localized paragraphs */
export const paragraphs = (name: string, label: string): Field => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Догол мөр', plural: 'Догол мөрүүд' },
  fields: [lta('text', 'Текст', { required: true })],
})

/** Page hero block used by inner pages */
export const heroGroup = (label = 'Толгой хэсэг (hero)'): Field => ({
  name: 'hero',
  label,
  type: 'group',
  fields: [lt('eyebrow', 'Жижиг гарчиг'), lt('title', 'Гарчиг', { required: true }), lta('lede', 'Тайлбар')],
})

export const iconOptions = [
  { label: 'Award', value: 'award' },
  { label: 'Book', value: 'book-open' },
  { label: 'Clipboard', value: 'clipboard-list' },
  { label: 'User check', value: 'user-check' },
  { label: 'Shield check', value: 'shield-check' },
  { label: 'Calendar', value: 'calendar-days' },
  { label: 'Sprout', value: 'sprout' },
  { label: 'Droplets', value: 'droplets' },
  { label: 'Leaf', value: 'leaf' },
  { label: 'Truck', value: 'truck' },
]

export const iconField = (name = 'icon'): Field => ({
  name,
  label: 'Дүрс (icon)',
  type: 'select',
  options: iconOptions,
  defaultValue: 'award',
})

/** URL-name field: optional in the form, generated from the title when left empty */
export const slugField = (extra: Partial<Field> = {}): Field =>
  ({
    name: 'slug',
    label: 'URL нэр',
    type: 'text',
    unique: true,
    index: true,
    admin: {
      position: 'sidebar',
      description: 'Хоосон орхивол гарчгаас автоматаар үүснэ (жишээ: shine-medee). Зөвхөн латин үсэг, тоо, зураас.',
    },
    hooks: { beforeValidate: [autoSlug('title')] },
    ...extra,
  }) as Field
