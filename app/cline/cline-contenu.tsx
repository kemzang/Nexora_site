'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, FileText, FolderOpen } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/ui/glass-card'
import { useTranslation } from '@/lib/i18n/context'
import { TEXTES } from './textes'

const SOURCE = 'https://docs.cline.bot/joining-replit'
const REMBOURSEMENT = 'https://app.cline.bot/refund-request'
const H2 = 'text-2xl sm:text-3xl font-bold tracking-tight text-balance'

export function ClineContenu() {
  const { lang } = useTranslation()
  const t = TEXTES[lang]

  // Le titre de l'onglet vient du serveur, qui ne connait pas la langue.
  useEffect(() => {
    document.title = t.ongletTitre
  }, [t])

  const boutons = (
    <div className="flex flex-col sm:flex-row gap-3">
      <Link href="/auth/register">
        <Button className="w-full sm:w-auto h-11 px-6 text-base gap-2">
          {t.commencer}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </Link>
      <Link href="/pricing">
        <Button variant="outline" className="w-full sm:w-auto h-11 px-6 text-base">
          {t.tarifs}
        </Button>
      </Link>
    </div>
  )

  return (
    <main>
      <section className="relative pt-28 sm:pt-36 pb-20 overflow-clip">
        <div className="absolute inset-0 bg-brand-radial pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <Badge variant="primary" className="mb-5">{t.badge}</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5 text-balance">{t.titre}</h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl">{t.intro}</p>
            {boutons}
            <p className="text-sm text-muted-foreground mt-4">{t.gratuit}</p>
          </div>

          <GlassCard className="p-5 sm:p-7">
            <h2 className="font-semibold text-lg mb-5">{t.projet.titre}</h2>
            <ul className="divide-y divide-border">
              {t.projet.lignes.map(({ chemin, role }) => {
                const Icone = chemin.endsWith('/') ? FolderOpen : FileText
                return (
                  <li key={chemin} className="flex items-start gap-3 py-3.5">
                    <Icone className="w-5 h-5 mt-0.5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[15px] break-all">{chemin}</p>
                      <p className="text-sm text-muted-foreground">{role}</p>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm shrink-0 text-emerald-600 dark:text-emerald-400">
                      <Check className="w-4 h-4" aria-hidden />
                      <span className="max-sm:sr-only">{t.projet.lu}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="text-sm text-muted-foreground border-t border-border pt-4">{t.projet.note}</p>
          </GlassCard>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${H2} mb-10`}>{t.etapes.titre}</h2>
          <ol className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {t.etapes.liste.map(({ titre, desc }, i) => (
              <li key={titre}>
                <span className="flex items-center justify-center w-9 h-9 rounded-full border border-border font-semibold mb-4">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-lg mb-2">{titre}</h3>
                <p className="text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-t border-border bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${H2} mb-8`}>{t.reperes.titre}</h2>
          <div className="rounded-2xl border border-border overflow-hidden bg-background">
            <table className="w-full text-left table-fixed">
              <thead>
                <tr className="border-b border-border text-sm text-muted-foreground">
                  <th scope="col" className="w-2/5 px-4 sm:px-6 py-3 font-medium">{t.reperes.cline}</th>
                  <th scope="col" className="px-4 sm:px-6 py-3 font-medium">{t.reperes.nexora}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {t.reperes.lignes.map(([avant, ici]) => (
                  <tr key={avant}>
                    <th scope="row" className="px-4 sm:px-6 py-4 font-normal text-muted-foreground align-top break-words">{avant}</th>
                    <td className="px-4 sm:px-6 py-4 font-medium align-top break-words">{ici}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className={`${H2} mb-4`}>{t.franc.titre}</h2>
            <p className="text-muted-foreground text-lg">{t.franc.texte}</p>
          </div>
          <div>
            <h2 className={`${H2} mb-4`}>{t.dates.titre}</h2>
            <dl className="space-y-4">
              {t.dates.liste.map(({ date, texte }) => (
                <div key={date} className="border-l-2 border-border pl-4">
                  <dt className="font-semibold">{date}</dt>
                  <dd className="text-muted-foreground">{texte}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {[[SOURCE, t.dates.source], [REMBOURSEMENT, t.dates.remboursement]].map(([href, texte]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-muted-foreground">
                  {texte}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                </a>
              ))}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${H2} mb-8`}>{t.questions.titre}</h2>
          <dl className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            {t.questions.liste.map(({ q, r }) => (
              <div key={q}>
                <dt className="font-semibold text-lg mb-1.5">{q}</dt>
                <dd className="text-muted-foreground">{r}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-t border-border bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h2 className={`${H2} mb-2`}>{t.fin.titre}</h2>
            <p className="text-muted-foreground text-lg">{t.fin.texte}</p>
          </div>
          {boutons}
        </div>
      </section>

      <p className="text-sm text-muted-foreground text-center px-4 py-8 border-t border-border">{t.mention}</p>
    </main>
  )
}
