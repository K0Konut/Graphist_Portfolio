# Architecture de contenu & UX — Mandolina, graphiste

Version 0.15 — 10/12/2026 — **statut : à valider** (v0.15 : DA v0.16, bandeau cyan ; v0.14 : couverture de l'accueil en plein cadre ; v0.13 : page projet « Cartel » : nom, discipline, cartel, puis texte ; mobile qui montre les images avant le texte ; v0.12 : site en français seul, anciennes adresses anglaises redirigées ; burger à côté du logo, menu à la place de l'image, mentions légales en pied ; accueil avec l'image sur toute la hauteur ; v0.11 : menu StaggeredMenu sur tous les écrans, couverture de l'accueil plus grande ; v0.10 : précédent / suivant sous la fiche sur mobile, le texte long passe sous le bloc ; v0.9 : précédent / suivant en deux cases, flèche et nom ; v0.8 : visionneuse, pastille « agrandir » et fermeture au clic à côté ; v0.7 : surlignage de l'index à la couleur du bandeau ; v0.6 : retours de la cliente du 07/12 : galerie en lignes de 1 à 3 images (case « Même ligne »), précédent / suivant toujours à portée, visionneuse ; v0.5 : page projet « Colonne fixe » et champs accroche, année, livrables ; v0.4 : accueil « Index et image » et header de costamask.dev, choisis par la cliente ; v0.3 : île de navigation ; v0.2 : page projet d'après la maquette de la cliente : bandeau, présentation sur deux colonnes, galerie en mosaïque)

S'appuie sur le PRD v0.7 (pages, index des projets, français seul, Dashility), le territoire de marque v0.1 (ton : « je » + vouvoiement) et la DA v0.16 (« Aplats » : aplat coloré par projet dans sa page, bandeau et surlignage cyan, motion posée). Aucune décision visuelle ici : les wireframes ne montrent que la structure.

---

## 1. Arborescence et adresses

```mermaid
flowchart TD
    R["/"] --> FR["/fr — Accueil (index des projets)"]
    FR --> P["/fr/projets/:slug — Projet"]
    FR --> A["/fr/a-propos — À propos"]
    FR --> M["/fr/mentions-legales — Mentions légales"]
    P -->|précédent / suivant, en boucle| P
```

| Page | Adresse |
|---|---|
| Accueil | `/fr` |
| Projet | `/fr/projets/lutece-logo` |
| À propos | `/fr/a-propos` |
| Mentions légales | `/fr/mentions-legales` |
| Page introuvable | toute adresse inconnue |

- `/` redirige vers `/fr`. Le site est **en français seul** depuis le 09/12/2026 (choix de la cliente) ; les adresses gardent leur préfixe `/fr`.
- Les **anciennes adresses anglaises** redirigent de façon permanente (301) vers leur équivalent français : `/en/projects/:slug` → `/fr/projets/:slug`, `/en/about` → `/fr/a-propos`, `/en/legal-notice` → `/fr/mentions-legales`, toute autre adresse sous `/en` → `/fr`.
- Adresses sans `/` final ni `.html`.

---

## 2. Parcours

### P1 — Visiteur curieux : voir le travail

```mermaid
flowchart LR
    A[Arrive par un lien partagé] --> B[Accueil : index des projets]
    B --> C{Survole un nom}
    C --> D[Aplat du projet + sa couverture]
    D --> C
    D --> F[Clique : page projet]
    F --> G[Colonne de texte fixe, images qui défilent]
    G --> H[Projet suivant]
    H --> G
    G --> I[Logotype ou « Projets » : retour à l'accueil, dernier projet vu actif]
```

1. Arrive sur `/fr` (ou directement sur un projet partagé).
2. L'accueil montre la liste des projets et la couverture du premier.
3. Survole les noms (ou les parcourt au clavier, ou fait défiler la liste au doigt) : chaque projet se surligne et montre sa couverture.
4. Clique : page projet. Lit le cartel (nom, discipline, client, année, livrables) puis le texte dans la colonne, fait défiler les images à côté.
5. Continue avec « Projet suivant », ou revient à l'accueil par le logotype ou « Projets » : le dernier projet vu est actif.

### P2 — Client freelance : juger, puis contacter

1. Parcourt deux ou trois projets comme P1.
2. Ouvre le menu (burger) et clique **À propos**.
3. Lit la présentation, puis clique sur l'adresse mail (ouvre sa messagerie) ou télécharge le book PDF dans sa langue.

### P3 — Mandolina : publier un projet

