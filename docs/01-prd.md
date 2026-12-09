# PRD — Portfolio de Mandolina, graphiste

Version 0.8 — 09/12/2026 — **statut : validé** (v0.8 : page projet « Cartel », choix de la cliente ; v0.7 : site en français seul, menu derrière un burger, mentions légales en pied du menu, choix de la cliente ; v0.6 : les liens et les langues passent dans un menu sur tous les écrans, choix de la cliente ; v0.5 : page projet « Colonne fixe », avec accroche, année et livrables ; v0.4 : l'accueil devient un index des projets avec la couverture du projet survolé, et le header montre ses liens sur ordinateur, choix de la cliente sur les maquettes ; v0.3 : alignement sur la DA v0.1 et la maquette de la cliente : carte entièrement cliquable sans bouton, calque discipline + client, navigation par menu, 17 projets au lancement ; v0.2 : réponses aux questions ouvertes de la v0.1 ; pas de pied de page, mentions légales dans le header ; carte du carrousel avec survol coloré)

---

## 1. Contexte et problème

Mandolina est graphiste. Ce site est une **commande client** : elle veut un portfolio en ligne pour montrer son travail.

**Aujourd'hui**, son travail n'a pas de vitrine qui lui appartienne. Les projets existent (fichiers fournis au développeur), mais rien ne permet de les parcourir d'un coup d'œil ni de les partager par un simple lien.

**Le problème à résoudre** : donner à voir ses projets, en grand, dans un site simple qu'elle peut alimenter seule, sans passer par le développeur.

- Brief de la cliente : un **site simple**, une page d'accueil avec un **carrousel plein écran** et un header, une **page par projet** ouverte depuis le carrousel. Sur maquettes, elle a ensuite préféré un **index des projets** au carrousel (03/12/2026).
- Éléments d'identité imposés par la cliente : la police **Chivo** et une palette de couleurs déjà définie (transmises en phase 3, direction artistique).
- **17 projets** fournis pour le lancement (identité visuelle, packaging, édition, textile, illustration, fichiers techniques, scénographie).
- **Pas d'échéance ferme.**

---

## 2. Vision produit

> Le travail de Mandolina d'abord : un site qui s'efface derrière les images et qui se parcourt comme on feuillette un book.

**Ce qu'un visiteur doit retenir en 30 secondes** : le style de Mandolina, et l'envie de voir un projet de plus.

---

## 3. Objectifs et indicateurs

| Objectif | Indicateur | Cible |
|---|---|---|
| Montrer le travail | % de visiteurs qui ouvrent au moins un projet | à fixer après 1 mois de mesure |
| | Projets les plus consultés | suivi (Dashility) |
| Ouvrir des opportunités freelance | Clics sur le lien mail | à fixer après 1 mois de mesure |
| | Téléchargements du book PDF | à fixer après 1 mois de mesure |
| Autonomie de la cliente | Projets publiés sans intervention du développeur | 100 % après la mise en ligne |
| Qualité d'exécution | Score Lighthouse (performance, accessibilité, bonnes pratiques, SEO) | ≥ 90 sur les 4 axes |
| | Accessibilité | WCAG 2.2 niveau AA |

Mesure par les analytics de Dashility : sans cookies ni données personnelles, donc sans bandeau de consentement.

---

## 4. Personas

### P1 — Le visiteur curieux (cible principale)
- **Contexte** : arrive par un lien partagé (réseaux, bouche-à-oreille), souvent sur mobile, sans intention précise.
- **Besoins** : voir des images fortes tout de suite ; passer d'un projet à l'autre sans effort.
- **Freins** : un temps de chargement long, du texte avant les images, une navigation confuse.

### P2 — Le client freelance potentiel (cible secondaire)
- **Contexte** : marque, indépendant ou petite structure qui cherche une graphiste ; compare plusieurs profils.
- **Besoins** : juger le style et la variété des projets ; savoir qui elle est ; la contacter ou récupérer son book.
- **Freins** : ne pas trouver comment la contacter ; un site uniquement en français s'il est étranger.

### P3 — Mandolina, éditrice du contenu
- **Contexte** : non technique ; publie ses projets dans Dashility (CMS auto-hébergé du développeur), dans son propre espace.
- **Besoins** : ajouter, modifier, ordonner et publier un projet seule ; voir quels projets plaisent.
- **Freins** : des champs flous, une mise en ligne qui demande l'intervention du développeur.

---

## 5. User stories principales

**Visiteur (P1, P2)**
- En tant que visiteur, je veux voir les projets en grand dès l'arrivée, afin de saisir son style immédiatement.
- En tant que visiteur, je veux voir la liste de tous les projets avec leur discipline, afin de parcourir le travail d'un coup d'œil.
- En tant que visiteur, je veux voir la couverture d'un projet en survolant son nom (souris, clavier, toucher), afin de choisir quoi ouvrir.
- En tant que visiteur, je veux ouvrir un projet en cliquant sur son nom, afin de découvrir son contenu en détail.
- En tant que visiteur, je veux passer au projet suivant ou précédent depuis une page projet, afin de continuer sans revenir à l'accueil.

**Client freelance (P2)**
- En tant que client potentiel, je veux une page À propos, afin de savoir qui elle est et ce qu'elle fait.
- En tant que client potentiel, je veux un lien mail et son book en PDF, afin de la contacter ou de garder une trace de son travail.

**Mandolina (P3)**
- En tant que graphiste, je veux créer un projet (nom, discipline, client, texte, images, couleur de survol) dans Dashility, afin de le publier sans le développeur.
- En tant que graphiste, je veux fixer l'ordre des projets dans Dashility, afin de mettre en avant mes meilleurs travaux en haut de l'index.
- En tant que graphiste, je veux que le site se mette à jour quelques minutes après « Publier », afin de voir mon travail en ligne tout de suite.

---

## 6. Périmètre

### MVP (V1)
- **Header** sur toutes les pages : logotype de Mandolina (retour à l'accueil), et un bouton burger, juste à côté, qui ouvre sur tous les écrans les liens Projets et À propos, et en pied les Mentions légales (choix de la cliente, 09/12/2026). **Pas de pied de page.**
- **Accueil « Index et image »** : la liste des projets (nom et discipline) à gauche, la couverture du projet survolé à droite. Le projet survolé prend la couleur qui lui est propre. Tout le nom est le lien vers la page du projet, sans bouton. Au clavier, le focus a le même effet que le survol. Pas de défilement automatique.
- **Accueil sur mobile** (pas de survol au toucher) : la couverture au-dessus, la liste en dessous ; le projet montré est celui qui passe en haut de la liste quand on la fait défiler.
- **Page projet « Cartel »** (choix de la cliente du 09/12/2026) : une colonne à la couleur du projet reste en place avec le nom du projet, sa discipline, puis client, année et livrables, comme le cartel à côté d'une œuvre ; ensuite une accroche et le texte de présentation ; les images défilent à côté, en lignes de 1 à 3 ; liens projet précédent / suivant. L'accroche, l'année et les livrables sont facultatifs.
- **Page À propos** : présentation, lien mail, téléchargement du book PDF.
- **En français seul** (choix de la cliente du 09/12/2026, qui ne veut pas de traductions ; le site a été bilingue FR/EN jusque-là). Les anciennes adresses anglaises redirigent vers leur équivalent français.
- **Contenu géré dans Dashility**, tous les projets compris : projets (collection), À propos (page unique), book PDF ; mise en ligne automatique à chaque publication.
- **Mentions légales** (obligation légale en France), version basique : éditrice, contact, hébergeur, propriété intellectuelle des visuels. Lien en pied du menu.
- Partage : chaque projet a sa propre adresse, avec titre et image d'aperçu (Open Graph) pour les réseaux.
- Analytics Dashility (sans cookies).

### Plus tard (V2)
- Formulaire de contact.
- Filtres ou catégories de projets.
- Liens vers les réseaux (Instagram, Behance…), si la cliente le souhaite.
- Réordonner les projets par glisser-déposer dans Dashility : évolution de Dashility lui-même, hors de ce projet.

### Hors périmètre
- Boutique, vente d'œuvres ou de prestations en ligne.
- Blog ou actualités.
- Autres langues que le français (l'anglais a été retiré le 09/12/2026).
- Vidéos (Dashility ne gère que des images et des fichiers PDF).

---

## 7. Contraintes

- **Identité imposée** : police Chivo, palette de la cliente. La DA (phase 3) part de ces éléments, elle ne les remplace pas.
- **CMS** : Dashility, espace dédié à Mandolina ; c'est le développeur qui crée les types de contenu et leurs champs. Les capacités nécessaires (images avec texte alternatif, groupe répétable pour la galerie, fichier PDF par langue, déclenchement de la mise en ligne à la publication) sont à confirmer en phase 7.
- **Ordre des projets** : décidé dans Dashility par Mandolina. Dashility renvoie les projets du plus récemment publié au plus ancien et n'a pas d'ordre manuel des entrées : le type « Projet » porte un champ nombre « Ordre », sur lequel le site trie.
- **Couleur de survol** : propre à chaque projet (couleurs fournies par la cliente). Dashility n'a pas de champ couleur : champ texte court au format hexadécimal (`RRGGBB`, avec ou sans `#`), vérifié au build, avec une couleur par défaut si la valeur est invalide. Le texte posé sur cette couleur doit rester lisible (contraste AA).
- **Technique** : Vue 3 + Vite + TypeScript ; image Docker publiée sur GHCR et récupérée par le serveur (déjà en place). Le partage avec aperçu et le SEO demandent des pages pré-rendues (à trancher en phase 7).
- **Hébergement** : serveur auto-hébergé du développeur, derrière Nginx Proxy Manager. `mandolina.costamask.dev` est un domaine de test ; le domaine définitif viendra plus tard.
- **Accessibilité** : WCAG 2.2 AA. L'accueil doit être utilisable au clavier et au lecteur d'écran, et respecter `prefers-reduced-motion` ; aucun défilement automatique sans bouton pause.
- **Images** : nombreuses et lourdes ; formats modernes et tailles adaptées à l'écran pour tenir la performance, en particulier sur mobile.
- **Légal** : mentions légales basiques. Pas de cookies, donc pas de bandeau de consentement.
- **Budget** : aucun service payant prévu.

---

## 8. Questions ouvertes

1. **Domaine définitif** : à communiquer avant la mise en ligne publique.
2. **Contenu des mentions légales** : nom et contact de l'éditrice à fournir au moment de la saisie.

Contenus déjà fournis par la cliente : noms des projets, images, couleurs de survol, police et palette.
