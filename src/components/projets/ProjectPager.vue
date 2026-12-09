<script setup lang="ts">
// Navigation entre projets de la page projet (UX §3), en boucle : les deux liens sont toujours présents dès 2 projets.
// Deux liens texte légers (maquette Cartel, 09/12) : « Projet précédent » / « Projet suivant » en petit, puis le nom du
// projet visé, avec sa flèche ; les cases encadrées du 08/12 attiraient plus l'œil que le cartel.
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
      <span class="texte">
        <span class="sens">{{ precedentLabel }}</span>
        <span class="nom">{{ precedent.nom }}</span>
      </span>
    </a>
    <a v-if="suivant" class="lien suivant" :href="suivant.href" rel="next">
      <span class="texte">
        <span class="sens">{{ suivantLabel }}</span>
        <span class="nom">{{ suivant.nom }}</span>
      </span>
      <BaseIcon nom="suivant" />
    </a>
  </nav>
</template>

<style scoped>
.pager {
  display: flex;
  justify-content: space-between;
  gap: var(--espace-4);
  padding: var(--espace-3) var(--marge);
}

.lien {
  display: flex;
  align-items: center;
  gap: var(--espace-2);
  min-width: 0;
  min-height: 44px;
  font-size: var(--taille-texte);
  text-decoration: none;
}

.suivant {
  margin-left: auto;
  text-align: right;
}

.texte {
  display: grid;
  min-width: 0;
}

.sens {
  font-size: var(--taille-legende);
}

.nom {
  font-weight: var(--graisse-intertitre);
  line-height: var(--interligne-titre);
}

.lien:hover .nom {
  text-decoration: underline;
  text-decoration-thickness: var(--soulignement);
  text-underline-offset: var(--soulignement-decalage);
}
</style>
