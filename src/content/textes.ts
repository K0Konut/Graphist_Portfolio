// Libellés de l'interface (ton : territoire de marque §5), en français seul depuis le 09/12/2026. Le contenu éditorial, lui, vient de Dashility.
// shortcut: simple dictionnaire typé, ~20 chaînes ; passer à vue-i18n seulement si les pluriels ou les formats l'exigent.

const fr = {
  logo: "Mandolina, retour à l'accueil",
  ouvrirMenu: 'Menu',
  fermerMenu: 'Fermer',
  evitement: 'Aller au contenu',
  menu: 'Menu principal',
  aPropos: 'À propos',
  pageContact: 'Contact',
  cv: 'Télécharger mon CV',
  linkedin: 'LinkedIn',
  portfolio: 'Portfolio',
  mentions: 'Mentions légales',
  projets: 'Projets',
  titreAccueil: 'Mandolina, graphiste — projets',
  site: 'Mandolina, graphiste',
  descriptionAccueil:
    'Identité visuelle, packaging, édition : une sélection de projets de Mandolina, graphiste.',
  autresProjets: 'Autres projets',
  client: 'Client',
  discipline: 'Discipline',
  annee: 'Année',
  livrables: 'Livrables',
  precedent: 'Projet précédent',
  suivant: 'Projet suivant',
  agrandir: 'voir en grand',
  visionneuse: 'Images du projet',
  imagePrecedente: 'Image précédente',
  imageSuivante: 'Image suivante',
  contact: 'Pour un projet, écrivez-moi :',
  book: 'Télécharger mon book',
  introuvable: "Cette page n'existe pas.",
  retour: 'Retour aux projets',
  aucunProjet: 'Les projets arrivent bientôt.',
}

export type Textes = typeof fr

export const textes = { fr }
export type Langue = keyof typeof textes
