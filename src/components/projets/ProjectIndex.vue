<script setup lang="ts">
// Accueil « Index et image » (maquette docs/06-maquettes/carrousels/index-image.html, choisie par la cliente) :
// la liste des projets à gauche, la couverture du projet survolé ou focalisé à droite.
// Sans JavaScript, c'est une simple liste de liens ; la couverture du projet actif reste affichée.
import { onMounted, ref } from 'vue'
import ProjectImage, { type ImageProjet } from './ProjectImage.vue'

export interface ProjetIndex {
  href: string
  nom: string
  discipline: string
  image: ImageProjet
}

defineProps<{ projets: ProjetIndex[]; label: string }>()

const actif = defineModel<number>('actif', { default: 0 })
const liste = ref<HTMLUListElement>()

const liens = () => [...(liste.value?.querySelectorAll('a') ?? [])]

function clavier(e: KeyboardEvent) {
  const pas = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
  if (!pas) return
  e.preventDefault()
  const l = liens()
  // Depuis le lien focalisé : la souris a pu activer un autre projet entre-temps
  const i = l.indexOf(e.target as HTMLAnchorElement)
  l[Math.min(Math.max((i < 0 ? actif.value : i) + pas, 0), l.length - 1)]?.focus()
}

// Au doigt, pas de survol : le projet montré est celui qui passe en haut de la liste.
// Calculé au défilement seulement : au chargement, le dernier projet vu reste actif.
let tactile = false
onMounted(() => {
  tactile = matchMedia('(hover: none)').matches
  // Retour à l'accueil : le dernier projet vu en haut de la liste (seule la liste défile, jamais la page)
  const lien = liens()[actif.value]
  if (lien && liste.value)
    liste.value.scrollTop = lien.offsetTop - parseFloat(getComputedStyle(liste.value).paddingTop)
})

function defiler() {
  if (!tactile || !liste.value) return
  const ligne =
    liste.value.getBoundingClientRect().top + parseFloat(getComputedStyle(liste.value).paddingTop)
  const i = liens().findIndex((a) => a.getBoundingClientRect().bottom > ligne)
  if (i >= 0) actif.value = i
}
</script>

<template>
  <div class="index">
    <ul ref="liste" class="liste" :aria-label="label" @keydown="clavier" @scroll.passive="defiler">
      <li v-for="(projet, i) in projets" :key="projet.href">
        <a
          class="projet"
          :class="{ actif: i === actif }"
          :href="projet.href"
          @pointerenter="actif = i"
          @focus="actif = i"
        >
          <b>{{ projet.nom }}</b>
          <small>{{ projet.discipline }}</small>
        </a>
      </li>
    </ul>
    <div class="cadre" aria-hidden="true">
      <div
        v-for="(projet, i) in projets"
        :key="projet.href"
        class="couverture"
        :class="{ actif: i === actif }"
      >
        <!-- Couleur transparente : l'image est entière (contain), l'aplat ferait des bandes autour -->
        <ProjectImage
          v-bind="projet.image"
          alt=""
          couleur="transparent"
          remplir
          :chargement="i === actif ? 'eager' : 'lazy'"
          sizes="(width <= 800px) 100vw, 60vw"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.index {
  display: grid;
  /* Liste juste assez large pour les noms et les disciplines : l'image prend le reste (retour de la cliente du 09/12) */
  grid-template-columns: var(--largeur-liste) 1fr;
  height: 100%;
}

.liste {
  position: relative; /* repère des offsetTop des liens */
  list-style: none;
  margin: 0;
  overflow-y: auto;
  padding: var(--degagement) var(--marge) var(--espace-5);
  scrollbar-width: none; /* pas de barre de défilement (retour de la cliente du 09/12) : molette, doigt et flèches suffisent */
}

.projet {
  display: grid;
  /* Colonne des noms de largeur fixe : les disciplines ne bougent pas quand la fenêtre s'élargit (retour de la cliente) */
  grid-template-columns: minmax(0, 18rem) minmax(7rem, 1fr);
  align-items: baseline;
  gap: var(--espace-3);
  padding: var(--espace-2) var(--espace-3);
  margin-inline: calc(-1 * var(--espace-3));
  color: var(--noir);
  text-decoration: none;
  /* Une seule couleur pour tous les projets, celle du bandeau (retour de la cliente du 07/12) */
  background: linear-gradient(var(--bandeau), var(--bandeau)) no-repeat left / 0% 100%;
  transition:
    background-size var(--duree-rapide) var(--ease-sortie),
    color var(--duree-rapide) var(--ease-sortie);
}

.projet.actif {
  background-size: 100% 100%;
  color: var(--blanc);
  transition:
    background-size var(--duree-standard) var(--ease-signature),
    color var(--duree-standard) var(--ease-signature);
}

.projet b {
  font-size: clamp(1.125rem, 1.7vw, 1.375rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.projet small {
  font-size: var(--taille-legende);
  opacity: 0.7;
}

.cadre {
  position: relative;
  z-index: 21; /* au-dessus de la bande du header : logo et burger sont à gauche, au-dessus de la liste */
  overflow: hidden;
}

/* La couverture entière, sans recadrage, sur toute la hauteur de l'écran (retour de la cliente du 09/12) */
.couverture {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity var(--duree-standard) var(--ease-signature);
}

.couverture.actif {
  opacity: 1;
}

.couverture :deep(img) {
  object-fit: contain;
}

/* Mouvement réduit : le surlignage apparaît d'un coup au lieu de balayer la ligne (DA §7) */
@media (prefers-reduced-motion: reduce) {
  .projet,
  .projet.actif {
    transition-property: color;
  }
}

@media (width <= 800px) {
  .index {
    grid-template-columns: 1fr;
    grid-template-rows: 62svh 1fr;
  }

  .cadre {
    order: -1;
    z-index: auto; /* la bande du header passe au-dessus de toute la largeur */
  }

  .couverture {
    inset: var(--entete-hauteur) var(--espace-3) 0;
  }

  .liste {
    padding-top: var(--espace-3);
    padding-bottom: 40svh;
  }

  .projet small {
    display: none;
  }
}
</style>
