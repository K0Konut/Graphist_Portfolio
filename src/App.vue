<script setup lang="ts">
// Racine du site : la mise en page commune autour de la page de la route, et les balises <head> (useSeo).
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteLayout from './components/site/SiteLayout.vue'
import { contact, projets } from './content/contenu'
import { useSeo } from './composables/useSeo'
import { textes } from './content/textes'
import { chemin, LANGUE_PAR_DEFAUT } from './router/pages'
import { aplat } from './utils/aplat'

const route = useRoute()
const langue = computed(() => route.meta.langue ?? LANGUE_PAR_DEFAUT)
const t = computed(() => textes[langue.value])
useSeo()

// Page projet : la bande du header prend les couleurs de la colonne (maquette Cartel), dès le pré-rendu.
// Contact : celles du site, pour le trait sous la bande (croquis de la cliente du 10/12)
const couleurs = computed(() => {
  if (route.meta.page === 'contact') return { fond: 'var(--fond)', texte: 'var(--noir)' }
  if (route.meta.page !== 'projet') return undefined
  const p = projets(langue.value).find((p) => p.slug === route.params.slug)
  if (!p) return undefined
  const a = aplat(p.couleur)
  return { fond: a.couleur, texte: a.texte }
})
</script>

<template>
  <SiteLayout
    :t="t"
    :page="route.path"
    :couleurs="couleurs"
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
      // Contact : seulement une fois publiée dans Dashility, pour ne pas mener à la page introuvable
      ...(contact(langue)
        ? [
            {
              href: chemin('contact', langue),
              label: t.pageContact,
              courant: route.meta.page === 'contact',
            },
          ]
        : []),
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
