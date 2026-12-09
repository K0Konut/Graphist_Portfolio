import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// WCAG 2.2 AA (PRD §7) sur chaque page, dans les deux langues, sur ordinateur et sur mobile
const pages = [
  '/fr',
  '/en',
  '/fr/projets/jenlain',
  '/en/projects/luminous-fichiers-techniques',
  '/fr/a-propos',
  '/en/legal-notice',
  '/fr/404',
]

const analyser = (page: Parameters<Parameters<typeof test>[1]>[0]['page']) =>
  new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()

for (const chemin of pages) {
  test(`${chemin} n'a aucune violation WCAG AA détectée`, async ({ page }) => {
    await page.goto(chemin)
    expect((await analyser(page)).violations).toEqual([])
  })
}

test("le menu ouvert n'a aucune violation WCAG AA détectée", async ({ page }) => {
  // Mouvement réduit : le menu est en place d'un coup, le texte en cours d'animation fausserait l'analyse
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/fr')
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(page.getByRole('link', { name: 'À propos' })).toBeVisible()
  expect((await analyser(page)).violations).toEqual([])
})

test('le projet survolé garde un texte lisible sur son surlignage (contraste AA)', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'pas de survol au toucher')
  await page.goto('/fr')
  // Chaque projet de la démonstration, l'un après l'autre
  for (const lien of await page.locator('.projet').all()) {
    await lien.hover()
    await expect(lien).toHaveClass(/actif/)
    await page.waitForFunction(() =>
      document.getAnimations().every((a) => a.playState !== 'running'),
    )
    expect((await analyser(page)).violations).toEqual([])
  }
})
