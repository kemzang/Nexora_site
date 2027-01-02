import { describe, expect, it } from 'vitest'
import { demandeEnCours, estPolitesse, estRelance, instructionOnly } from './demandeEnCours'
import { analyzeComplexity, getFailoverCandidates, ordonnerPourAgent, type PlanId } from './models'

const u = (content: unknown) => ({ role: 'user', content })
const a = (content = 'fait') => ({ role: 'assistant', content })
const outil = (content: string) => ({ role: 'tool', content })

/** Le modele que le mode Auto sert pour une requete d'agent. */
function modeleAuto(messages: any[], plan: PlanId = 'pro') {
  const { candidates, complexity } = getFailoverCandidates(plan, undefined, messages)
  return ordonnerPourAgent(candidates, complexity, 'auto')[0].id
}

const REFONTE = u("Refactor l'authentification")
const SIMPLE = u('ajoute un bouton de déconnexion')

describe('relances', () => {
  it.each([
    'ok', 'OK !', 'oui', 'non', 'ok continue', 'Continue.', 'continue stp', 'vas-y', 'vas y', 'Vas-y, fais-le',
    "d'accord", "c'est bon, continue", "continue jusqu'à la fin", 'oui, tu peux y aller'.replace('y aller', 'continuer'),
    'super, la suite', 'parfait', 'option 2', '1', '2)', 'la deuxième', 'étape suivante', 'allez-y', '👍',
    'yes', 'go ahead', 'keep going', 'do it', 'yes please, do it all', 'proceed', 'next step',
    'sí, adelante', 'dale', 'continúa', 'sim, continua', 'pode'.replace('pode', 'vamos'), 'merci, continue',
  ])('%s', (texte) => expect(estRelance(texte)).toBe(true))

  it.each([
    'continue avec les tests', 'ok refactor le module de paiement', 'oui mais utilise bcrypt',
    'non, pas comme ça, garde la session', 'il reste une erreur dans login.ts', 'corrige', 'merci', 'ok merci',
    'salut', 'lance les tests', 'go.mod est cassé', '',
  ])('pas une relance : %s', (texte) => expect(estRelance(texte)).toBe(false))

  it('une politesse ne demande rien', () => {
    for (const t of ['merci !', 'ok merci', 'salut', 'Bonjour', 'thanks', 'merci pour le refactor', 'gracias']) {
      expect(estPolitesse(t), t).toBe(true)
    }
    for (const t of ["salut, refactor l'auth", 'merci, maintenant migre la base', 'ok']) {
      expect(estPolitesse(t), t).toBe(false)
    }
  })
})

