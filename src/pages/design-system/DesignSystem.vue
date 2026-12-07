<script setup lang="ts">
// Vitrine du design system (docs/05-design-system.md) : chaque composant et ses états, avec les vraies données de la cliente.
import { ref } from 'vue'
import AppHeader from '../../components/site/AppHeader.vue'
import ProjectImage from '../../components/projets/ProjectImage.vue'
import ProjectIndex from '../../components/projets/ProjectIndex.vue'
import ProjectPager from '../../components/projets/ProjectPager.vue'
import ProjectViewer from '../../components/projets/ProjectViewer.vue'
import BaseIcon from '../../components/ui/BaseIcon.vue'
import { aplat } from '../../utils/aplat'
import imageDemo from './image-demo.svg'
import { projets } from './projets'

const menuOuvert = ref(false)
const actif = ref(0)
const aplats = projets.map((p) => ({ ...p, ...aplat(p.couleur) }))
const image = {
  src: imageDemo,
  alt: 'Image de démonstration à rayures',
  largeur: 1200,
  hauteur: 1500,
}
// La visionneuse : deux images, puis une introuvable (l'aplat du projet tient sa place)
const galerie = [
  image,
  { ...image, alt: 'Image de démonstration à rayures, deuxième' },
  { src: '/introuvable.jpg', alt: 'Image introuvable', largeur: 1200, hauteur: 1500 },
]
const enGrand = ref<number | null>(null)
const index = projets.map((p, i) => ({ ...p, href: `#projet-${i + 1}`, image }))
const icones = ['precedent', 'suivant'] as const
const durees = [
  ['Rapide', '--duree-rapide', '150 ms'],
  ['Standard', '--duree-standard', '250 ms'],
  ['Lente', '--duree-lente', '500 ms'],
]
</script>

<template>
  <AppHeader
    v-model:ouvert="menuOuvert"
    accueil-href="#"
    logo-label="Mandolina, retour à l'accueil"
    :liens="[
      { href: '#', label: 'Projets', courant: true },
      { href: '#', label: 'À propos' },
      { href: '#', label: 'Mentions légales' },
    ]"
    :langues="[
      { href: '#', label: 'FR', code: 'fr', courante: true },
      { href: '#', label: 'EN', code: 'en', courante: false },
    ]"
    ouvrir-label="Menu"
    fermer-label="Fermer"
    evitement-label="Aller au contenu"
    menu-label="Menu principal"
    langues-label="Langue"
  />

  <main class="vitrine">
    <div>
      <h1 class="titre-vitrine">Design system</h1>
      <p class="note">
        Header ci-dessus : logotype, liens et langues ; en fenêtre étroite, « Menu » ouvre le menu
        plein écran.
      </p>
    </div>

    <section>
      <h2>Index des projets</h2>
      <p class="note">
        L'accueil : survol, Tab ou flèches haut/bas ; le projet se surligne à la couleur du bandeau
        et sa couverture s'affiche. Au doigt, le projet montré est celui qui passe en haut de la
        liste. Projet
        {{ actif + 1 }} sur {{ projets.length }}.
      </p>
      <div class="accueil-demo">
        <ProjectIndex v-model:actif="actif" :projets="index" label="Projets" />
      </div>
    </section>

    <section>
      <h2>Aplats des 17 projets</h2>
      <p class="note">
        Couleur du texte et opacité du calque calculées par <code>aplat()</code>, comme sur le site.
      </p>
      <ul class="aplats">
        <li v-for="p in aplats" :key="p.nom" :style="{ background: p.couleur, color: p.texte }">
          <strong>{{ p.discipline }}</strong>
          <span>{{ p.client }}</span>
          <small>{{ p.couleur }} · calque {{ p.opacite * 100 }} %</small>
        </li>
      </ul>
    </section>

    <section>
      <h2>Neutres</h2>
      <ul class="neutres">
        <li class="blanc">Blanc · fond</li>
        <li class="noir">Noir · texte, logotype</li>
        <li class="gris">Gris · texte secondaire</li>
      </ul>
    </section>

    <section class="typo">
      <h2>Typographie : Chivo</h2>
      <p class="t-projet">Identité visuelle et événementiel</p>
      <p class="legende">Titre de projet · 800</p>
      <p class="t-menu">À propos</p>
      <p class="legende">Lien du menu · 700</p>
      <p class="t-intertitre">Intertitre</p>
      <p class="legende">Intertitre · 700</p>
      <div class="texte-riche">
        <p>
          Je suis Mandolina, graphiste. Voici une sélection de mes projets : identités visuelles,
          packaging, édition et scénographie, pour des clubs sportifs, des marques et des studios.
        </p>
        <p>
          Pour un projet, écrivez-moi : <a href="mailto:adresse@exemple.fr">adresse@exemple.fr</a>
        </p>
      </div>
      <p class="legende">Texte riche · 400, 65 caractères au plus</p>
    </section>

    <section>
      <h2>Image de projet</h2>
      <p class="note">
        Entière, à son format ; puis absente ou en chargement : l'aplat du projet tient sa place.
      </p>
      <div class="images">
        <ProjectImage v-bind="image" couleur="#ef6f96" />
        <ProjectImage
          src="/introuvable.jpg"
          alt="Image introuvable"
          couleur="#ef6f96"
          :largeur="1200"
          :hauteur="1500"
        />
      </div>
    </section>

    <section>
      <h2>Navigation entre projets</h2>
      <ProjectPager
        :precedent="{ href: '#', nom: 'Jenlain' }"
        :suivant="{ href: '#', nom: 'PSWC' }"
        label="Autres projets"
        precedent-label="Projet précédent"
        suivant-label="Projet suivant"
      />
    </section>

    <section>
      <h2>Visionneuse</h2>
      <p class="note">
        Cliquez une image : elle s'ouvre en grand. Flèches ou ← →, en boucle ; Fermer ou Échap. La
        troisième est introuvable.
      </p>
      <ul class="miniatures">
        <li v-for="(img, i) in galerie" :key="i">
          <button type="button" @click="enGrand = i">
            <ProjectImage v-bind="img" couleur="#ef6f96" />
            <span class="visuellement-masque">voir en grand</span>
          </button>
        </li>
      </ul>
      <ProjectViewer
        v-model:index="enGrand"
        :images="galerie"
        couleur="#ef6f96"
        label="Images du projet"
        fermer-label="Fermer"
        precedente-label="Image précédente"
        suivante-label="Image suivante"
      />
    </section>

    <section>
      <h2>Icônes</h2>
      <ul class="icones">
        <li v-for="nom in icones" :key="nom"><BaseIcon :nom="nom" /> {{ nom }}</li>
      </ul>
    </section>

    <section>
      <h2>Mouvement</h2>
      <p class="note">
        Survolez : même distance, trois durées, courbe signature. Réduites à 150 ms sans déplacement
        si le système demande moins d'animations.
      </p>
      <div v-for="[nom, jeton, valeur] in durees" :key="jeton" class="duree">
        <span>{{ nom }} · {{ valeur }}</span>
        <span class="rail"><i :style="{ transitionDuration: `var(${jeton})` }" /></span>
      </div>
    </section>
  </main>
