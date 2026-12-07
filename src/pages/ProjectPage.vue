<script setup lang="ts">
// Page projet « Colonne fixe » (maquette docs/06-maquettes/carrousels/projet-colonne-fixe.html, choisie par la cliente) :
// à gauche, une colonne à l'aplat du projet qui reste en place (titre, accroche, présentation, fiche) ; à droite,
// les images entières, en lignes de 1 à 3 composées dans Dashility, puis précédent / suivant. Sur mobile, la colonne passe au-dessus.
import ProjectImage, { type ImageProjet } from '../components/projets/ProjectImage.vue'
import ProjectPager from '../components/projets/ProjectPager.vue'
import type { Textes } from '../content/textes'
import { aplat } from '../utils/aplat'

export interface Projet {
  nom: string
  discipline: string
  client: string
  couleur: string
  accroche?: string
  presentation?: string // HTML du texte riche de Dashility
  annee?: number
  livrables: string[]
  couverture: ImageProjet // accueil et partage
  galerie: ImageProjet[][] // lignes de 1 à 3 images
}

interface Cible {
  href: string
  nom: string
}

const props = defineProps<{ t: Textes; projet: Projet; precedent?: Cible; suivant?: Cible }>()

// La page est recréée d'un projet à l'autre (App.vue) : pas besoin de réactivité ici
const a = aplat(props.projet.couleur)
const galerie = props.projet.galerie.length ? props.projet.galerie : [[props.projet.couverture]]
</script>

<template>
  <article class="projet" :style="{ '--aplat': a.couleur, '--aplat-texte': a.texte }">
    <!-- Région focalisable : quand son texte dépasse, la colonne défile seule, aussi au clavier -->
    <div class="colonne" role="region" aria-labelledby="titre-projet" tabindex="0">
      <h1 id="titre-projet" class="titre">{{ projet.client }} — {{ projet.discipline }}</h1>
      <p v-if="projet.accroche" class="accroche">{{ projet.accroche }}</p>
      <!-- texte riche de Dashility : HTML de tiptap, balises limitées, texte échappé (architecture §4) -->
      <!-- eslint-disable vue/no-v-html -->
      <div
        v-if="projet.presentation"
        class="texte-riche presentation"
        v-html="projet.presentation"
      />
      <!-- eslint-enable vue/no-v-html -->
      <dl class="fiche">
        <div>
          <dt>{{ t.client }}</dt>
          <dd>{{ projet.client }}</dd>
        </div>
        <div>
          <dt>{{ t.discipline }}</dt>
          <dd>{{ projet.discipline }}</dd>
        </div>
        <div v-if="projet.annee">
          <dt>{{ t.annee }}</dt>
          <dd>{{ projet.annee }}</dd>
        </div>
        <div v-if="projet.livrables.length">
          <dt>{{ t.livrables }}</dt>
          <!-- clé par position : le même livrable ou la même image peut revenir deux fois, la liste ne change pas -->
          <dd v-for="(livrable, i) in projet.livrables" :key="i">{{ livrable }}</dd>
        </div>
      </dl>
    </div>

    <div class="images">
      <div class="galerie">
        <div v-for="(ligne, i) in galerie" :key="i" class="ligne">
          <ProjectImage
            v-for="(image, j) in ligne"
            :key="j"
            v-bind="image"
            :couleur="a.couleur"
            :sizes="`(width <= 700px) 100vw, ${Math.ceil(64 / ligne.length)}vw`"
            :chargement="i === 0 ? 'eager' : 'lazy'"
          />
        </div>
      </div>
      <ProjectPager
        :precedent="precedent"
        :suivant="suivant"
        :label="t.autresProjets"
        :precedent-label="t.precedent"
        :suivant-label="t.suivant"
      />
    </div>
  </article>
</template>

<style scoped>
.projet {
  display: grid;
  grid-template-columns: minmax(var(--largeur-colonne-min), var(--largeur-colonne)) 1fr;
}

/* La colonne de texte reste en place pendant que les images défilent ; elle défile seule si son texte est long */
.colonne {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--espace-4);
  padding: calc(var(--degagement) + var(--espace-4)) var(--marge) var(--espace-5);
  background: var(--aplat);
  color: var(--aplat-texte);
}

/* Sur l'aplat, le contour de focus prend la couleur du texte, qui y est lisible */
.colonne :focus-visible {
  outline-color: currentColor;
}

.titre {
  font-size: var(--taille-titre-colonne);
  font-weight: var(--graisse-titre);
  line-height: var(--interligne-serre);
  letter-spacing: -0.02em;
}

.accroche {
  font-size: var(--taille-accroche);
  font-weight: var(--graisse-intertitre);
  line-height: var(--interligne-titre);
}

/* Intertitres de la présentation à la taille du texte : la colonne est étroite */
.presentation :deep(:is(h2, h3)) {
  font-size: var(--taille-texte);
  font-weight: var(--graisse-titre);
  margin-top: var(--espace-4);
}

.fiche {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--espace-3);
  margin-top: auto;
  padding-top: var(--espace-4);
  font-size: var(--taille-legende);
  line-height: var(--interligne-legende);
}

.fiche dd {
  font-weight: var(--graisse-intertitre);
}

.images {
  min-width: 0;
  padding: var(--degagement) var(--marge) 0;
}

.galerie {
  display: grid;
  gap: var(--espace-5);
}

/* Les images d'une ligne ont la même hauteur et remplissent la largeur : chacune grandit selon son format */
.ligne {
  display: flex;
  gap: var(--espace-5);
}

.ligne > :deep(.image) {
  flex: var(--ratio, 1) 1 0;
  min-width: 0;
}

.images :deep(.pager) {
  padding-inline: 0;
}

@media (width <= 700px) {
  .projet {
    grid-template-columns: 1fr;
  }

  .colonne {
    position: static;
    height: auto;
  }

  .images {
    padding: var(--espace-2) 0 0;
  }

  /* Écran étroit : les images d'une ligne s'empilent, sinon elles seraient trop petites */
  .galerie,
  .ligne {
    display: grid;
    gap: var(--espace-4);
  }

  .images :deep(.pager) {
    padding-inline: var(--marge);
  }
}
</style>
