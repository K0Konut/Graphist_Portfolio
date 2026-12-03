<script setup lang="ts">
// Accueil (UX §3) : l'index des projets et leur couverture, en plein écran sous le header, rien d'autre.
import ProjectIndex, { type ProjetIndex } from '../components/projets/ProjectIndex.vue'
import { dernierProjet as actif } from '../composables/useDernierProjet'
import type { Textes } from '../content/textes'

defineProps<{ t: Textes; projets: ProjetIndex[]; aProposHref: string }>()
</script>

<template>
  <h1 class="visuellement-masque">{{ t.titreAccueil }}</h1>
  <div v-if="projets.length" class="accueil">
    <ProjectIndex v-model:actif="actif" :projets="projets" :label="t.projets" />
  </div>
  <p v-else class="vide">
    {{ t.aucunProjet }} <a :href="aProposHref">{{ t.aPropos }}</a>
  </p>
</template>

<style scoped>
.accueil {
  height: 100svh;
  min-height: 420px;
}

.vide {
  padding: var(--espace-6) var(--marge);
  font-size: var(--taille-intertitre);
}
</style>
