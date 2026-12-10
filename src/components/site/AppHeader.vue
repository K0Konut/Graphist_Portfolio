<script setup lang="ts">
// StaggeredMenu de Vue Bits (vue-bits.dev), adapté aux retours de la cliente du 09/12 : logo et burger côte à côte en
// haut à gauche, sur une bande au fond du site ; le burger ouvre un panneau qui glisse de la droite, à la place de
// l'image de l'accueil, derrière deux calques décalés, puis les liens montent un à un. <dialog> modal (le navigateur
// piège le focus, ferme avec Échap et rend le focus au bouton), mentions légales en pied, mouvement réduit.
import { gsap } from 'gsap'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import SiteLogo from './SiteLogo.vue'

export interface LienMenu {
  href: string
  label: string
  courant?: boolean
}

const props = defineProps<{
  accueilHref: string
  logoLabel: string
  liens: LienMenu[] // en grand, numérotés
  pied: LienMenu // en petit, en bas du panneau (mentions légales)
  ouvrirLabel: string
  fermerLabel: string
  menuLabel: string
  evitementLabel: string
  // Fond et texte de la bande (page projet : ceux de la colonne, maquette Cartel) ; sinon le fond du site
  couleurs?: { fond: string; texte: string }
}>()
const teinte = computed(() =>
  props.couleurs
    ? { '--entete-fond': props.couleurs.fond, '--entete-texte': props.couleurs.texte }
    : undefined,
)

const ouvert = defineModel<boolean>('ouvert', { default: false })
const menu = ref<HTMLDialogElement>()
// Vrai du showModal à la fermeture réelle du <dialog> (après l'animation) : le burger du header, sous la croix, s'efface
const affiche = ref(false)
let anim: gsap.core.Timeline | undefined

// Mouvement réduit : le menu apparaît et disparaît d'un coup (DA §7)
const finir = (tl: gsap.core.Timeline) =>
  matchMedia('(prefers-reduced-motion: reduce)').matches && tl.progress(1)

// Burger → croix : les traits du haut et du bas se croisent au milieu, celui du milieu s'efface
const croix = { haut: { y: 7, rotate: 45 }, milieu: { opacity: 0 }, bas: { y: -7, rotate: -45 } }
const burger = { haut: { y: 0, rotate: 0 }, milieu: { opacity: 1 }, bas: { y: 0, rotate: 0 } }

function ouvrir() {
  const d = menu.value
  if (!d) return
  anim?.kill()
  if (!d.open) d.showModal()
  affiche.value = true
  const q = gsap.utils.selector(d)
  const calques = q('.calque')
  const panneau = calques.length * 0.07 + 0.01 // le panneau suit le dernier calque
  const tl = (anim = gsap.timeline())
  calques.forEach((c, i) =>
    tl.fromTo(c, { xPercent: 100 }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07),
  )
  tl.fromTo(
    q('.panneau'),
    { xPercent: 100 },
    { xPercent: 0, duration: 0.65, ease: 'power4.out' },
    panneau,
  )
    .fromTo(
      q('.lien-texte'),
      { yPercent: 140, rotate: 10 },
      { yPercent: 0, rotate: 0, duration: 1, ease: 'power4.out', stagger: 0.1 },
      panneau + 0.1,
    )
    .fromTo(
      q('.numero'),
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.08 },
      panneau + 0.2,
    )
    .fromTo(
      q('.pied'),
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
      panneau + 0.26,
    )
  for (const t of ['haut', 'milieu', 'bas'] as const)
    tl.fromTo(q(`.trait-${t}`), burger[t], { ...croix[t], duration: 0.5, ease: 'power4.out' }, 0)
  finir(tl)
}

