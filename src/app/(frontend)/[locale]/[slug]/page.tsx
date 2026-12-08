import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero, RichText } from '@/components/site'
import { assertLocale, mediaUrl, payloadClient, type Locale } from '@/lib/data'

/** Custom pages created in the admin ("Нэмэлт хуудсууд") → /mn/<slug> */
async function getPage(slug: string, locale: Locale) {
  const { docs } = await (await payloadClient()).find({
    collection: 'pages',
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
  const p = await getPage(slug, assertLocale(locale))
  return p ? { title: p.title, description: p.lede || undefined } : {}
}

export default async function CustomPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: l, slug } = await params
  const locale = assertLocale(l)
  const p = await getPage(slug, locale)
  if (!p) notFound()
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lede={p.lede} />
      <article className="article">
        {p.cover ? (
          <div className="article-cover">
            <img src={mediaUrl(p.cover, 'hero')} alt="" />
          </div>
        ) : null}
        <div className="article-in">
          <RichText data={p.content} />
        </div>
      </article>
    </>
  )
}

// rendered on first visit, then cached until the content changes
export function generateStaticParams() {
  return []
}
