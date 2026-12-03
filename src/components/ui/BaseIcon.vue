<script setup lang="ts">
// Les icônes du site (DA §6) : précédent, suivant. Décoratives : le libellé est porté par le lien.
defineProps<{ nom: 'precedent' | 'suivant' }>()
</script>

<template>
  <svg class="icone" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <path
      :d="nom === 'precedent' ? 'M32 6L14 24l18 18' : 'M16 6l18 18-18 18'"
      fill="none"
      stroke="currentColor"
      stroke-width="7"
    />
  </svg>
</template>

<style scoped>
.icone {
  width: 1em;
  height: 1em;
  flex: none;
}
</style>
