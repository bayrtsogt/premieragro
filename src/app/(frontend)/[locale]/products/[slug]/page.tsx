import Link from 'next/link'
import { notFound } from 'next/navigation'
import { assertLocale, getGlobal, mediaUrl, payloadClient } from '@/lib/data'

export default async function ProductPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: l, slug } = await params
  const locale = assertLocale(l)
  const [p, { docs }] = await Promise.all([
    getGlobal('products-page', locale),
    (await payloadClient()).find({ collection: 'products', locale, fallbackLocale: 'mn', where: { slug: { equals: slug } }, limit: 1, depth: 1 }),
  ])
  const d = docs[0]
  if (!d) notFound()
  return (
    <>
      <div className="pd-topbar">
        <Link className="pd-back" href={`/${locale}/products`}>
          {p.backLabel}
        </Link>
      </div>
      <section className="section">
        <div className="split">
          <div className="pd-img">
            <img src={mediaUrl(d.image)} alt={d.title} />
          </div>
          <div>
            <div className="pd-meta">{d.badge ? <span className="badge">{d.badge}</span> : null}</div>
            <h1 className="pd-title">{d.title}</h1>
            <p className="pd-desc">{d.description}</p>
            <div className="pd-cta">
              <Link className="btn-lime" href={`/${locale}/contact?product=${encodeURIComponent(d.title)}`}>
                {p.quoteLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// rendered on first visit, then cached until the content changes
export function generateStaticParams() {
  return []
}
