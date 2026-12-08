import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import { seedSite } from '@/seed/seed'

export const maxDuration = 300
export const dynamic = 'force-dynamic'

/**
 * Fills the database with the original premieragro.mn content.
 * Only for a logged-in admin:  POST /next/seed  (run from the browser while signed in to /admin).
 */
export async function POST(req: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return Response.json({ error: 'Нэвтэрсэн admin хэрэглэгч шаардлагатай' }, { status: 401 })
  const origin = new URL(req.url).origin
  try {
    await seedSite(payload, { assetBase: origin })
    revalidatePath('/', 'layout')
    return Response.json({ ok: true })
  } catch (e) {
    payload.logger.error(e)
    return Response.json({ error: String(e) }, { status: 500 })
  }
}
