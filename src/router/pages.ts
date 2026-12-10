/* Table des pages (architecture technique §3), sans dépendance : le routeur, les balises <head> et la config du
   pré-rendu et du sitemap (vite.config.ts) la lisent tous. Site en français seul depuis le 09/12/2026 (choix de la
   cliente) : la liste des langues n'en garde qu'une, les adresses gardent leur préfixe /fr. */

export const LANGUES = ['fr'] as const
export type Langue = (typeof LANGUES)[number]
export const LANGUE_PAR_DEFAUT: Langue = 'fr'

export const PAGES = {
  accueil: { fr: '/fr' },
  projet: { fr: '/fr/projets/:slug' },
  aPropos: { fr: '/fr/a-propos' },
  contact: { fr: '/fr/contact' },
  mentions: { fr: '/fr/mentions-legales' },
  introuvable: { fr: '/fr/404' },
} as const

export type Page = keyof typeof PAGES

/** Pages hors des moteurs de recherche et du sitemap (UX §8) */
export const NON_INDEXEES: Page[] = ['mentions', 'introuvable']

export const chemin = (page: Page, langue: Langue, slug = '') =>
  PAGES[page][langue].replace(':slug', slug)

/** Ce que la table doit savoir du contenu publié, au build (fichiers) comme dans le navigateur (contenu.ts) */
export interface ContenuPublie {
  slugs: (l: Langue) => string[]
  existe: (l: Langue, type: 'a-propos' | 'contact' | 'mentions-legales') => boolean
}

/** L'adresse de la page, si elle existe : un projet ou une page unique peut ne pas être publié. */
export function cheminDansLangue(contenu: ContenuPublie, page: Page, l: Langue, slug = '') {
  const existe = {
    accueil: true,
    projet: contenu.slugs(l).includes(slug),
    aPropos: contenu.existe(l, 'a-propos'),
    contact: contenu.existe(l, 'contact'),
    mentions: contenu.existe(l, 'mentions-legales'),
    introuvable: true,
  }[page]
  return existe ? chemin(page, l, slug) : undefined
}

/** Chaque page, avec son adresse dans chaque langue où elle existe */
function instances(contenu: ContenuPublie) {
  const slugs = [...new Set(LANGUES.flatMap((l) => contenu.slugs(l)))]
  const pages: [Page, string][] = [
    ...(Object.keys(PAGES) as Page[])
      .filter((p) => p !== 'projet')
      .map((p): [Page, string] => [p, '']),
    ...slugs.map((slug): [Page, string] => ['projet', slug]),
  ]
  return pages.map(([page, slug]) => ({
    page,
    chemins: LANGUES.map((l) => [l, cheminDansLangue(contenu, page, l, slug)] as const).filter(
      (c): c is readonly [Langue, string] => !!c[1],
    ),
  }))
}

/** Les adresses à pré-rendre, d'après le contenu copié : une page projet par slug publié dans la langue. */
export const cheminsAPreRendre = (contenu: ContenuPublie) =>
  instances(contenu).flatMap((i) => i.chemins.map(([, c]) => c))

/** sitemap.xml : chaque page indexable */
export function sitemapXml(site: string, contenu: ContenuPublie) {
  const urls = instances(contenu)
    .filter((i) => !NON_INDEXEES.includes(i.page))
    .flatMap(({ chemins }) => chemins.map(([, c]) => `<url><loc>${site}${c}</loc></url>`))
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}
