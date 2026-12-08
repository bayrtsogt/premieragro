'use client'

/* Interactive pieces, ported 1:1 from the original premieragro.mn bundle (motion/react). */
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'

export const EASE = [0.22, 1, 0.36, 1] as const
export const REVEAL_DURATION = 0.6

/* ---------- loading screen ---------- */
export function LoadingScreen({ logo }: { logo: string }) {
  const [show, setShow] = useState(true)
  useEffect(() => {
    const start = Date.now()
    function done() {
      const wait = Math.max(0, 900 - (Date.now() - start))
      window.setTimeout(() => setShow(false), wait)
    }
    if (document.readyState !== 'complete') {
      window.addEventListener('load', done)
      return () => window.removeEventListener('load', done)
    }
    done()
  }, [])
  useEffect(() => {
    document.body.style.overflow = show ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [show])
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loading-screen" exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <motion.img
            src={logo}
            alt=""
            className="loading-logo"
            animate={{ scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------- header ---------- */
type HeaderProps = {
  locale: string
  locales: { code: string; label: string }[]
  logo: string
  logoAlt: string
  brandSub: string
  items: { label: string; href: string; newTab?: boolean }[]
}

export function Header({ locale, locales, logo, logoAlt, brandSub, items }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname() || `/${locale}`
  const router = useRouter()
  const switchTo = (code: string) => {
    const parts = pathname.split('/')
    parts[1] = code
    return parts.join('/') || `/${code}`
  }
  return (
    <header className="hdr">
      <Link className="brand" href={`/${locale}`}>
        <img className="brand-logo" src={logo} alt={logoAlt} />
        <span className="brand-sub">{brandSub}</span>
      </Link>
      <nav
        className={`nav${open ? ' open' : ''}`}
        id="nav"
        onClick={(e) => {
          if ((e.target as HTMLElement).tagName === 'A') setOpen(false)
        }}
      >
        {items.map((it, i) =>
          it.newTab || /^https?:/.test(it.href) ? (
            <a key={i} href={it.href} target={it.newTab ? '_blank' : undefined} rel="noopener noreferrer">
              {it.label}
            </a>
          ) : (
            <Link key={i} href={it.href}>
              {it.label}
            </Link>
          ),
        )}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.7rem' }}>
        <div className="lang">
          {locales.map((l) => (
            <button key={l.code} className={l.code === locale ? 'on' : ''} onClick={() => router.replace(switchTo(l.code), { scroll: false })}>
              {l.label}
            </button>
          ))}
        </div>
        <button className="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  )
}

/* ---------- reveal on scroll ---------- */
/** motion-based reveal used by the original for inline blocks */
export function Reveal({
  as = 'div',
  className,
  id,
  delay = 0,
  children,
}: {
  as?: 'div' | 'section'
  className?: string
  id?: string
  delay?: number
  children: ReactNode
}) {
  const reduce = useReducedMotion()
  if (reduce) {
    const Tag = as
    return (
      <Tag className={className} id={id}>
        {children}
      </Tag>
    )
  }
  const M = as === 'section' ? motion.section : motion.div
  return (
    <M
      className={className}
      id={id}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: REVEAL_DURATION, ease: EASE, delay }}
    >
      {children}
    </M>
  )
}

/** CSS-class reveal (.rv → .rv.seen) used by the original for whole sections */
export function RevealObserver() {
  const pathname = usePathname()
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.rv:not(.seen)'))
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('seen')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
  return null
}

/* ---------- hero ---------- */
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const reduce = useReducedMotion()
  const [v, setV] = useState(to)
  useEffect(() => {
    if (reduce) return
    setV(0)
    const start = performance.now()
    const dur = 1000 * REVEAL_DURATION
    let raf = 0
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur)
      setV(Math.round((1 - Math.pow(1 - p, 3)) * to))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [reduce, to])
  return (
    <span>
      {v.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

type HeroProps = {
  kicker: string
  title: string
  sub: string
  cta: string
  ctaHref: string
  video?: { src: string; type: string }[]
  stats: { value: number; suffix?: string | null; label: string }[]
  marquee: ReactNode
}

export function Hero({ kicker, title, sub, cta, ctaHref, video, stats, marquee }: HeroProps) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '32%'])
  const sources = video?.length
    ? video
    : [
        { src: '/videos/hero.webm', type: 'video/webm' },
        { src: '/videos/hero.mp4', type: 'video/mp4' },
      ]
  return (
    <section className="hero" id="top" ref={ref}>
      <motion.video className="hero-bg" style={reduce ? undefined : { y }} autoPlay muted loop playsInline preload="auto">
        {sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} />
        ))}
      </motion.video>
      <div className="hero-in">
        <div className="hero-badge">{kicker}</div>
        <h1 className="hero-title">{title}</h1>
        <p className="hero-sub">{sub}</p>
        <div className="hero-cta">
          <Link href={ctaHref} className="btn-lime">
            {cta}
          </Link>
        </div>
        <div className="hero-float-stats">
          {stats.map((s, i) => (
            <div key={i}>
              <div className="hero-meta-n">
                <Counter to={s.value} suffix={s.suffix || ''} />
              </div>
              <div className="hero-meta-l">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      {marquee}
    </section>
  )
}

/* ---------- services tabs ---------- */
export function Services({
  heading,
  intro,
  services,
}: {
  heading: string
  intro: string
  services: { heading: string; body: string; image: string }[]
}) {
  const [i, setI] = useState(0)
  if (!services.length) return null
  const cur = services[Math.min(i, services.length - 1)]
  return (
    <section className="services" id="services">
      <div className="services-head">
        <h2>{heading}</h2>
        <p>{intro}</p>
      </div>
      <div className="services-panel">
        <AnimatePresence mode="wait">
          <motion.img
            key={i}
            src={cur.image}
            alt={cur.heading}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>
        <span className="services-badge">{String(i + 1).padStart(2, '0')}</span>
      </div>
      <div className="services-tabs" role="tablist">
        {services.map((s, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === i}
            className={`services-tab${idx === i ? ' active' : ''}`}
            onClick={() => setI(idx)}
          >
            {String(idx + 1).padStart(2, '0')}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          className="services-tab-copy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h3>{cur.heading}</h3>
          <p>{cur.body}</p>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}

/* ---------- product grid with category chips ---------- */
export function ProductGrid({
  chips,
  products,
}: {
  chips: { label: string; value: string }[]
  products: { href: string; title: string; badge: string; image: string; category: string }[]
}) {
  const [cat, setCat] = useState('all')
  const list = cat === 'all' ? products : products.filter((p) => p.category === cat)
  useEffect(() => {
    // newly shown cards should be visible immediately
    document.querySelectorAll('.product-grid .rv').forEach((el) => el.classList.add('seen'))
  }, [cat])
  return (
    <section className="section">
      <div className="chips">
        {chips.map((c) => (
          <button key={c.value} type="button" className={`chip${c.value === cat ? ' active' : ''}`} onClick={() => setCat(c.value)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="product-grid">
        {list.map((p) => (
          <div className="card rv" key={p.href}>
            <Link href={p.href}>
              <div className="pcard-img">
                <img src={p.image} alt={p.title} loading="lazy" />
                {p.badge ? <span className="pcard-badge">{p.badge}</span> : null}
              </div>
              <div className="card-body">
                <h3>{p.title}</h3>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- video card ---------- */
export function VideoCard({
  youtubeId,
  facebookUrl,
  title,
  emptyLabel,
}: {
  youtubeId?: string | null
  facebookUrl?: string | null
  title?: string | null
  emptyLabel?: string | null
}) {
  const [play, setPlay] = useState(false)
  let thumb: ReactNode
  if (youtubeId && play) {
    thumb = (
      <div className="video-thumb">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title || youtubeId}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  } else if (youtubeId) {
    thumb = (
      <button type="button" className="video-thumb-btn" aria-label={`Play: ${title || youtubeId}`} onClick={() => setPlay(true)}>
        <div className="video-thumb">
          <img src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="video-play-circle">
            <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
              <path d="M17 8.27a2 2 0 0 1 0 3.46L3 19.7A2 2 0 0 1 0 18V2a2 2 0 0 1 3-1.73Z" fill="currentColor" />
            </svg>
          </span>
        </div>
      </button>
    )
  } else if (facebookUrl) {
    thumb = (
      <div className="video-thumb video-thumb-fb">
        <iframe
          src={`https://www.facebook.com/plugins/video.php?show_text=false&href=${encodeURIComponent(facebookUrl)}`}
          title="Facebook video"
          loading="lazy"
          scrolling="no"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    )
  } else {
    thumb = (
      <div className="video-thumb video-thumb-empty">
        <span className="video-thumb-empty-l">{emptyLabel}</span>
      </div>
    )
  }
  return (
    <div className="video-card">
      {thumb}
      {title && (youtubeId || facebookUrl) ? <h3 className="video-title">{title}</h3> : null}
    </div>
  )
}

/* ---------- contact form (saves to the "Ирсэн мессежүүд" collection) ---------- */
export function ContactForm({
  locale,
  labels,
  initialMessage,
}: {
  locale: string
  labels: { name: string; email: string; phone: string; message: string; submit: string; success: string; error: string }
  initialMessage?: string
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: initialMessage || '' })
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setState('sending')
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, locale }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('sent')
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch {
      setState('error')
    }
  }
  return (
    <form className="form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="name">{labels.name}</label>
        <input id="name" value={form.name} onChange={set('name')} required />
      </div>
      <div className="field">
        <label htmlFor="email">{labels.email}</label>
        <input id="email" type="email" value={form.email} onChange={set('email')} required />
      </div>
      <div className="field">
        <label htmlFor="phone">{labels.phone}</label>
        <input id="phone" type="tel" value={form.phone} onChange={set('phone')} />
      </div>
      <div className="field">
        <label htmlFor="message">{labels.message}</label>
        <textarea id="message" rows={5} value={form.message} onChange={set('message')} required />
      </div>
      <button className="btn-lime" type="submit" disabled={state === 'sending'}>
        {labels.submit}
      </button>
      {state === 'sent' ? <p className="form-status ok">{labels.success}</p> : null}
      {state === 'error' ? <p className="form-status err">{labels.error}</p> : null}
    </form>
  )
}
