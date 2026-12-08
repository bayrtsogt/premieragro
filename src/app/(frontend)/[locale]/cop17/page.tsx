import { VideoCard } from '@/components/client'
import { PageHero } from '@/components/site'
import { assertLocale, getGlobal } from '@/lib/data'

export default async function Cop17Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale)
  const c = await getGlobal('cop17', locale)
  const Prose = ({ p }: { p: typeof c.proseA }) => (
    <section className="section cop-alt rv">
      <div className="split">
        <div className="section-head">
          <h2>{p?.heading}</h2>
        </div>
        <div className="cop-prose">
          {(p?.paragraphs || []).map((x) => (
            <p key={x.id}>{x.text}</p>
          ))}
        </div>
      </div>
    </section>
  )
  return (
    <>
      <PageHero {...c.hero} />
      <section className="section rv">
        <div className="section-head">
          <h2>{c.factsHeading}</h2>
        </div>
        <div className="cop-facts">
          {(c.facts || []).map((f) => (
            <div className="info-row" key={f.id}>
              <div>
                <div className="info-k">{f.label}</div>
                <div className="info-v">{f.value}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Prose p={c.proseA} />
      <section className="section rv">
        <div className="section-head">
          <h2>{c.videosHeading}</h2>
          <p>{c.videosIntro}</p>
        </div>
        <div className="videos-grid">
          {(c.videos || []).map((v) => (
            <VideoCard key={v.id} facebookUrl={v.facebookUrl} youtubeId={v.youtubeId} emptyLabel={c.comingSoon} />
          ))}
        </div>
      </section>
      <Prose p={c.proseB} />
    </>
  )
}
