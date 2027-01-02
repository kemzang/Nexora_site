import type { Metadata } from 'next'
import { SiteHeader } from '@/components/patterns/site-header'
import { SiteFooter } from '@/components/patterns/site-footer'
import { ClineContenu } from './cline-contenu'

export const metadata: Metadata = {
  title: 'Coming from Cline — Nexora',
  description:
    'Cline credits and ClinePass end on January 15, 2027. Nexora reads your .clinerules, workflows and AGENTS.md as they are: one subscription, no API key.',
}

export default function ClinePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip">
      <SiteHeader />
      <ClineContenu />
      <SiteFooter />
    </div>
  )
}
