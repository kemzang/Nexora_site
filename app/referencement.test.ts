import * as fs from 'node:fs'
import * as path from 'node:path'
import { describe, expect, it } from 'vitest'
import { fiche } from '@/components/patterns/fiche-produit'
import { PLANS } from '@/lib/models'
import { PAGES_PRIVEES, PAGES_PUBLIQUES, PAGES_RENVOYEES, SITE } from '@/lib/referencement'
import robots from './robots'
import sitemap from './sitemap'

const APP = __dirname

function pages(dossier = APP): string[] {
  return fs.readdirSync(dossier, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dossier, e.name)
    if (e.isDirectory()) return pages(p)
    return e.name === 'page.tsx' ? ['/' + path.relative(APP, dossier)] : []
  })
}

const privee = (p: string) => PAGES_PRIVEES.some((x) => p === x || p.startsWith(`${x}/`))

describe('referencement', () => {
  it('chaque page est annoncee, cachee ou renvoyee, une seule fois', () => {
    const publiques: readonly string[] = PAGES_PUBLIQUES
    const renvoyees: readonly string[] = PAGES_RENVOYEES
    for (const p of pages()) {
      const n = [publiques.includes(p), privee(p), renvoyees.includes(p)].filter(Boolean).length
      expect(n, `${p} : a ranger dans lib/referencement.ts`).toBe(1)
    }
  })

  it('chaque page annoncee existe', () => {
    const existantes = pages()
    for (const p of PAGES_PUBLIQUES) expect(existantes, p).toContain(p)
  })

  it('chaque page annoncee a son titre et sa description', () => {
    for (const p of PAGES_PUBLIQUES.filter((x) => x !== '/')) {
      const sources = ['page.tsx', 'layout.tsx']
        .map((f) => path.join(APP, p, f))
        .filter((f) => fs.existsSync(f))
        .map((f) => fs.readFileSync(f, 'utf8'))
      const s = sources.find((x) => x.includes('export const metadata'))
      expect(s, `${p} n'a pas de titre`).toBeDefined()
      expect(s, p).toMatch(/title:/)
      expect(s, p).toMatch(/description:/)
    }
  })

  it('le plan et les consignes donnent l adresse de production', () => {
    expect(SITE).toBe('https://nexoracoding.com')
    expect(sitemap()).toHaveLength(PAGES_PUBLIQUES.length)
    for (const { url } of sitemap()) expect(url.startsWith(SITE)).toBe(true)
    expect(robots().sitemap).toBe(`${SITE}/sitemap.xml`)
  })

  it('la fiche annonce les prix vendus', () => {
    const logiciel = fiche['@graph'].find((x) => x['@type'] === 'SoftwareApplication')
    const prix = (logiciel as { offers: { name: string; price: number }[] }).offers
    expect(prix.map((o) => o.price)).toEqual(
      (['free', 'starter', 'pro', 'business'] as const).map((id) => PLANS[id].price),
    )
  })
})
