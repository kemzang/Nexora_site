import type { Lang } from '@/lib/i18n/translations'

/**
 * @file Les textes de la page « Venir de Cline », dans les quatre langues.
 *
 * Tout ce qui parle de Cline vient de leur page officielle,
 * https://docs.cline.bot/joining-replit, lue le 2 janvier 2027. Cline reste un
 * projet libre qui fonctionne avec sa propre cle : la page doit continuer de
 * le dire. Faire croire que l'outil disparait serait faux.
 *
 * Les dates sont ecrites pour rester justes apres le 15 janvier. Tout ce qui
 * parle de nous doit exister : les regles de Cline sont lues a partir de la
 * version 2.1.15.
 */
const en = {
  ongletTitre: 'Coming from Cline — Nexora',
  badge: 'For Cline users',
  titre: 'Coming from Cline? Bring your rules with you.',
  intro:
    'Cline credits and ClinePass end on January 15, 2027. Nexora is a coding agent for the same editors, with the models included: one subscription, no API key to find.',
  commencer: 'Start for free',
  tarifs: 'See pricing',
  gratuit: 'Free plan: 500,000 credits a month, no card.',
  projet: {
    titre: 'Your project, as it is today',
    lu: 'Read as is',
    lignes: [
      { chemin: '.clinerules/', role: 'Your rules, with their file filters' },
      { chemin: '.cline/rules/', role: 'The other rules folder' },
      { chemin: '.clinerules/workflows/', role: 'Your workflows, started with /name' },
      { chemin: 'AGENTS.md', role: 'Your project instructions' },
    ],
    note: 'Nothing to convert or rename. Rules are read from version 2.1.15 on.',
  },
  etapes: {
    titre: 'Three steps to switch',
    liste: [
      { titre: 'Install Nexora', desc: 'In VS Code, a JetBrains IDE, or your terminal. Cline can stay installed next to it.' },
      { titre: 'Sign in', desc: 'Create an account from the editor. The models are ready: there is no provider to choose and no key to paste.' },
      { titre: 'Open your project', desc: 'Your rules and workflows are already there. Ask for your next task.' },
    ],
  },
  reperes: {
    titre: 'What you know, and its name here',
    cline: 'In Cline',
    nexora: 'In Nexora',
    lignes: [
      ['Plan and Act', 'Plan and Agent modes'],
      ['Auto-approve', 'Three approval levels: Manual, Auto, Full Access'],
      ['Checkpoints', 'Undo, for one file or for the whole turn'],
      ['.clinerules', 'The same files, read as they are'],
      ['MCP servers', 'MCP servers: copy your JSON file into .nexora/mcpServers/'],
      ['Cline credits or ClinePass', 'One monthly plan, models included'],
    ],
  },
  franc: {
    titre: 'To be fair',
    texte:
      'Cline itself is not going away. It stays open source and works with your own provider key. If you already have a key and like Cline, you have no reason to leave. Nexora is for people who would rather have one subscription and nothing to configure.',
  },
  dates: {
    titre: 'Dates to know',
    liste: [
      { date: 'December 16, 2026', texte: 'Cline sign-ups and credit purchases closed.' },
      { date: 'January 15, 2027', texte: 'End of Cline credits and ClinePass.' },
      { date: 'February 12, 2027', texte: 'Cline account data deleted by this date. Tasks and settings on your computer stay.' },
    ],
    source: 'Source: Cline documentation',
    remboursement: 'Ask Cline for a refund',
  },
  questions: {
    titre: 'Questions',
    liste: [
      { q: 'Does Nexora import my Cline history?', r: 'No. Your past tasks stay in Cline, on your computer. Nexora reads your project files: rules, workflows and AGENTS.md.' },
      { q: 'And my global rules?', r: 'Nexora reads the rules of your project. Copy your global ones from Cline’s rules folder into ~/.nexora/rules/ to have them in every project.' },
      { q: 'How much does it cost?', r: 'Free to start. Then $5, $12 or $30 a month, plus your country’s tax. You can cancel at any time.' },
      { q: 'Can I use my own API key?', r: 'Not on the individual plans: the models are included. The Enterprise offer lets a company bring its own keys.' },
    ],
  },
  fin: { titre: 'Try it on your current project', texte: 'The free plan is enough to see whether it suits you.' },
  mention: 'Nexora is an independent product. It is not affiliated with Cline or Replit.',
}

type Textes = typeof en

