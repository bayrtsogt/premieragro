/**
 * CLI: npm run seed — fills the database pointed to by DATABASE_URL with the original site content.
 */
import { getPayload } from 'payload'
import config from '../payload.config'
import { seedSite } from './seed'

try {
  const payload = await getPayload({ config })
  await seedSite(payload)
  process.exit(0)
} catch (e) {
  console.error(e)
  process.exit(1)
}