function fermer() {
  const d = menu.value
  if (!d?.open) return
  anim?.kill()
  const q = gsap.utils.selector(d)
  // Le <dialog> se ferme une fois tout sorti : le burger du header, identique, reprend sa place
  const tl = (anim = gsap.timeline({ onComplete: () => d.close() }))
  tl.to(
    [...q('.calque'), ...q('.panneau')],
    { xPercent: 100, duration: 0.32, ease: 'power3.in' },
    0,
  )
  for (const t of ['haut', 'milieu', 'bas'] as const)
    tl.fromTo(q(`.trait-${t}`), croix[t], { ...burger[t], duration: 0.32, ease: 'power3.inOut' }, 0)
  finir(tl)
}

watch(ouvert, (o) => (o ? ouvrir() : fermer()))
onBeforeUnmount(() => anim?.kill())

// Un lien referme le menu, même celui de la page en cours (l'adresse ne change pas), comme un clic à côté du panneau
const clic = (e: MouseEvent) => {
  const cible = e.target as Element
  if (cible === menu.value || cible.closest('a')) ouvert.value = false
}
</script>

<template>
  <a class="evitement" href="#contenu">{{ evitementLabel }}</a>
  <header class="entete" :class="{ trait: couleurs }" :style="teinte">
    <a class="cible nom" :href="accueilHref"><SiteLogo :label="logoLabel" /></a>
    <button
      class="cible bouton"
      type="button"
      :aria-label="ouvrirLabel"
      aria-haspopup="dialog"
      :aria-expanded="ouvert"
      aria-controls="menu-principal"
      :class="{ sous: affiche }"
      @click="ouvert = true"
    >
      <span class="burger" aria-hidden="true"
        ><span class="trait-haut" /><span class="trait-milieu" /><span class="trait-bas"
      /></span>
    </button>
  </header>

  <dialog
    id="menu-principal"
    ref="menu"
    class="menu"
    :style="teinte"
    :aria-label="menuLabel"
    @cancel.prevent="ouvert = false"
    @close="((ouvert = false), (affiche = false))"
    @click="clic"
  >
    <div class="calques" aria-hidden="true">
      <div class="calque" />
      <div class="calque" />
    </div>
    <div class="panneau">
      <nav :aria-label="menuLabel">
        <ul class="liens">
          <li v-for="(lien, i) in liens" :key="i">
            <a class="lien" :href="lien.href" :aria-current="lien.courant ? 'page' : undefined">
              <span class="lien-texte">{{ lien.label }}</span>
              <span class="numero" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            </a>
          </li>
        </ul>
      </nav>
      <a class="pied" :href="pied.href" :aria-current="pied.courant ? 'page' : undefined">{{
        pied.label
      }}</a>
    </div>
    <!-- Même rangée que le header, au-dessus du panneau : le burger se change en croix sur place -->
    <div class="entete">
      <a class="cible nom" :href="accueilHref"><SiteLogo :label="logoLabel" /></a>
      <button
        class="cible bouton"
        type="button"
        autofocus
        :aria-label="fermerLabel"
        @click="ouvert = false"
      >
        <span class="burger" aria-hidden="true"
          ><span class="trait-haut" /><span class="trait-milieu" /><span class="trait-bas"
        /></span>
      </button>
    </div>
  </dialog>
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

/* Logo à gauche, burger au bout de la rangée, juste à gauche de l'image de l'accueil (retour de la cliente du 09/12) :
   le burger s'aligne sur le bord droit du surlignage de la liste. La droite reste libre pour l'image, sur toute la
   hauteur : sur ordinateur, la rangée et sa bande s'arrêtent avant l'image (et avant les images de la page projet) */
