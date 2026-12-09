<script setup lang="ts">
// StaggeredMenu de Vue Bits (vue-bits.dev), choix de la cliente du 09/12 : logo et bouton « Menu » posés sur la page ;
// le bouton ouvre, sur tous les écrans, un panneau qui glisse de la droite derrière deux calques décalés, puis les
// liens montent un à un. Adapté : <dialog> modal (le navigateur piège le focus, ferme avec Échap et rend le focus
// au bouton), langues en pied de panneau, couleurs du site, mouvement réduit.
import { gsap } from 'gsap'
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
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

const props = defineProps<{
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
// Textes qui défilent dans le bouton du menu ouvert : deux allers-retours, comme Vue Bits
const lignes = ref<string[]>([])
let anim: gsap.core.Timeline | undefined

// Mouvement réduit : le menu apparaît et disparaît d'un coup (DA §7)
const finir = (tl: gsap.core.Timeline) =>
  matchMedia('(prefers-reduced-motion: reduce)').matches && tl.progress(1)

async function ouvrir() {
  const d = menu.value
  if (!d) return
  lignes.value = [props.ouvrirLabel, props.fermerLabel, props.ouvrirLabel, props.fermerLabel]
  if (!d.open) d.showModal()
  await nextTick()
  anim?.kill() // après l'attente : une ouverture et une fermeture rapprochées ne se chevauchent pas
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
      q('.pied > *'),
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.08 },
      panneau + 0.26,
    )
    .fromTo(q('.croix-h'), { rotate: 0 }, { rotate: 45, duration: 0.5, ease: 'power4.out' }, 0)
    .fromTo(q('.croix-v'), { rotate: 90 }, { rotate: -45, duration: 0.5, ease: 'power4.out' }, 0)
    .fromTo(q('.texte'), { yPercent: 0 }, { yPercent: -75, duration: 0.78, ease: 'power4.out' }, 0)
  finir(tl)
}

async function fermer() {
  const d = menu.value
  if (!d?.open) return
  lignes.value = [props.fermerLabel, props.ouvrirLabel, props.fermerLabel, props.ouvrirLabel]
  await nextTick()
  anim?.kill()
  const q = gsap.utils.selector(d)
  // Le <dialog> se ferme une fois tout sorti : le bouton du header, identique, reprend sa place
  const tl = (anim = gsap.timeline({ onComplete: () => d.close() }))
  tl.to(
    [...q('.calque'), ...q('.panneau')],
    { xPercent: 100, duration: 0.32, ease: 'power3.in' },
    0,
  )
    .fromTo(q('.croix-h'), { rotate: 45 }, { rotate: 0, duration: 0.32, ease: 'power3.inOut' }, 0)
    .fromTo(q('.croix-v'), { rotate: -45 }, { rotate: 90, duration: 0.32, ease: 'power3.inOut' }, 0)
    .fromTo(
      q('.texte'),
      { yPercent: 0 },
      { yPercent: -75, duration: 0.32, ease: 'power3.inOut' },
      0,
    )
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
  <header class="entete">
    <a class="cible nom" :href="accueilHref"><SiteLogo :label="logoLabel" /></a>
    <button
      class="cible bouton"
      type="button"
      :aria-label="ouvrirLabel"
      aria-haspopup="dialog"
      :aria-expanded="ouvert"
      aria-controls="menu-principal"
      @click="ouvert = true"
    >
      <!-- Les deux textes empilés : le bouton a la même largeur que celui du menu ouvert -->
      <span class="defile" aria-hidden="true">
        <span class="texte"
          ><span>{{ ouvrirLabel }}</span
          ><span>{{ fermerLabel }}</span></span
        >
      </span>
      <span class="croix" aria-hidden="true"><span class="croix-h" /><span class="croix-v" /></span>
    </button>
  </header>

  <dialog
    id="menu-principal"
    ref="menu"
    class="menu"
    :aria-label="menuLabel"
    @cancel.prevent="ouvert = false"
    @close="ouvert = false"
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
      <div class="pied">
        <p id="titre-langues">{{ languesLabel }}</p>
        <ul class="langues" aria-labelledby="titre-langues">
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
      </div>
    </div>
    <!-- Même rangée que le header, au-dessus du panneau : le bouton se change en « Fermer × » sur place -->
    <div class="entete">
      <a class="cible nom" :href="accueilHref"><SiteLogo :label="logoLabel" /></a>
      <button
        class="cible bouton"
        type="button"
        autofocus
        :aria-label="fermerLabel"
        @click="ouvert = false"
      >
        <span class="defile" aria-hidden="true">
          <span class="texte"
            ><span v-for="(ligne, i) in lignes" :key="i">{{ ligne }}</span></span
          >
        </span>
        <span class="croix" aria-hidden="true"
          ><span class="croix-h" /><span class="croix-v"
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

/* Rangée posée sur la page, sans barre : seules les cibles captent les clics */
.entete {
  position: fixed;
  z-index: 20;
  top: 0;
  left: 0;
  right: 0;
  min-height: var(--entete-hauteur);
  padding: var(--espace-2) var(--gouttiere);
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;
}

/* Bande au fond du site : le contenu passe dessous, logo et menu restent à part (retour de la cliente du 09/12).
   Elle capte les clics, pour ne pas toucher le contenu caché dessous. La copie dans le menu ouvert reste transparente */
header.entete {
  pointer-events: auto;
  background: var(--fond);
}

/* Logo et bouton en noir, posés sur la page sans fond, comme la démo de Vue Bits (retour de la cliente du 09/12) */
.cible {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: var(--espace-2);
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--noir);
}