const fr: Textes = {
  ongletTitre: 'Venir de Cline — Nexora',
  badge: 'Pour les utilisateurs de Cline',
  titre: 'Vous venez de Cline ? Gardez vos règles.',
  intro:
    'Les crédits Cline et ClinePass s’arrêtent le 15 janvier 2027. Nexora est un agent de code pour les mêmes éditeurs, avec les modèles inclus : un abonnement, aucune clé API à chercher.',
  commencer: 'Commencer gratuitement',
  tarifs: 'Voir les tarifs',
  gratuit: 'Forfait gratuit : 500 000 crédits par mois, sans carte.',
  projet: {
    titre: 'Votre projet, tel qu’il est aujourd’hui',
    lu: 'Lu tel quel',
    lignes: [
      { chemin: '.clinerules/', role: 'Vos règles, avec leurs filtres de fichiers' },
      { chemin: '.cline/rules/', role: 'L’autre dossier de règles' },
      { chemin: '.clinerules/workflows/', role: 'Vos workflows, lancés avec /nom' },
      { chemin: 'AGENTS.md', role: 'Les consignes de votre projet' },
    ],
    note: 'Rien à convertir ni à renommer. Les règles sont lues à partir de la version 2.1.15.',
  },
  etapes: {
    titre: 'Trois étapes pour passer à Nexora',
    liste: [
      { titre: 'Installez Nexora', desc: 'Dans VS Code, un IDE JetBrains ou votre terminal. Cline peut rester installé à côté.' },
      { titre: 'Connectez-vous', desc: 'Créez un compte depuis l’éditeur. Les modèles sont prêts : aucun fournisseur à choisir, aucune clé à coller.' },
      { titre: 'Ouvrez votre projet', desc: 'Vos règles et vos workflows sont déjà là. Demandez votre prochaine tâche.' },
    ],
  },
  reperes: {
    titre: 'Ce que vous connaissez, et son nom ici',
    cline: 'Dans Cline',
    nexora: 'Dans Nexora',
    lignes: [
      ['Plan et Act', 'Modes Plan et Agent'],
      ['Auto-approve', 'Trois niveaux d’accord : Manual, Auto, Full Access'],
      ['Checkpoints', 'Undo, pour un fichier ou pour tout le tour'],
      ['.clinerules', 'Les mêmes fichiers, lus tels quels'],
      ['Serveurs MCP', 'Serveurs MCP : copiez votre fichier JSON dans .nexora/mcpServers/'],
      ['Crédits Cline ou ClinePass', 'Un forfait par mois, modèles inclus'],
    ],
  },
  franc: {
    titre: 'Pour être honnête',
    texte:
      'Cline ne disparaît pas. Il reste open source et fonctionne avec votre propre clé de fournisseur. Si vous avez déjà une clé et que Cline vous plaît, vous n’avez aucune raison de partir. Nexora s’adresse à ceux qui préfèrent un seul abonnement et rien à configurer.',
  },
  dates: {
    titre: 'Les dates à connaître',
    liste: [
      { date: '16 décembre 2026', texte: 'Fin des inscriptions et de l’achat de crédits chez Cline.' },
      { date: '15 janvier 2027', texte: 'Fin des crédits Cline et de ClinePass.' },
      { date: '12 février 2027', texte: 'Données des comptes Cline effacées au plus tard. Vos tâches et réglages sur votre ordinateur restent.' },
    ],
    source: 'Source : documentation de Cline',
    remboursement: 'Demander un remboursement à Cline',
  },
  questions: {
    titre: 'Questions',
    liste: [
      { q: 'Nexora reprend-il mon historique Cline ?', r: 'Non. Vos anciennes tâches restent dans Cline, sur votre ordinateur. Nexora lit les fichiers de votre projet : règles, workflows et AGENTS.md.' },
      { q: 'Et mes règles globales ?', r: 'Nexora lit les règles de votre projet. Copiez vos règles globales du dossier de Cline vers ~/.nexora/rules/ pour les avoir dans tous vos projets.' },
      { q: 'Combien ça coûte ?', r: 'Gratuit pour commencer. Ensuite 5, 12 ou 30 $ par mois, plus la taxe de votre pays. Vous pouvez arrêter à tout moment.' },
      { q: 'Puis-je utiliser ma propre clé API ?', r: 'Pas avec les forfaits individuels : les modèles sont inclus. L’offre Enterprise permet à une entreprise d’apporter ses propres clés.' },
    ],
  },
  fin: { titre: 'Essayez-le sur votre projet actuel', texte: 'Le forfait gratuit suffit pour voir s’il vous convient.' },
  mention: 'Nexora est un produit indépendant, sans lien avec Cline ni Replit.',
}

