# Maquettes — Mandolina, graphiste

Version 0.1 — 17/11/2026 — **statut : à valider (structure)** ; à reprendre avec les images de la cliente.

Maquettes en code : les vraies pages (`src/pages/`) assemblées avec les composants du design system. Faites sur un banc `/maquettes.html`, retiré depuis que le routeur sert les pages (phase 7) : pour les revoir, `npm run contenu:demo && npm run dev`, puis `/fr`. Le contenu de démonstration reprend les données des maquettes.

## Contenu

- **Réel** : noms, disciplines, clients et couleurs des 17 projets (fiche de la cliente), libellés FR/EN de l'interface (`src/content/textes.ts`), logotype.
- **Provisoire**, marqué comme tel à l'écran : images (gris neutre au format attendu : couverture 4:5, galerie 3:2 et 4:5), présentations des projets, texte À propos, adresse mail, poids du book, mentions légales.

## Captures

| Écran | Ordinateur (1440 × 900) | Mobile (390 × 844) |
|---|---|---|
| Accueil, carte centrale survolée | `accueil-ordinateur.png` | `accueil-mobile.png` (calque permanent) |
| Accueil en anglais | `accueil-en-ordinateur.png` | `accueil-en-mobile.png` |
| Menu ouvert | `menu-ordinateur.png` | `menu-mobile.png` |
| Projet (page entière) | `projet-ordinateur.png` | `projet-mobile.png` |
| À propos | `a-propos-ordinateur.png` | `a-propos-mobile.png` |
| Mentions légales (page entière) | `mentions-legales-ordinateur.png` | `mentions-legales-mobile.png` |
| Page introuvable | `introuvable-ordinateur.png` | `introuvable-mobile.png` |

Vérifié à la capture : aucune erreur, aucun défilement horizontal, titre d'onglet par page (UX §8), contenu inerte quand le menu est ouvert.

## Ajustements faits pendant les maquettes

1. **Images de galerie limitées à la hauteur de l'écran**, centrées : en pleine largeur, une image en portrait (4:5) faisait 1 800 px de haut sur ordinateur et n'était jamais visible en entier. Elle est maintenant entière (≈ 640 × 800 px sur un écran de 900 px) ; sur mobile, les images restent en pleine largeur.
2. **8 px entre les images de la galerie** : collées, deux images de fond proche formaient un seul bloc.

## À revoir avec les images

- Le rendu des aplats sur de vraies photos (lisibilité au survol, effet de transparence).
- Les recadrages de couverture dans le carrousel (format 4:5 recadré en colonne).
- Le rythme de la galerie selon les formats réels.

## Carrousels de l'accueil — v0.2, 22/11/2026, à valider

Dix variantes de carrousel, en HTML statique : ouvrir `docs/06-maquettes/carrousels/index.html` dans un navigateur (dossier autonome : la police Chivo, sous licence OFL, y est copiée). Les flèches ‹ et ›, en bas à droite de chaque maquette, passent d'une variante à l'autre. Ajouter `?reduit` à l'adresse pour voir le mouvement réduit.

- **Header** : celui de costamask.dev (barre suspendue au bord haut, coins du bas arrondis, liens soulignés au survol, FR / EN, bouton « Menu » et menu plein écran sur mobile), en noir et blanc avec le logotype. Le trait sous le lien actif prend la couleur du projet affiché.
- **Contenu réel** : noms, disciplines, clients et couleurs des 17 projets. **Provisoire** : les couvertures (compositions grises marquées « image provisoire »).
- **Écarts avec la DA** signalés sur le sommaire : inclinaison (Pile d'épreuves), rotation 3D (Cylindre), élan au glisser (Grille à glisser). Tous retirés en mouvement réduit.
- Captures ordinateur (1440 × 900) et mobile (390 × 844) dans `carrousels/captures/`.

## Pages projet — v0.2, 23/11/2026, à valider

Dix façons de présenter un projet avec du texte, dans le même dossier que les carrousels (`carrousels/projet-*.html`) et dans une seconde catégorie du sommaire. Même header, même navigation ‹ › entre maquettes ; « Projet précédent » et « Projet suivant », en bas de chaque page, passent d'un projet à l'autre (l'adresse se termine par `#lutece-logo`, `#pswc`, etc.).

- **Contenu enrichi** par rapport à la page de la v0.1 : une accroche, quatre parties (contexte, demande, réponse, résultat), une fiche (client, discipline, année, livrables) et une légende par image.
- **Réel** : noms, disciplines, clients et couleurs. **Provisoire**, signalé sur chaque page : textes (rédigés d'après la discipline, communs aux projets d'une même discipline), années, images.
- **Écarts avec la DA** signalés sur le sommaire : la couleur sur toute la page (Page en aplat), le défilement horizontal (Planche horizontale).
- Si une variante est retenue, le modèle de contenu de Dashility (UX §4) devra s'enrichir : accroche, parties, année, livrables, légende des images.
- Fichiers communs : `projet.js` (textes, galerie, fiche, navigation) et `projet.css`. Captures ordinateur et mobile dans `carrousels/captures/projet-*.png`.

## Page projet — v0.3, 09/12/2026, **variante A · Cartel retenue**

Trois mises en page de la page projet, sur la structure retenue (texte à gauche, images à droite), après l'audit du 09/12 : `page-projet/index.html` (sommaire), puis `a-cartel.html`, `b-fond.html`, `c-planche.html`. La barre noire passe d'une variante à l'autre et d'un projet à l'autre (Blé Noir, Lutèce Destroyeuses, PSWC).

- **A · Cartel** : l'aplat reste ; client, année et livrables montent sous le titre.
- **B · Fond du site** : colonne crème, couleur du projet en étiquette derrière le titre ; portraits tenus dans l'écran ; précédent / suivant avec la couverture du projet visé.
- **C · Planche contact** : vignettes de toutes les images sous le titre, qui mènent à l'image et marquent celle qu'on regarde.
- **Corrigé dans les trois** : titre = nom du projet (discipline dessous), départ commun du texte et de la première image, « La demande » / « La réponse » en intertitres, précédent / suivant en liens texte, « Agrandir » sur l'image survolée seulement, fond neutre pendant le chargement, portrait seul en pleine largeur (A, C), sur mobile le titre puis les images puis le texte.
- **Contenu** : textes et images réels de Dashility, remis en forme comme le contenu à venir ; années marquées « provisoire » à confirmer.
- **Images de la cliente non versionnées** (dépôt public) : `page-projet/images/` est ignoré par Git. Pour revoir les maquettes en local, après `npm run contenu`, copier les images listées dans `page-projet/maquette.js` depuis `public/medias/<id>/` (variante 1280, 848 ou 800 px, couvertures en 640 px) vers `page-projet/images/<id>.webp`, puis servir le dossier (`python3 -m http.server`).
- Version partageable publiée sur claude.ai (privée, à partager depuis sa page).
