import config from '@payload-config'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { getPayload } from 'payload'
import type { Config, Media } from '@/payload-types'

export const LOCALES = ['mn', 'en', 'zh'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'mn'

export const LANG_LABELS: Record<Locale, string> = { mn: 'МН', en: 'EN', zh: '中文' }

export function assertLocale(l: string): Locale {
  if (!(LOCALES as readonly string[]).includes(l)) notFound()
  return l as Locale
}

export const payloadClient = cache(() => getPayload({ config }))

type GlobalSlug = keyof Config['globals']

export const getGlobal = cache(async <S extends GlobalSlug>(slug: S, locale: Locale): Promise<Config['globals'][S]> => {
  const payload = await payloadClient()
  return (await payload.findGlobal({ slug, locale, fallbackLocale: DEFAULT_LOCALE, depth: 2 })) as Config['globals'][S]
})

/** URL of an uploaded file; prefers a resized variant when available */
export function mediaUrl(m: unknown, size?: 'card' | 'hero'): string {
  if (!m || typeof m !== 'object') return ''
  const media = m as Media
  if (size && media.sizes?.[size]?.url) return media.sizes[size]!.url!
  return media.url || ''
}

export function mediaMime(m: unknown): string {
  if (!m || typeof m !== 'object') return ''
  return (m as Media).mimeType || ''
}

/** Turns a CMS path ("/products", "#services", "/") into a locale-prefixed href */
export function localHref(locale: Locale, path?: string | null): string {
  if (!path) return `/${locale}`
  if (/^(https?:|mailto:|tel:)/.test(path)) return path
  if (path.startsWith('#')) return `/${locale}${path}`
  if (path === '/') return `/${locale}`
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`
}

export type NavLink = {
  label?: string | null
  type?: 'path' | 'page' | 'external' | null
  path?: string | null
  page?: unknown
  url?: string | null
  newTab?: boolean | null
}

export function navHref(locale: Locale, item: NavLink): string {
  if (item.type === 'external') return item.url || '#'
  if (item.type === 'page') {
    const slug = item.page && typeof item.page === 'object' ? (item.page as { slug?: string }).slug : undefined
    return slug ? `/${locale}/${slug}` : `/${locale}`
  }
  return localHref(locale, item.path)
}

export function formatDate(iso: string | null | undefined, locale: Locale) {
  if (!iso) return ''
  const d = new Date(iso)
  if (locale === 'en') return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  if (locale === 'zh') return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
  return `${d.getFullYear()} оны ${d.getMonth() + 1} сарын ${d.getDate()}`
}
