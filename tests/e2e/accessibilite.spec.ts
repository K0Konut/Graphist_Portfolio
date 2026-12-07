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

test("le menu plein écran ouvert n'a aucune violation WCAG AA détectée", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'le menu plein écran est celui du mobile')
  await page.goto('/fr')
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(page.getByRole('link', { name: 'À propos' })).toBeVisible()
  // Après le déroulé du menu : pendant l'animation, le texte coupé fausse l'analyse
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running'))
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
