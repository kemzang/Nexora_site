import { PLANS, type PlanId } from '@/lib/models'
import { SITE } from '@/lib/referencement'

/** Enterprise se vend sur devis : il n'a pas de prix a annoncer. */
const FORFAITS: PlanId[] = ['free', 'starter', 'pro', 'business']

/** Le produit decrit pour les moteurs de recherche (schema.org). */
export const fiche = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Nexora',
      url: SITE,
      logo: `${SITE}/logo.png`,
      sameAs: [
        'https://marketplace.visualstudio.com/items?itemName=nexoracoding.nexora-ai',
        'https://plugins.jetbrains.com/plugin/34609-nexora',
        'https://open-vsx.org/extension/nexoracoding/nexora-ai',
        'https://www.npmjs.com/package/@nexoracoding/cli',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'Nexora',
      alternateName: 'Nexora Coding',
      url: SITE,
      publisher: { '@id': `${SITE}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Nexora',
      url: SITE,
      description:
        'AI coding assistant for VS Code, JetBrains IDEs and the terminal. Models included, no API key to paste.',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      publisher: { '@id': `${SITE}/#organization` },
      offers: FORFAITS.map((id) => ({
        '@type': 'Offer',
        name: PLANS[id].name,
        price: PLANS[id].price,
        priceCurrency: 'USD',
        url: `${SITE}/pricing`,
      })),
    },
  ],
}

export function FicheProduit() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(fiche).replace(/</g, '\\u003c') }}
    />
  )
}
