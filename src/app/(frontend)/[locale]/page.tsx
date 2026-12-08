import Link from 'next/link'
import { Hero, Reveal, Services } from '@/components/client'
import { ContactBand, Marquee, NewsCards } from '@/components/site'
import { assertLocale, getGlobal, localHref, mediaMime, mediaUrl, payloadClient } from '@/lib/data'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale)
  const [h, s, np] = await Promise.all([getGlobal('home', locale), getGlobal('settings', locale), getGlobal('news-page', locale)])
  const news = h.showNews
    ? (
        await (await payloadClient()).find({
          collection: 'news',
          locale,
          fallbackLocale: 'mn',
          limit: 3,
          sort: '-publishedAt',
          where: { _status: { equals: 'published' } },
          depth: 1,
        })
      ).docs
    : []
  const videoUrl = mediaUrl(h.heroVideo)

  return (
    <>
      <Hero
        kicker={h.heroKicker || ''}
        title={h.heroTitle || ''}
        sub={h.heroSub || ''}
        cta={h.heroCta || ''}
        ctaHref={localHref(locale, h.heroCtaHref || '#contact')}
        video={videoUrl ? [{ src: videoUrl, type: mediaMime(h.heroVideo) || 'video/mp4' }] : undefined}
        stats={(h.heroStats || []).map((x) => ({ value: x.value, suffix: x.suffix, label: x.label || '' }))}
        marquee={<Marquee clients={s.clients || []} caption={h.clientsCaption} />}
      />

      <section className="statement">
        <Reveal>
          <p>
            {(h.statementLines || []).map((l) => (
              <span className="statement-line" key={l.id}>
                {l.text}
              </span>
            ))}
          </p>
          <p className="statement-lede">{h.statementLede}</p>
        </Reveal>
        <div className="statement-cards">
          {(h.statementCards || []).map((c) => (
            <Link className="statement-card" href={localHref(locale, c.href)} key={c.id}>
              <img src={mediaUrl(c.image, 'card')} alt="" />
              <span className="statement-card-category">{c.category}</span>
              <div className="statement-card-body">
                <span className="statement-card-heading">{c.heading}</span>
                <span className="statement-card-desc">{c.desc}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Services
        heading={h.servicesHeading || ''}
        intro={h.servicesIntro || ''}
        services={(h.services || []).map((x) => ({ heading: x.heading || '', body: x.body || '', image: mediaUrl(x.image, 'hero') }))}
      />

      <section className="team">
        <div className="team-head">
          <h2>{h.teamHeading}</h2>
          <p>{h.teamIntro}</p>
        </div>
        <div className="team-grid">
          <Reveal className="team-card">
            <img className="team-card-avatar" src={mediaUrl(h.director?.photo, 'card')} alt="" />
            <span className="team-card-name">{h.director?.name}</span>
            <h3>{h.director?.role}</h3>
            <p>{h.director?.bio}</p>
          </Reveal>
          <Reveal className="team-highlight">
            <p>{h.teamHighlight}</p>
          </Reveal>
        </div>
        <div className="team-consultants">
          <div className="team-consultants-head">
            <h3>{h.consultantsHeading}</h3>
          </div>
          <div className="consultants-list">
            {(h.consultants || []).map((c) => (
              <Reveal className="consultant" key={c.id}>
                <span className="consultant-avatar" aria-hidden="true">
                  {(c.name || '').charAt(0)}
                </span>
                <div className="consultant-body">
                  <span className="consultant-name">{c.name}</span>
                  <span className="consultant-title">{c.title}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {news.length ? (
        <section className="home-news">
          <div className="home-news-in">
          <div className="home-news-head">
            <div>
              <h2>{h.newsHeading}</h2>
              {h.newsIntro ? <p>{h.newsIntro}</p> : null}
            </div>
            <Link className="btn-dark" href={`/${locale}/news`}>
              {np.hero?.title}
            </Link>
          </div>
          <NewsCards items={news as never} locale={locale} readMore={np.readMore} />
          </div>
        </section>
      ) : null}

      <ContactBand s={s} variant="home" />
    </>
  )
}
