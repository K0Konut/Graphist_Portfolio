<script setup lang="ts">
// Page projet « Colonne fixe » (maquette docs/06-maquettes/carrousels/projet-colonne-fixe.html, choisie par la cliente) :
// à gauche, une colonne à l'aplat du projet qui reste en place (titre, accroche, présentation, fiche) ; à droite,
// les images entières, en lignes de 1 à 3 composées dans Dashility. Précédent / suivant forment un bloc collé en bas de la
// colonne, opaque, sous un trait : le texte long défile dessous sans se voir. Sur mobile, la colonne passe au-dessus et le
// bloc suit la fiche.
import { ref } from 'vue'
import BaseIcon from '../components/ui/BaseIcon.vue'
import ProjectImage, { type ImageProjet } from '../components/projets/ProjectImage.vue'
import ProjectPager from '../components/projets/ProjectPager.vue'
import ProjectViewer from '../components/projets/ProjectViewer.vue'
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
const images = galerie.flat()
const enGrand = ref<number | null>(null) // image ouverte dans la visionneuse
// Une image grandit selon son format : celles d'une même ligne ont la même hauteur
const flex = (i: ImageProjet) => `${i.largeur && i.hauteur ? i.largeur / i.hauteur : 1} 1 0`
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
      <!-- Bloc collé en bas de la colonne, le texte passe dessous sans se voir (retours de la cliente du 07/12 et du 08/12) -->
      <ProjectPager
        :precedent="precedent"
        :suivant="suivant"
        :label="t.autresProjets"
        :precedent-label="t.precedent"
        :suivant-label="t.suivant"
      />
    </div>

    <div class="images">
      <div class="galerie">
        <div v-for="(ligne, i) in galerie" :key="i" class="ligne">
          <!-- Sans JavaScript, le lien ouvre l'image seule -->
          <a
            v-for="(image, j) in ligne"
            :key="j"
            class="agrandir"
            :href="image.src"
            :style="{ flex: flex(image) }"
            @click.prevent="enGrand = images.indexOf(image)"
          >
            <ProjectImage
              v-bind="image"
              :couleur="a.couleur"
              :sizes="`(width <= 700px) 100vw, ${Math.ceil(64 / ligne.length)}vw`"
              :chargement="i === 0 ? 'eager' : 'lazy'"
            />
            <span class="visuellement-masque">{{ t.agrandir }}</span>
            <!-- Indice visible que l'image s'ouvre en grand (issue #63) ; le libellé ci-dessus nomme le lien -->
            <span class="indice" aria-hidden="true">
              <BaseIcon nom="agrandir" />
              <span class="indice-texte"
                ><span>{{ t.agrandir }}</span></span
              >
            </span>
          </a>
        </div>
      </div>
    </div>

    <ProjectViewer
      v-model:index="enGrand"
      :images="images"
      :label="t.visionneuse"
      :fermer-label="t.fermerMenu"
      :precedente-label="t.imagePrecedente"
      :suivante-label="t.imageSuivante"
      :couleur="a.couleur"
    />
  </article>
</template>

<style scoped>
.projet {
  display: grid;
  grid-template-columns: minmax(var(--largeur-colonne-min), var(--largeur-colonne)) 1fr;
  padding-top: var(
    --entete-hauteur
  ); /* la colonne et les images commencent sous la bande du header */
}

/* La colonne de texte reste en place pendant que les images défilent ; elle défile seule si son texte est long */
.colonne {
  position: sticky;
  top: var(--entete-hauteur);
  height: calc(100svh - var(--entete-hauteur));
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--espace-4);
  padding: var(--espace-5) var(--marge) 0; /* en bas, c'est le bloc précédent / suivant qui fait la marge */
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
  position: relative;
  z-index: 21; /* les images passent sur la bande du header, qui ne garde que le logo et le burger, à gauche */
  min-width: 0;
  padding: var(--espace-4) var(--marge) var(--espace-5);
}

.galerie {
  display: grid;
  gap: var(--espace-5);
}

/* Les images d'une ligne ont la même hauteur et remplissent la largeur (flex selon le format, dans le gabarit) */
.ligne {
  display: flex;
  gap: var(--espace-5);
}

.agrandir {
  position: relative;
  display: block;
  min-width: 0;
  cursor: zoom-in;
}

/* Pastille « agrandir » dans le coin de chaque image ; au survol ou au focus, elle s'ouvre sur « voir en grand » */
.indice {
  position: absolute;
  right: var(--espace-3);
  bottom: var(--espace-3);
  display: flex;
  align-items: center;
  padding: var(--espace-2);
  border-radius: 999px;
  background: var(--fond);
  color: var(--noir);
  font-size: var(--taille-legende);
  font-weight: var(--graisse-intertitre);
  line-height: 1;
  column-gap: 0;
  transition: column-gap var(--duree-rapide) var(--ease-sortie);
}

/* Le texte se déroule en animant la piste de grille (0fr → 1fr) : pas de largeur à deviner */
.indice-texte {
  display: grid;
  grid-template-columns: 0fr;
  transition: grid-template-columns var(--duree-rapide) var(--ease-sortie);
}

.indice-texte > span {
  overflow: hidden;
  white-space: nowrap;
}

.agrandir:is(:hover, :focus-visible) .indice {
  column-gap: var(--espace-2);
  transition-duration: var(--duree-standard);
  transition-timing-function: var(--ease-signature);
}

.agrandir:is(:hover, :focus-visible) .indice-texte {
  grid-template-columns: 1fr;
  transition-duration: var(--duree-standard);
  transition-timing-function: var(--ease-signature);
}

/* Collé en bas de la colonne, toujours visible : le texte qui défile passe dessous, caché par l'aplat opaque
   jusqu'au bord bas ; un trait sur toute la largeur de la colonne marque la séparation (retour de la cliente du 08/12) */
.colonne :deep(.pager) {
  position: sticky;
  bottom: 0;
  margin-inline: calc(-1 * var(--marge));
  padding: var(--espace-3) var(--marge);
  border-top: 1.5px solid currentColor;
  background: var(--aplat);
}

/* Fondu au-dessus du trait : le texte s'efface avant de passer dessous, au lieu d'être coupé en deux. Il a la hauteur
   de l'écart entre la fiche et le bloc : en fin de texte, il ne cache rien */
.colonne :deep(.pager)::before {
  content: '';
  position: absolute;
  inset: auto 0 calc(100% + 1.5px); /* au-dessus du trait, pas par-dessus */
  height: var(--espace-4);
  background: linear-gradient(transparent, var(--aplat));
  pointer-events: none;
}

.colonne :deep(.lien) {
  font-size: var(--taille-texte);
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
    z-index: auto;
    padding: var(--espace-2) 0 var(--espace-5);
  }

  /* Mobile : la colonne défile avec la page, le bloc reste sous la fiche */
  .colonne :deep(.pager) {
    position: static;
  }

  .colonne :deep(.pager)::before {
    content: none;
  }

  /* Écran étroit : les images d'une ligne s'empilent, sinon elles seraient trop petites */
  .galerie,
  .ligne {
    display: grid;
    gap: var(--espace-4);
  }
}
</style>
