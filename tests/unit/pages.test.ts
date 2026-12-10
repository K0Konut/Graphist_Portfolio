import { describe, expect, it } from 'vitest'
import {
  chemin,
  cheminDansLangue,
  cheminsAPreRendre,
  sitemapXml,
  type ContenuPublie,
} from '../../src/router/pages'

// Deux projets publiés ; À propos pas encore publié
const contenu: ContenuPublie = {
  slugs: () => ['a', 'b'],
  existe: (_, type) => type !== 'a-propos',
}

describe('chemin', () => {
  it('donne l’adresse de chaque page', () => {
    expect(chemin('projet', 'fr', 'jenlain')).toBe('/fr/projets/jenlain')
    expect(chemin('mentions', 'fr')).toBe('/fr/mentions-legales')
  })
})

describe('cheminDansLangue', () => {
  it('ne donne une adresse que si la page existe', () => {
    expect(cheminDansLangue(contenu, 'projet', 'fr', 'a')).toBe('/fr/projets/a')
    expect(cheminDansLangue(contenu, 'projet', 'fr', 'c')).toBeUndefined()
    expect(cheminDansLangue(contenu, 'aPropos', 'fr')).toBeUndefined()
    expect(cheminDansLangue(contenu, 'accueil', 'fr')).toBe('/fr')
  })
})

describe('cheminsAPreRendre', () => {
  it('pré-rend les projets publiés et seulement les pages uniques qui existent, en français seul', () => {
    expect(cheminsAPreRendre(contenu).sort()).toEqual(
      [
        '/fr',
        '/fr/projets/a',
        '/fr/projets/b',
        '/fr/contact',
        '/fr/mentions-legales',
        '/fr/404',
      ].sort(),
    )
  })
})

describe('sitemapXml', () => {
  const xml = sitemapXml('https://exemple.fr', contenu)

  it('liste les pages indexables seulement', () => {
    expect(xml).toContain('<loc>https://exemple.fr/fr/projets/b</loc>')
    expect(xml).not.toContain('<loc>https://exemple.fr/fr/404</loc>')
    expect(xml).not.toContain('<loc>https://exemple.fr/fr/mentions-legales</loc>')
  })

  it('n’a ni adresse anglaise ni hreflang', () => {
    expect(xml).not.toContain('/en')
    expect(xml).not.toContain('hreflang')
  })
})