</template>

<style scoped>
.vitrine {
  padding: var(--degagement) var(--marge) var(--espace-6);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--espace-6);
}

.titre-vitrine {
  font-size: var(--taille-titre-projet);
  font-weight: var(--graisse-titre);
  line-height: var(--interligne-serre);
}

h2 {
  font-size: var(--taille-intertitre);
  font-weight: var(--graisse-intertitre);
  line-height: var(--interligne-titre);
  margin-bottom: var(--espace-3);
}

.note,
.legende {
  color: var(--gris);
  font-size: var(--taille-legende);
  line-height: var(--interligne-legende);
  max-width: var(--mesure);
}

.titre-vitrine + .note {
  margin-top: var(--espace-3);
}

section > .note {
  margin-bottom: var(--espace-4);
}

.accueil-demo {
  height: 70vh;
  margin: 0 calc(var(--marge) * -1);
}

.aplats,
.neutres,
.icones {
  list-style: none;
  padding: 0;
}

.aplats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
}

.aplats li {
  aspect-ratio: 4 / 5;
  padding: var(--espace-3);
  display: flex;
  flex-direction: column;
  gap: var(--espace-1);
}

.aplats strong {
  font-weight: var(--graisse-titre);
  line-height: var(--interligne-titre);
}

.aplats small {
  margin-top: auto;
  font-size: var(--taille-legende);
}

.neutres {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

.neutres li {
  padding: var(--espace-3);
  min-height: 120px;
  font-size: var(--taille-legende);
}

.blanc {
  background: var(--blanc);
  outline: 1px solid var(--gris);
  outline-offset: -1px;
}
.noir {
  background: var(--noir);
  color: var(--blanc);
}
.gris {
  background: var(--gris);
  color: var(--blanc);
}

.typo > * + * {
  margin-top: var(--espace-2);
}
.typo .legende {
  margin-bottom: var(--espace-4);
}

.t-projet {
  font-size: var(--taille-titre-projet);
  font-weight: var(--graisse-titre);
  line-height: var(--interligne-serre);
}
.t-menu {
  font-size: var(--taille-lien-menu);
  font-weight: var(--graisse-intertitre);
  line-height: var(--interligne-titre);
}
.t-intertitre {
  font-size: var(--taille-intertitre);
  font-weight: var(--graisse-intertitre);
  line-height: var(--interligne-titre);
}

.miniatures {
  display: flex;
  gap: var(--espace-3);
  list-style: none;
  padding: 0;
}

.miniatures button {
  display: block;
  width: 120px;
  cursor: zoom-in;
}

.images {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--espace-4);
  max-width: 900px;
}

.icones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espace-5);
  font-size: var(--taille-legende);
}
.icones li {
  display: flex;
  align-items: center;
  gap: var(--espace-2);
}
.icones :deep(.icone) {
  font-size: 40px;
}

.duree {
  display: grid;
  grid-template-columns: 180px 1fr;
  align-items: center;
  gap: var(--espace-3);
  font-size: var(--taille-legende);
  margin-top: var(--espace-3);
}
.rail {
  position: relative;
  height: 32px;
  background: var(--blanc);
  outline: 1px solid var(--gris);
}
.rail i {
  position: absolute;
  left: 0;
  width: 32px;
  height: 32px;
  background: var(--noir);
  transition-property: left;
  transition-timing-function: var(--ease-signature);
}
section:hover .rail i {
  left: calc(100% - 32px);
}

@media (max-width: 700px) {
  .neutres,
  .images {
    grid-template-columns: 1fr;
  }
  .accueil-demo {
    height: 60vh;
  }
}
</style>
