import type { MetadataRoute } from 'next'
import { PAGES_PUBLIQUES, SITE } from '@/lib/referencement'

/** Sans date : une date fausse ou identique partout fait ignorer le champ. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES_PUBLIQUES.map((page) => ({ url: page === '/' ? SITE : SITE + page }))
}
