import { ContactForm } from '@/components/client'
import { PageHero } from '@/components/site'
import { assertLocale, getGlobal } from '@/lib/data'

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ product?: string }>
}) {
  const locale = assertLocale((await params).locale)
  const { product } = await searchParams
  const [c, s] = await Promise.all([getGlobal('contact-page', locale), getGlobal('settings', locale)])
  const prefill = product && c.quotePrefill ? `${c.quotePrefill.replace('{product}', product)}\n\n` : ''
  return (
    <>
      <PageHero {...c.hero} />
      <section className="section rv">
        <div className="split">
          <div>
            <div className="section-head">
              <h2>{c.infoHeading}</h2>
            </div>
            <div className="info">
              <div className="info-row">
                <div className="info-k">{s.addressLabel}</div>
                <div className="info-v">{s.address}</div>
              </div>
              <div className="info-row">
                <div className="info-k">{s.phoneLabel}</div>
                <div className="info-v">
                  <a href={`tel:${s.phoneHref}`}>{s.phone}</a>
                </div>
              </div>
              <div className="info-row">
                <div className="info-k">{s.emailLabel}</div>
                <div className="info-v">
                  <a href={`mailto:${s.email}`}>{s.email}</a>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="section-head">
              <h2>{c.formHeading}</h2>
              <p>{c.formIntro}</p>
            </div>
            <ContactForm
              key={prefill}
              locale={locale}
              initialMessage={prefill}
              labels={{
                name: c.labelName || '',
                email: c.labelEmail || '',
                phone: c.labelPhone || '',
                message: c.labelMessage || '',
                submit: c.submit || '',
                success: c.successMessage || '',
                error: c.errorMessage || '',
              }}
            />
          </div>
        </div>
      </section>
    </>
  )
}
