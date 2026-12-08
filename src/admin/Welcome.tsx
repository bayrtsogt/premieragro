import type { Payload } from 'payload'
import Link from 'next/link'

const card: React.CSSProperties = {
  display: 'block',
  padding: '18px 20px',
  borderRadius: 12,
  border: '1px solid var(--theme-elevation-150)',
  background: 'var(--theme-elevation-50)',
  color: 'var(--theme-text)',
  textDecoration: 'none',
}

/** Welcome panel at the top of the admin dashboard: quick actions + a short how-to, in Mongolian. */
export async function Welcome(props: { payload?: Payload; user?: { name?: string | null } | null }) {
  const payload = props.payload
  let newMessages = 0
  let drafts = 0
  if (payload) {
    try {
      newMessages = (await payload.count({ collection: 'messages', where: { handled: { not_equals: true } } })).totalDocs
      drafts = (await payload.count({ collection: 'news', where: { _status: { equals: 'draft' } } })).totalDocs
    } catch {
      /* ignore */
    }
  }
  const actions = [
    { href: '/admin/collections/news/create', title: '+ Мэдээ нэмэх', desc: drafts ? `Ноорог мэдээ: ${drafts}` : 'Шинэ мэдээ, үйл явдал бичих' },
    { href: '/admin/collections/messages', title: `Ирсэн мессеж${newMessages ? ` (${newMessages} шинэ)` : ''}`, desc: 'Холбоо барих маягтаар ирсэн хүсэлтүүд' },
    { href: '/admin/globals/navigation', title: 'Цэс засах', desc: 'Сайтын дээд, доод цэсний холбоосууд' },
    { href: '/admin/collections/products', title: 'Бүтээгдэхүүн', desc: 'Нэр, зураг, тайлбар, дараалал' },
    { href: '/admin/globals/home', title: 'Нүүр хуудас', desc: 'Гарчиг, тоонууд, үйл ажиллагаа, баг' },
    { href: '/admin/globals/settings', title: 'Холбоо барих мэдээлэл', desc: 'Утас, хаяг, и-мэйл, лого, харилцагчид' },
  ]
  return (
    <div style={{ marginBottom: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0 }}>Сайн байна уу{props.user?.name ? `, ${props.user.name}` : ''}!</h2>
          <p style={{ margin: '6px 0 0', color: 'var(--theme-elevation-600)' }}>Энд premieragro.mn сайтын бүх агуулгыг засна. Хадгалмагц сайт шууд шинэчлэгдэнэ.</p>
        </div>
        <a href="/mn" target="_blank" rel="noopener" className="btn btn--style-primary btn--size-medium" style={{ margin: 0 }}>
          Сайтыг нээх ↗
        </a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
        {actions.map((a) => (
          <Link key={a.href} href={a.href} style={card}>
            <strong style={{ display: 'block', fontSize: 15 }}>{a.title}</strong>
            <span style={{ fontSize: 13, color: 'var(--theme-elevation-600)' }}>{a.desc}</span>
          </Link>
        ))}
      </div>
      <details style={{ marginTop: 20, padding: '14px 18px', borderRadius: 12, background: 'var(--theme-elevation-50)' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>Хэрхэн ашиглах вэ? (товч заавар)</summary>
        <ol style={{ margin: '12px 0 0', paddingLeft: 20, lineHeight: 1.8 }}>
          <li>
            <b>Хэл:</b> баруун дээд буланд <b>Агуулгын хэл</b>-ийг Монгол / English / 中文 болгож сольж, хэл бүрийн текстийг тусад нь засна. Орчуулаагүй бол монголоор нь харагдана.
          </li>
          <li>
            <b>Хадгалах:</b> засвараа хийгээд баруун дээд талын <b>Хадгалах</b> (мэдээ, хуудас дээр <b>Нийтлэх</b>) товчийг дарна.
          </li>
          <li>
            <b>Ноорог:</b> мэдээг <b>Ноорог хадгалах</b>-аар хадгалбал сайтад гарахгүй. Бэлэн болмогц <b>Нийтлэх</b> дарна.
          </li>
          <li>
            <b>Сайт дээр харах:</b> бичлэг бүрийн дээд хэсэгт байгаа <b>Сайт дээр харах</b> товчоор сайтад хэрхэн харагдахыг шалгана.
          </li>
          <li>
            <b>Шинэ хуудас:</b> <i>Нэмэлт хуудсууд</i> → шинэ хуудас үүсгээд, <i>Цэс</i> дээр "Нэмэлт хуудас" төрлөөр холбоно.
          </li>
          <li>
            <b>Зураг:</b> JPG эсвэл PNG, 2 MB-аас бага байвал сайт хурдан ачаална. Зургийн доорх <i>Тайлбар текст</i>-д юу харагдаж байгааг товч бичнэ.
          </li>
          <li>
            <b>Жагсаалтын дараалал:</b> мөрийн зүүн талын ⋮⋮ тэмдгээс чирж байрыг нь солино.
          </li>
        </ol>
      </details>
    </div>
  )
}
