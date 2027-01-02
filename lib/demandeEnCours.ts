/**
 * La DEMANDE en cours d'une conversation : ce que le mode Auto doit juger.
 *
 * Changer de modele en pleine tache coute deux fois. La qualite baisse
 * (« Refactor l'authentification » partait sur Sonnet, puis « ok continue »
 * donnait la suite a DeepSeek), et le nouveau modele relit toute la
 * conversation au plein tarif, le cache etant propre a chaque modele.
 *
 * On juge donc la derniere VRAIE demande. Ne comptent pas :
 *   - les messages que l'extension ou la CLI ajoutent d'elles-memes ;
 *   - les accords et relances (« ok continue », « vas-y », « option 2 »).
 * Une precision donnee pendant que l'agent travaille s'AJOUTE a la tache :
 * elle peut monter le niveau, jamais le baisser.
 */

export interface MessageLu {
  content?: unknown
  role?: string
}

export interface DemandeEnCours {
  /** Le message a juger, tel que recu. Vide s'il n'y a aucune vraie demande. */
  texte: string
  /** Precisions donnees pendant le travail, apres cette demande. */
  precisions: string[]
  /** Nombre de vraies demandes jusqu'a celle-ci, comprise. */
  tours: number
}

/**
 * Un message multimodal (image jointe) a un `content` en tableau de parts
 * ({type: "text"|"image_url", ...}), pas une chaîne - .trim() dessus levait
 * une TypeError et faisait planter tout /chat/completions en 500 dès qu'une
 * image était envoyée. On n'en extrait que le texte.
 */
export function extractText(content: unknown): string {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content
      .filter((p: any) => p?.type === 'text' && typeof p.text === 'string')
      .map((p: any) => p.text)
      .join(' ')
  }
  return ''
}

export function sansAccents(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

/**
 * Ne garde que l'instruction de l'utilisateur, sans le contexte qu'on y a
 * injecte : blocs de code, contenus de fichiers et citations.
 *
 * C'est la cle du calcul. En mode agent, chaque message embarque des
 * fichiers entiers — mesurer sa longueur brute revient a mesurer la taille
 * du projet, pas la difficulte de la demande.
 */
export function instructionOnly(text: string): string {
  const sansCode = text
    .replace(/```[\s\S]*?```/g, ' ') // blocs de code
    .replace(/^[ \t]*>.*$/gm, ' ') // citations
  return sansBlocsBalises(sansCode).replace(/\s+/g, ' ').trim()
}

/**
 * Retire les blocs `<balise>…</balise>` en UN passage. L'expression reguliere
 * d'avant repartait de chaque « < » jusqu'a la fin du texte : 300 Ko de
 * comparaisons (« a < b ») bloquaient le serveur une vingtaine de secondes.
 */
function sansBlocsBalises(texte: string): string {
  let sortie = ''
  let garde = 0
  let i = texte.indexOf('<')
  while (i !== -1) {
    const ouvre = texte.indexOf('>', i + 1)
    if (ouvre === -1) break
    if (ouvre === i + 1) {
      i = texte.indexOf('<', i + 1)
      continue
    }
    let ferme = texte.indexOf('</', ouvre + 1)
    while (ferme !== -1 && texte[ferme + 2] === '>') ferme = texte.indexOf('</', ferme + 2)
    const fin = ferme === -1 ? -1 : texte.indexOf('>', ferme + 2)
    if (fin === -1) break
    sortie += texte.slice(garde, i) + ' '
    garde = fin + 1
    i = texte.indexOf('<', garde)
  }
  return sortie + texte.slice(garde)
}

/**
 * Debuts des messages ecrits par l'extension ou la CLI, pas par l'utilisateur
 * (depot Nexora : verificationFinale, repriseDuFlux, repriseApresResume,
 * streamChatResponse, et les boutons « Continue »). Les juger faisait changer
 * de modele au milieu du travail. En ajouter un la-bas, c'est l'ajouter ici.
 */
const MESSAGE_AUTOMATIQUE = new RegExp(
  '^\\s*(' +
    [
      '\\[Automatic check before finishing',
      'Continue the task from where you left off',
      'Continue where you left off',
      'Continue your response exactly where you left off',
      'Continue the previous response exactly where it ended',
      'Your response was cut off',
      'Your last response was empty',
      'Your \\S+ call was cut off before its arguments',
      'You ran out of output budget while still thinking',
    ].join('|') +
    ')',
)

/** En-tete d'une consigne envoyee pendant le travail (bouton « Send now »). */
const PENDANT_LE_TRAVAIL = /^\s*\[Message from the user while you were working[^\]]*\]/

const mots = (s: string) => new Set(s.trim().split(/\s+/))

/**
 * Accords et relances, en francais, anglais, espagnol et portugais, sans
 * accents. Un message n'est une relance que si TOUS ses mots sont ici ou
 * dans MOTS_NEUTRES : le moindre mot de contenu (« continue avec les
 * tests ») en fait une vraie demande.
 */
const MOTS_DE_RELANCE = mots(`
  ok okay oki oui ouais yes yep yeah si sim non no nao accord dac super parfait perfect perfecto perfeito
  top genial great good bien bon bom cool nickel impeccable exact exactement valide validee confirme approuve
  continue continuer continuez continua continuar continuez-le continues poursuis poursuivre poursuivez
  reprends reprendre reprenez resume proceed procede vas-y vas va go allez allons-y lance lances
  fais faites fait do adelante sigue seguir dale hazlo vamos prossiga siga faca faz suite next suivant suivante
  encore again termine terminer terminez finis finir finish acabe option opcion opcao choix choice
  going sure absolutely claro premier premiere deuxieme second seconde troisieme dernier derniere first third last
  primera segunda tercera primeira terceira ultima
`)
const MOTS_NEUTRES = mots(`
  y le la les l c est ca cela tout tous toute toutes de du des d jusqu jusque a au aux fin bout on moi toi tu peux
  s il te vous plait stp svp please pls por favor et puis alors donc maintenant now comme comme-ca
  it that this the to end with ahead on then and is all you can just everything until done keep
  lo el los las todo ahora hasta final o os as tudo agora ate e um une un prochaine etape etapes step steps
  travail tache work task
`)
const SALUTATION = mots('salut bonjour bonsoir coucou hello hi hey hola ola')
const REMERCIEMENT = mots('merci thanks thank thx gracias obrigado obrigada')

