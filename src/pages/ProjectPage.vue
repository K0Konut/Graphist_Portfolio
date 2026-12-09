<script setup lang="ts">
// Page projet « Cartel » (maquette A, docs/06-maquettes/page-projet/, choisie par la cliente le 09/12) : à gauche, une
// colonne à l'aplat du projet qui reste en place ; le nom, la discipline, puis client / année / livrables entre deux
// traits, comme le cartel à côté d'une œuvre ; ensuite l'accroche et la présentation. À droite, les images entières, en
// lignes de 1 à 3 composées dans Dashility. Précédent / suivant restent collés en bas de la colonne, sous un trait. Sur
// mobile : le cartel, puis les images, puis le texte, puis précédent / suivant.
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
// Une image grandit selon son format : celles d'une même ligne ont la même hauteur. Seule sur sa ligne, elle prend toute
// la largeur : avec son format pour seul facteur, une image en portrait (moins de 1) n'en prenait qu'une partie
const flex = (i: ImageProjet, seule: boolean) =>
  `${seule || !i.largeur || !i.hauteur ? 1 : i.largeur / i.hauteur} 1 0`
</script>

<template>
  <article class="projet" :style="{ '--aplat': a.couleur, '--aplat-texte': a.texte }">
    <!-- Région focalisable : quand son texte dépasse, la colonne défile seule, aussi au clavier -->
    <div class="colonne" role="region" aria-labelledby="titre-projet" tabindex="0">
      <div class="cartel">
        <h1 id="titre-projet" class="titre">{{ projet.nom }}</h1>
        <p class="discipline">{{ projet.discipline }}</p>
        <dl class="fiche">
          <div>
            <dt>{{ t.client }}</dt>
            <dd>{{ projet.client }}</dd>
          </div>
          <div v-if="projet.annee">
            <dt>{{ t.annee }}</dt>
            <dd>{{ projet.annee }}</dd>
          </div>
          <div v-if="projet.livrables.length">
            <dt>{{ t.livrables }}</dt>
            <dd>{{ projet.livrables.join(', ') }}</dd>
          </div>
        </dl>
      </div>
      <div class="corps">
        <p v-if="projet.accroche" class="accroche">{{ projet.accroche }}</p>
        <!-- texte riche de Dashility : HTML de tiptap, balises limitées, texte échappé (architecture §4) -->
        <!-- eslint-disable vue/no-v-html -->
        <div
          v-if="projet.presentation"
          class="texte-riche presentation"
          v-html="projet.presentation"
        />
        <!-- eslint-enable vue/no-v-html -->
      </div>
      <!-- Collé en bas de la colonne, le texte passe dessous sans se voir (retours de la cliente du 07/12 et du 08/12) -->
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
          <!-- clé par position : la même image peut revenir deux fois, la ligne ne change pas -->
          <a
            v-for="(image, j) in ligne"
            :key="j"
            class="agrandir"
            :href="image.src"
            :style="{ flex: flex(image, ligne.length === 1) }"
            @click.prevent="enGrand = images.indexOf(image)"
          >
            <!-- Fond neutre pendant le chargement : l'aplat du projet faisait de grands rectangles de couleur au défilement -->
            <ProjectImage
              v-bind="image"
              couleur="var(--attente)"
              :sizes="`(width <= 700px) 100vw, ${Math.ceil(64 / ligne.length)}vw`"
              :chargement="i === 0 ? 'eager' : 'lazy'"
            />
            <span class="visuellement-masque">{{ t.agrandir }}</span>
            <!-- Indice que l'image s'ouvre en grand, sur l'image survolée ou focalisée seulement ; le libellé ci-dessus nomme le lien -->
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
  /* Même largeur que la liste de l'accueil : le logo et le burger restent au même endroit d'une page à l'autre */
  grid-template-columns: var(--largeur-liste) minmax(0, 1fr);
  align-items: start;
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
  scrollbar-width: none; /* pas de barre (retour de la cliente) : la colonne défile à la molette, au doigt et au clavier */
  display: flex;
  flex-direction: column;
  gap: var(--espace-4);
  /* Même départ que la première image ; en bas, c'est le bloc précédent / suivant qui fait la marge */
  padding: var(--espace-4) var(--marge) 0;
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

.discipline {
  margin-top: var(--espace-2);
  font-weight: var(--graisse-intertitre);
}

/* Le cartel : client, année, livrables entre deux traits, sous le titre */
.fiche {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: var(--espace-2) var(--espace-4);
  margin-top: var(--espace-4);
  padding-block: var(--espace-3);
  border-block: 1.5px solid currentColor;
  font-size: var(--taille-legende);
  line-height: var(--interligne-legende);
}

.fiche div {
  display: contents;
}

.fiche dd {
  font-weight: var(--graisse-intertitre);
}

.corps {
  display: flex;
  flex-direction: column;
  gap: var(--espace-4);
  padding-bottom: var(--espace-4);
}

.images {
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

/* Pastille « agrandir » dans le coin de l'image survolée ou focalisée seulement (une par image faisait du bruit) ;
   elle s'ouvre alors sur « voir en grand » */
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
  opacity: 0;
  transition:
    column-gap var(--duree-rapide) var(--ease-sortie),
    opacity var(--duree-rapide) var(--ease-sortie);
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
  opacity: 1;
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
  margin: auto calc(-1 * var(--marge)) 0; /* en bas de la colonne, même quand le texte est court */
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

/* Même seuil que le header : en dessous, il prend toute la largeur */
@media (width <= 800px) {
  /* Mobile : le cartel, puis les images, puis le texte, puis précédent / suivant (retour de la cliente : voir le
     travail plus tôt). La colonne s'efface pour que ses blocs se rangent dans la page */
  .projet {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .colonne {
    display: contents;
  }

  .cartel,
  .corps,
  .colonne :deep(.pager) {
    padding-inline: var(--marge);
    background: var(--aplat);
    color: var(--aplat-texte);
  }

  .cartel {
    order: 1;
    padding-top: var(--espace-4);
    padding-bottom: var(--espace-4);
  }

  .images {
    order: 2;
    padding: var(--espace-2) 0;
  }

  .corps {
    order: 3;
    padding-top: var(--espace-4);
  }

  .colonne :deep(.pager) {
    order: 4;
    position: static;
    margin: 0;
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
