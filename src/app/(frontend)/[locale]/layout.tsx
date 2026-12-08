import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Header, LoadingScreen, RevealObserver } from '@/components/client'
import { assertLocale, getGlobal, LANG_LABELS, LOCALES, mediaUrl, navHref } from '@/lib/data'
import '../site.css'
import '../news.css'

export const revalidate = 3600

// pre-render every language; pages are re-generated automatically when content changes in the admin
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = assertLocale((await params).locale)
  const s = await getGlobal('settings', locale)
  return {
    title: s.metaTitle || 'Premier Agro',
    description: s.metaDescription || undefined,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])) },
  }
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale)
  const [s, nav] = await Promise.all([getGlobal('settings', locale), getGlobal('navigation', locale)])
  const items = (nav.items || []).map((it) => ({ label: it.label || '', href: navHref(locale, it), newTab: Boolean(it.newTab) }))
  const footer = (nav.footerItems || []).map((it) => ({ label: it.label || '', href: navHref(locale, it), newTab: Boolean(it.newTab) }))
  const membershipLogo = mediaUrl(s.membershipLogo)

  return (
    <html lang={locale}>
      <body>
        <LoadingScreen logo={mediaUrl(s.logoMark) || '/images/logo.png'} />
        <Header
          locale={locale}
          locales={LOCALES.map((l) => ({ code: l, label: LANG_LABELS[l] }))}
          logo={mediaUrl(s.logo) || '/images/logo-full.png'}
          logoAlt={s.metaTitle || 'Premier Agro'}
          brandSub={s.brandSub || ''}
          items={items}
        />
        {children}
        <footer>
          <div className="footer-membership">
            {membershipLogo ? <img className="footer-mncci-logo" src={membershipLogo} alt="MNCCI" /> : null}
            <div>
              <div className="footer-membership-label">{s.membershipLabel}</div>
              <div className="footer-membership-text">{s.membershipText}</div>
            </div>
          </div>
          <div className="footer-bottom">
            <div>{s.copyright}</div>
            <div className="f-links">
              {footer.map((f, i) =>
                f.newTab ? (
                  <a key={i} href={f.href} target="_blank" rel="noopener noreferrer">
                    {f.label}
                  </a>
                ) : (
                  <Link key={i} href={f.href}>
                    {f.label}
                  </Link>
                ),
              )}
              {s.facebookUrl ? (
                <a className="f-social" href={s.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
                  </svg>
                </a>
              ) : null}
            </div>
          </div>
        </footer>
        <RevealObserver />
      </body>
    </html>
  )
}
