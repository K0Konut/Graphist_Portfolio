<script setup lang="ts">
// Les icônes du site (DA §6) : précédent, suivant, agrandir. Décoratives : le libellé est porté par le lien.
const props = defineProps<{ nom: 'precedent' | 'suivant' | 'agrandir' }>()
const traces = {
  precedent: 'M32 6L14 24l18 18',
  suivant: 'M16 6l18 18-18 18',
  agrandir: 'M28 6h14v14M42 6L27 21M20 42H6V28M6 42l15-15', // deux flèches vers les coins
}
</script>

<template>
  <svg class="icone" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <path :d="traces[props.nom]" fill="none" stroke="currentColor" stroke-width="7" />
  </svg>
</template>

<style scoped>
.icone {
  width: 1em;
  height: 1em;
  flex: none;
}
</style>
