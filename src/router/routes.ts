/* Routes du site (architecture technique §3), construites depuis la table des pages. Les pages reçoivent leur
   contenu en props : elles ne savent rien du routeur ni de Dashility. */
import type { RouteRecordRaw } from 'vue-router'
import { aPropos, book, contact, mentions, projets } from '../content/contenu'
import { textes } from '../content/textes'
import { chemin, LANGUES, PAGES, type Langue } from './pages'

declare module 'vue-router' {
  interface RouteMeta {
    langue: Langue
    page: keyof typeof PAGES
  }
}

const AboutPage = () => import('../pages/AboutPage.vue')
const ContactPage = () => import('../pages/ContactPage.vue')
const HomePage = () => import('../pages/HomePage.vue')
const ProjectPage = () => import('../pages/ProjectPage.vue')
const TextPage = () => import('../pages/TextPage.vue')

// Reste positif : le précédent du premier projet est le dernier
const modulo = (i: number, n: number) => ((i % n) + n) % n

const indexProjet = (langue: Langue, slug: unknown) =>
  projets(langue).findIndex((p) => p.slug === slug)

function routesDe(l: Langue): RouteRecordRaw[] {
  const t = textes[l]
  const introuvable = {
    titre: t.introuvable,
    lien: { href: chemin('accueil', l), label: t.retour },
  }
  const versIntrouvable = { path: chemin('introuvable', l), replace: true }

  return [
    {
      path: PAGES.accueil[l],
      component: HomePage,
      meta: { langue: l, page: 'accueil' },
      props: () => ({
        t,
        aProposHref: chemin('aPropos', l),
        // Seulement les champs de l'index : le reste finirait en attributs dans le HTML
        projets: projets(l).map(({ slug, nom, discipline, couverture }) => ({
          href: chemin('projet', l, slug),
          nom,
          image: couverture,
          discipline,
        })),
      }),
    },
    {
      path: PAGES.projet[l],
      component: ProjectPage,
      meta: { langue: l, page: 'projet' },
      beforeEnter: (to) => indexProjet(l, to.params.slug) >= 0 || versIntrouvable,
      props: (to) => {
        const liste = projets(l)
        const i = indexProjet(l, to.params.slug)
        const voisin = (pas: number) => {
          const p = liste[modulo(i + pas, liste.length)]!
          return { href: chemin('projet', l, p.slug), nom: p.nom }
        }
        return liste.length > 1
          ? { t, projet: liste[i], precedent: voisin(-1), suivant: voisin(1) }
          : { t, projet: liste[i] }
      },
    },
    {
      path: PAGES.aPropos[l],
      component: AboutPage,
      meta: { langue: l, page: 'aPropos' },
      beforeEnter: () => !!aPropos(l) || versIntrouvable,
      props: () => ({
        t,
        ...aPropos(l),
        presentation: aPropos(l)?.presentation?.html ?? '',
        book: book(l),
      }),
    },
    {
      path: PAGES.contact[l],
      component: ContactPage,
      meta: { langue: l, page: 'contact' },
      beforeEnter: () => !!contact(l) || versIntrouvable,
      props: () => ({
        t,
        ...contact(l),
        texte: contact(l)?.texte?.html ?? '',
        cv: book(l),
      }),
    },
    {
      path: PAGES.mentions[l],
      component: TextPage,
      meta: { langue: l, page: 'mentions' },
      beforeEnter: () => !!mentions(l) || versIntrouvable,
      props: () => ({ titre: t.mentions, contenu: mentions(l) }),
    },
    {
      path: PAGES.introuvable[l],
      component: TextPage,
      meta: { langue: l, page: 'introuvable' },
      props: introuvable,
    },
    // Adresse inconnue dans la langue : la page introuvable, sans changer l'adresse
    {
      path: `/${l}/:inconnue(.*)*`,
      component: TextPage,
      meta: { langue: l, page: 'introuvable' },
      props: introuvable,
    },
  ]
}

export const routes: RouteRecordRaw[] = [
  // « / » mène à l'accueil (Nginx fait de même en production)
  { path: '/', redirect: chemin('accueil', 'fr') },
  ...LANGUES.flatMap(routesDe),
  { path: '/:inconnue(.*)*', redirect: chemin('introuvable', 'fr') },
]
