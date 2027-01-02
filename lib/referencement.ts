import { PRODUCTION_URL } from './appUrl'

/**
 * Ce que les moteurs de recherche doivent connaitre du site, et ce qu'ils
 * doivent ignorer.
 *
 * Toute page de `app/` est dans l'une des deux listes : un test le verifie,
 * sinon une nouvelle page resterait invisible sans que personne le remarque.
 *
 * L'adresse est toujours celle de production, jamais `APP_URL` : un plan du
 * site construit avec une autre adresse enverrait Google ailleurs.
 */
export const SITE = PRODUCTION_URL

export const PAGES_PUBLIQUES = [
  '/',
  '/pricing',
  '/enterprise',
  '/cline',
  '/about',
  '/changelog',
  '/support',
  '/docs',
  '/docs/chat/quick-start',
  '/docs/agent/quick-start',
  '/docs/edit/quick-start',
  '/docs/autocomplete/quick-start',
  '/docs/models',
  '/docs/context',
  '/docs/tools',
  '/docs/hooks',
  '/docs/settings',
  '/docs/guides/skills',
  '/docs/guides/codebase-documentation-awareness',
  '/docs/troubleshooting',
  '/terms',
  '/privacy',
  '/refund',
  '/auth/login',
  '/auth/register',
] as const

/**
 * Pages personnelles ou de passage : elles portent `X-Robots-Tag: noindex`
 * (next.config.ts). Elles ne sont PAS interdites dans robots.txt : un moteur
 * qui n'a pas le droit de lire une page ne voit pas non plus son `noindex`.
 */
export const PAGES_PRIVEES = [
  '/dashboard',
  '/checkout',
  '/collab',
  '/invite',
  '/tokens',
  '/auth/continue-redirect',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/vscode-callback',
] as const

/** Anciennes adresses qui renvoient ailleurs. */
export const PAGES_RENVOYEES = ['/contact'] as const
