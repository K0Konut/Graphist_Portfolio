# Direction artistique — Mandolina, graphiste

Version 0.10 — 08/12/2026 — **statut : à valider** (v0.10 : bloc précédent / suivant opaque sous un trait, plus de barre fixe sur mobile ; v0.9 : précédent / suivant en deux cases encadrées ; v0.8 : visionneuse moins zoomée, pastille « agrandir », fermeture au clic à côté ; v0.7 : bandeau et surlignage de l'accueil en vert sapin, provisoire ; v0.6 : retours de la cliente du 07/12 : galerie en lignes de 1 à 3 images, précédent / suivant toujours à portée, visionneuse, surlignage d'une seule couleur, fond crème ; v0.5 : page projet « Colonne fixe », choisie par la cliente ; v0.4 : accueil « Index et image » et header de costamask.dev, choisis par la cliente sur les maquettes ; v0.3 : île de navigation ; v0.2 : page projet d'après la maquette de la cliente)

S'appuie sur le PRD v0.4 (index des projets, aplat coloré par projet au survol, WCAG 2.2 AA) et le territoire de marque v0.1 (retenue, clarté, soin du détail ; « le site s'efface derrière les images »). Planche de tendance : `docs/06-maquettes/moodboard.html`.

---

## 1. Direction : « Aplats »

Un book éditorial en noir et blanc, où **chaque projet apporte son propre aplat de couleur**. Le site n'a qu'une couleur à lui, celle du **bandeau** (vert sapin, provisoire) : le header et le surlignage du projet survolé sur l'accueil. Pour le reste, le fond crème du papier, le noir de l'encre et le logotype. La couleur de chaque projet arrive avec son travail, dans la colonne de sa page.

Pourquoi : c'est la traduction directe de la retenue et de la promesse du territoire (« chaque projet, en grand, à sa juste place »), et c'est ce que montre la maquette de la cliente.

**Le moment mémorable** (un seul) : sur l'accueil, le surlignage à la couleur du bandeau qui balaie la ligne du projet survolé dans l'index, pendant que sa couverture apparaît à côté. Tout le reste est silencieux.

---

## 2. Référence visuelle

Une seule, fournie par la cliente : sa maquette de l'accueil (header blanc, logotype « MANDOLINA » à gauche, menu à droite ; projets pleine hauteur bord à bord ; calque coloré semi-transparent avec titre souligné et sous-titre). On en retient :
- le **logotype**, seul élément de marque permanent ;
- les **images sans coin arrondi ni ombre** ;
- l'**aplat de couleur propre à chaque projet**, qui passe du calque posé sur l'image (maquette) à la colonne de la page projet ; sur l'accueil, le surlignage prend la couleur du bandeau depuis le 07/12/2026.

Écarts assumés avec la maquette :
- **Index et image** au lieu de trois colonnes égales : la liste des projets à gauche, la couverture du projet survolé à droite (choix de la cliente parmi dix maquettes, 03/12/2026). Il a remplacé le carrousel à carte centrale des versions précédentes.
- **Header noir de costamask.dev** au lieu du header blanc (choix de la cliente, 03/12/2026).
- **Texte noir sur les aplats** (blanc seulement sur le gris) au lieu du blanc de la maquette, illisible sur les couleurs claires (contraste 1,9:1 sur le bleu de Lutèce).
- **Pas de bouton « Voir le projet »** : toute la ligne du projet est le lien (choix du 17/11/2026).

---

## 3. Couleurs

### Neutres du site

| Jeton | Valeur | Rôle | Contraste |
|---|---|---|---|
| `--fond` | `#F8F2E6` | Fond de toutes les pages et de la visionneuse : gris chaud tiré vers l'orange (choix de la cliente) | noir 18,8:1, gris 6,3:1 |
| `--blanc` | `#FFFFFF` | Logotype et liens dans le header | 21:1 sur noir |
| `--noir` | `#000000` | Texte, focus, lien d'évitement | 21:1 sur blanc |
| `--bandeau` | `#17453A` (vert sapin, provisoire) | Fond du header et du menu mobile, surlignage du projet actif sur l'accueil | blanc 10,8:1 |
| `--gris-sur-bandeau` | `#B3B3B3` | Langue non sélectionnée, « / » entre les langues | 5,1:1 sur le bandeau |
| `--gris` | `#595959` | Texte secondaire (légendes, mentions) | 7:1 sur blanc |

Noir pur, comme le logotype de la maquette : pas de noir teinté.

Pas de couleur d'état : la V1 n'a ni formulaire ni message d'erreur hormis la page introuvable, traitée en noir sur blanc.

### Aplats des projets

