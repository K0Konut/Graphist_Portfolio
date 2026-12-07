<script setup lang="ts">
// Header repris de costamask.dev, choisi par la cliente sur les maquettes (docs/06-maquettes/carrousels/commun.css) :
// barre suspendue au bord haut, à la couleur du bandeau, coins du bas arrondis. Sur ordinateur, liens et langues sont visibles ;
// sur mobile, « Menu » ouvre un menu plein écran. <dialog> modal : le navigateur piège le focus, ferme avec Échap
// et rend le focus au bouton.
import { ref, watch } from 'vue'
import SiteLogo from './SiteLogo.vue'

export interface LienMenu {
  href: string
  label: string
  courant?: boolean
}
export interface Langue extends LienMenu {
  code: string
  courante: boolean
}

defineProps<{
  accueilHref: string
  logoLabel: string
  liens: LienMenu[]
  langues: Langue[]
  ouvrirLabel: string
  fermerLabel: string
  menuLabel: string
  languesLabel: string
  evitementLabel: string
}>()

const ouvert = defineModel<boolean>('ouvert', { default: false })
const menu = ref<HTMLDialogElement>()
watch(ouvert, (o) => (o ? menu.value?.showModal() : menu.value?.close()))

// Un lien du menu le referme, même celui de la page en cours (l'adresse ne change pas)
const clicMenu = (e: MouseEvent) => (e.target as Element).closest('a') && (ouvert.value = false)
</script>

<template>
  <a class="evitement" href="#contenu">{{ evitementLabel }}</a>
  <header class="entete">
    <div class="barre">
      <a class="nom" :href="accueilHref"><SiteLogo :label="logoLabel" /></a>
      <nav class="nav" :aria-label="menuLabel">
        <a
          v-for="lien in liens"
          :key="lien.href"
          :href="lien.href"
          :aria-current="lien.courant ? 'page' : undefined"
        >
          <span class="trace">{{ lien.label }}</span>
        </a>
      </nav>
      <ul class="langues" :aria-label="languesLabel">
        <li v-for="langue in langues" :key="langue.code">
          <a
            :href="langue.href"
            :hreflang="langue.code"
            :lang="langue.code"
            :aria-current="langue.courante ? 'page' : undefined"
          >
            <span class="trace">{{ langue.label }}</span>
          </a>
        </li>
      </ul>
      <button
        class="bouton-menu"
        type="button"
        aria-haspopup="dialog"
        :aria-expanded="ouvert"
        aria-controls="menu-principal"
        @click="ouvert = true"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        {{ ouvrirLabel }}
      </button>
    </div>

    <dialog
      id="menu-principal"
      ref="menu"
      class="menu"
      :aria-label="menuLabel"
      @close="ouvert = false"
      @click="clicMenu"
    >
      <div class="haut">
        <a class="nom" :href="accueilHref"><SiteLogo :label="logoLabel" /></a>
        <button class="bouton-menu" type="button" autofocus @click="ouvert = false">
          {{ fermerLabel }}
        </button>
      </div>
      <ul class="liens">
        <li v-for="lien in liens" :key="lien.href">
          <a :href="lien.href" :aria-current="lien.courant ? 'page' : undefined">{{
            lien.label
          }}</a>
        </li>
      </ul>
      <ul class="langues" :aria-label="languesLabel">
        <li v-for="langue in langues" :key="langue.code">
          <a
            :href="langue.href"
            :hreflang="langue.code"
            :lang="langue.code"
            :aria-current="langue.courante ? 'page' : undefined"
          >
            {{ langue.label }}
          </a>
        </li>
      </ul>
    </dialog>
  </header>
</template>

<style scoped>
.evitement {
  position: fixed;
  z-index: 30;
  top: var(--espace-2);
  left: var(--espace-3);
  padding: var(--espace-2) var(--espace-3);
  background: var(--noir);
  color: var(--blanc);
  transform: translateY(-200%);
}

.evitement:focus {
  transform: none;
}

.entete {
  position: fixed;
  z-index: 20;
  top: 0;
  left: 0;
  right: 0;
  padding-inline: var(--gouttiere);
  pointer-events: none; /* seule la barre capte les clics : les bords de la page restent utilisables */
}

