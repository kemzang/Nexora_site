import type { Metadata } from 'next'

/** La page est un composant client : elle ne peut pas declarer son titre. */
export const metadata: Metadata = {
  title: 'Create your account — Nexora',
  description: 'Create a free Nexora account: 500,000 credits a month, AI models included, no card and no API key.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
