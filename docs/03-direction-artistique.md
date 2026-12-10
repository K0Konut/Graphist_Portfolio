# Direction artistique — Mandolina, graphiste

Version 0.16 — 10/12/2026 — **statut : à valider** (v0.16 : bandeau et surlignage de l'accueil en cyan `#1AFFF3`, texte noir ; survol et numéros du menu en gris ; v0.15 : trait sous la bande du header de la page projet ; v0.14 : couverture de l'accueil en plein cadre, recadrée si besoin ; v0.13 : page projet « Cartel » ; v0.12 : logo plus gros et burger sur une bande au fond du site, menu à la place de l'image de l'accueil, image sur toute la hauteur, mentions légales en pied du menu, site en français seul ; v0.11 : StaggeredMenu de Vue Bits à la place du header de costamask.dev, logo et « Menu » en noir posés sur la page ; couverture de l'accueil plus grande ; v0.10 : bloc précédent / suivant opaque sous un trait, plus de barre fixe sur mobile ; v0.9 : précédent / suivant en deux cases encadrées ; v0.8 : visionneuse moins zoomée, pastille « agrandir », fermeture au clic à côté ; v0.7 : bandeau et surlignage de l'accueil en vert sapin, provisoire ; v0.6 : retours de la cliente du 07/12 : galerie en lignes de 1 à 3 images, précédent / suivant toujours à portée, visionneuse, surlignage d'une seule couleur, fond crème ; v0.5 : page projet « Colonne fixe », choisie par la cliente ; v0.4 : accueil « Index et image » et header de costamask.dev, choisis par la cliente sur les maquettes ; v0.3 : île de navigation ; v0.2 : page projet d'après la maquette de la cliente)

S'appuie sur le PRD v0.4 (index des projets, aplat coloré par projet au survol, WCAG 2.2 AA) et le territoire de marque v0.1 (retenue, clarté, soin du détail ; « le site s'efface derrière les images »). Planche de tendance : `docs/06-maquettes/moodboard.html`.

---

## 1. Direction : « Aplats »

Un book éditorial en noir et blanc, où **chaque projet apporte son propre aplat de couleur**. Le site n'a qu'une couleur à lui, celle du **bandeau** (cyan) : les calques du menu et le surlignage du projet survolé sur l'accueil. Pour le reste, le fond crème du papier, le noir de l'encre et le logotype. La couleur de chaque projet arrive avec son travail, dans la colonne de sa page.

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
- **StaggeredMenu de Vue Bits** au lieu du header blanc : logotype et burger en noir, en haut à gauche sur une bande au fond du site, menu dans un panneau qui glisse de la droite à la place de l'image (choix de la cliente, 09/12/2026 ; remplace le header noir de costamask.dev du 03/12/2026).
- **Texte noir sur les aplats** (blanc seulement sur le gris) au lieu du blanc de la maquette, illisible sur les couleurs claires (contraste 1,9:1 sur le bleu de Lutèce).
- **Pas de bouton « Voir le projet »** : toute la ligne du projet est le lien (choix du 17/11/2026).

---

## 3. Couleurs

### Neutres du site

| Jeton | Valeur | Rôle | Contraste |
|---|---|---|---|
| `--fond` | `#F8F2E6` | Fond de toutes les pages et de la visionneuse : gris chaud tiré vers l'orange (choix de la cliente) | noir 18,8:1, gris 6,3:1 |
| `--blanc` | `#FFFFFF` | Texte du projet surligné sur l'accueil | 21:1 sur noir |
| `--noir` | `#000000` | Texte, logotype et burger, liens du menu, focus, lien d'évitement | 21:1 sur blanc |
| `--bandeau` | `#1AFFF3` (cyan, choix de la cliente du 10/12) | Calques du menu, surlignage du projet actif sur l'accueil. Jamais en texte : 1,1:1 sur `--fond` | noir 16,6:1 (blanc 1,3:1) |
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

**Surlignage de l'accueil d'une seule couleur** (retour de la cliente du 07/12) : le projet survolé ou focalisé prend la couleur du bandeau, la même pour tous, texte noir ; la colonne de la page projet garde l'aplat du projet. Cyan `#1AFFF3` depuis le 10/12, choisi par la cliente (avant : vert sapin, provisoire). Changer de teinte ne touche que `--bandeau` ; revérifier alors le contraste du texte du surlignage (4,5:1 au moins).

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
| Liens du menu, en capitales | 800 | 3,25rem (12vw au plus sur un téléphone étroit) | 1,05 |
| Mentions légales (pied du menu) | 700 | 1,5rem | — |