1. Dans Dashility, crée une entrée « Projet » : nom, discipline, client, accroche, présentation, année, livrables, couverture, galerie (cocher « Même ligne » pour mettre une image à côté de la précédente), couleur, ordre ; en français puis en anglais.
2. Clique sur « Publier ».
3. Le site se reconstruit et se met en ligne en quelques minutes ; le projet apparaît dans l'index à sa place.

---

## 3. Contenu par page

### Header (toutes les pages)

Logotype et burger côte à côte, en haut à gauche, sur une bande au fond du site ; le contenu passe dessous (StaggeredMenu de Vue Bits, DA §5). Sur ordinateur, la rangée a la largeur de la liste de l'accueil : le burger est juste à gauche de l'image. Un lien d'évitement « Aller au contenu » les précède (visible au focus).

| Ordre | Élément | Rôle |
|---|---|---|
| 1 | Logotype « MANDOLINA » | Lien vers l'accueil ; texte alternatif « Mandolina, retour à l'accueil » |
| 2 | Projets | Accueil ; marqué comme page en cours (`aria-current`) sur l'accueil et les pages projet |
| 3 | À propos | Page À propos |
| 4 | Mentions légales | Page Mentions légales, en pied du menu |

Sur tous les écrans, les éléments 2 à 4 sont dans le **menu**, ouvert par le burger (nom accessible « Menu », `aria-expanded`) : un panneau qui prend la place de l'image de l'accueil (même largeur, sur toute la hauteur), toute la largeur sous 800 px. Les liens 2 et 3 forment un repère de navigation (« Menu principal »), numérotés 01 et 02 ; les mentions légales sont en pied de panneau. C'est une fenêtre modale : le focus y reste, va sur le bouton « Fermer » (le burger devenu ×) à l'ouverture, et revient au burger à la fermeture (×, `Échap`, un lien du menu, un clic à côté du panneau, ou un changement de page).

### Accueil

| Section | Contenu | Message clé |
|---|---|---|
| Index | Les projets publiés, triés par le champ « Ordre » : nom et discipline de chacun | Tout le travail, d'un coup d'œil |
| Couverture | La couverture du projet survolé ou focalisé, en plein cadre (recadrée si besoin), sur toute la hauteur de l'écran (ordinateur) | Le travail, tout de suite |

Titre de page `h1` présent mais masqué visuellement : « Mandolina, graphiste — projets ».

### Projet

| Ordre | Section | Contenu |
|---|---|---|
| 1 | Colonne fixe : cartel | À l'aplat du projet, reste en place pendant le défilement : le nom du projet (`h1`, ex. « Blé Noir »), la discipline, puis client, année et livrables (« Cartel », choix de la cliente du 09/12/2026) |
| 2 | Colonne fixe : texte | Accroche, puis présentation (texte riche, intertitres saisis dans Dashility : « La demande », « La réponse »…) |
| 3 | Navigation | En bas de la colonne, toujours visible : deux liens, « Projet précédent » / « Projet suivant » puis le nom du projet visé ; en boucle. Le texte long de la colonne passe sous ce bloc sans se voir |
| 4 | Images | À côté de la colonne : les images de la galerie, entières, en lignes de 1 à 3 composées dans Dashility ; chacune a son texte alternatif. Galerie vide : la couverture seule. Un clic ouvre l'image dans la visionneuse |

Si le texte de la colonne dépasse la hauteur de l'écran, elle défile seule (région focalisable au clavier, sans barre visible) ; précédent / suivant restent collés en bas. Sur mobile (800 px et moins), l'ordre devient : cartel, images (une par ligne), texte, précédent / suivant ; on voit le travail avant le texte.

**Visionneuse** (`<dialog>` modal, nommée « Images du projet ») : l'image en grand, entière, avec de l'air autour ; « Fermer », `Échap` ou un clic à côté de l'image la referment, et le focus revient sur l'image cliquée ; boutons « Image précédente » / « Image suivante » et touches `←` `→`, en boucle sur toutes les images du projet ; compteur « 2 / 6 » annoncé aux lecteurs d'écran. Chaque image de la galerie est un lien vers l'image seule (« voir en grand »), signalé par une pastille « agrandir » toujours visible dans son coin.

La couverture sert à l'accueil et à l'aperçu de partage ; la page projet montre la galerie. Le nom du projet (ex. « Lutèce — Logo ») reste le titre de l'onglet et le libellé de la navigation précédent / suivant.

### À propos