const es: Textes = {
  ongletTitre: 'Venir de Cline — Nexora',
  badge: 'Para usuarios de Cline',
  titre: '¿Vienes de Cline? Conserva tus reglas.',
  intro:
    'Los créditos de Cline y ClinePass terminan el 15 de enero de 2027. Nexora es un agente de código para los mismos editores, con los modelos incluidos: una suscripción, ninguna clave API que buscar.',
  commencer: 'Empezar gratis',
  tarifs: 'Ver precios',
  gratuit: 'Plan gratuito: 500.000 créditos al mes, sin tarjeta.',
  projet: {
    titre: 'Tu proyecto, tal como está hoy',
    lu: 'Se lee tal cual',
    lignes: [
      { chemin: '.clinerules/', role: 'Tus reglas, con sus filtros de archivos' },
      { chemin: '.cline/rules/', role: 'La otra carpeta de reglas' },
      { chemin: '.clinerules/workflows/', role: 'Tus workflows, con /nombre' },
      { chemin: 'AGENTS.md', role: 'Las instrucciones de tu proyecto' },
    ],
    note: 'Nada que convertir ni renombrar. Las reglas se leen a partir de la versión 2.1.15.',
  },
  etapes: {
    titre: 'Tres pasos para cambiar',
    liste: [
      { titre: 'Instala Nexora', desc: 'En VS Code, un IDE de JetBrains o tu terminal. Cline puede seguir instalado al lado.' },
      { titre: 'Inicia sesión', desc: 'Crea una cuenta desde el editor. Los modelos están listos: no hay proveedor que elegir ni clave que pegar.' },
      { titre: 'Abre tu proyecto', desc: 'Tus reglas y workflows ya están ahí. Pide tu próxima tarea.' },
    ],
  },
  reperes: {
    titre: 'Lo que conoces, y su nombre aquí',
    cline: 'En Cline',
    nexora: 'En Nexora',
    lignes: [
      ['Plan y Act', 'Modos Plan y Agent'],
      ['Auto-approve', 'Tres niveles de permiso: Manual, Auto, Full Access'],
      ['Checkpoints', 'Undo, para un archivo o para todo el turno'],
      ['.clinerules', 'Los mismos archivos, leídos tal cual'],
      ['Servidores MCP', 'Servidores MCP: copia tu archivo JSON en .nexora/mcpServers/'],
      ['Créditos de Cline o ClinePass', 'Un plan mensual, modelos incluidos'],
    ],
  },
  franc: {
    titre: 'Para ser honestos',
    texte:
      'Cline no desaparece. Sigue siendo open source y funciona con tu propia clave de proveedor. Si ya tienes una clave y te gusta Cline, no tienes motivo para irte. Nexora es para quienes prefieren una sola suscripción y nada que configurar.',
  },
  dates: {
    titre: 'Fechas importantes',
    liste: [
      { date: '16 de diciembre de 2026', texte: 'Fin de los registros y de la compra de créditos en Cline.' },
      { date: '15 de enero de 2027', texte: 'Fin de los créditos de Cline y de ClinePass.' },
      { date: '12 de febrero de 2027', texte: 'Datos de las cuentas de Cline borrados como máximo en esta fecha. Tus tareas y ajustes en tu ordenador se quedan.' },
    ],
    source: 'Fuente: documentación de Cline',
    remboursement: 'Pedir un reembolso a Cline',
  },
  questions: {
    titre: 'Preguntas',
    liste: [
      { q: '¿Nexora importa mi historial de Cline?', r: 'No. Tus tareas anteriores se quedan en Cline, en tu ordenador. Nexora lee los archivos de tu proyecto: reglas, workflows y AGENTS.md.' },
      { q: '¿Y mis reglas globales?', r: 'Nexora lee las reglas de tu proyecto. Copia las globales de la carpeta de Cline a ~/.nexora/rules/ para tenerlas en todos tus proyectos.' },
      { q: '¿Cuánto cuesta?', r: 'Gratis para empezar. Después 5, 12 o 30 $ al mes, más el impuesto de tu país. Puedes cancelar cuando quieras.' },
      { q: '¿Puedo usar mi propia clave API?', r: 'No en los planes individuales: los modelos están incluidos. La oferta Enterprise permite a una empresa aportar sus propias claves.' },
    ],
  },
  fin: { titre: 'Pruébalo en tu proyecto actual', texte: 'El plan gratuito basta para ver si te conviene.' },
  mention: 'Nexora es un producto independiente, sin relación con Cline ni Replit.',
}

