<script setup lang="ts">
// Racine du site : la mise en page commune autour de la page de la route, et les balises <head> (useSeo).
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteLayout from './components/site/SiteLayout.vue'
import { useSeo } from './composables/useSeo'
import { textes } from './content/textes'
import { chemin, LANGUE_PAR_DEFAUT } from './router/pages'

const route = useRoute()
const langue = computed(() => route.meta.langue ?? LANGUE_PAR_DEFAUT)
const t = computed(() => textes[langue.value])
useSeo()
</script>

<template>
  <SiteLayout
    :t="t"
    :page="route.path"
    :accueil-href="chemin('accueil', langue)"
    :liens="[
      {
        href: chemin('accueil', langue),
        label: t.projets,
        courant: route.meta.page === 'accueil' || route.meta.page === 'projet',
      },
      {
        href: chemin('aPropos', langue),
        label: t.aPropos,
        courant: route.meta.page === 'aPropos',
      },
    ]"
    :pied="{
      href: chemin('mentions', langue),
      label: t.mentions,
      courant: route.meta.page === 'mentions',
    }"
  >
    <!-- Clé par adresse : une page projet se recrée d'un projet à l'autre -->
    <RouterView :key="route.path" />
  </SiteLayout>
</template>