.cible:focus-visible {
  outline-color: var(--noir);
  outline-offset: 2px;
}

.nom {
  --hauteur-logo: var(--entete-logo);
}

.bouton {
  font-size: var(--taille-legende);
  font-weight: var(--graisse-intertitre);
  line-height: 1;
}

/* Fenêtre d'une ligne sur la pile de textes, que l'animation fait défiler */
.defile {
  height: 1em;
  overflow: hidden;
  white-space: nowrap;
}

.texte {
  display: flex;
  flex-direction: column;
}

.texte > span {
  height: 1em;
}

/* « + » qui tourne en « × » */
.croix {
  position: relative;
  width: 12px;
  height: 12px;
  flex: none;
}

.croix > span {
  position: absolute;
  left: 0;
  top: calc(50% - 1px);
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
}

.croix-v {
  transform: rotate(90deg);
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

.calques,
.panneau {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: clamp(320px, 42vw, 560px);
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
  padding: calc(var(--degagement) + var(--espace-4)) var(--gouttiere) var(--espace-5);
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

.lien:focus-visible {
  outline-offset: calc(
    -1 * var(--contour-focus)
  ); /* à l'intérieur : la ligne coupe ce qui dépasse */
}

.lien:hover {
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
  display: grid;
  gap: var(--espace-2);
}

.pied p {
  font-size: var(--taille-legende);
  font-weight: var(--graisse-intertitre);
  color: var(--bandeau);
}

.langues {
  list-style: none;
  padding: 0;
  display: flex;
  gap: var(--espace-4);
}

.langues a {
  display: inline-flex;
  align-items: center;
  min-width: 44px;
  min-height: 44px;
  font-size: var(--taille-intertitre);
  font-weight: var(--graisse-intertitre);
  color: var(--gris);
  text-decoration: none;
}

.langues a:hover,
.langues a[aria-current] {
  color: var(--noir);
}

.langues a[aria-current] {
  text-decoration: underline;
}

/* Tablette et mobile : le panneau prend toute la largeur, comme Vue Bits */
@media (width <= 1024px) {
  .calques,
  .panneau {
    width: 100%;
  }
}
</style>
