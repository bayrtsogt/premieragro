'use client'

import { useRowLabel } from '@payloadcms/ui'

/** Shows a readable title on array rows ("Бүтээгдэхүүн" instead of "Мөр 02"). */
const KEYS = ['label', 'heading', 'title', 'name', 'text', 'value', 'body', 'youtubeId', 'facebookUrl']

export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>()
  const n = String((rowNumber ?? 0) + 1).padStart(2, '0')
  let title = ''
  for (const k of KEYS) {
    const v = data?.[k]
    if (typeof v === 'string' && v.trim()) {
      title = v.trim()
      break
    }
    if (typeof v === 'number') {
      title = String(v) + (typeof data?.suffix === 'string' ? data.suffix : '')
      break
    }
  }
  if (title.length > 70) title = title.slice(0, 70) + '…'
  return (
    <span>
      <span style={{ opacity: 0.55, marginRight: 8 }}>{n}</span>
      {title || 'Шинэ мөр'}
    </span>
  )
}