.entete {
  position: fixed;
  z-index: 20;
  top: 0;
  left: 0;
  right: 0;
  min-height: var(--entete-hauteur);
  padding: var(--espace-2) calc(var(--marge) - var(--espace-3)) var(--espace-2) var(--marge);
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

/* Ordinateur : la rangée a la largeur de la liste de l'accueil ; sur écran étroit, toute la largeur */
@media (width > 800px) {
  .entete {
    right: auto;
    width: var(--largeur-liste);
  }
}

/* Bande au fond du site : le contenu passe dessous, logo et menu restent à part (retour de la cliente du 09/12).
   Elle capte les clics, pour ne pas toucher le contenu caché dessous. La copie dans le menu ouvert reste transparente */
header.entete {
  pointer-events: auto;
  background: var(--entete-fond, var(--fond));
  color: var(--entete-texte, var(--noir));
}

/* Page projet : un trait sépare la bande de la colonne, comme celui au-dessus de précédent / suivant
   (retour de la cliente du 10/12) */
header.trait {
  border-bottom: 1.5px solid currentColor;
}

/* Copie de la rangée dans le menu ouvert : à gauche du panneau, elle passe sur la bande ; sous 800 px, sur le panneau crème */
.menu .entete {
  color: var(--entete-texte, var(--noir));
}

/* Logo et burger sans fond, à la couleur du texte de la bande (noir sur le fond du site) */
.cible {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
}

.cible:focus-visible {
  outline-color: currentColor;
  outline-offset: 2px;
}

.nom {
  --hauteur-logo: var(--entete-logo);
}

.bouton {
  justify-content: center;
}

/* Sous la croix du menu ouvert, à gauche là où le panneau ne couvre pas : il ne doit pas se voir au travers.
   Opacité et non visibility : le navigateur lui rend le focus à la fermeture */
.bouton.sous {
  opacity: 0;
}

/* Trois traits de 3 px, à 7 px d'écart (plus gras, retour de la cliente du 09/12) */
.burger {
  position: relative;
  width: 26px;
  height: 17px;
}

.burger > span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 3px;
  border-radius: 3px;
  background: currentColor;
}

.trait-haut {
  top: 0;
}

.trait-milieu {
  top: 7px;
}

.trait-bas {
  top: 14px;
}

/* ---------- Menu ouvert ---------- */

.menu {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  overflow: hidden;
}

.menu::backdrop {
  background: transparent;
}

/* À la place de l'image de l'accueil : même largeur que sa colonne, sur toute la hauteur */
.calques,
.panneau {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: calc(100% - var(--largeur-liste));
}

.calques {
  pointer-events: none;
}

.calque {
  position: absolute;
  inset: 0;
  background: var(--bandeau);
}

.calque:first-child {
  opacity: 0.45;
}

.panneau {
  display: flex;
  flex-direction: column;
  gap: var(--espace-5);
  padding: var(--espace-6) var(--gouttiere) var(--espace-5);
  overflow-y: auto;
  background: var(--fond);
  color: var(--noir);
}

.liens {
  list-style: none;
  padding: 0;
  display: grid;
  gap: var(--espace-2);
}

/* La ligne cache le texte qui monte */
.liens li {
  overflow: hidden;
  line-height: var(--interligne-serre);
}

.lien {
  position: relative;
  display: inline-block;
  padding-right: 1.6em;
  font-size: var(--taille-lien-menu);
  font-weight: var(--graisse-titre);
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: inherit;
  text-decoration: none;
  transition: color var(--duree-rapide) var(--ease-signature);
}

.lien-texte {
  display: inline-block;
  transform-origin: 50% 100%;
}

/* À l'intérieur : la ligne coupe ce qui dépasse */
.lien:focus-visible {
  outline-offset: calc(-1 * var(--contour-focus));
}

.lien:hover,
.pied:hover {
  color: var(--bandeau);
}

.lien[aria-current] .lien-texte {
  text-decoration: underline;
  text-decoration-thickness: 4px;
  text-underline-offset: 0.12em;
}

.numero {
  position: absolute;
  top: 0.2em;
  right: 0;
  font-size: var(--taille-legende);
  font-weight: var(--graisse-texte);
  letter-spacing: 0;
  color: var(--bandeau);
}

.pied {
  margin-top: auto;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: var(--taille-intertitre);
  font-weight: var(--graisse-intertitre);
  color: inherit;
  text-decoration: none;
}

.pied[aria-current] {
  text-decoration: underline;
}

/* Écran étroit : l'accueil empile l'image et la liste, le panneau prend toute la largeur */
@media (width <= 800px) {
  .calques,
  .panneau {
    width: 100%;
  }

  .menu .entete {
    color: var(--noir);
  }
}
</style>