describe('le mode Auto garde le modele de la tache', () => {
  it.each(['ok continue', 'vas-y', 'oui', 'continue', '👍', 'option 2', 'yes, go ahead'])(
    'une refonte puis « %s » reste sur Sonnet',
    (suite) => {
      expect(modeleAuto([REFONTE])).toBe('claude-sonnet')
      expect(modeleAuto([REFONTE, a(), u(suite)])).toBe('claude-sonnet')
      expect(modeleAuto([REFONTE, a(), u(suite), a(), u('continue'), a(), outil('x')])).toBe('claude-sonnet')
    },
  )

  it('une tache simple relancee ne monte pas en gamme', () => {
    expect(modeleAuto([SIMPLE, a(), u('ok continue')])).toBe('deepseek-chat')
    const longue = [SIMPLE, ...Array.from({ length: 30 }, () => [a(), u('continue')]).flat()]
    expect(analyzeComplexity(longue as any)).toBe(analyzeComplexity([SIMPLE] as any))
  })

  it('une vraie nouvelle demande fait choisir a nouveau, dans les deux sens', () => {
    expect(modeleAuto([REFONTE, a(), u('renomme cette variable en total')])).toBe('deepseek-chat')
    expect(modeleAuto([SIMPLE, a(), u("refais l'architecture de la base")])).toBe('claude-sonnet')
  })

  it("« ok » ou « salut » devant une vraie demande ne la cache plus", () => {
    expect(modeleAuto([u("ok refactor l'authentification")])).toBe('claude-sonnet')
    expect(modeleAuto([u("salut, refais l'architecture du paiement")])).toBe('claude-sonnet')
  })

  it.each([
    'Continue where you left off.',
    'Continue your response exactly where you left off:',
    'Continue the previous response exactly where it ended. Do not repeat any earlier text.',
    'Your response was cut off. Continue exactly where you stopped, without repeating anything.',
    'Your last response was empty: nothing reached the user. Call the tools you need now.',
    'Your create_new_file call was cut off before its arguments were complete, so it was NOT executed.',
    'You ran out of output budget while still thinking, so nothing reached the user.',
    '[Automatic check before finishing — this message was added by Nexora.] Check performance and security.',
    '<system-reminder>You have made this exact read_file call 3 times.</system-reminder>',
  ])('ignore le message automatique : %s', (texte) => {
    expect(modeleAuto([REFONTE, a(), u(texte)])).toBe('claude-sonnet')
    expect(modeleAuto([SIMPLE, a(), u(texte)])).toBe('deepseek-chat')
  })

  it('une precision pendant le travail ne fait jamais baisser le modele', () => {
    const pendant = (t: string) =>
      u(`[Message from the user while you were working. Take it into account from now on; do not restart the task.]\n\n${t}`)
    expect(modeleAuto([REFONTE, a(), pendant('utilise bcrypt')])).toBe('claude-sonnet')
    expect(modeleAuto([SIMPLE, a(), pendant("refais aussi l'architecture du module")])).toBe('claude-sonnet')
    expect(modeleAuto([REFONTE, a(), pendant('utilise bcrypt'), a(), u('corrige la faute dans le titre')])).toBe('deepseek-chat')
  })

  it("apres un resume, ne juge pas les sorties d'outil a la place de la demande", () => {
    const base = [{ role: 'system', content: 's' }, a('resume'), u('Continue the task from where you left off, using the summary above.')]
    const n = analyzeComplexity(base as any)
    expect(analyzeComplexity([...base, a(), outil('refactor the whole architecture, migrate the database')] as any)).toBe(n)
  })

  it('accepte images, contenus vides et formes inattendues', () => {
    expect(demandeEnCours([]).texte).toBe('')
    expect(demandeEnCours([u(null), u(undefined), u([]), u([{ type: 'image_url' }]), null as any]).texte).toBe('')
    expect(demandeEnCours([u([{ type: 'text', text: 'corrige ce bug' }, { type: 'image_url' }])]).texte).toBe('corrige ce bug')
    expect(demandeEnCours([outil('sortie')]).texte).toBe('sortie')
  })

  it.each([
    ['comparaisons', 'a < b '],
    ['balises jamais fermees', '<a> '],
    ['fermetures vides', '<a></>'],
    ['balises completes', '<a>x</a> '],
    ['lignes vides', '\n'],
    ['citations', '> x\n'],
    ['code', '```\nx\n``` '],
    ['mots', 'continue '],
  ])('reste rapide sur un tres gros message : %s', (_nom, motif) => {
    const t = Date.now()
    analyzeComplexity([u(motif.repeat(50_000)), u('continue')] as any)
    expect(Date.now() - t).toBeLessThan(1500)
  })

  it("retire les blocs balises comme l'ancienne expression reguliere", () => {
    const avant = (t: string) => t.replace(/<[^>]+>[\s\S]*?<\/[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    const bouts = ['<', '>', '</', '<a>', '</a>', '<>', '</>', 'x', ' ', 'b < c', '/']
    let graine = 7
    const hasard = (n: number) => (graine = (graine * 1103515245 + 12345) % 2147483648) % n
    for (let k = 0; k < 20_000; k++) {
      const t = 'z' + Array.from({ length: hasard(12) }, () => bouts[hasard(bouts.length)]).join('')
      expect(instructionOnly(t), t).toBe(avant(t))
    }
  })
})

describe('apres un resume', () => {
  const bloc = (...t: string[]) =>
    `Resume de la conversation.\n\nThe user's last requests before this summary, word for word, oldest first:\n<user-requests>\n${t
      .map((x) => `<request>\n${x}\n</request>`)
      .join('\n')}\n</user-requests>`
  const REPRISE = u('Continue the task from where you left off, using the summary above. Do not start over.')

  it.each(['system', 'assistant'])('« continue » garde le modele de la tache (%s)', (role) => {
    const resume = { role, content: bloc("Refactor l'authentification", 'ok continue') }
    for (const suite of [[REPRISE], [u('continue')], [REPRISE, a(), outil('ok'), u('vas-y')]]) {
      expect(modeleAuto([resume, ...suite])).toBe(modeleAuto([REFONTE]))
    }
  })

  it('une nouvelle demande reste jugee seule', () => {
    const resume = { role: 'system', content: bloc("Refactor l'authentification") }
    expect(modeleAuto([resume, u('ajoute un bouton de déconnexion')])).toBe(modeleAuto([SIMPLE]))
  })

  it('un resume sans demandes (versions avant la 2.1.15) ne change rien', () => {
    const m = [{ role: 'assistant', content: 'Resume.' }, u('continue')]
    expect(demandeEnCours(m)).toEqual({ texte: '', precisions: [], tours: 0 })
  })

  it('un message utilisateur qui cite les balises reste un seul message', () => {
    expect(demandeEnCours([u(bloc('autre chose'))]).tours).toBe(1)
  })
})
