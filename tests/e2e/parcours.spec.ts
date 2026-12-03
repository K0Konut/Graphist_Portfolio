import { expect, test, type Page } from '@playwright/test'

// Parcours critiques (UX §2 et §5) avec le contenu de démonstration : 1er projet Lutèce — Logo, 2e PSWC, 17e Jenlain
const actif = (page: Page) => page.locator('.projet.actif')
const couverture = (page: Page) => page.locator('.couverture.actif img')

test.describe('ordinateur', () => {
  test.skip(({ isMobile }) => isMobile, 'gestes de souris et de clavier')

  test('survoler, ouvrir un projet, continuer, revenir au même endroit', async ({ page }) => {
    await page.goto('/fr')
    await expect(actif(page)).toHaveAttribute('href', '/fr/projets/lutece-logo')
    await expect(couverture(page)).toBeVisible()

    // Survol d'un nom : il prend l'aplat du projet et sa couverture s'affiche, sans ouvrir le projet
    const pswc = page.getByRole('link', { name: 'PSWC Identité visuelle et événementiel' })
    await pswc.hover()
    await expect(actif(page)).toHaveAttribute('href', '/fr/projets/pswc')
    await expect(page).toHaveURL(/\/fr\/?$/)

    // Clic : le projet s'ouvre
    await pswc.click()
    await expect(page).toHaveURL('/fr/projets/pswc')
    await expect(page.locator('h1')).toHaveText('PSWC — Identité visuelle et événementiel')
    await expect(page).toHaveTitle('PSWC · Mandolina, graphiste')

    // Projet suivant, puis retour à l'accueil par le logotype : le dernier projet vu est actif
    await page.getByRole('link', { name: /Projet suivant/ }).click()
    await expect(page.locator('h1')).toHaveText('FR Skates — Communication')
    await page.getByRole('link', { name: "Mandolina, retour à l'accueil" }).click()
    await expect(page).toHaveURL('/fr')
    await expect(actif(page)).toHaveAttribute('href', '/fr/projets/fr-skates-mise-en-page')
  })

  test('au clavier, les flèches parcourent la liste et Entrée ouvre le projet', async ({
    page,
  }) => {
    await page.goto('/fr')
    await actif(page).focus()
    await page.keyboard.press('ArrowDown')
    await expect(actif(page)).toHaveAttribute('href', '/fr/projets/pswc')
    await expect(actif(page)).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press('ArrowUp') // reste sur le premier : la liste ne boucle pas
    await expect(actif(page)).toHaveAttribute('href', '/fr/projets/lutece-logo')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/fr/projets/lutece-logo')
  })
})

test('le menu s’ouvre, garde le focus, se ferme avec Échap et change de langue', async ({
  page,
}) => {
  await page.goto('/fr/projets/jenlain')
  const bouton = page.getByRole('button', { name: 'Ouvrir le menu' })
  await bouton.click()
  await expect(page.getByRole('link', { name: 'À propos' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Ouvrir le menu' })).toBeFocused()

  await bouton.click()
  await page.getByRole('link', { name: 'EN', exact: true }).click()
  await expect(page).toHaveURL('/en/projects/jenlain')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible()
})

test('une adresse inconnue affiche la page introuvable de sa langue', async ({ page }) => {
  await page.goto('/en/nothing/here')
  await expect(page.locator('h1')).toHaveText("This page doesn't exist.")
  await page.goto('/fr/projets/inconnu')
  await expect(page.locator('h1')).toHaveText("Cette page n'existe pas.")
})

test('sur mobile, le projet montré est celui qui passe en haut de la liste', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'défilement tactile')
  await page.goto('/fr')
  await expect(actif(page)).toHaveAttribute('href', '/fr/projets/lutece-logo')
  await page.locator('.liste').evaluate((el) => {
    const pswc = el.querySelector<HTMLElement>('a[href="/fr/projets/pswc"]')!
    el.scrollTop = pswc.offsetTop - el.offsetTop
  })
  await expect(actif(page)).toHaveAttribute('href', '/fr/projets/pswc')
})

test('la mosaïque aligne les images de chaque rangée sur une même hauteur', async ({ page }) => {
  await page.goto('/fr/projets/jenlain')
  const hauteurs = await page
    .locator('.rangee')
    .evaluateAll((rangees) =>
      rangees.map((r) =>
        [...r.querySelectorAll('.image')].map((i) => Math.round(i.getBoundingClientRect().height)),
      ),
    )
  // Contenu de démonstration : 1, 1, 2 et 3 images
  expect(hauteurs.map((r) => r.length)).toEqual([1, 1, 2, 3])
  for (const rangee of hauteurs) expect(new Set(rangee).size).toBe(1)
})

test('l’île se referme sur un clic ailleurs, et la page reste utilisable pendant qu’elle est ouverte', async ({
  page,
}) => {
  await page.goto('/fr/projets/jenlain')
  await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  await expect(page.getByRole('button', { name: 'Fermer le menu' })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  await page.locator('.presentation').click()
  await expect(page.getByRole('button', { name: 'Ouvrir le menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  )
  // Fermée, l'île garde ses liens hors d'atteinte du clavier
  await expect(page.locator('.tiroir')).toHaveAttribute('inert', '')
})

test('une rangée incomplète garde la largeur choisie : une moitié seule, deux tiers', async ({
  page,
}) => {
  await page.goto('/fr/projets/pswc')
  const largeurs = await page
    .locator('.rangee')
    .evaluateAll((rangees) => rangees.map((r) => r.getBoundingClientRect().width))
  const [pleine, moitie, tiers] = largeurs as [number, number, number]
  expect(moitie / pleine).toBeCloseTo(0.5, 1)
  expect(tiers / pleine).toBeCloseTo(2 / 3, 1)
})
