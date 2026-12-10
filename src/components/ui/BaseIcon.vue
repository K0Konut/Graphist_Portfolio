<script setup lang="ts">
// Les icônes du site (DA §6) : précédent, suivant, agrandir, et celles de la page Contact. Décoratives : le libellé est porté par le lien.
const props = defineProps<{
  nom: 'precedent' | 'suivant' | 'agrandir' | 'mail' | 'telecharger' | 'externe'
}>()
const traces = {
  precedent: 'M32 6L14 24l18 18',
  suivant: 'M16 6l18 18-18 18',
  agrandir: 'M28 6h14v14M42 6L27 21M20 42H6V28M6 42l15-15', // deux flèches vers les coins
  mail: 'M6 11h36v26H6zM6 11l18 15 18-15', // enveloppe
  telecharger: 'M24 5v26M13 20l11 11 11-11M7 42h34',
  externe: 'M22 9H8v31h31V26M28 6h14v14M42 6L21 27', // lien vers un autre site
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
