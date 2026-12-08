import { revalidatePath } from 'next/cache'

/** Clears the cached frontend after any content change, so edits show up immediately. */
export const revalidateSite = () => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // not running inside Next (e.g. seed script) — nothing to revalidate
  }
}

export const revalidateAfterChange = ({ doc }: { doc: unknown }) => {
  revalidateSite()
  return doc
}

export const revalidateAfterDelete = ({ doc }: { doc: unknown }) => {
  revalidateSite()
  return doc
}