| Ordre | Section | Contenu |
|---|---|---|
| 1 | Titre | « À propos » (`h1`) |
| 2 | Présentation | Accroche (« Je suis Mandolina, graphiste. ») et texte |
| 3 | Contact | « Pour un projet, écrivez-moi : » + adresse mail (lien `mailto:`) |
| 4 | Book | « Télécharger mon book (PDF) », fichier de la langue courante, avec son poids |

### Mentions légales

Titre (`h1`), puis : éditrice (nom, contact), hébergeur, propriété intellectuelle des visuels, absence de cookies. Texte riche géré dans Dashility.

### Page introuvable

« Cette page n'existe pas. » + lien « Retour aux projets ». Header présent.

---

## 4. Modèle de contenu dans Dashility

Types créés par le développeur dans l'espace de Mandolina. Saisis en français seul depuis le 09/12/2026 : la colonne « Trad. » indique les champs qui étaient traduits en anglais ; le site ne lit plus la version anglaise.

**Projet** (collection)

| Champ | Type Dashility | Trad. | Obligatoire | Usage |
|---|---|---|---|---|
| Nom | Texte court | oui | oui | Titre de la page projet (cartel), index de l'accueil, navigation précédent / suivant, titre de l'onglet (ex. « Blé Noir ») |
| Discipline | Texte court | oui | oui | Index de l'accueil, sous le titre de la page projet (ex. « Identité visuelle ») |
| Client | Texte court | non | oui | Cartel de la page projet (ex. « Lutèce Destroyeuses ») |
| Accroche | Texte court | oui | non | Phrase en gras sous le titre de la page projet |
| Présentation | Texte riche | oui | non | Texte de la page projet ; intertitres libres (ex. « Le contexte », « La demande ») |
| Année | Nombre | non | non | Fiche de la page projet |
| Livrables | Texte court, séparés par des virgules | oui | non | Fiche de la page projet, un livrable par ligne |
| Couverture | Image (texte alternatif obligatoire) | alt : oui | oui | Image de l'accueil, page projet sans galerie, aperçu de partage |
| Galerie | Groupe répétable : Image, Même ligne (case à cocher, clé `memeligne`) ; le sous-champ Largeur n'est plus lu | alt : oui | non | Images de la page projet. « Même ligne » cochée : l'image rejoint la ligne de la précédente, 3 images au plus par ligne (au-delà, nouvelle ligne) ; sans effet sur la première image |
| Couleur | Texte court (`RRGGBB`, avec ou sans `#`) | non | oui | Aplat de la colonne de la page projet ; vérifiée au build |
| Ordre | Nombre | non | oui | Position dans l'index (croissant) ; à égalité, le plus récent d'abord |

**À propos** (page unique) : accroche (texte court, trad.), présentation (texte riche, trad.), adresse mail (texte court), book (fichier PDF, fonction CV de Dashility ; seul le français est lu).

**Mentions légales** (page unique) : contenu (texte riche, trad.).

---

## 5. Comportement de l'index

| Geste | Ordinateur | Mobile |
|---|---|---|
| Survol d'un nom | Le projet se surligne à la couleur du bandeau, sa couverture s'affiche | — (pas de survol) |
| Défilement de la liste | — | Le projet qui passe en haut de la liste devient actif |
| Clic / toucher sur un nom | Ouvre le projet | Ouvre le projet |
| Clavier | `Tab` : d'un projet à l'autre, celui qui reçoit le focus devient actif ; `↑` `↓` : projet précédent / suivant, sans boucler ; `Entrée` : ouvre | Idem avec clavier externe |
| Défilement automatique | Jamais | Jamais |

**Accessibilité** : l'index est une liste de liens (« Projets, 17 éléments »), chacun nommé par son texte (« Lutèce — Logo Identité visuelle »). Les couvertures sont décoratives : la liste décrit déjà chaque projet. Sans JavaScript, la liste reste une suite de liens qui fonctionnent.

**Retour à l'accueil** : depuis une page projet, le dernier projet vu est actif, et la liste défile jusqu'à lui.

---

## 6. Wireframes

