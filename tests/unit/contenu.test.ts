import { describe, expect, it } from 'vitest'
import { lignes } from '../../src/content/contenu'

describe('lignes de la galerie', () => {
  it('regroupe les images cochées « Même ligne » avec la précédente, 3 au plus', () => {
    const galerie = [1, 2, 3, 4, 5, 6, 7, 8].map((image) => ({
      image,
      memeligne: [2, 4, 5, 6, 8].includes(image),
    }))
    expect(lignes(galerie)).toEqual([[1, 2], [3, 4, 5], [6], [7, 8]])
  })

  it('ignore « Même ligne » sur la première image, et le champ absent', () => {
    expect(
      lignes([{ image: 1, memeligne: true }, { image: 2 }, { image: 3, memeligne: null }]),
    ).toEqual([[1], [2], [3]])
  })
})