- Échelle de rapport 1,25 autour de 17 px, avec les titres en `clamp()` pour suivre l'écran.
- **Soulignement** : 2 px d'épaisseur sous les liens du texte courant ; 4 px sous le lien du menu de la page en cours. C'est le seul ornement typographique du site.
- Texte en casse normale partout, sauf les liens du menu, en capitales comme dans le StaggeredMenu (09/12/2026). Le logotype est un dessin, pas du texte.
- Lignes de texte courant limitées à 65 caractères (page projet, À propos).
- Texte aligné à gauche partout.

**Logotype** : « MANDOLINA » est un dessin propre à la cliente (D inversé, A final sans barre). Il sera intégré en **SVG fourni par la cliente**, jamais recomposé en Chivo. Texte alternatif : « Mandolina, retour à l'accueil ».

---

## 5. Mise en page

```
Ordinateur — accueil
┌────────────────────────┬────────────────────────────┐
│ MANDOLINA            ≡ │                            │  logo et burger en noir,
│                         │                            │  bande de 76 px au fond
│▓Lutèce — Logo  Identité▓│   couverture du projet     │  du site ; liste 34rem
│ PSWC           Identité │   survolé, plein cadre, sur│  au plus (40 %), image :
│ FR Skates — …  Communic.│   toute la hauteur         │  le reste, de haut en bas
│ …                       │                            │
└────────────────────────┴────────────────────────────┘

Mobile — accueil
┌───────────────────────┐
│ MANDOLINA           ≡ │
├───────────────────────┤
│  couverture du projet │  62 % de la hauteur
├───────────────────────┤
│▓Lutèce — Logo▓▓▓▓▓▓▓▓▓│  le projet montré est celui
│ PSWC                  │  qui passe en haut de la liste
│ …                     │
└───────────────────────┘
```

