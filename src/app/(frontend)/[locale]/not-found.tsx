import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="page-hero-in">
        <div className="eyebrow">404</div>
        <h1>Хуудас олдсонгүй · Page not found</h1>
        <div className="hero-cta" style={{ marginTop: '2rem' }}>
          <Link className="btn-lime" href="/mn">
            Нүүр хуудас
          </Link>
        </div>
      </div>
    </section>
  )
}
