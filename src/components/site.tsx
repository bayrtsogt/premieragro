import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import {
  Award,
  BookOpen,
  CalendarDays,
  ClipboardList,
  Droplets,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sprout,
  Truck,
  UserCheck,
} from 'lucide-react'
import Link from 'next/link'
import type { Setting } from '@/payload-types'
import { formatDate, mediaUrl, type Locale } from '@/lib/data'
import { Reveal } from './client'

const ICONS = {
  award: Award,
  'book-open': BookOpen,
  'clipboard-list': ClipboardList,
  'user-check': UserCheck,
  'shield-check': ShieldCheck,
  'calendar-days': CalendarDays,
  sprout: Sprout,
  droplets: Droplets,
  leaf: Leaf,
  truck: Truck,
} as const

export function Icon({ name, size = 20 }: { name?: string | null; size?: number }) {
  const C = ICONS[(name as keyof typeof ICONS) || 'award'] || Award
  return <C size={size} />
}

export function PageHero({ eyebrow, title, lede, highlight }: { eyebrow?: string | null; title?: string | null; lede?: string | null; highlight?: boolean }) {
  return (
    <section className="page-hero">
      <div className="page-hero-in">
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <h1>{title}</h1>
        {lede ? <p className={highlight ? 'page-hero-highlight' : undefined}>{lede}</p> : null}
      </div>
    </section>
  )
}

export function Marquee({ clients, caption }: { clients: NonNullable<Setting['clients']>; caption?: string | null }) {
  const logos = clients.filter((c) => c.logoLight)
  return (
    <div className="client-marquee hero-clients">
      {caption ? <p className="client-marquee-caption">{caption}</p> : null}
      <div className="client-marquee-viewport" style={{ ['--marquee-speed' as string]: '44s', ['--marquee-logo-h' as string]: '30px' }}>
        <div className="client-marquee-track">
          {[...logos, ...logos].map((c, i) => (
            <img
              key={i}
              className="client-marquee-logo"
              src={mediaUrl(c.logoLight)}
              alt={i < logos.length ? c.name : ''}
              aria-hidden={i >= logos.length ? true : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/** Dark "contact" band used on the home page (address/phone/email) and fodder page (phone/email/facebook/messenger) */
export function ContactBand({ s, variant, heading }: { s: Setting; variant: 'home' | 'fodder'; heading?: string | null }) {
  const rows =
    variant === 'home'
      ? [
          { icon: <MapPin size={18} />, k: s.addressLabel, v: <>{s.address}</> },
          { icon: <Phone size={18} />, k: s.phoneLabel, v: <a href={`tel:${s.phoneHref}`}>{s.phone}</a> },
          { icon: <Mail size={18} />, k: s.emailLabel, v: <a href={`mailto:${s.email}`}>{s.email}</a> },
        ]
      : [
          { icon: <Phone size={18} />, k: s.phoneLabel, v: <a href={`tel:${s.phoneHref}`}>{s.phone}</a> },
          { icon: <Mail size={18} />, k: s.emailLabel, v: <a href={`mailto:${s.email}`}>{s.email}</a> },
          {
            icon: <MessageCircle size={18} />,
            k: 'FACEBOOK',
            v: (
              <a href={s.facebookUrl || '#'} target="_blank" rel="noopener noreferrer">
                {s.facebookLabel}
              </a>
            ),
          },
          {
            icon: <Send size={18} />,
            k: 'MESSENGER',
            v: (
              <a href={s.messengerUrl || '#'} target="_blank" rel="noopener noreferrer">
                {s.messengerLabel}
              </a>
            ),
          },
        ]
  return (
    <section className="contact" id={variant === 'home' ? 'contact' : undefined}>
      <div className="contact-grid">
        <Reveal>
          <h2>{heading || s.contactHeading}</h2>
          {variant === 'home' && s.contactLede ? <p className="contact-lede">{s.contactLede}</p> : null}
          <div className="hero-cta">
            <a className="btn-dark" href={`mailto:${s.email}`}>
              {s.emailButton}
            </a>
          </div>
        </Reveal>
        <Reveal className="info">
          {rows.map((r, i) => (
            <div className="info-row" key={i}>
              <span className="info-icon">{r.icon}</span>
              <div>
                <div className="info-k">{r.k}</div>
                <div className="info-v">{r.v}</div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function RichText({ data }: { data: unknown }) {
  if (!data) return null
  return <LexicalRichText className="news-prose" data={data as never} />
}

type NewsCardData = { slug: string; title: string; excerpt?: string | null; category?: string | null; publishedAt?: string | null; cover?: unknown }

export function NewsCards({ items, locale, readMore }: { items: NewsCardData[]; locale: Locale; readMore?: string | null }) {
  return (
    <div className="news-grid">
      {items.map((n) => (
        <article className="news-card rv" key={n.slug}>
          <Link href={`/${locale}/news/${n.slug}`}>
            <div className="news-card-img">{n.cover ? <img src={mediaUrl(n.cover, 'card')} alt="" loading="lazy" /> : null}</div>
            <div className="news-card-body">
              <div className="news-card-meta">
                {n.category ? <span className="news-card-cat">{n.category}</span> : null}
                <time dateTime={n.publishedAt || undefined}>{formatDate(n.publishedAt, locale)}</time>
              </div>
              <h3>{n.title}</h3>
              {n.excerpt ? <p>{n.excerpt}</p> : null}
              {readMore ? <span className="news-card-more">{readMore} →</span> : null}
            </div>
          </Link>
        </article>
      ))}
    </div>
  )
}