```
ACCUEIL — ordinateur                              ACCUEIL — mobile
┌──────────────────┬─────────────────────────┐     LOGO               ≡
│ LOGOTYPE      ≡  │                         │    ┌────────────────────┐
│▓Nom 1 Discipline▓│  couverture du projet   │    │  couverture du     │
│ Nom 2 Discipline │  actif, plein cadre, sur│    │  projet actif (62%)│
│ Nom 3 Discipline │  toute la hauteur       │    ├────────────────────┤
│ …                │                         │    │▓Nom 1▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
└──────────────────┴─────────────────────────┘    │ Nom 2              │
                                                  └────────────────────┘

MENU OUVERT (à la place de l'image)               PROJET (ordinateur)
┌──────────────────┬─┬───────────────────────┐    ┌────────┬─────────────┐
│ LOGOTYPE      ×  │▒│                       │    │▓Nom   ▓│ ┌─────────┐ │  colonne à l'aplat,
│                  │▒│ PROJETS          01   │    │▓Discip.│ │ image 1 │ │  fixe ; le cartel :
│ (liste visible)  │▒│ À PROPOS         02   │    │▓───────│ └─────────┘ │  nom, discipline,
│                  │▒│                       │    │▓Client▓│ ┌───┐ ┌───┐ │  client, année,
│                  │▒│                       │    │▓───────│ │ 2 │ │ 3 │ │  livrables ; puis
│                  │▒│                       │    │▓Texte…▓│ └───┘ └───┘ │  le texte. Images
│                  │▒│                       │    │▓      ▓│ ┌─┐ ┌─┐ ┌─┐ │  en lignes de 1 à 3
│                  │▒│ Mentions légales      │    │────────│ │4│ │5│ │6│ │  précédent / suivant
└──────────────────┴─┴───────────────────────┘    │‹ Nm Nm›│ └─┘ └─┘ └─┘ │  en bas de la colonne
                                                  └────────┴─────────────┘
À PROPOS
┌────────────────────────────────────────────┐
│ LOGOTYPE      ≡                            │
│                                            │
│ À propos (h1)                              │    INTROUVABLE
│ Je suis Mandolina, graphiste.              │    ┌──────────────────────┐
│ Présentation…                              │    │ LOGOTYPE           ≡ │
│                                            │    │ Cette page n'existe  │
│ Pour un projet, écrivez-moi :              │    │ pas.                 │
│ adresse@mail                               │    │ Retour aux projets   │
│                                            │    └──────────────────────┘
│ Télécharger mon book (PDF, 4 Mo)           │
└────────────────────────────────────────────┘
```

---

## 7. États

| Situation | Comportement |
|---|---|
| Image en cours de chargement | L'emplacement est rempli d'un fond neutre (`--attente`), à la taille finale de l'image (pas de saut de mise en page) |
| Image introuvable | L'aplat reste, dans la page comme dans la visionneuse ; le texte alternatif est disponible pour les lecteurs d'écran |
| Projet sans galerie | La page montre la couverture seule |
| Galerie d'une seule image | La visionneuse s'ouvre sans flèches ni compteur |
| Projet sans accroche, présentation, année ou livrables | L'élément vide n'apparaît pas ; le cartel garde le nom, la discipline et le client |
| Couleur invalide dans Dashility | Aplat gris par défaut (`#727272`, texte blanc) ; le build le signale |
| Book absent | Le lien de téléchargement n'est pas affiché |
| Un seul projet publié | Un index d'une ligne, pas de précédent / suivant |
| Aucun projet publié | Accueil : « Les projets arrivent bientôt. » et lien vers À propos |
| JavaScript désactivé | Pages pré-rendues : tout le contenu et les liens fonctionnent ; l'index reste une liste de liens, avec la couverture du premier projet ; un clic sur une image de la galerie ouvre l'image seule |

---

## 8. Référencement et partage

| Page | Titre de l'onglet | Description |
|---|---|---|
| Accueil | Mandolina, graphiste | Identité visuelle, packaging, édition : une sélection de projets de Mandolina, graphiste. |
| Projet | Lutèce — Logo · Mandolina, graphiste | Discipline et client, puis le début de la présentation |
| À propos | À propos · Mandolina, graphiste | Présentation et contact |
| Mentions légales | Mentions légales · Mandolina, graphiste | — (`noindex`) |

- **Aperçu de partage** (Open Graph) : la couverture du projet sur une page projet, la couverture du premier projet ailleurs.
- Une adresse canonique par page, pas de `hreflang` (site en français seul) ; `sitemap.xml` des pages indexables. Les anciennes adresses anglaises redirigent en 301, pour que les moteurs les remplacent.
- **Intentions de recherche** : le nom « Mandolina graphiste », les noms des clients (« Lutèce Destroyeuses logo », « Jenlain packaging »).
- Les pages doivent être **pré-rendues** pour que titres, descriptions et aperçus soient lus par les moteurs et les réseaux (décision technique en phase 7).
