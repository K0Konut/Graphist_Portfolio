<script setup lang="ts">
// Contact (croquis de la cliente du 10/12) : le rythme de l'accueil sur deux colonnes. À gauche, sous le logo et entre
// deux traits, le mail, le CV, LinkedIn et le portfolio ; à droite, sur la couleur du bandeau, le nom, le titre et un
// texte. Sous 800 px, les deux blocs s'empilent.
import BaseIcon from '../components/ui/BaseIcon.vue'
import type { Textes } from '../content/textes'

defineProps<{
  t: Textes
  prenom: string
  nom: string
  titre: string
  texte: string // HTML du texte riche de Dashility
  email: string
  linkedin?: string | null
  portfolio?: string | null
  cv?: { href: string; poids: string }
}>()
</script>

<template>
  <div class="contact">
    <ul class="liens">
      <li>
        <a :href="`mailto:${email}`"><BaseIcon nom="mail" />{{ email }}</a>
      </li>
      <li v-if="cv">
        <!-- data-dashility-cv : compté comme téléchargement par la mesure d'audience -->
        <a class="bouton" :href="cv.href" download data-dashility-cv>
          <BaseIcon nom="telecharger" />{{ t.cv }} <span class="poids">(PDF, {{ cv.poids }})</span>
        </a>
      </li>
      <li v-if="linkedin">
        <a :href="linkedin"><BaseIcon nom="externe" />{{ t.linkedin }}</a>
      </li>
      <li v-if="portfolio">
        <a :href="portfolio"><BaseIcon nom="externe" />{{ t.portfolio }}</a>
      </li>
    </ul>

    <article class="presentation">
      <h1 class="nom">
        {{ prenom }}<br /><span class="famille">{{ nom }}</span>
      </h1>
      <p class="titre">{{ titre }}</p>
      <!-- eslint-disable-next-line vue/no-v-html -- texte riche de Dashility : HTML de tiptap, balises limitées, texte échappé (architecture §4) -->
      <div class="texte-riche" v-html="texte" />
    </article>
  </div>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: var(--largeur-liste) 1fr;
  align-items: start;
  min-height: 100svh;
}

/* Sous la bande du header (et son trait), fermée par un trait de la largeur de la colonne */
.liens {
  list-style: none;
  margin: 0;
  margin-top: var(--entete-hauteur);
  padding: var(--espace-5) var(--marge);
  display: grid;
  gap: var(--espace-3);
  border-bottom: 1.5px solid var(--noir);
  font-size: var(--taille-texte);
  font-weight: var(--graisse-intertitre);
}

.liens a {
  display: inline-flex;
  align-items: center;
  gap: var(--espace-2);
  min-height: 44px;
  color: var(--noir);
  text-decoration: none;
  overflow-wrap: anywhere;
}

.liens a:hover {
  text-decoration: underline;
}

.liens .icone {
  font-size: 1.25em;
}

.bouton {
  padding: 0 var(--espace-3);
  border: 1.5px solid var(--noir);
  border-radius: 999px;
}

.poids {
  font-weight: var(--graisse-texte);
  color: var(--gris);
}

/* Toute la hauteur, à la couleur du bandeau ; texte noir (15,5:1, le blanc n'y aurait que 1,4:1) */
.presentation {
  align-self: stretch;
  padding: var(--degagement) var(--marge) var(--espace-6);
  background: var(--bandeau);
  color: var(--noir);
}

.nom {
  font-size: var(--taille-titre-projet);
  font-weight: var(--graisse-titre);
  line-height: var(--interligne-serre);
  letter-spacing: -0.02em;
}

.famille {
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.titre {
  margin-top: var(--espace-4);
  font-size: var(--taille-intertitre);
  font-weight: var(--graisse-intertitre);
  line-height: var(--interligne-titre);
}

.texte-riche {
  margin-top: var(--espace-5);
  max-width: var(--mesure);
}

@media (width <= 800px) {
  .contact {
    grid-template-columns: 1fr;
  }

  .presentation {
    padding-top: var(--espace-6);
  }
}
</style>
