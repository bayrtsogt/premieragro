import { VideoCard } from '@/components/client'
import { ContactBand, Icon, PageHero } from '@/components/site'
import { assertLocale, getGlobal, mediaUrl } from '@/lib/data'

export default async function FodderPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale)
  const [f, s] = await Promise.all([getGlobal('fodder', locale), getGlobal('settings', locale)])
  return (
    <>
      <PageHero {...f.hero} highlight />
      <section className="fodder-stat rv">
        <div className="fodder-stat-top">
          <div>
            <div className="fodder-stat-figure">{f.statFigure}</div>
            <div className="fodder-stat-label">{f.statLabel}</div>
          </div>
          <p className="fodder-stat-supporting">{f.statSupporting}</p>
        </div>
        <div className="fodder-stat-row">
          {(f.statRow || []).map((r) => (
            <div key={r.id}>
              <div className="fodder-stat-row-n">{r.value}</div>
              <div className="fodder-stat-row-l">{r.label}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="section rv">
        <div className="fodder-about-grid">
          <div>
            <h2>{f.aboutHeading}</h2>
            {(f.aboutParagraphs || []).map((p) => (
              <p key={p.id}>{p.text}</p>
            ))}
          </div>
          {f.quote ? (
            <div className="fodder-quote">
              <p>{f.quote}</p>
            </div>
          ) : null}
        </div>
      </section>
      <section className="section off rv">
        <div className="section-head">
          <h2>{f.cropsHeading}</h2>
          <p>{f.cropsIntro}</p>
        </div>
        <div className="crops-grid">
          {(f.crops || []).map((c) => (
            <div className="crop-card" key={c.id}>
              <img className="crop-img" src={mediaUrl(c.image, 'card')} alt="" />
              <h3>{c.name}</h3>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section rv">
        <div className="section-head">
          <h2>{f.watchHeading}</h2>
        </div>
        <div className="watch-list">
          {(f.watchItems || []).map((w) => (
            <div className="watch-item" key={w.id}>
              <span className="watch-icon">
                <Icon name={w.icon} />
              </span>
              <div>
                <h4>{w.title}</h4>
                <p>{w.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section off rv">
        <div className="section-head">
          <h2>{f.stepsHeading}</h2>
        </div>
        <div className="timeline-steps">
          {(f.steps || []).map((st, i) => (
            <div className="timeline-step" key={st.id}>
              <div className="timeline-step-img">
                <img src={mediaUrl(st.image, 'card')} alt="" />
              </div>
              <div className="timeline-step-body">
                <span className="timeline-step-num">{String(i + 1).padStart(2, '0')}</span>
                <p>{st.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section off rv" id="videos">
        <div className="section-head">
          <h2>{f.videosHeading}</h2>
          <p>{f.videosIntro}</p>
        </div>
        <div className="videos-grid">
          {(f.videos || []).map((v) => (
            <VideoCard key={v.id} youtubeId={v.youtubeId} title={v.title} />
          ))}
        </div>
        {f.channelUrl ? (
          <div className="videos-channel-link">
            <a href={f.channelUrl} target="_blank" rel="noopener noreferrer">
              {f.channelLabel}
            </a>
          </div>
        ) : null}
      </section>
      <ContactBand s={s} variant="fodder" heading={f.contactHeading} />
    </>
  )
}
