<script setup lang="ts">
// Navigation entre projets de la page projet (UX §3), en boucle : les deux liens sont toujours présents dès 2 projets.
// Deux cases encadrées côte à côte, flèche et nom du projet visé (croquis de la cliente du 08/12) ; « Projet précédent » /
// « Projet suivant » restent lus par les lecteurs d'écran.
import BaseIcon from '../ui/BaseIcon.vue'

interface Cible {
  href: string
  nom: string
}

defineProps<{
  precedent?: Cible
  suivant?: Cible
  label: string
  precedentLabel: string
  suivantLabel: string
}>()
</script>

<template>
  <nav v-if="precedent || suivant" class="pager" :aria-label="label">
    <a v-if="precedent" class="lien precedent" :href="precedent.href" rel="prev">
      <BaseIcon nom="precedent" />
      <span class="visuellement-masque">{{ precedentLabel }}</span>
      <span class="nom">{{ precedent.nom }}</span>
    </a>
    <a v-if="suivant" class="lien suivant" :href="suivant.href" rel="next">
      <BaseIcon nom="suivant" />
      <span class="visuellement-masque">{{ suivantLabel }}</span>
      <span class="nom">{{ suivant.nom }}</span>
    </a>
  </nav>
</template>

<style scoped>
.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: var(--espace-5) var(--marge);
}

/* Une case par sens, au trait du bouton « Menu » ; les deux cases partagent leur bord du milieu */
.lien {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espace-2);
  min-width: 0;
  min-height: 44px;
  padding: var(--espace-3);
  border: 1.5px solid currentColor;
  font-size: var(--taille-intertitre);
  text-decoration: none;
}

.suivant {
  grid-column: 2;
  margin-left: -1.5px;
  align-items: flex-end;
  text-align: right;
}

.nom {
  max-width: 100%;
  font-weight: var(--graisse-intertitre);
  line-height: var(--interligne-titre);
}

.lien:hover .nom {
  text-decoration: underline;
  text-decoration-thickness: var(--soulignement);
  text-underline-offset: var(--soulignement-decalage);
}
</style>