const pt: Textes = {
  ongletTitre: 'Vir do Cline — Nexora',
  badge: 'Para usuários do Cline',
  titre: 'Vem do Cline? Mantenha suas regras.',
  intro:
    'Os créditos do Cline e o ClinePass terminam em 15 de janeiro de 2027. O Nexora é um agente de código para os mesmos editores, com os modelos incluídos: uma assinatura, nenhuma chave de API para procurar.',
  commencer: 'Começar grátis',
  tarifs: 'Ver preços',
  gratuit: 'Plano gratuito: 500.000 créditos por mês, sem cartão.',
  projet: {
    titre: 'Seu projeto, como está hoje',
    lu: 'Lido como está',
    lignes: [
      { chemin: '.clinerules/', role: 'Suas regras, com os filtros de arquivos' },
      { chemin: '.cline/rules/', role: 'A outra pasta de regras' },
      { chemin: '.clinerules/workflows/', role: 'Seus workflows, com /nome' },
      { chemin: 'AGENTS.md', role: 'As instruções do seu projeto' },
    ],
    note: 'Nada para converter ou renomear. As regras são lidas a partir da versão 2.1.15.',
  },
  etapes: {
    titre: 'Três passos para mudar',
    liste: [
      { titre: 'Instale o Nexora', desc: 'No VS Code, em uma IDE JetBrains ou no seu terminal. O Cline pode continuar instalado ao lado.' },
      { titre: 'Entre na sua conta', desc: 'Crie uma conta pelo editor. Os modelos estão prontos: nenhum provedor para escolher, nenhuma chave para colar.' },
      { titre: 'Abra seu projeto', desc: 'Suas regras e workflows já estão lá. Peça sua próxima tarefa.' },
    ],
  },
  reperes: {
    titre: 'O que você conhece, e o nome aqui',
    cline: 'No Cline',
    nexora: 'No Nexora',
    lignes: [
      ['Plan e Act', 'Modos Plan e Agent'],
      ['Auto-approve', 'Três níveis de permissão: Manual, Auto, Full Access'],
      ['Checkpoints', 'Undo, para um arquivo ou para todo o turno'],
      ['.clinerules', 'Os mesmos arquivos, lidos como estão'],
      ['Servidores MCP', 'Servidores MCP: copie seu arquivo JSON para .nexora/mcpServers/'],
      ['Créditos do Cline ou ClinePass', 'Um plano mensal, modelos incluídos'],
    ],
  },
  franc: {
    titre: 'Para ser honesto',
    texte:
      'O Cline não vai desaparecer. Ele continua open source e funciona com a sua própria chave de provedor. Se você já tem uma chave e gosta do Cline, não tem motivo para sair. O Nexora é para quem prefere uma única assinatura e nada para configurar.',
  },
  dates: {
    titre: 'Datas importantes',
    liste: [
      { date: '16 de dezembro de 2026', texte: 'Fim dos cadastros e da compra de créditos no Cline.' },
      { date: '15 de janeiro de 2027', texte: 'Fim dos créditos do Cline e do ClinePass.' },
      { date: '12 de fevereiro de 2027', texte: 'Dados das contas do Cline apagados até esta data. Suas tarefas e configurações no computador ficam.' },
    ],
    source: 'Fonte: documentação do Cline',
    remboursement: 'Pedir reembolso ao Cline',
  },
  questions: {
    titre: 'Perguntas',
    liste: [
      { q: 'O Nexora importa meu histórico do Cline?', r: 'Não. Suas tarefas antigas ficam no Cline, no seu computador. O Nexora lê os arquivos do seu projeto: regras, workflows e AGENTS.md.' },
      { q: 'E minhas regras globais?', r: 'O Nexora lê as regras do seu projeto. Copie as globais da pasta do Cline para ~/.nexora/rules/ para tê-las em todos os projetos.' },
      { q: 'Quanto custa?', r: 'Grátis para começar. Depois US$ 5, 12 ou 30 por mês, mais o imposto do seu país. Você pode cancelar quando quiser.' },
      { q: 'Posso usar minha própria chave de API?', r: 'Não nos planos individuais: os modelos estão incluídos. A oferta Enterprise permite que uma empresa traga suas próprias chaves.' },
    ],
  },
  fin: { titre: 'Experimente no seu projeto atual', texte: 'O plano gratuito basta para ver se combina com você.' },
  mention: 'O Nexora é um produto independente, sem ligação com o Cline ou a Replit.',
}

export const TEXTES: Record<Lang, Textes> = { en, fr, es, pt }
