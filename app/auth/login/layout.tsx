import type { Metadata } from 'next'

/** La page est un composant client : elle ne peut pas declarer son titre. */
export const metadata: Metadata = {
  title: 'Sign in — Nexora',
  description: 'Sign in to Nexora to use it in VS Code, JetBrains and your terminal, and to manage your plan.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
