<script setup lang="ts">
// Mise en page de toutes les pages : le header + le contenu. Le menu se referme quand la page change.
import { ref, watch } from 'vue'
import type { Textes } from '../../content/textes'
import AppHeader, { type LienMenu } from './AppHeader.vue'

const props = defineProps<{
  t: Textes
  page: string // identifiant de la page affichée : le menu se ferme quand il change
  accueilHref: string
  liens: LienMenu[]
  pied: LienMenu
  couleurs?: { fond: string; texte: string } // bande du header (page projet : couleurs de la colonne)
}>()

const menuOuvert = ref(false)
watch(
  () => props.page,
  () => (menuOuvert.value = false),
)
</script>

<template>
  <AppHeader
    v-model:ouvert="menuOuvert"
    :accueil-href="accueilHref"
    :logo-label="t.logo"
    :liens="liens"
    :pied="pied"
    :couleurs="couleurs"
    :ouvrir-label="t.ouvrirMenu"
    :fermer-label="t.fermerMenu"
    :menu-label="t.menu"
    :evitement-label="t.evitement"
  />
  <main id="contenu">
    <slot />
  </main>
</template>