- **Grille** : marges latérales de 24 px (mobile) à 48 px (ordinateur) pour l'accueil, les pages de texte et les deux colonnes de la page projet.
- **Coins** : aucun arrondi, sauf la pastille « agrandir » de la page projet. **Ombres** : aucune. **Bordures** : aucune, sauf les soulignements, les deux traits du cartel, le trait sous la bande du header de la page projet, le trait au-dessus de précédent / suivant et le contour de focus.
- **Page projet « Cartel »** (maquette A, choisie par la cliente parmi trois le 09/12/2026, après l'audit de la page « Colonne fixe » du 03/12/2026) :
  - à gauche, une **colonne à l'aplat du projet**, de la largeur de la liste de l'accueil (`--largeur-liste`), qui **reste en place** pendant que la page défile ; texte noir ou blanc selon `aplat()`. La **bande du header prend la couleur de la colonne** : l'aplat monte jusqu'en haut de l'écran, logo et burger compris ; un **trait de 1,5 px** à la couleur du texte sépare la bande de la colonne, comme celui au-dessus de précédent / suivant (retour de la cliente du 10/12) ;
  - le texte de la colonne et la première image partent de la même ligne, juste sous la bande ;
  - en haut de la colonne, le **cartel** : le nom du projet en 800 (`clamp(1.75rem, 2.6vw, 2.5rem)`, une ou deux lignes), la discipline en 700 dessous, puis client, année et livrables entre **deux traits de 1,5 px** (libellés en 400, valeurs en 700, en petit ; les livrables sur une ligne, séparés par des virgules), comme le cartel à côté d'une œuvre ;
  - ensuite l'accroche en 700 et la présentation, à intertitres (« La demande », « La réponse »… saisis dans Dashility, à la taille du texte) ;
  - si le texte dépasse la hauteur de l'écran, la colonne défile seule, **sans barre de défilement** (molette, doigt, clavier) ;
  - en bas de la colonne, **projet précédent / suivant**, toujours à portée, même quand le texte est court : **deux liens texte**, « Projet précédent » / « Projet suivant » en petit puis le nom du projet visé en 700, avec sa flèche ; le bloc est opaque jusqu'au bord bas, sous un trait de 1,5 px sur toute la largeur de la colonne, et le texte long s'efface dans un fondu de 24 px au-dessus du trait (retour du 08/12). Les cases encadrées du 08/12 attiraient plus l'œil que le cartel ;
  - à droite, les **images en lignes de 1 à 3**, composées par la cliente (case « Même ligne » dans Dashility) : sur une ligne, les images ont la même hauteur et remplissent la largeur, chacune selon son format ; **une image seule prend toute la largeur, même en portrait** (elle peut dépasser la hauteur de l'écran) ; 48 px entre les images ;
  - pendant le chargement, une image laisse un **fond neutre** (`--attente`, crème un peu plus foncé), et non l'aplat du projet, qui faisait de grands rectangles de couleur au défilement ;
  - une **pastille « agrandir »** (icône sur fond crème, arrondie) n'apparaît que dans le coin de l'image **survolée ou focalisée**, et s'ouvre sur « voir en grand » ; une pastille sur chaque image faisait du bruit ;
  - un clic sur une image l'ouvre dans la **visionneuse** : l'image entière sur le fond du site, à 85 % de la place au plus pour garder de l'air autour (toute la largeur sur mobile), « Fermer » en haut à droite, flèches de part et d'autre, compteur « 2 / 6 » en dessous ; un clic à côté de l'image la referme ;
  - pas de fond teinté : la couleur du projet vit dans la colonne ;
  - sur mobile (800 px et moins) : le cartel, puis les images, une par ligne, puis le texte, puis précédent / suivant, sans fondu ; on voit le travail tout de suite ; dans la visionneuse, les flèches passent en bas, autour du compteur.
- **Accueil « Index et image »** (choix de la cliente, 03/12/2026) :
  - à gauche, la **liste des projets** : nom en 700, discipline en petit dans une colonne qui commence toujours au même endroit (la colonne des noms fait 18rem) ; le projet survolé ou focalisé est **surligné à la couleur du bandeau**, texte noir ;
  - la liste fait 34rem au plus (40 % de la largeur), juste de quoi tenir les noms et les disciplines ; l'image prend le reste (retour de la cliente du 09/12) ;
  - à droite, la **couverture** du projet actif, **en plein cadre** (`object-fit: cover`), **sur toute la hauteur de l'écran**, sans rien par-dessus : le logo et le burger sont au-dessus de la liste (retour de la cliente du 09/12) ; elle change en fondu. Elle remplit tout le cadre, sans bandes : une image très en paysage ou très en portrait est recadrée sur ses bords ;
  - sur mobile, la couverture passe au-dessus (62 % de la hauteur), la liste en dessous, sans les disciplines.
- **Header : StaggeredMenu de Vue Bits** (choix de la cliente, 09/12/2026) : remplace le header de costamask.dev du 03/12/2026.
  - **Logotype, puis burger, en noir, sans fond**, sur une **bande au fond du site** (crème), de 60 px (téléphone) à 76 px (ordinateur) : le contenu passe dessous, le logo et le menu restent à part, « comme un header mais sans header » (retour de la cliente du 09/12). Le logotype suit la largeur de l'écran, de 28 à 44 px de haut, nettement plus gros que les noms de projets.
  - Sur ordinateur, la rangée a la largeur de la liste de l'accueil : le **burger** (trois traits de 3 px) est **juste à gauche de l'image**, aligné sur le bord droit du surlignage ; sous 800 px, au bord droit de l'écran. L'image de l'accueil et les images de la page projet ne passent jamais sous la bande.
  - Le burger ouvre le **menu** : deux calques à la couleur du bandeau (le premier à 45 % d'opacité) glissent de la droite l'un après l'autre, puis un **panneau crème** qui prend **la place de l'image de l'accueil** (même largeur, toute la hauteur ; toute la largeur sous 800 px). Dedans, Projets et À propos **en capitales** (800, 3,25rem), numérotés 01 et 02 en gris, gris aussi au survol, le lien de la page en cours souligné ; en pied, **Mentions légales** (700, 1,5rem). Plus de choix de langue : le site est en français seul.
  - Pendant que le menu est ouvert, le burger devient une croix, au même endroit. Un clic à côté du panneau referme le menu.
  - Le contenu qui commence en haut (accueil, page projet, pages de texte) laisse un dégagement de 84 px (`--degagement`).

---

## 6. Imagerie et icônes

- **Images** : celles des projets, telles que fournies, entières sur la page projet et dans la visionneuse ; sur l'accueil, la couverture remplit son cadre, quitte à être recadrée. Aucun filtre, aucun effet (pas de zoom au survol, pas de noir et blanc). La pastille « agrandir » et le curseur loupe signalent qu'une image de la page projet s'ouvre en grand.
- **Icônes** : flèches précédent / suivant et « agrandir » (deux flèches vers les coins), dessinées en SVG au trait épais (page projet), et le burger du menu (trois traits qui se croisent en « × »). Couleur héritée.

---

## 7. Motion

**Personnalité : posée.** Le mouvement est une réponse aux gestes du visiteur, jamais un spectacle : rien ne bouge tant qu'on ne survole, ne clique ou ne fait défiler.

| Jeton | Valeur | Usage |
|---|---|---|
| `--duree-rapide` | 150 ms | Aplat qui quitte un projet, changement de focus, fermeture de la visionneuse |
| `--duree-standard` | 250 ms | Aplat qui arrive sur un projet, fondu de la couverture, ouverture de la visionneuse |
| `--duree-lente` | 500 ms | (réservé ; le menu suit les durées de Vue Bits, ci-dessous) |
| `--ease-signature` | `cubic-bezier(0.2, 0, 0, 1)` | 80 % des mouvements : départ net, arrivée douce |
| `--ease-sortie` | `cubic-bezier(0.3, 0, 1, 1)` | Disparitions (aplat qui quitte un projet) |

**Ce qui s'anime**
- **Surlignage de l'index** (le moment mémorable) : la couleur du bandeau balaie la ligne du projet survolé de gauche à droite (250 ms, `--ease-signature`), le texte reste noir ; il quitte le projet plus vite qu'il n'arrive (150 ms, `--ease-sortie`). La couverture change en fondu (250 ms).
- **Menu** (StaggeredMenu de Vue Bits, animé avec GSAP) : à l'ouverture, les deux calques glissent de la droite à 70 ms d'écart (500 ms, `power4.out`), puis le panneau (650 ms) ; les liens montent un à un depuis le bas de leur ligne en se redressant (1 s, 100 ms d'écart), suivis des numéros et des mentions légales en fondu. Les traits du haut et du bas du burger se croisent en « × » pendant que celui du milieu s'efface (500 ms). À la fermeture, tout ressort vers la droite en 320 ms (`power3.in`). Seule exception à « posée » : ce menu est un choix de la cliente.
- **Visionneuse** : elle apparaît en fondu (250 ms, `--ease-signature`) pendant que l'image grandit à peine, de 97 à 100 % ; elle disparaît en fondu plus court (150 ms, `--ease-sortie`). Le passage d'une image à l'autre est immédiat.
- **Pastille « agrandir »** : elle apparaît en fondu sur l'image survolée ou focalisée, puis « voir en grand » se déroule à côté de l'icône (250 ms, `--ease-signature`) ; elle se replie et disparaît plus vite (150 ms, `--ease-sortie`).

**Ce qui ne s'anime jamais** : un défilement automatique, les images dans la page (ni zoom, ni parallaxe ; seule exception, l'ouverture de la visionneuse, en réponse à un clic), les apparitions au défilement de la page, le texte courant, les chargements (pas d'écran de chargement).

Écart volontaire avec la règle des trois couches de mouvement : pas de couche d'ambiance. La retenue du territoire l'emporte.

**`prefers-reduced-motion: reduce`**
- Le surlignage de l'index apparaît d'un coup, sans balayage ; la couverture change en fondu court (150 ms).
- Le menu apparaît et disparaît d'un coup : ni calques qui glissent, ni liens qui montent.
- La visionneuse apparaît en fondu court (150 ms), l'image ne grandit pas.
- La pastille apparaît et se déroule en 150 ms.

---

## 8. Ce qu'il faut à la cliente

1. Le **logotype en SVG** (noir sur transparent).
2. Les **images des projets** en haute définition (au moins 2400 px sur le grand côté).
3. Confirmation que le **texte noir** sur les aplats lui convient (écart avec sa maquette).
