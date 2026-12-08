import Link from 'next/link'
import { ProductGrid } from '@/components/client'
import { Icon, PageHero } from '@/components/site'
import { assertLocale, getGlobal, localHref, mediaUrl, payloadClient } from '@/lib/data'

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale)
  const p = await getGlobal('products-page', locale)
  const { docs } = await (await payloadClient()).find({ collection: 'products', locale, fallbackLocale: 'mn', limit: 100, sort: 'order', depth: 1 })
  return (
    <>
      <PageHero {...p.hero} />
      <section className="package rv" id="package">
        <div className="section-head">
          <h2>{p.packageHeading}</h2>
          <p className="package-lead">{p.packageLead}</p>
        </div>
        <div className="package-grid">
          {(p.packageItems || []).map((it) => (
            <div className="package-card" key={it.id}>
              <span className="package-icon">
                <Icon name={it.icon} />
              </span>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </div>
          ))}
        </div>
        {p.packageCta ? (
          <div className="package-cta">
            <Link className="btn-lime" href={localHref(locale, p.packageCtaHref)}>
              {p.packageCta}
            </Link>
          </div>
        ) : null}
      </section>
      <ProductGrid
        chips={[
          { label: p.chipAll || '', value: 'all' },
          { label: p.chipFeed || '', value: 'feed' },
          { label: p.chipSeed || '', value: 'seed' },
        ]}
        products={docs.map((d) => ({
          href: `/${locale}/products/${d.slug}`,
          title: d.title,
          badge: d.badge || '',
          image: mediaUrl(d.image, 'card'),
          category: d.category,
        }))}
      />
    </>
  )
}