Saisis dans Dashility (champ texte `RRGGBB`, avec ou sans `#`, PRD §7). Couleur du texte choisie automatiquement au build par contraste : noir si le noir contraste mieux, sinon blanc.

| Projet | Aplat | Texte | Contraste (aplat plein) |
|---|---|---|---|
| Lutèce — Logo | `#85C4F9` | noir | 11,3:1 |
| PSWC | `#EF6F96` | noir | 7,4:1 |
| FR Skates — Mise en page | `#9DF7DD` | noir | 16,8:1 |
| Luminous — Catalogues | `#C1CDDD` | noir | 13,0:1 |
| Lutèce — Maillots | `#FFD975` | noir | 15,4:1 |
| FR Skates — Packaging | `#C3AEFC` | noir | 10,8:1 |
| Universkate — Logos | `#EFCF8F` | noir | 14,0:1 |
| FR Skates — Illustration | `#DBF4D3` | noir | 17,9:1 |
| Luminous — Packaging | `#FFDEEB` | noir | 16,9:1 |
| Lutèce — Merchandising | `#C3E2FC` | noir | 15,6:1 |
| Luminous — Fichiers techniques | `#727272` | blanc | 4,8:1 |
| FR Skates — Fichiers techniques | `#D2B3E2` | noir | 11,3:1 |
| Blé Noir | `#34B772` | noir | 8,2:1 |
| Psycom | `#F7E751` | noir | 16,5:1 |
| Studio Mustard | `#C79B7F` | noir | 8,4:1 |
| Scénographie de diplôme | `#B9EFED` | noir | 16,6:1 |
| Jenlain | `#FFC885` | noir | 13,9:1 |

**Surlignage de l'accueil d'une seule couleur** (retour de la cliente du 07/12) : le projet survolé ou focalisé prend la couleur du bandeau, la même pour tous, texte blanc ; la colonne de la page projet garde l'aplat du projet. Vert sapin pour l'instant, choisi sur la planche `docs/06-maquettes/surlignage/` (noir, outremer, bordeaux, vert sapin, violet). Changer de teinte ne touche que `--bandeau` ; revérifier alors `--gris-sur-bandeau` (4,5:1 au moins).

**Aplats opaques** : dans la colonne de la page projet, l'aplat est posé sur le fond du site, jamais sur une image ; c'est la colonne « aplat plein » qui compte, au-dessus de 4,5:1 pour les 17 projets. Le calque à 85 % de la maquette, posé sur l'image, a disparu avec le carrousel.

---

## 4. Typographie

