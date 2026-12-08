import Link from 'next/link'
import { PageHero } from '@/components/site'
import { assertLocale, getGlobal, mediaUrl } from '@/lib/data'

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale)
  const [a, s] = await Promise.all([getGlobal('about', locale), getGlobal('settings', locale)])
  return (
    <>
      <PageHero {...a.hero} />
      <section className="about rv">
        <div>
          <h2>{a.introHeading}</h2>
          <div className="stats">
            {(a.stats || []).map((x) => (
              <div key={x.id}>
                <div className="stat-n">{x.value}</div>
                <div className="stat-l">{x.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p>{a.introBody}</p>
        </div>
      </section>
      <section className="director rv">
        <div className="director-portrait">
          <img src={mediaUrl(a.directorPhoto)} alt={a.directorName || ''} />
        </div>
        <div className="director-msg">
          {(a.directorMessage || []).map((p) => (
            <p key={p.id}>{p.text}</p>
          ))}
          <div className="director-name">{a.directorName}</div>
          <div className="director-role">{a.directorRole}</div>
        </div>
      </section>
      <section className="section off rv" id="advisors">
        <div className="section-head">
          <h2>{a.advisorsHeading}</h2>
        </div>
        <div className="advisors-grid">
          {(a.advisors || []).map((x) => (
            <div className="advisor" key={x.id}>
              <div className="advisor-name">{x.name}</div>
              <div className="advisor-credentials">
                {(x.credentials || []).map((c) => (
                  <span key={c.id}>{c.text}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="fodder rv" id="fodder">
        <img src={mediaUrl(a.fodderImage, 'hero')} alt="" />
        <div className="fodder-in">
          <div>
            <h2>{a.fodderHeading}</h2>
            {(a.fodderParagraphs || []).map((p) => (
              <p key={p.id}>{p.text}</p>
            ))}
          </div>
          <div className="fodder-stats">
            {(a.fodderStats || []).map((x) => (
              <div key={x.id}>
                <div className="fodder-stat-n">{x.value}</div>
                <div className="fodder-stat-l">{x.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="clients rv">
        <div className="section-head">
          <h2>{a.clientsHeading}</h2>
          <p className="clients-intro">{a.clientsIntro}</p>
        </div>
        <div className="clients-grid">
          {(a.clientGroups || []).map((g) => (
            <div className="client-group" key={g.id}>
              <h4>{g.title}</h4>
              <ul>
                {(g.items || []).map((i) => (
                  <li key={i.id}>{i.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="client-logo-grid about-clients">
          {(s.clients || [])
            .filter((c) => c.logoColour)
            .map((c) => (
              <div className="client-logo-tile" key={c.id}>
                <img className="client-logo-tile-img" src={mediaUrl(c.logoColour)} alt={c.name} />
              </div>
            ))}
        </div>
      </section>
      <section className="partnerships rv">
        <div className="section-head">
          <h2>{a.partnershipsHeading}</h2>
        </div>
        {(a.partnerships || []).map((p) => (
          <p key={p.id}>{p.text}</p>
        ))}
      </section>
      <section className="route rv">
        <h2>{a.ctaHeading}</h2>
        <p className="lede">{a.ctaLede}</p>
        <div className="hero-cta" style={{ marginTop: '2rem' }}>
          <Link className="btn-lime" href={`/${locale}/contact`}>
            {a.ctaButton}
          </Link>
        </div>
      </section>
    </>
  )
}
