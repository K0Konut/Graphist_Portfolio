# Design system — Mandolina, graphiste

Version 0.15 — 10/12/2026 — **statut : à valider** (v0.15 : `--bandeau` en cyan, texte noir sur le surlignage, numéros et survol du menu en `--gris` ; v0.14 : trait sous la bande d'`AppHeader` quand il reçoit `couleurs` ; v0.13 : `ProjectIndex` laisse la couverture en `object-fit: cover`, plein cadre ; v0.12 : page projet « Cartel » : `ProjectPager` en liens texte, prop `couleurs` d'`AppHeader`, `--attente`, `--taille-titre-colonne` réduit, `--largeur-colonne*` retirés ; v0.11 : `AppHeader` avec burger, bande au fond du site et prop `pied` à la place des langues ; tokens `--largeur-liste`, `--entete-hauteur` et `--entete-logo` variables ; `ProjectIndex` à image pleine hauteur ; v0.10 : `AppHeader` d'après le StaggeredMenu de Vue Bits (GSAP), tokens du header de costamask.dev et `--gris-sur-bandeau` retirés, `ProjectIndex` à image plus grande ; v0.9 : `ProjectPager` opaque sous un trait dans la colonne, plus de barre fixe sur mobile ; v0.8 : `ProjectPager` en deux cases encadrées ; v0.7 : `ProjectViewer` moins zoomée et fermée au clic à côté, prop `couleur`, icône `agrandir`, pastille de la galerie ; v0.6 : jetons `--bandeau` et `--gris-sur-bandeau`, surlignage de l'index ; v0.5 : `ProjectViewer`, galerie en lignes, `ProjectPager` dans la colonne, `--fond` ; v0.4 : tokens de la page projet « Colonne fixe » ; v0.3 : `ProjectIndex` remplace le carrousel et la carte, header de costamask.dev à la place de l'île ; v0.2 : carrousel)

S'appuie sur la DA v0.4 (« Aplats » : tokens de couleur, typographie, motion, index et header) et l'architecture UX v0.4 (pages, index, états). Vitrine : `npm run dev`, puis `/design-system.html` (développement seulement, absente du build).

---

## 1. Principes

- **Tokens seulement** : aucun composant n'écrit de valeur en dur ; tout passe par `src/styles/tokens.css`.
- **Textes en props** : chaque libellé (menu, boutons, noms accessibles) est passé par le parent, pour que l'i18n (phase 7) reste hors des composants.
- **Liens natifs** : les composants rendent des `<a href>`. Le routeur (phase 7) pourra les intercepter sans changer leur forme.
- **Mouvement réduit par les tokens** : sous `prefers-reduced-motion`, les durées passent à 150 ms ; un composant ne gère lui-même que ce qui doit disparaître (balayage de l'aplat ; animation du menu, qui passe directement à sa fin).

---

## 2. Tokens (`src/styles/tokens.css`)

| Famille | Jetons | Source |
|---|---|---|
| Couleurs | `--fond` (crème, fond des pages), `--blanc`, `--noir`, `--gris`, `--bandeau` (calques du menu, surlignage de l'index ; jamais en texte), `--attente` (crème plus foncé, place d'une image de la page projet en chargement) ; l'aplat de chaque projet et son texte viennent de `aplat()` (seule source du gris par défaut) | DA §3, UX §7 |
| Police et graisses | `--police` (Chivo Variable), `--graisse-texte` 400, `--graisse-intertitre` 700, `--graisse-titre` 800 | DA §4 |
| Tailles | `--taille-legende`, `--taille-texte`, `--taille-intertitre`, `--taille-lien-menu` (`min(3.25rem, 12vw)`), `--taille-titre-projet` (pages de texte), `--taille-titre-colonne` (nom du projet dans le cartel, `clamp(1.75rem, 2.6vw, 2.5rem)`) et `--taille-accroche` (page projet) | DA §4 |
| Interlignes | `--interligne-serre`, `--interligne-titre`, `--interligne-legende`, `--interligne-texte` | DA §4 |
| Texte | `--mesure` (65ch), `--soulignement` (2 px), `--soulignement-decalage` (0,2em) | DA §4 |
| Espacements | `--espace-1` à `--espace-6` (4 → 96 px), `--marge`, `--gouttiere` (header) | DA §5 |
| Header | `--entete-hauteur` (bande du header, `clamp(60px, 4vw + 44px, 76px)`), `--entete-logo` (logotype, `clamp(28px, 3vw, 44px)`), `--degagement` (header + 24 px, pour le contenu qui commence en haut), `--largeur-liste` (colonne de la liste de l'accueil, `max(320px, min(40%, 34rem))` : aussi la largeur de la rangée du header sur ordinateur et ce que le panneau du menu laisse à gauche, et la largeur de la colonne de la page projet) | DA §5 |
| Mise en page | `--hauteur-logo`, `--contour-focus` | DA §5 |
| Mouvement | `--duree-rapide` / `-standard` / `-lente`, `--ease-signature`, `--ease-sortie` (le menu garde les courbes GSAP de Vue Bits, dans le composant) | DA §7 |

**Police** : Chivo variable (version 2022, licence OFL) par `@fontsource-variable/chivo`, importée dans `base.css` ; le navigateur ne télécharge que les sous-ensembles utiles (latin, latin étendu). Pas d'appel à Google Fonts.

---

## 3. Styles de base (`src/styles/base.css`)

Remise à zéro, police et couleurs du `body` (noir sur `--fond`), liens soulignés au trait des tokens, contour de focus noir de 3 px sur tout élément (`:focus-visible`), classe `.visuellement-masque` (h1 de l'accueil), classe `.texte-riche` (contenu de Dashility : 65 caractères, intertitres, listes).

---

## 4. Inventaire

| Composant | Famille | Pages | État |
|---|---|---|---|
| `SiteLogo` | site | toutes (header) | fait |
| `AppHeader` (StaggeredMenu) | site | toutes | fait |
| `BaseIcon` | ui | page projet | fait |
| `ProjectIndex` | projets | accueil | fait |
| `ProjectImage` | projets | accueil (dans l'index), projet | fait |
| `ProjectPager` | projets | projet | fait |
| `ProjectViewer` (visionneuse) | projets | projet | fait |
| `aplat()` | utils | colonne de la page projet | fait, testé |

Pas de composant pour le texte riche ni pour les titres de page : une classe ou les tokens suffisent.

---

## 5. Spécifications

### `aplat(couleur)` — `src/utils/aplat.ts`

Règle de la DA §3, testée sur les 17 couleurs de la cliente (`tests/unit/aplat.test.ts`).
- Entrée : la valeur saisie dans Dashility. Une valeur qui n'est pas `RRGGBB` (avec ou sans `#`) donne `#727272`.
- Sortie : `couleur`, `texte` (noir ou blanc, le plus contrasté), `opacite` (0,85, ou 1 si le pire cas passe sous 4,5:1). L'opacité servait au calque du carrousel ; la colonne de la page projet pose l'aplat opaque et ne l'utilise plus.

### `SiteLogo`

- Rôle : logotype de la cliente, tracé seul (sans les métadonnées d'export), couleur héritée.
- Props : `label` (texte alternatif).
- Accessibilité : `role="img"` + `aria-label`.

### `AppHeader`

- Rôle : le StaggeredMenu de Vue Bits (vue-bits.dev), adapté (DA §5) : logotype vers l'accueil puis burger, en noir, sur une bande au fond du site ; le burger ouvre, sur tous les écrans, un panneau avec les liens et, en pied, les mentions légales. Contient aussi le lien d'évitement « Aller au contenu » (vers `main#contenu`).
- Adaptations par rapport à Vue Bits : `<dialog>` modal au lieu d'un `aside` (focus piégé, `Échap`, focus rendu), repère `<nav>`, burger au lieu de « Menu + », mentions légales à la place des réseaux sociaux, numéros en vrais éléments `aria-hidden`, panneau à la place de l'image de l'accueil, couleurs et tailles des tokens, `SiteLogo` au lieu d'une image, mouvement réduit.
- Props : `accueilHref`, `logoLabel`, `liens` (`{ href, label, courant? }[]`, en grand et numérotés), `pied` (`{ href, label, courant? }`, en petit en bas du panneau : mentions légales), `ouvrirLabel` (« Menu », nom accessible du burger), `fermerLabel` (« Fermer », nom accessible de la croix), `menuLabel`, `evitementLabel`. `v-model:ouvert` (menu ouvert).
- Couleurs de la bande (prop `couleurs?: { fond, texte }`) : sur la page projet, `App.vue` passe l'aplat du projet de l'adresse et son texte (`aplat()`), posés en `--entete-fond` / `--entete-texte` sur la bande et la copie de la rangée du menu ouvert ; calculées depuis la route, elles sont dans le HTML pré-rendu. Avec elles, la bande prend aussi un trait de 1,5 px en bas, en `currentColor` (classe `trait`), comme celui au-dessus de `ProjectPager`. Sans elles, fond du site et noir, sans trait. Sous 800 px, la copie du menu reste noire (elle est alors sur le panneau crème).
- Structure : la rangée du header (logotype, burger) sur sa bande `--fond` et, dans le `<dialog>`, deux calques, le panneau, et une copie transparente de la rangée au-dessus du panneau, dont le burger devient une croix sur place. Tant que le `<dialog>` est ouvert, le burger du dessous est à opacité nulle (il resterait visible sous la croix là où le panneau ne couvre pas) ; l'opacité, et non `visibility`, lui laisse recevoir le focus à la fermeture.
- Mise en page : sur ordinateur (au-dessus de 800 px), la rangée a la largeur `--largeur-liste`, le logo à gauche (`--marge`) et le burger aligné sur le bord droit du surlignage de l'index ; au-dessous, toute la largeur, burger au bord droit. Hauteur `--entete-hauteur`, logotype `--entete-logo`.
- États :

| État | Rendu |
|---|---|
| Fermé | Logotype puis burger (trois traits de 3 px, 26 × 17 px, cible de 44 px), en noir, sur la bande `--fond` |
| Menu ouvert | Calques `--bandeau`, panneau `--fond` de largeur `calc(100% - var(--largeur-liste))`, toute la hauteur (toute la largeur sous 800 px) : liens en capitales (`--taille-lien-menu`, 800), numéros 01 et 02 en `--gris` ; mentions légales en pied (700, `--taille-intertitre`) ; croix à la place du burger |
| Page en cours | Lien du menu souligné (4 px), mentions légales soulignées, `aria-current="page"` |
| Survol d'un lien du menu | Texte en `--gris` |
| Focus | Contour noir ; dans le panneau, à l'intérieur du lien (sa ligne coupe ce qui dépasse) |

- Clavier : le `<dialog>` modal piège le focus, qui va sur « Fermer » (la croix) à l'ouverture ; `Échap`, la croix, un lien du menu ou un clic à côté du panneau le referment, et le focus revient au burger. La mise en page le referme aussi à chaque changement de page.
- Motion (GSAP, timings de Vue Bits, DA §7) : calques puis panneau qui glissent de la droite, liens qui montent un à un, traits du burger qui se croisent en « × » ; fermeture en 320 ms, le `<dialog>` se ferme à la fin. Mouvement réduit : chaque animation passe directement à sa fin.
- Le lien d'évitement reste un lien natif : le routeur laisse au navigateur les liens vers une ancre de la page en cours (`main.ts`).

### `BaseIcon`

- Props : `nom` (`precedent`, `suivant`, `agrandir`).
- Taille : `1em`, réglée par la `font-size` du parent ; couleur héritée. Toujours `aria-hidden` : le libellé est sur le lien.

### `ProjectImage`

- Props : `src`, `alt`, `couleur` (aplat), `largeur`, `hauteur`, `remplir` (remplit son parent en `object-fit: cover`, recadrée si besoin ; l'index la passe en couleur transparente), `srcset`, `sizes`, `chargement` (`lazy` par défaut).
- États :

| État | Rendu |
|---|---|
| Chargement | Fond `couleur` à la taille finale (`aspect-ratio` d'après largeur et hauteur) : pas de saut de mise en page. La page projet passe `var(--attente)`, neutre |
| Chargée | L'image recouvre l'aplat |
| Entière (page projet) | À la largeur de son parent : toute la largeur, ou sa part de la ligne de galerie ; peut dépasser la hauteur de l'écran |
| Introuvable | L'image est retirée ; le fond reste, avec `role="img"` et le texte alternatif |

### `ProjectIndex`

- Rôle : l'accueil « Index et image » (UX §5) : la liste des projets à gauche (`--largeur-liste` : 34rem au plus, 40 % de la largeur), la couverture du projet actif à droite, en plein cadre (recadrée si besoin), sur toute la hauteur de l'écran (ordinateur ; le header ne passe pas dessus). La liste défile sous la bande du header, sans barre de défilement visible (molette, doigt, flèches). Remplit son parent : la page lui donne la hauteur de l'écran.
- Props : `projets` (`{ href, nom, discipline, image }[]`, déjà triés par « Ordre »), `label` (« Projets »). `v-model:actif` (index du projet montré) : la page s'en sert pour revenir sur le dernier projet vu.
- Structure : une liste `ul` de liens (nom en 700, discipline en petit) et, à côté, toutes les couvertures empilées, `aria-hidden` (la liste décrit déjà chaque projet). La colonne des noms fait 18rem : les disciplines commencent toujours au même endroit.
- États :

| État | Rendu |
|---|---|
| Au repos | Nom en noir, discipline à 70 % d'opacité |
| Actif (survol, focus, ou dernier projet vu) | Surlignage `--bandeau` sur toute la ligne, texte noir ; sa couverture est affichée, en plein cadre |
| Mobile | Couverture au-dessus (62 % de la hauteur), liste en dessous, sans les disciplines |

- Gestes : survol ou focus d'un lien = projet actif ; `↑` `↓` déplacent le focus dans la liste (sans boucler), en partant du lien focalisé ; au doigt (`hover: none`), le projet actif est celui qui passe en haut de la liste au défilement.
- Au chargement : la liste défile (elle seule, jamais la page) jusqu'au projet actif.
- Motion : le surlignage balaie la ligne en 250 ms (`--ease-signature`) et la quitte en 150 ms (`--ease-sortie`) ; couverture en fondu de 250 ms. Mouvement réduit : le surlignage apparaît sans balayage.
- Chargement : couverture du projet actif immédiate, les autres différées.
- Sans JavaScript : une liste de liens ; la couverture du projet actif reste affichée.

### `ProjectPager`

- Props : `precedent?`, `suivant?` (`{ href, nom }`), `label`, `precedentLabel`, `suivantLabel`.
- Rendu : deux liens texte légers, aux deux bouts (`justify-content: space-between`), 44 px de cible au moins ; dans chaque lien, la flèche puis « Projet précédent » en petit (`--taille-legende`) au-dessus du nom en 700, à gauche pour le précédent ; à droite et flèche après pour le suivant. Libellés visibles (ils étaient masqués dans les cases encadrées du 08/12). `rel="prev"` / `rel="next"`.
- Survol : le nom se souligne. Sans cible (un seul projet), le composant ne rend rien.
- Sur la page projet : en bas de la colonne fixe, poussé en bas même quand le texte est court (`margin-top: auto`) et collé en bas (`position: sticky`), texte et trait à la couleur du texte de la colonne. Le bloc s'étend sur toute la largeur de la colonne (marges négatives de `--marge`), fond `--aplat` opaque jusqu'au bord bas, trait de 1,5 px `currentColor` en haut ; un fondu de `--espace-4` (24 px) vers `--aplat` au-dessus du trait (`::before`, sans capter les clics) efface le texte qui passe dessous. Sous 800 px, `position: static` et sans fondu : le bloc vient en dernier, après le texte.

### `ProjectViewer`

- Rôle : la visionneuse de la page projet (UX §3) : une image de la galerie en grand, entière.
- Props : `images` (`ImageProjet[]`, toutes les images de la galerie à plat), `couleur` (aplat du projet, à la place d'une image en chargement ou introuvable), `label` (« Images du projet »), `fermerLabel`, `precedenteLabel`, `suivanteLabel`. `v-model:index` : l'image ouverte, `null` quand la visionneuse est fermée.
- Structure : `<dialog>` modal (le navigateur piège le focus, ferme avec `Échap` et rend le focus au lien cliqué), « Fermer » en haut à droite (focus à l'ouverture), `ProjectImage` à la taille exacte de son format, centrée, 85 % de la place au plus (`container-type: size`, largeur `min(85cqw, 85cqh × ratio)`), flèches `BaseIcon` (libellés masqués visuellement), compteur `aria-live="polite"`. Fond `--fond`.
- Gestes : boutons et touches `←` `→`, en boucle. Une seule image : ni flèches ni compteur. Un clic hors de l'image et des boutons (fond, marges, compteur) referme la visionneuse ; l'image a exactement la taille visible, donc un clic à côté ne tombe jamais sur elle.
- Mobile (700 px et moins) : l'image prend toute la place (100 %), flèches en bas autour du compteur.
- Motion : fondu d'opacité 250 ms (`--ease-signature`) et image de 97 à 100 % à l'ouverture (`@starting-style`), fondu 150 ms (`--ease-sortie`) à la fermeture (`transition-behavior: allow-discrete`). Mouvement réduit : fondu court seul. Un navigateur sans `@starting-style` ouvre et ferme sans transition.
- Sur la page : chaque image de la galerie est un lien vers l'image seule (curseur loupe, texte masqué « voir en grand ») ; le clic l'ouvre dans la visionneuse. Une pastille `aria-hidden` (icône `agrandir`, fond `--fond`, arrondie) apparaît en bas à droite de l'image survolée ou focalisée seulement (opacité 0 → 1) ; « voir en grand » s'y déroule (piste de grille `0fr` → `1fr`, 250 ms). Au toucher, pas de pastille : le toucher ouvre l'image. Sans JavaScript, le lien ouvre l'image.

---

## 6. Vitrine

`design-system.html` (racine) + `src/pages/design-system/` : header et menu réels, l'index des 17 projets, les 17 aplats calculés par `aplat()`, neutres, typographie, image chargée et introuvable, navigation entre projets, icônes, durées. Données réelles de la fiche de la cliente ; image de démonstration à rayures. Non incluse dans le build : seul `index.html` l'est.