**Une seule famille : Chivo** (imposée par la cliente), en police variable, auto-hébergée (`woff2`, pas d'appel à Google Fonts : RGPD et CSP `font-src 'self'`).

Chivo est une grotesque au dessin ferme, avec des graisses très lourdes : c'est la graisse, pas une deuxième police, qui crée la hiérarchie.

| Rôle | Graisse | Taille | Interligne |
|---|---|---|---|
| Titre de projet (colonne de la page projet) | 800 | `clamp(2rem, 3.4vw, 3rem)` | 1,05 |
| Accroche (page projet) | 700 | 1,25rem | 1,15 |
| Titre de page (À propos, mentions) | 800 | `clamp(2.5rem, 6vw, 4.5rem)` | 1,05 |
| Nom du projet (index de l'accueil) | 700 | `clamp(1.125rem, 1.7vw, 1.375rem)` | 1,2 |
| Discipline (index de l'accueil) | 400, opacité 70 % | 0,875rem | — |
| Intertitre (À propos, mentions) | 700 | 1,5rem | 1,2 |
| Texte courant | 400 | 1,0625rem (17 px) | 1,55 |
| Légende, mentions | 400 | 0,875rem | 1,4 |
| Liens du header | 500 | 1rem | — |
| Liens du menu plein écran (mobile) | 800 | 3,25rem | 1 |

- Échelle de rapport 1,25 autour de 17 px, avec les titres en `clamp()` pour suivre l'écran.
- **Soulignement** : 2 px d'épaisseur. Sous le lien du header de la page en cours ou survolé (trait qui se déroule de gauche à droite), et sous les liens du texte courant. C'est le seul ornement typographique du site.
- Texte en casse normale partout (pas de libellés en capitales). Seul le logotype est en capitales, et c'est un dessin, pas du texte.
- Lignes de texte courant limitées à 65 caractères (page projet, À propos).
- Texte aligné à gauche partout.

**Logotype** : « MANDOLINA » est un dessin propre à la cliente (D inversé, A final sans barre). Il sera intégré en **SVG fourni par la cliente**, jamais recomposé en Chivo. Texte alternatif : « Mandolina, retour à l'accueil ».

---

## 5. Mise en page

```
Ordinateur — accueil
      ┌───────────────────────────────────────────┐
      │ MANDOLINA     Projets  À propos  Mentions  FR / EN │  header suspendu, 60 px,
      └───────────────────────────────────────────┘  coins du bas arrondis
┌────────────────────────┬────────────────────────────┐
│▓Lutèce — Logo  Identité▓│                            │
│ PSWC           Identité │   couverture du projet     │  liste ~2/5, image ~3/5
│ FR Skates — …  Communic.│   survolé, entière         │  hauteur : écran
│ …                       │                            │
└────────────────────────┴────────────────────────────┘

Mobile — accueil
┌───────────────────────┐
│ MANDOLINA    [≡ Menu] │
├───────────────────────┤
│  couverture du projet │  ~46 % de la hauteur
├───────────────────────┤
│▓Lutèce — Logo▓▓▓▓▓▓▓▓▓│  le projet montré est celui
│ PSWC                  │  qui passe en haut de la liste
│ …                     │
└───────────────────────┘
```

- **Grille** : marges latérales de 24 px (mobile) à 48 px (ordinateur) pour l'accueil, les pages de texte et les deux colonnes de la page projet.
- **Coins** : aucun arrondi, sauf les coins du bas du header (28 px) et le bouton « Menu » en pilule. **Ombres** : aucune. **Bordures** : aucune, sauf les soulignements, le contour du bouton « Menu », les deux cases précédent / suivant, le trait au-dessus d'elles et le contour de focus.
- **Page projet « Colonne fixe »** (choix de la cliente parmi dix maquettes, 03/12/2026 ; remplace le bandeau et la mosaïque du 17/11/2026) :
  - à gauche, une **colonne à l'aplat du projet** (36 % de la largeur, 340 px au moins), qui **reste en place** pendant que la page défile ; texte noir ou blanc selon `aplat()` ;
  - dans la colonne, de haut en bas : titre « Client — Discipline » en 800, accroche en 700, présentation (intertitres à la taille du texte), et en bas la **fiche** sur deux colonnes : client, discipline, année, livrables (libellés en 400, valeurs en 700, en petit) ;
  - si le texte dépasse la hauteur de l'écran, la colonne défile seule ;
  - en bas de la colonne, **projet précédent / suivant**, toujours à portée : un bloc collé en bas même quand le texte fait défiler la colonne (retour du 07/12) ; **deux cases encadrées côte à côte** (trait de 1,5 px comme le bouton « Menu », bord du milieu partagé), flèche puis nom du projet visé en 700 (croquis de la cliente, 08/12) ; le bloc est **opaque jusqu'au bord bas**, à l'aplat du projet, sous un **trait de 1,5 px sur toute la largeur de la colonne** : le texte long passe dessous sans se voir, et s'efface dans un fondu de 24 px juste au-dessus du trait au lieu d'être coupé (retour du 08/12) ;
  - à droite, les **images en lignes de 1 à 3**, composées par la cliente (case « Même ligne » dans Dashility) : sur une ligne, les images ont la même hauteur et remplissent la largeur, chacune selon son format ; une image seule prend toute la largeur, même en portrait (elle peut dépasser la hauteur de l'écran) ; 48 px entre les images (retour du 07/12) ;
  - une **pastille « agrandir »** dans le coin bas droit de chaque image (icône sur fond crème, arrondie comme le bouton « Menu ») montre qu'elle s'ouvre en grand ; au survol ou au focus, elle s'ouvre sur « voir en grand » ;
  - un clic sur une image l'ouvre dans la **visionneuse** : l'image entière sur le fond du site, à 85 % de la place au plus pour garder de l'air autour (toute la largeur sur mobile), « Fermer » en haut à droite, flèches de part et d'autre, compteur « 2 / 6 » en dessous ; un clic à côté de l'image la referme ;
  - pas de fond teinté : la couleur du projet vit dans la colonne ;
  - sur mobile (700 px et moins), la colonne passe au-dessus, en pleine largeur, et les images suivent en dessous, une par ligne ; le bloc précédent / suivant suit la fiche, sans rester fixé à l'écran ni fondu (retour du 08/12) ; dans la visionneuse, les flèches passent en bas, autour du compteur.
- **Accueil « Index et image »** (choix de la cliente, 03/12/2026) :
  - à gauche, la **liste des projets** : nom en 700, discipline en petit dans une colonne qui commence toujours au même endroit (la colonne des noms fait 18rem) ; le projet survolé ou focalisé est **surligné à la couleur du bandeau**, texte blanc ;
  - à droite, la **couverture** du projet actif, entière (`object-fit: contain`), dans l'espace laissé par le header ; elle change en fondu ;
  - sur mobile, la couverture passe au-dessus (environ 46 % de la hauteur), la liste en dessous, sans les disciplines.
- **Header** (repris de costamask.dev, choix de la cliente, 03/12/2026) : remplace l'île de navigation du 18/11/2026.
  - **Barre suspendue au bord haut**, à la couleur du bandeau, 60 px de haut, 1240 px de large au plus, centrée, coins du bas arrondis (28 px), **par-dessus le contenu**.
  - Sur ordinateur : logotype blanc à gauche (lien vers l'accueil), puis à droite Projets, À propos, Mentions légales et FR / EN ; un trait blanc souligne la page en cours.
  - Sur mobile (767 px et moins) : logotype et bouton « Menu » en pilule ; le menu s'ouvre en **plein écran**, à la couleur du bandeau, liens en très grand (3,25rem, 800), langues en bas.
  - Le contenu qui commence en haut (accueil, page projet, pages de texte) laisse un dégagement de 84 px (`--degagement`).

---

## 6. Imagerie et icônes

- **Images** : celles des projets, telles que fournies, entières sur l'accueil comme sur la page projet et dans la visionneuse. Aucun filtre, aucun effet (pas de zoom au survol, pas de noir et blanc). La pastille « agrandir » et le curseur loupe signalent qu'une image de la page projet s'ouvre en grand.
- **Icônes** : flèches précédent / suivant et « agrandir » (deux flèches vers les coins), dessinées en SVG au trait épais (page projet), et les trois traits du bouton « Menu ». Couleur héritée.

---

## 7. Motion

**Personnalité : posée.** Le mouvement est une réponse aux gestes du visiteur, jamais un spectacle : rien ne bouge tant qu'on ne survole, ne clique ou ne fait défiler.

| Jeton | Valeur | Usage |
|---|---|---|
| `--duree-rapide` | 150 ms | Aplat qui quitte un projet, changement de focus, fermeture de la visionneuse |
| `--duree-standard` | 250 ms | Aplat qui arrive sur un projet, fondu de la couverture, trait sous les liens du header, ouverture de la visionneuse |
| `--duree-lente` | 500 ms | Ouverture du menu plein écran |
| `--ease-signature` | `cubic-bezier(0.2, 0, 0, 1)` | 80 % des mouvements : départ net, arrivée douce |
| `--ease-sortie` | `cubic-bezier(0.3, 0, 1, 1)` | Disparitions (aplat qui quitte un projet) |
| `--ease-trace` | `cubic-bezier(0.22, 1, 0.36, 1)` | Trait sous les liens du header |

**Ce qui s'anime**
- **Surlignage de l'index** (le moment mémorable) : la couleur du bandeau balaie la ligne du projet survolé de gauche à droite (250 ms, `--ease-signature`) et le texte passe en blanc ; il quitte le projet plus vite qu'il n'arrive (150 ms, `--ease-sortie`). La couverture change en fondu (250 ms).
- **Header** : le trait sous un lien se déroule de gauche à droite au survol (250 ms, `--ease-trace`). Le menu plein écran se déroule depuis le haut (500 ms, `--ease-signature`).
- **Visionneuse** : elle apparaît en fondu (250 ms, `--ease-signature`) pendant que l'image grandit à peine, de 97 à 100 % ; elle disparaît en fondu plus court (150 ms, `--ease-sortie`). Le passage d'une image à l'autre est immédiat.
- **Pastille « agrandir »** : au survol ou au focus, le texte « voir en grand » se déroule à côté de l'icône (250 ms, `--ease-signature`) et se replie plus vite (150 ms, `--ease-sortie`).

**Ce qui ne s'anime jamais** : un défilement automatique, les images dans la page (ni zoom, ni parallaxe ; seule exception, l'ouverture de la visionneuse, en réponse à un clic), les apparitions au défilement de la page, le texte courant, les chargements (pas d'écran de chargement).

Écart volontaire avec la règle des trois couches de mouvement : pas de couche d'ambiance. La retenue du territoire l'emporte.

**`prefers-reduced-motion: reduce`**
- Le surlignage de l'index apparaît d'un coup, sans balayage ; la couverture change en fondu court (150 ms).
- Le menu plein écran apparaît d'un coup, sans se dérouler.
- La visionneuse apparaît en fondu court (150 ms), l'image ne grandit pas.
- La pastille se déroule en 150 ms.

---

## 8. Ce qu'il faut à la cliente

1. Le **logotype en SVG** (noir sur transparent).
2. Les **images des projets** en haute définition (au moins 2400 px sur le grand côté).
3. Confirmation que le **texte noir** sur les aplats lui convient (écart avec sa maquette).
