<script setup lang="ts">
// Visionneuse de la page projet (retour de la cliente du 07/12) : une image de la galerie en grand, entière.
// <dialog> modal comme le menu (AppHeader) : le navigateur piège le focus, ferme avec Échap et rend le focus au lien.
// Flèches gauche / droite et boutons pour passer d'une image à l'autre, en boucle. Un clic à côté de l'image la referme.
import { ref, watch } from 'vue'
import BaseIcon from '../ui/BaseIcon.vue'
import ProjectImage, { type ImageProjet } from './ProjectImage.vue'

const props = defineProps<{
  images: ImageProjet[]
  couleur: string // aplat du projet : tient la place de l'image pendant le chargement ou si elle manque
  label: string
  fermerLabel: string
  precedenteLabel: string
  suivanteLabel: string
}>()

const index = defineModel<number | null>('index', { default: null })
const dialogue = ref<HTMLDialogElement>()
watch(index, (i, avant) => {
  if (i === null) dialogue.value?.close()
  else if (avant === null) dialogue.value?.showModal()
})

// Tout clic hors de l'image et des boutons (fond, marges, compteur) referme la visionneuse
const clic = (e: MouseEvent) => {
  if (!(e.target as Element).closest('.image, button')) index.value = null
}

const aller = (pas: number) => {
  if (index.value === null) return
  const n = props.images.length
  index.value = (index.value + pas + n) % n
}
</script>

<template>
  <dialog
    ref="dialogue"
    class="visionneuse"
    :aria-label="label"
    @close="index = null"
    @click="clic"
    @keydown.left="aller(-1)"
    @keydown.right="aller(1)"
  >
    <button class="fermer" type="button" autofocus @click="index = null">
      {{ fermerLabel }}
    </button>
    <div v-if="index !== null" class="cadre">
      <ProjectImage
        :key="index"
        v-bind="images[index]"
        :couleur="couleur"
        sizes="85vw"
        chargement="eager"
      />
    </div>
    <template v-if="images.length > 1">
      <button class="fleche precedente" type="button" @click="aller(-1)">
        <BaseIcon nom="precedent" />
        <span class="visuellement-masque">{{ precedenteLabel }}</span>
      </button>
      <button class="fleche suivante" type="button" @click="aller(1)">
        <BaseIcon nom="suivant" />
        <span class="visuellement-masque">{{ suivanteLabel }}</span>
      </button>
      <p v-if="index !== null" class="compteur" aria-live="polite">
        {{ index + 1 }} / {{ images.length }}
      </p>
    </template>
  </dialog>
</template>

<style scoped>
/* Fermée : transparente. Elle apparaît en fondu (et l'image grandit à peine), disparaît plus vite (DA §7) */
.visionneuse {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  border: 0;
  padding: var(--espace-4) var(--marge);
  background: var(--fond);
  color: var(--noir);
  opacity: 0;
  transition:
    opacity var(--duree-rapide) var(--ease-sortie),
    overlay var(--duree-rapide) allow-discrete,
    display var(--duree-rapide) allow-discrete;
}

.visionneuse[open] {
  display: grid;
  grid-template:
    'fermer fermer fermer' auto
    'precedente cadre suivante' 1fr
    '. compteur .' auto
    / auto 1fr auto;
  gap: var(--espace-4);
  align-items: center;
  opacity: 1;
  transition-duration: var(--duree-standard);
  transition-timing-function: var(--ease-signature);
}

@starting-style {
  .visionneuse[open] {
    opacity: 0;
  }
}

.visionneuse::backdrop {
  background: transparent;
}

/* L'image est à la taille exacte de son format (unités du conteneur), jamais plus de 85 % de la place : de l'air
   autour, et un clic à côté tombe sur le cadre, pas sur l'image (issue #63) */
.cadre {
  grid-area: cadre;
  display: grid;
  place-items: center;
  height: 100%;
  container-type: size;
  transition: scale var(--duree-standard) var(--ease-signature);
}

.cadre :deep(.image) {
  width: min(85cqw, 85cqh * var(--ratio, 1));
}

@starting-style {
  .visionneuse[open] .cadre {
    scale: 0.97;
  }
}

.fermer {
  grid-area: fermer;
  justify-self: end;
  min-height: 44px;
  padding: 0 var(--espace-3);
  font-weight: var(--graisse-intertitre);
}

.fleche {
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  font-size: var(--taille-intertitre);
}

.precedente {
  grid-area: precedente;
}

.suivante {
  grid-area: suivante;
}

.compteur {
  grid-area: compteur;
  justify-self: center;
  font-size: var(--taille-legende);
}

.fermer:hover {
  text-decoration: underline;
  text-decoration-thickness: var(--soulignement);
  text-underline-offset: var(--soulignement-decalage);
}

/* Écran étroit : l'image prend toute la largeur, les flèches passent en bas autour du compteur */
@media (width <= 700px) {
  .visionneuse[open] {
    grid-template:
      'fermer fermer fermer' auto
      'cadre cadre cadre' 1fr
      'precedente compteur suivante' auto
      / auto 1fr auto;
  }

  .cadre :deep(.image) {
    width: min(100cqw, 100cqh * var(--ratio, 1));
  }
}

/* Mouvement réduit : fondu court seulement, l'image ne grandit pas (DA §7) */
@media (prefers-reduced-motion: reduce) {
  .cadre {
    transition: none;
  }
}
</style>
