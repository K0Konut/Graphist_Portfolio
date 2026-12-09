// Maquettes de la page projet (v3, 09/12/2026) : trois variantes sur trois projets réels.
// Données : textes réels de Dashility, remis en forme comme le contenu à venir (nom du projet, discipline,
// intertitres « La demande » / « La réponse », livrables tirés du texte). Années sans source : marquées provisoires.
{
  const LOGO = `<svg class="logo" viewBox="0 0 1974 297" role="img" aria-label="Mandolina, retour à l'accueil"><path fill="currentColor" fill-rule="evenodd" d="M1805.4 23.5L1805.21 25.11L1858.55 181.88L1799.88 181.88L1799.88 224.75L1873.58 224.75L1891.77 273.88L1950.71 273.88L1950.87 273.35L1860.46 24.25L1859.71 23.5L1805.4 23.5ZM800.88 23.5L800.12 24.29L800.62 68.25C807.78 68.28 814.96 68.37 822.12 68.37C838.7 68.37 852.36 68.3 866.12 79.19C874.35 85.7 879.81 94.36 882.74 104.38C886.72 117.95 885.5 133.32 885.5 147.38C885.5 163.28 887.06 180.83 881.73 196C878.16 206.19 871.43 214.84 862.37 220.75C848.92 229.53 835.29 228.87 820 228.87C814.42 228.87 807.69 228.33 802.25 228.84C801.81 228.88 800.41 229.25 800.25 229.25L800.12 273.38C800.37 273.38 801.85 273.84 802.5 273.87C808.64 274.2 815.19 273.88 821.38 273.88C827.52 273.88 834.02 274.11 840.13 273.71C862.61 272.22 883.91 266.07 902.38 252.78C925.8 235.92 939.84 209.94 943.65 181.63C945.08 171 944.87 160.44 944.87 149.75C944.87 138.39 945.23 126.9 943.67 115.63C939.26 83.57 922.34 55.68 894.12 39.09C863.87 21.3 834.39 23.5 800.88 23.5ZM1715.53 23.5L1715 23.99L1715 171.19L1713.5 170.66L1693.62 138.75L1615.27 23.5L1567.12 23.5L1567.12 273.88L1618.88 273.88L1618.88 127.3L1619.77 126.53L1620.88 127.12C1626.09 135.56 1630.94 144.26 1636.3 152.62C1652.14 177.3 1669.39 201.52 1685.96 225.75C1692.92 235.94 1699.86 246.16 1706.79 256.37C1710.48 261.82 1714.69 269.39 1719.25 273.88L1766.75 273.88L1766.75 23.5L1715.53 23.5ZM1411.2 23.5L1410.5 24.15L1410.5 68.38L1439.45 68.38L1440 68.93L1440 228.14L1439.5 228.88L1399.19 228.88L1405.19 273.88L1525.88 273.88L1525.88 228.88L1497.22 228.88L1496.75 227.99L1496.75 69.2L1497.17 68.38L1525.88 68.38L1525.88 23.5L1411.2 23.5ZM1227.12 23.5L1227.12 273.88L1370.59 273.88L1364.35 227L1283.88 227L1283.88 24.07L1283.4 23.5L1227.12 23.5ZM568.31 23.5L567.88 24.22L567.88 273.88L619.38 273.88L619.38 127.5L620.25 126.5C624.63 130.9 628.88 139.8 632.28 145.38C636.99 153.1 642.04 160.53 647.13 168C671.18 203.31 695.29 238.61 719.38 273.88L767 273.88L767 23.5L716.2 23.5L715.5 24.15L715.5 170.02L714.25 171C693.12 137.01 670.69 104.15 648.09 71.13C640.67 60.27 633.35 49.35 625.92 38.5C622.51 33.51 619.24 27.87 615.25 23.38L568.31 23.5ZM394.11 23.5L303.23 273.88L357.77 273.88L375.24 224.75L474.74 224.75L476.75 229.62L492.98 273.88L551.72 273.88L552.01 273.19L461.39 23.5L394.11 23.5ZM424.55 83.63L426.4 84.13L457.88 175.75L459.54 181.14L459.04 181.88L390.63 181.88L423 87.75L424.55 83.63ZM232.13 23.5L173.89 188.39L172.67 189.15L171.12 185.25L114.39 24.09L113.54 23.5L23.12 23.5L23.12 273.88L73.8 273.88L74.38 273.4L74.38 90.19L75.38 89.47L76.32 90.29L141.02 273.88L200.17 273.88L265 89.95L266.15 89.61L266.88 90.45L266.88 249.23L267.38 249.75L322.88 97.38L322.88 23.88L232.13 23.5ZM1080.5 19.86C1069.49 20.43 1059.59 21.35 1048.88 24.25C1010.37 34.66 982.51 64.17 974.21 103.12C971.04 118.03 971.5 133.23 971.5 148.37C971.5 166.81 971.1 184.18 976.22 202.12C990.43 251.91 1037.93 280.17 1088.25 277.37C1138.26 274.58 1180.16 247.18 1191.69 196.25C1195.27 180.41 1194.87 165.1 1194.87 149C1194.87 131.16 1195.38 114.3 1190.65 96.88C1178.96 53.79 1143.28 25.74 1099.5 20.82C1093.32 20.13 1086.72 19.53 1080.5 19.86ZM1078.12 64.96C1105.02 62.83 1127.89 77.6 1133.8 104.62C1136.82 118.39 1135.88 133.92 1135.88 148C1135.88 160.8 1136.65 174.75 1134.79 187.37C1130.68 215.25 1111.59 231.54 1083.75 232.49C1073.19 232.85 1061.41 229.57 1052.75 223.54C1027.21 205.74 1030.75 176.28 1030.75 149.12C1030.75 122.61 1027.06 92.99 1051.13 74.88C1059.09 68.88 1068.22 65.74 1078.12 64.96Z"/></svg>`

  const img = (id, l, h, alt) => ({ src: `images/${id}.webp`, l, h, alt })
  const PROJETS = [
    {
      slug: 'ble-noir',
      nom: 'Blé Noir',
      discipline: 'Identité visuelle et communication',
      client: 'Blé Noir, crêperie',
      annee: ['2024', true],
      livrables: 'Logo, cartes de visite, signalétique de façade, menus',
      couleur: '#34b772',
      couverture: 'images/8cc3ea66-42fd-4515-9015-7df149279412.webp',
      demande:
        "Ingrid Labarthe, cheffe et dirigeante, souhaitait créer un restaurant de crêpes bretonnes au blé noir et nécessitait une identité visuelle complète, cohérente avec l'esprit du projet (produit local, artisanal, breton) et déclinable sur l'ensemble des supports nécessaires à l'ouverture (logo, papeterie, signalétique, menus).",
      reponse:
        "J'ai accompagné Ingrid Labarthe dans la création globale du restaurant, de la réflexion initiale jusqu'à la réalisation des supports. J'ai conçu le logo, les cartes de visite, la signalétique de façade et les menus. Le travail a porté sur la construction d'une identité visuelle chaleureuse et authentique, en phase avec la philosophie du restaurant (produits locaux, savoir-faire breton, simplicité). L'ensemble des supports a été livré prêt pour l'ouverture.",
      images: [
        img('d936ce7a-4e03-4ad2-81cd-43b21468dbb2', 1800, 700, 'Logo Blé Noir, en blanc sur rouge et en rouge sur blanc'),
        img('bda474ca-c167-49c7-9f43-fd53b89c6261', 1800, 1300, 'Façade du restaurant'),
        img('d2c7ecab-f08b-4920-9eb8-30a292b182c9', 1800, 1200, 'Cartes de visite'),
        img('98df2261-3105-41f9-aef1-637bb8486374', 1800, 1200, 'Menu et cartes'),
        img('b36dea24-cd05-4f21-9a2d-b687485636ae', 1800, 1300, 'Façade du restaurant, de face'),
      ],
    },
    {
      slug: 'lutece-merchandising',
      nom: 'Lutèce Destroyeuses',
      discipline: 'Merchandising',
      client: 'Lutèce Destroyeuses, roller derby',
      annee: ['2023', true],
      livrables: 'Illustrations, affiches, objets dérivés',
      couleur: '#c3e2fc',
      couverture: 'images/8dcea0de-29dc-42e0-a344-5fbc2640460f.webp',
      demande:
        "En tant que membre de la ligue des Lutèce Destroyeuses, j'ai participé au pôle merchandising. L'objectif : proposer des supports graphiques (illustrations, affiches, objets dérivés) permettant de renforcer l'identité de la ligue au quotidien et de créer un lien avec la communauté.",
      reponse:
        "J'ai réalisé un ensemble d'illustrations, d'affiches et de concepts graphiques pour le pôle merchandising de la ligue. Le travail a consisté à décliner l'identité visuelle sur des supports variés (affiches événementielles, objets dérivés, supports digitaux), en veillant à la cohérence avec le logo et les couleurs de la ligue. L'objectif était de proposer des produits attractifs pour la communauté.",
      images: [
        img('bcbe97b1-16c4-4625-b34b-e028efc79a74', 1800, 700, 'Motif des illustrations'),
        img('793d5579-f4f5-4d19-90af-46702a9e52ac', 848, 1200, 'Affiche Food Track'),
        img('06c1e1da-19ab-4b49-88ae-93e868a51385', 1800, 700, 'Typographie de la ligue'),
        img('ec163ea7-38f6-404e-badb-47c7aa5f9b53', 1800, 1200, 'Objets dérivés'),
      ],
    },
    {
      slug: 'pswc',
      nom: 'PSWC',
      discipline: 'Identité visuelle et événementiel',
      client: 'Universkate',
      annee: ['2023', false],
      livrables: "Identité visuelle, affiche de l'édition 2023, textile",
      couleur: '#ef6f96',
      couverture: 'images/506caf05-ed70-48b0-8a98-3fe5db6a0225.webp',
      demande:
        "L'association organisatrice de l'événement international de roller slalom PSWC souhaitait une refonte totale de son identité visuelle à l'occasion de sa 20e édition. L'attente : une identité forte et reconnaissable, capable de marquer cet anniversaire et de s'appliquer sur l'ensemble des supports de communication (affiche, print, digital).",
      reponse:
        "J'ai créé une nouvelle identité visuelle complète pour l'événement PSWC, incluant la conception de l'affiche de l'édition 2023. Le travail a porté sur la construction d'un système graphique structuré et impactant, en phase avec l'esprit de la discipline (précision, technique) et le contexte de cette 20e édition. L'identité a été déclinée sur l'ensemble des supports nécessaires à la communication de l'événement, en veillant à la cohérence et à la lisibilité sur les différents formats.",
      images: [
        img('0b5d4abc-1477-415f-b07a-e9616797df8a', 1800, 700, 'Logo PSWC'),
        img('76882ea8-a018-4e6a-9398-b12e7bbb484b', 800, 1200, "Affiche de l'édition 2023"),
        img('79d3b6e6-2215-423b-9ae5-a1c80dde2b2d', 1800, 1200, 'T-shirt'),
      ],
    },
  ]
  const VARIANTES = [
    ['a', 'A · Cartel', 'a-cartel.html'],
    ['b', 'B · Fond du site', 'b-fond.html'],
    ['c', 'C · Planche contact', 'c-planche.html'],
  ]

  const variante = document.body.dataset.variante
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

  const fiche = (p) => `<dl class="fiche">
      <dt>Client</dt><dd>${esc(p.client)}</dd>
      <dt>Année</dt><dd>${esc(p.annee[0])}${p.annee[1] ? ' <span class="provisoire">(provisoire)</span>' : ''}</dd>
      <dt>Livrables</dt><dd>${esc(p.livrables)}</dd>
    </dl>`
  const texte = (p) => `<div class="texte"><h2>La demande</h2><p>${esc(p.demande)}</p><h2>La réponse</h2><p>${esc(p.reponse)}</p></div>`
  const titre = (p) => `<h1 class="titre">${esc(p.nom)}</h1><p class="discipline">${esc(p.discipline)}</p>`
  const planche = (p) =>
    `<ol class="planche" aria-label="Images du projet">${p.images
      .map((im, i) => `<li><a href="#image-${i + 1}" data-i="${i}"><img src="${im.src}" alt="Image ${i + 1} : ${esc(im.alt)}" width="${im.l}" height="${im.h}"></a></li>`)
      .join('')}</ol>`
  const tetes = {
    a: (p) => titre(p) + fiche(p),
    b: (p) => `<div class="etiquette">${titre(p)}</div>`,
    c: (p) => titre(p) + planche(p),
  }
  const corps = { a: texte, b: (p) => texte(p) + fiche(p), c: (p) => texte(p) + fiche(p) }

  const lien = (p, sens) => {
    const vignette = variante === 'b' ? `<img src="${p.couverture}" alt="" width="44" height="44">` : ''
    const fleche = sens === 'precedent' ? '‹' : '›'
    const etiquette = sens === 'precedent' ? 'Projet précédent' : 'Projet suivant'
    const contenu = `<span><small>${etiquette}</small>${esc(p.nom)}</span>`
    return `<a class="${sens}" href="#${p.slug}">${sens === 'precedent' ? `${fleche} ${vignette}${contenu}` : `${contenu}${vignette} ${fleche}`}</a>`
  }

  function rendre() {
    const i = Math.max(0, PROJETS.findIndex((p) => p.slug === location.hash.slice(1)))
    const p = PROJETS[i]
    const n = PROJETS.length
    document.title = `${p.nom} · maquette ${variante.toUpperCase()}`
    document.documentElement.style.setProperty('--aplat', p.couleur) // aussi pour le fond du header
    document.getElementById('page').innerHTML = `
      <header class="entete"><a href="index.html">${LOGO}</a><button class="burger" type="button" aria-label="Menu"><i></i><i></i><i></i></button></header>
      <main>
        <article class="projet" style="--aplat:${p.couleur}">
          <div class="colonne" tabindex="0" role="region" aria-label="Texte du projet">
            <div class="tete">${tetes[variante](p)}</div>
            <div class="corps">${corps[variante](p)}</div>
            <nav class="pager" aria-label="Autres projets">${lien(PROJETS[(i - 1 + n) % n], 'precedent')}${lien(PROJETS[(i + 1) % n], 'suivant')}</nav>
          </div>
          <div class="images">${p.images
            .map(
              (im, k) => `<a class="image${im.h > im.l ? ' portrait' : ''}" id="image-${k + 1}" href="${im.src}" style="aspect-ratio:${im.l}/${im.h}">
                <img src="${im.src}" alt="${esc(im.alt)}" width="${im.l}" height="${im.h}" ${k ? 'loading="lazy"' : ''}>
                <span class="indice" aria-hidden="true">Agrandir</span></a>`,
            )
            .join('')}</div>
        </article>
      </main>
      <nav class="barre" aria-label="Maquettes">${VARIANTES.map(([v, nom, f]) => `<a href="${f}${location.hash}"${v === variante ? ' aria-current="page"' : ''}>${nom}</a>`).join('')}<span class="sep"></span>${PROJETS.map((q) => `<a href="#${q.slug}"${q === p ? ' aria-current="true"' : ''}>${esc(q.nom)}</a>`).join('')}<span class="sep"></span><a href="index.html">Sommaire</a></nav>`
    window.scrollTo(0, 0)
    document.querySelector('.colonne').scrollTop = 0
    suivreImages()
  }

  // Planche contact : la vignette de l'image visible est marquée ; un clic fait défiler jusqu'à l'image
  let observateur
  function suivreImages() {
    observateur?.disconnect()
    const vignettes = [...document.querySelectorAll('.planche a')]
    if (!vignettes.length) return
    observateur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees)
          if (e.isIntersecting) {
            const k = [...document.querySelectorAll('.images .image')].indexOf(e.target)
            vignettes.forEach((v, j) => v.toggleAttribute('aria-current', j === k))
          }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    document.querySelectorAll('.images .image').forEach((im) => observateur.observe(im))
    vignettes.forEach((v) =>
      v.addEventListener('click', (e) => {
        e.preventDefault()
        document.getElementById(`image-${+v.dataset.i + 1}`).scrollIntoView({ behavior: 'smooth', block: 'start' })
      }),
    )
  }

  // Les images ne s'ouvrent pas en grand dans la maquette (la visionneuse existe déjà sur le site)
  document.addEventListener('click', (e) => e.target.closest('.image') && e.preventDefault())
  addEventListener('hashchange', rendre)
  rendre()
}
