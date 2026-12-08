import { NewsCards, PageHero } from '@/components/site'
import { assertLocale, getGlobal, payloadClient } from '@/lib/data'

export default async function NewsIndex({ params }: { params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale)
  const np = await getGlobal('news-page', locale)
  const { docs } = await (await payloadClient()).find({
    collection: 'news',
    locale,
    fallbackLocale: 'mn',
    limit: 60,
    sort: '-publishedAt',
    where: { _status: { equals: 'published' } },
    depth: 1,
  })
  return (
    <>
      <PageHero {...np.hero} />
      <section className="section">
        {docs.length ? <NewsCards items={docs as never} locale={locale} readMore={np.readMore} /> : <p className="news-empty">{np.emptyLabel}</p>}
      </section>
    </>
  )
}
