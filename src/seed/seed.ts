/**
 * Fills an empty database with the content of the original premieragro.mn site (mn/en/zh).
 * Run once:  npm run seed  (CLI, see index.ts)  — or POST /next/seed as a logged-in admin on the live site.
 * Safe to re-run: uploads are de-duplicated by original path, products/news by slug, globals are overwritten.
 */
import fs from 'fs'
import path from 'path'
import type { Payload } from 'payload'
import contentJson from './content.json'
import messagesEn from './messages.en.json'
import messagesMn from './messages.mn.json'
import messagesZh from './messages.zh.json'

const content: any = contentJson
const messages: Record<string, any> = { mn: messagesMn, en: messagesEn, zh: messagesZh }
const PUBLIC = path.resolve(process.cwd(), 'public')
const MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}
/** Where to download original images from when the public/ folder is not on disk (e.g. on Vercel) */
let assetBase = ''
type Locale = 'mn' | 'en' | 'zh'
const LOCALES: Locale[] = ['mn', 'en', 'zh']

const mediaCache = new Map<string, number | string>()

async function media(payload: Payload, src: string, alt = ''): Promise<number | string | undefined> {
  if (!src) return undefined
  if (mediaCache.has(src)) return mediaCache.get(src)
  const existing = await payload.find({ collection: 'media', where: { sourcePath: { equals: src } }, limit: 1 })
  let id = existing.docs[0]?.id
  if (!id) {
    const file = path.join(PUBLIC, src.replace(/^\//, ''))
    let data: Buffer | undefined
    if (fs.existsSync(file) && !process.env.SEED_DOWNLOAD) {
      data = fs.readFileSync(file)
    } else if (assetBase) {
      const res = await fetch(assetBase + src)
      if (res.ok) data = Buffer.from(await res.arrayBuffer())
    }
    if (!data) {
      payload.logger.warn(`missing ${src}`)
      return undefined
    }
    // unique, readable filename: /images/clients/colour/suu.png -> clients-colour-suu.png
    const name = src.replace(/^\/(images\/)?/, '').replace(/\//g, '-')
    id = (
      await payload.create({
        collection: 'media',
        data: { alt, sourcePath: src },
        file: { data, name, size: data.length, mimetype: MIME[path.extname(name).toLowerCase()] || 'application/octet-stream' },
      })
    ).id
  }
  mediaCache.set(src, id)
  return id
}

/** Merge locale-specific strings into the base (mn) document, keeping array row ids. */
function mergeLocale(base: any, loc: any): any {
  if (Array.isArray(base) && Array.isArray(loc)) return base.map((b, i) => (i < loc.length ? mergeLocale(b, loc[i]) : b))
  if (base && typeof base === 'object' && loc && typeof loc === 'object' && !Array.isArray(base)) {
    const out: any = { ...base }
    for (const k of Object.keys(loc)) out[k] = k in base ? mergeLocale(base[k], loc[k]) : loc[k]
    return out
  }
  return loc === undefined || loc === null || loc === '' ? base : loc
}

async function seedGlobal(payload: Payload, slug: string, build: (l: Locale) => Promise<any>) {
  const mnData = await build('mn')
  await payload.updateGlobal({ slug: slug as any, locale: 'mn', data: mnData })
  for (const l of LOCALES.slice(1)) {
    const saved = await payload.findGlobal({ slug: slug as any, locale: 'mn', depth: 0 })
    const data = mergeLocale(saved, await build(l))
    delete data.id
    delete data.updatedAt
    delete data.createdAt
    delete data.globalType
    await payload.updateGlobal({ slug: slug as any, locale: l, data })
  }
  payload.logger.info(`✓ global ${slug}`)
}

const paras = (a: { text: string }[]) => a.map((p) => ({ text: p.text }))
const path0 = (href: string) => (href.startsWith('#') ? href : href || '/')

function richText(paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: paragraphs.map((t) => ({
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        textFormat: 0,
        children: [{ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
      })),
    },
  }
}

const newsUi: Record<Locale, any> = {
  mn: {
    nav: 'Мэдээ',
    hero: { eyebrow: 'Мэдээ мэдээлэл', title: 'Мэдээ, үйл явдал', lede: 'Пример Агро-гийн үйл ажиллагаа, хөдөлгөөн, хамтын ажиллагааны сүүлийн мэдээ.' },
    readMore: 'Дэлгэрэнгүй',
    back: '← Мэдээ рүү буцах',
    empty: 'Одоогоор мэдээ алга.',
    homeHeading: 'Сүүлийн мэдээ',
    homeIntro: 'Бидний үйл ажиллагаа, хөдөлгөөний шинэ мэдээ.',
    success: 'Баярлалаа! Таны мессеж хүрлээ. Бид удахгүй холбогдоно.',
    error: 'Илгээж чадсангүй. Дахин оролдох эсвэл бидэн рүү утасдана уу.',
  },
  en: {
    nav: 'News',
    hero: { eyebrow: 'News', title: 'News and updates', lede: 'The latest from Premier Agro — our work, our movement and our partnerships.' },
    readMore: 'Read more',
    back: '← Back to news',
    empty: 'No news yet.',
    homeHeading: 'Latest news',
    homeIntro: 'Recent updates from our work in the field.',
    success: 'Thank you! Your message has been sent. We will get back to you soon.',
    error: 'Could not send. Please try again or give us a call.',
  },
  zh: {
    nav: '新闻',
    hero: { eyebrow: '新闻', title: '新闻与动态', lede: 'Premier Agro 的最新动态——我们的工作、行动与合作。' },
    readMore: '阅读更多',
    back: '← 返回新闻',
    empty: '暂无新闻。',
    homeHeading: '最新动态',
    homeIntro: '来自我们一线工作的最新消息。',
    success: '谢谢！您的留言已发送，我们会尽快与您联系。',
    error: '发送失败，请重试或直接致电我们。',
  },
}

export async function seedSite(payload: Payload, opts: { assetBase?: string } = {}) {
  assetBase = (opts.assetBase || '').replace(/\/$/, '')
  mediaCache.clear()
  const C = (l: Locale) => content[l]

  // ---------- admin user ----------
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@premieragro.mn'
  const users = await payload.find({ collection: 'users', limit: 1 })
  if (users.totalDocs === 0) {
    const password = process.env.SEED_ADMIN_PASSWORD || Math.random().toString(36).slice(2, 10) + 'A1!'
    await payload.create({ collection: 'users', data: { email, password, name: 'Admin' } })
    payload.logger.info(`✓ admin user: ${email}  password: ${password}  (нэвтэрсний дараа солино уу)`)
  }

  // ---------- products ----------
  for (const [i, p] of C('mn').products.entries()) {
    const image = await media(payload, p.image, p.title)
    const found = await payload.find({ collection: 'products', where: { slug: { equals: p.slug } }, limit: 1 })
    const data = { title: p.title, slug: p.slug, badge: p.badge, category: p.category || 'feed', image, description: p.description, order: i }
    const doc = found.docs[0]
      ? await payload.update({ collection: 'products', id: found.docs[0].id, locale: 'mn', data: data as any })
      : await payload.create({ collection: 'products', locale: 'mn', data: data as any })
    for (const l of LOCALES.slice(1)) {
      const lp = C(l).products.find((x: any) => x.slug === p.slug)
      if (lp) await payload.update({ collection: 'products', id: doc.id, locale: l, data: { title: lp.title, badge: lp.badge, description: lp.description } })
    }
  }
  payload.logger.info('✓ products')

  // ---------- settings ----------
  await seedGlobal(payload, 'settings', async (l) => {
    const c = C(l)
    const m = messages[l]
    const ci = c.contactInfo
    return {
      logo: await media(payload, c.settings.logo, 'Premier Agro'),
      logoMark: await media(payload, '/images/logo.png', 'Premier Agro'),
      brandSub: c.settings.brandSub,
      metaTitle: c.settings.metaTitle,
      metaDescription: c.settings.metaDescription,
      address: ci.address,
      phone: ci.phone,
      phoneHref: ci.phone.replace(/[^0-9+]/g, ''),
      email: ci.email,
      facebookUrl: 'https://www.facebook.com/profile.php?id=100065225790071',
      messengerUrl: 'https://m.me/100065225790071',
      facebookPageId: '100065225790071',
      addressLabel: ci.addressLabel,
      phoneLabel: ci.phoneLabel,
      emailLabel: ci.emailLabel,
      facebookLabel: c.fodder.facebookLinkLabel,
      messengerLabel: c.fodder.messengerLinkLabel,
      contactHeading: ci.heading,
      contactLede: ci.lede,
      emailButton: ci.emailButton,
      membershipLogo: await media(payload, '/images/mncci.svg', 'MNCCI'),
      membershipLabel: c.settings.membershipLabel,
      membershipText: c.settings.membershipText,
      copyright: m.common.footer.copyright,
      clients: await Promise.all(
        c.clients.map(async (x: any) => ({
          name: x.name,
          logoLight: await media(payload, x.logoLight, x.name),
          logoColour: await media(payload, x.logoColour, x.name),
        })),
      ),
    }
  })

  // ---------- navigation ----------
  await seedGlobal(payload, 'navigation', async (l) => {
    const nav = C(l).nav.map((n: any) => ({ label: n.label, type: 'path', path: path0(n.href) }))
    // news link goes before "About"
    const aboutIdx = nav.findIndex((n: any) => n.path === '/about')
    nav.splice(aboutIdx < 0 ? nav.length : aboutIdx, 0, { label: newsUi[l].nav, type: 'path', path: '/news' })
    return {
      items: nav,
      footerItems: C(l).footerNav.map((n: any) => ({ label: n.label, type: 'path', path: path0(n.href) })),
    }
  })

  // ---------- home ----------
  await seedGlobal(payload, 'home', async (l) => {
    const h = C(l).home
    return {
      heroKicker: h.heroKicker,
      heroTitle: h.heroTitle,
      heroSub: h.heroSub,
      heroCta: h.heroCta,
      heroCtaHref: '#contact',
      heroStats: h.heroStats,
      clientsCaption: h.clientsCaption,
      statementLines: h.statementLines,
      statementLede: h.statementLede,
      statementCards: await Promise.all(
        h.statementCards.map(async (c: any) => ({ ...c, href: path0(c.href), image: await media(payload, c.image, c.heading) })),
      ),
      servicesHeading: h.servicesHeading,
      servicesIntro: h.servicesIntro,
      services: await Promise.all(h.services.map(async (s: any) => ({ heading: s.heading, body: s.body, image: await media(payload, s.image, s.heading) }))),
      teamHeading: h.teamHeading,
      teamIntro: h.teamIntro,
      director: { name: h.director.name, role: h.director.role, bio: h.director.bio, photo: await media(payload, h.director.photo, h.director.name) },
      teamHighlight: h.teamHighlight,
      consultantsHeading: h.consultantsHeading,
      consultants: h.consultants,
      showNews: true,
      newsHeading: newsUi[l].homeHeading,
      newsIntro: newsUi[l].homeIntro,
    }
  })

  // ---------- products page ----------
  const pkgIcons = ['clipboard-list', 'book-open', 'user-check', 'award']
  await seedGlobal(payload, 'products-page', async (l) => {
    const p = C(l).productsPage
    return {
      hero: p.hero,
      packageHeading: p.packageHeading,
      packageLead: p.packageLead,
      packageItems: p.packageItems.map((x: any, i: number) => ({ ...x, icon: pkgIcons[i] || 'award' })),
      packageCta: p.packageCta,
      packageCtaHref: p.packageCtaHref || '/fodder',
      chipAll: p.chips[0],
      chipFeed: p.chips[1],
      chipSeed: p.chips[2],
      backLabel: C(l).productUi.back,
      quoteLabel: C(l).productUi.quote,
    }
  })

  // ---------- fodder ----------
  const watchIcons = ['award', 'shield-check', 'calendar-days', 'sprout', 'droplets']
  await seedGlobal(payload, 'fodder', async (l) => {
    const f = C(l).fodder
    return {
      hero: f.hero,
      statFigure: f.statFigure,
      statLabel: f.statLabel,
      statSupporting: f.statSupporting,
      statRow: f.statRow,
      aboutHeading: f.aboutHeading,
      aboutParagraphs: paras(f.aboutParagraphs),
      quote: f.quote,
      cropsHeading: f.cropsHeading,
      cropsIntro: f.cropsIntro,
      crops: await Promise.all(f.crops.map(async (c: any) => ({ name: c.name, body: c.body, image: await media(payload, c.image, c.name) }))),
      watchHeading: f.watchHeading,
      watchItems: f.watchItems.map((w: any, i: number) => ({ ...w, icon: watchIcons[i] || 'award' })),
      stepsHeading: f.stepsHeading,
      steps: await Promise.all(f.steps.map(async (s: any) => ({ body: s.body, image: await media(payload, s.image) }))),
      videosHeading: f.videosHeading,
      videosIntro: f.videosIntro,
      videos: f.videos,
      channelLabel: f.channelLabel,
      channelUrl: f.channelUrl,
      contactHeading: f.contactHeading,
    }
  })

  // ---------- cop17 ----------
  await seedGlobal(payload, 'cop17', async (l) => {
    const c = C(l).cop17
    return {
      hero: c.hero,
      factsHeading: c.factsHeading,
      facts: c.facts,
      proseA: { heading: c.proseA.heading, paragraphs: paras(c.proseA.paragraphs) },
      videosHeading: c.videosHeading,
      videosIntro: c.videosIntro,
      videos: c.videos.map((v: any) => ({ facebookUrl: v.facebookUrl ? decodeURIComponent(v.facebookUrl) : '' })),
      comingSoon: c.comingSoon,
      proseB: { heading: c.proseB.heading, paragraphs: paras(c.proseB.paragraphs) },
    }
  })

  // ---------- about ----------
  await seedGlobal(payload, 'about', async (l) => {
    const a = C(l).about
    return {
      hero: a.hero,
      introHeading: a.introHeading,
      stats: a.stats,
      introBody: a.introBody,
      directorPhoto: await media(payload, '/images/director-batjargal.jpg', a.directorName),
      directorMessage: paras(a.directorMessage),
      directorName: a.directorName,
      directorRole: a.directorRole,
      advisorsHeading: a.advisorsHeading,
      advisors: a.advisors,
      fodderHeading: a.fodderHeading,
      fodderParagraphs: paras(a.fodderParagraphs),
      fodderImage: await media(payload, a.fodderImage),
      fodderStats: a.fodderStats,
      clientsHeading: a.clientsHeading,
      clientsIntro: a.clientsIntro,
      clientGroups: a.clientGroups,
      partnershipsHeading: a.partnershipsHeading,
      partnerships: paras(a.partnerships),
      ctaHeading: a.ctaHeading,
      ctaLede: a.ctaLede,
      ctaButton: a.ctaButton,
    }
  })

  // ---------- contact page ----------
  await seedGlobal(payload, 'contact-page', async (l) => {
    const c = C(l).contact
    return {
      hero: c.hero,
      infoHeading: c.infoHeading,
      formHeading: c.formHeading,
      formIntro: c.formIntro,
      labelName: c.labels.name,
      labelEmail: c.labels.email,
      labelPhone: c.labels.phone,
      labelMessage: c.labels.message,
      submit: c.submit,
      quotePrefill: messages[l].contact.quotePrefill,
      successMessage: newsUi[l].success,
      errorMessage: newsUi[l].error,
    }
  })

  // ---------- news page ----------
  await seedGlobal(payload, 'news-page', async (l) => ({
    hero: newsUi[l].hero,
    readMore: newsUi[l].readMore,
    backLabel: newsUi[l].back,
    emptyLabel: newsUi[l].empty,
  }))

  // ---------- starter news (built from the site's own content) ----------
  const starter = [
    {
      slug: 'cop17-oroltsoo',
      date: '2026-08-28',
      cover: '/images/chip-herd.png',
      get: (l: Locale) => {
        const c = C(l).cop17
        return {
          title: c.videosHeading,
          category: c.hero.eyebrow,
          excerpt: c.videosIntro,
          content: richText([c.hero.lede, ...c.proseA.paragraphs.map((p: any) => p.text), ...c.proseB.paragraphs.map((p: any) => p.text)]),
        }
      },
    },
    {
      slug: 'tejeel-tariya-10000-malchin',
      date: '2026-06-15',
      cover: '/images/fodder/step-2.jpg',
      get: (l: Locale) => {
        const f = C(l).fodder
        return {
          title: `${f.statFigure} ${f.statLabel}`,
          category: f.hero.eyebrow,
          excerpt: f.statSupporting,
          content: richText([...f.aboutParagraphs.map((p: any) => p.text), f.quote]),
        }
      },
    },
  ]
  for (const n of starter) {
    const found = await payload.find({ collection: 'news', where: { slug: { equals: n.slug } }, limit: 1, draft: true })
    const cover = await media(payload, n.cover)
    const base = { ...n.get('mn'), slug: n.slug, cover, publishedAt: new Date(n.date).toISOString(), _status: 'published' as const }
    const doc = found.docs[0]
      ? await payload.update({ collection: 'news', id: found.docs[0].id, locale: 'mn', data: base as any })
      : await payload.create({ collection: 'news', locale: 'mn', data: base as any })
    for (const l of LOCALES.slice(1)) {
      await payload.update({ collection: 'news', id: doc.id, locale: l, data: { ...n.get(l), _status: 'published' } as any })
    }
  }
  payload.logger.info('✓ news')
  payload.logger.info('Seed дууслаа.')
}
