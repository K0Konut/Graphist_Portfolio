/* Contenu de démonstration (architecture technique §4) : écrit content/fr/*.json au format de l'API de Dashility,
   comme `npm run contenu`, sans clé. Vrais noms, disciplines, clients et couleurs des 17 projets (fiche de la cliente) ;
   images et textes PROVISOIRES. Sert à la CI et au développement ; jamais à la mise en ligne (check-content le refuse). */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { projets as fiche } from '../src/pages/design-system/projets.ts'

const slug = (texte: string) =>
  texte
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// Image neutre au format réel attendu, comme une image de Dashility ({ alt, width, height, src })
function image(nom: string, width: number, height: number) {
  const legende = 'Image à venir'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#e6e6e6"/><text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="${width / 28}" fill="#595959">${legende} — ${nom}</text></svg>`
  return {
    alt: `${legende} : ${nom}`,
    width,
    height,
    src: `data:image/svg+xml,${encodeURIComponent(svg)}`,
  }
}

const presentation = (client: string) => ({
  html: `<p><strong>Texte provisoire.</strong> Ici, Mandolina présentera le projet réalisé pour ${client} : la demande de départ, ce qu'elle a conçu et les supports livrés.</p><p>Deux ou trois paragraphes courts suffisent ; les images prennent le relais juste en dessous.</p>`,
})

const publishedAt = '2026-11-17T00:00:00.000Z'

const contenu = {
  projets: fiche.map((p, i) => ({
    slug: slug(p.nom),
    publishedAt,
    fields: {
      nom: p.nom,
      discipline: p.discipline,
      client: p.client,
      presentation: presentation(p.client),
      // PSWC sans accroche, année ni livrables : la page doit s'en passer (champs facultatifs)
      ...(i === 1
        ? {}
        : {
            accroche: `Accroche provisoire : ce que ${p.client} retient du projet.`,
            annee: 2021 + (i % 5),
            livrables: 'Logo, Affiches, Réseaux sociaux',
          }),
      couverture: image(p.nom, 1200, 1500),
      // Formats variés en lignes de 1, 2 et 3 images (« Même ligne » cochée sur la page projet)
      galerie: [
        { image: image(p.nom, 2400, 1600) },
        { image: image(p.nom, 1200, 1500) },
        { image: image(p.nom, 1200, 1500), memeligne: true },
        { image: image(p.nom, 1600, 1600) },
        { image: image(p.nom, 2400, 1600), memeligne: true },
        { image: image(p.nom, 1200, 1500), memeligne: true },
      ],
      couleur: p.couleur,
      ordre: i + 1,
    },
  })),
  'a-propos': {
    publishedAt,
    fields: {
      accroche: 'Je suis Mandolina, graphiste.',
      presentation: {
        html: '<p><strong>Texte provisoire.</strong> Je conçois des identités visuelles, des packagings, des éditions, des illustrations et des scénographies, pour des clubs sportifs, des marques et des studios.</p><p>Ce site rassemble une sélection de mes projets.</p>',
      },
      email: 'adresse@exemple.fr',
    },
  },
  contact: {
    publishedAt,
    fields: {
      prenom: 'Mandolina',
      nom: 'Langlois-Berthelot',
      titre: 'Graphiste senior',
      texte: {
        html: '<p><strong>Texte provisoire.</strong> Identité visuelle, packaging, édition : je conçois des images qui servent un propos, pour des clubs, des marques et des studios.</p><p>Un projet, une question ? Écrivez-moi, je réponds sous quelques jours.</p>',
      },
      email: 'adresse@exemple.fr',
      linkedin: 'https://www.linkedin.com/',
      portfolio: 'https://exemple.fr/',
    },
  },
  'mentions-legales': {
    publishedAt,
    fields: {
      contenu: {
        html: "<p><strong>Texte provisoire, à compléter.</strong></p><h2>Éditrice</h2><p>Mandolina [nom complet, statut], contact : adresse@exemple.fr</p><h2>Hébergement</h2><p>[Nom, adresse et téléphone de l'hébergeur]</p><h2>Propriété intellectuelle</h2><p>Les visuels présentés appartiennent à leurs auteurs et à leurs clients respectifs. Toute reproduction sans autorisation est interdite.</p><h2>Données personnelles</h2><p>Ce site ne dépose aucun cookie et ne collecte aucune donnée personnelle.</p>",
      },
    },
  },
  // Pas de book.json : le lien de téléchargement est masqué (UX §7)
}

rmSync('content', { recursive: true, force: true })
mkdirSync('content/fr', { recursive: true })
for (const [type, data] of Object.entries(contenu))
  writeFileSync(`content/fr/${type}.json`, `${JSON.stringify(data, null, 2)}\n`)
console.log(`Contenu de démonstration écrit : ${fiche.length} projets.`)
