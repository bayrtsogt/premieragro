import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@/components/site'
import { assertLocale, formatDate, getGlobal, mediaUrl, payloadClient, type Locale } from '@/lib/data'

async function getNews(slug: string, locale: Locale) {
  const { docs } = await (await payloadClient()).find({
    collection: 'news',
    locale,
    fallbackLocale: 'mn',
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
    limit: 1,
    depth: 2,
  })
  return docs[0]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  const n = await getNews(slug, assertLocale(locale))
  if (!n) return {}
  return { title: n.title, description: n.excerpt || undefined, openGraph: { images: n.cover ? [mediaUrl(n.cover, 'hero')] : [] } }
}

export default async function NewsArticle({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: l, slug } = await params
  const locale = assertLocale(l)
  const [n, np] = await Promise.all([getNews(slug, locale), getGlobal('news-page', locale)])
  if (!n) notFound()
  return (
    <>
      <div className="pd-topbar">
        <Link className="pd-back" href={`/${locale}/news`}>
          {np.backLabel}
        </Link>
      </div>
      <article className="article">
        <div className="article-in">
          <div className="article-meta">
            {n.category ? <span className="news-card-cat">{n.category}</span> : null}
            <time dateTime={n.publishedAt}>{formatDate(n.publishedAt, locale)}</time>
          </div>
          <h1>{n.title}</h1>
          {n.excerpt ? <p className="article-lede">{n.excerpt}</p> : null}
        </div>
        {n.cover ? (
          <div className="article-cover">
            <img src={mediaUrl(n.cover, 'hero')} alt="" />
          </div>
        ) : null}
        <div className="article-in">
          <RichText data={n.content} />
        </div>
      </article>
    </>
  )
}

// rendered on first visit, then cached until the content changes
export function generateStaticParams() {
  return []
}