function enMots(instruction: string): string[] {
  return sansAccents(instruction)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}-]+/gu, ' ')
    .split(' ')
    .filter((m) => /[\p{L}\p{N}]/u.test(m))
}

/** Au-dela, ce n'est plus une simple relance. */
const MOTS_MAX = 12

/** « ok continue », « vas-y », « oui, fais-le », « option 2 », « 1 », « 👍 ». */
export function estRelance(texte: string): boolean {
  const instruction = instructionOnly(texte)
  const liste = enMots(instruction)
  // Un emoji ou de la ponctuation seule : un accord, pas une demande.
  if (liste.length === 0) return instruction.length > 0
  if (liste.length > MOTS_MAX) return false
  const parts = liste.flatMap((m) => (MOTS_DE_RELANCE.has(m) ? [m] : m.split('-').filter(Boolean)))
  const relance = (m: string) => MOTS_DE_RELANCE.has(m) || /^\d{1,2}$/.test(m)
  return (
    parts.some(relance) &&
    parts.every((m) => relance(m) || MOTS_NEUTRES.has(m) || SALUTATION.has(m) || REMERCIEMENT.has(m)) &&
    // « ok merci » clot la conversation ; « merci, continue » la relance.
    !(parts.some((m) => REMERCIEMENT.has(m)) && !parts.some((m) => MOTS_D_ACTION.has(m)))
  )
}
const MOTS_D_ACTION = mots(`
  continue continuer continuez continua continuar poursuis poursuivre poursuivez reprends reprendre reprenez
  proceed vas-y vas go allez lance fais faites do adelante sigue seguir dale hazlo vamos prossiga siga faca
  suite next termine terminer terminez finis finir finish
`)

/** Une salutation ou un remerciement, sans demande derriere. */
export function estPolitesse(texte: string): boolean {
  const liste = enMots(instructionOnly(texte))
  if (liste.length === 0 || liste.length > MOTS_MAX) return false
  // « merci pour le refactor » parle du travail fait, il ne le demande pas.
  if (REMERCIEMENT.has(liste[0]) && /^(pour|for|you|por|de|d)$/.test(liste[1] ?? '')) return true
  return (
    liste.some((m) => SALUTATION.has(m) || REMERCIEMENT.has(m)) &&
    liste.every(
      (m) => SALUTATION.has(m) || REMERCIEMENT.has(m) || MOTS_NEUTRES.has(m) || MOTS_DE_RELANCE.has(m),
    )
  )
}

/**
 * Un resume remplace les anciens messages : apres lui, « continue » n'avait
 * plus de demande derriere. L'extension et la CLI joignent donc les dernieres
 * au resume, mot pour mot (core/util/demandesAvantResume.ts, a partir de la
 * 2.1.15). On les relit comme les messages qu'elles etaient.
 */
function avecDemandesDuResume(messages: MessageLu[]): MessageLu[] {
  return messages.flatMap((m) => {
    if (m?.role !== 'system' && m?.role !== 'assistant') return [m]
    const contenu = extractText(m.content)
    // Le bloc suit toujours le resume : c'est le dernier du message.
    const debut = contenu.lastIndexOf('\n<user-requests>\n')
    const fin = debut === -1 ? -1 : contenu.indexOf('\n</user-requests>', debut)
    if (fin === -1) return [m]
    const demandes = [...contenu.slice(debut, fin).matchAll(/<request>\n([\s\S]*?)\n<\/request>/g)]
    return [m, ...demandes.map((d) => ({ role: 'user', content: d[1] }))]
  })
}

export function demandeEnCours(recus: MessageLu[]): DemandeEnCours {
  const messages = avecDemandesDuResume(recus)
  const precisions: string[] = []
  let texte = ''
  let tours = 0
  let utilisateur = false

  for (const m of messages) {
    if (m?.role !== 'user') continue
    const contenu = extractText(m.content)
    if (!contenu.trim()) continue
    utilisateur = true
    if (MESSAGE_AUTOMATIQUE.test(contenu)) continue
    // Un rappel seul (<system-reminder>…) vient de Nexora ; du code ou une
    // citation colles sans un mot restent une demande.
    if (/^\s*<system-reminder>/.test(contenu) && !instructionOnly(contenu)) continue
    if (PENDANT_LE_TRAVAIL.test(contenu)) {
      precisions.push(contenu.replace(PENDANT_LE_TRAVAIL, ''))
      continue
    }
    if (estRelance(contenu)) continue
    texte = contenu
    tours += 1
    precisions.length = 0
  }

  // Sans message utilisateur (appel direct a l'API), on prend le dernier
  // message. Des qu'il y en a un, jamais : la fin de la conversation est une
  // sortie d'outil, et la juger changeait de modele a chaque etape.
  if (!utilisateur) {
    for (let i = messages.length - 1; i >= 0 && !texte; i--) {
      const contenu = extractText(messages[i]?.content)
      if (contenu.trim()) texte = contenu
    }
  }
  return { texte, precisions, tours }
}