.barre {
  pointer-events: auto;
  max-width: var(--entete-largeur);
  min-height: var(--entete-hauteur);
  margin: 0 auto;
  padding: var(--espace-2) var(--gouttiere);
  display: flex;
  align-items: center;
  gap: var(--espace-3);
  border-radius: 0 0 var(--entete-rayon) var(--entete-rayon);
  background: var(--bandeau);
  color: var(--blanc);
}

/* Contour de focus en blanc sur le bandeau */
.entete :focus-visible {
  outline-color: var(--blanc);
}

.nom {
  --hauteur-logo: var(--entete-logo);
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: inherit;
}

.nav {
  display: flex;
  align-items: center;
  gap: var(--espace-4);
  margin-left: auto;
}

.nav a,
.barre .langues a {
  min-width: 44px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  font-weight: 500;
  text-decoration: none;
}

/* Trait sous le lien survolé ou de la page en cours */
.trace {
  position: relative;
}

.trace::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(-1 * var(--espace-1));
  height: var(--soulignement);
  background: var(--blanc);
  transform: scaleX(0);
  transform-origin: 0;
  transition: transform var(--duree-standard) var(--ease-trace);
}

:hover > .trace::after,
[aria-current] > .trace::after {
  transform: scaleX(1);
}

.langues {
  display: flex;
  align-items: center;
  list-style: none;
  padding: 0;
}

/* « / » entre les langues */
.barre .langues li + li::before {
  content: '/';
  color: var(--gris-sur-bandeau);
}

.barre .langues li {
  display: flex;
  align-items: center;
}

.bouton-menu {
  display: none;
  margin-left: auto;
  align-items: center;
  gap: var(--espace-2);
  min-height: 44px;
  padding: 0 var(--espace-3);
  border: 1.5px solid currentColor;
  border-radius: 999px;
  font-size: var(--taille-legende);
  font-weight: var(--graisse-intertitre);
  line-height: 1;
  transition:
    background-color var(--duree-standard) var(--ease-signature),
    color var(--duree-standard) var(--ease-signature);
}

.bouton-menu:hover {
  background: var(--blanc);
  color: var(--bandeau);
}

.bouton-menu svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
}

@media (width <= 767px) {
  .nav,
  .barre .langues {
    display: none;
  }

  .barre .bouton-menu {
    display: inline-flex;
  }
}

/* ---------- Menu plein écran (mobile) ---------- */

.menu {
  pointer-events: auto; /* le header laisse passer les clics, pas le menu */
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  border: 0;
  padding: var(--espace-2) var(--gouttiere) var(--espace-5);
  background: var(--bandeau);
  color: var(--blanc);
}

.menu[open] {
  display: flex;
  flex-direction: column;
  gap: var(--espace-5);
}

.menu::backdrop {
  background: transparent;
}

.menu :focus-visible {
  outline-color: var(--blanc);
}

.haut {
  min-height: var(--entete-hauteur);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: var(--gouttiere);
}

.haut .bouton-menu {
  display: inline-flex;
}

.liens {
  list-style: none;
  padding: 0 var(--gouttiere);
  display: grid;
  gap: var(--espace-1);
}

.liens a {
  display: inline-flex;
  min-height: 44px;
  font-size: var(--taille-lien-menu);
  font-weight: var(--graisse-titre);
  line-height: 1;
  letter-spacing: -0.02em;
  color: inherit;
  text-decoration: none;
}

.liens a[aria-current] {
  text-decoration: underline;
  text-decoration-thickness: 4px;
  text-underline-offset: 0.12em;
}

.menu .langues {
  margin-top: auto;
  padding-inline: var(--gouttiere);
  gap: var(--espace-4);
  font-weight: var(--graisse-intertitre);
}

.menu .langues a {
  display: inline-flex;
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  color: var(--gris-sur-bandeau);
  text-decoration: none;
}

.menu .langues a[aria-current] {
  color: var(--blanc);
  text-decoration: underline;
}

/* Le menu se déroule depuis le header ; en mouvement réduit, il apparaît d'un coup */
@media (prefers-reduced-motion: no-preference) {
  .menu[open] {
    animation: menu-entre var(--duree-lente) var(--ease-signature);
  }
}

@keyframes menu-entre {
  from {
    clip-path: inset(0 0 100% 0 round 0 0 var(--entete-rayon) var(--entete-rayon));
  }
}
</style>
