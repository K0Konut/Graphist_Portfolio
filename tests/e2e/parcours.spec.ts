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

    // Survol d'un nom : il se surligne et sa couverture s'affiche, sans ouvrir le projet
    const pswc = page.getByRole('link', { name: 'PSWC Identité visuelle et événementiel' })
    await pswc.hover()
    await expect(actif(page)).toHaveAttribute('href', '/fr/projets/pswc')
    await expect(page).toHaveURL(/\/fr\/?$/)

    // Clic : le projet s'ouvre
    await pswc.click()
    await expect(page).toHaveURL('/fr/projets/pswc')
    await expect(page.locator('h1')).toHaveText('PSWC')
    await expect(page.locator('.discipline')).toHaveText('Identité visuelle et événementiel')
    await expect(page).toHaveTitle('PSWC · Mandolina, graphiste')

    // Projet suivant, puis retour à l'accueil par le logotype : le dernier projet vu est actif
    await page.getByRole('link', { name: /Projet suivant/ }).click()
    await expect(page.locator('h1')).toHaveText('FR Skates — Mise en page')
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

test('le menu garde le focus, se ferme avec Échap, montre la page en cours et mène aux mentions légales', async ({
  page,
}) => {
  await page.goto('/fr/projets/jenlain')
  const bouton = page.getByRole('button', { name: 'Menu' })
  await bouton.click()
  await expect(page.getByRole('button', { name: 'Fermer' })).toBeFocused()
  await expect(bouton).toHaveAttribute('aria-expanded', 'true')
  const menu = page.getByRole('dialog')
  await expect(menu.getByRole('link', { name: 'Projets' })).toHaveAttribute('aria-current', 'page')
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(bouton).toBeFocused()
  await expect(bouton).toHaveAttribute('aria-expanded', 'false')

  // Le lien de la page en cours referme aussi le menu
  await page.goto('/fr')
  await bouton.click()
  await menu.getByRole('link', { name: 'Projets' }).click()
  await expect(menu).toBeHidden()

  await bouton.click()
  await menu.getByRole('link', { name: 'À propos' }).click()
  await expect(page).toHaveURL('/fr/a-propos')

  await bouton.click()
  await menu.getByRole('link', { name: 'Contact' }).click()
  await expect(page).toHaveURL('/fr/contact')

  // Mentions légales, en pied du panneau
  await bouton.click()
  await menu.getByRole('link', { name: 'Mentions légales' }).click()
  await expect(page).toHaveURL('/fr/mentions-legales')
  await expect(menu).toBeHidden()
})

test('le lien d’évitement mène au contenu', async ({ page }) => {
  // Barre oblique finale : la page pré-rendue, comme en production (sans elle, vite preview sert la coquille vide).
  // Tab tombe sur le lien pré-rendu ; l'hydratation doit le garder, sinon le focus est perdu
  await page.goto('/fr/a-propos/')
  await page.keyboard.press('Tab')
  const evitement = page.getByRole('link', { name: 'Aller au contenu' })
  await expect(evitement).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/fr/a-propos/#contenu')
  await page.keyboard.press('Tab')
  await expect(page.locator('#contenu :focus')).toHaveCount(1)
})

test('une adresse inconnue affiche la page introuvable', async ({ page }) => {
  await page.goto('/fr/rien/ici')
  await expect(page.locator('h1')).toHaveText("Cette page n'existe pas.")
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
    el.scrollTop = pswc.offsetTop // la liste est le repère des offsetTop de ses liens
  })
  await expect(actif(page)).toHaveAttribute('href', '/fr/projets/pswc')
})

test('page projet : la colonne de texte reste en place pendant que les images défilent', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'une seule colonne sur mobile')
  await page.goto('/fr/projets/jenlain')
  const colonne = page.locator('.colonne')
  await page.evaluate(() => scrollTo(0, 1500))
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500)
  // Juste sous la bande du header, qui garde le logo et le menu à part
  const bande = await page
    .locator('header.entete')
    .evaluate((el) => el.getBoundingClientRect().bottom)
  expect((await colonne.boundingBox())!.y).toBeCloseTo(bande, 0)
  // Lignes de 1, 2 et 3 images ; sur une ligne, les images ont la même hauteur
  await expect(page.locator('.galerie .ligne')).toHaveCount(3)
  await expect(page.locator('.galerie .image')).toHaveCount(6)
  const hauteurs = await page
    .locator('.ligne:nth-child(3) .image')
    .evaluateAll((images) => images.map((i) => i.getBoundingClientRect().height))
  expect(Math.max(...hauteurs) - Math.min(...hauteurs)).toBeLessThan(1)
})

test('page projet : précédent / suivant restent collés en bas de la colonne, le texte passe dessous', async ({
  page,
  isMobile,
}) => {
  await page.goto('/fr/projets/jenlain')
  const pager = page.getByRole('navigation', { name: 'Autres projets' })
  await expect(page.locator('.colonne > .pager')).toHaveCount(1)
  if (isMobile) {
    // Mobile : un bloc sous la fiche, qui défile avec la page
    expect(await pager.evaluate((el) => getComputedStyle(el).position)).toBe('static')
    return
  }
  // Sans faire défiler la colonne ni la page : le bloc est visible, à ras du bord bas de la colonne (rien dessous)
  await expect(page.getByRole('link', { name: /Projet suivant/ })).toBeInViewport({ ratio: 1 })
  const bas = (l: typeof pager) => l.evaluate((el) => el.getBoundingClientRect().bottom)
  expect(Math.abs((await bas(pager)) - (await bas(page.locator('.colonne'))))).toBeLessThan(1)
  // Les images défilent, la colonne et son bloc restent en place
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight / 2))
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500)
  await expect(page.getByRole('link', { name: /Projet suivant/ })).toBeInViewport({ ratio: 1 })
})

test('page projet : une image s’ouvre en grand, on passe à la suivante, Échap referme', async ({
  page,
}) => {
  await page.goto('/fr/projets/jenlain')
  const premiere = page.locator('.agrandir').first()
  await premiere.click()
  const visionneuse = page.getByRole('dialog', { name: 'Images du projet' })
  await expect(visionneuse).toBeVisible()
  await expect(visionneuse.locator('.compteur')).toHaveText('1 / 6')
  await page.keyboard.press('ArrowRight')
  await expect(visionneuse.locator('.compteur')).toHaveText('2 / 6')
  await visionneuse.getByRole('button', { name: 'Image précédente' }).click()
  await page.keyboard.press('ArrowLeft') // en boucle : de la première à la dernière
  await expect(visionneuse.locator('.compteur')).toHaveText('6 / 6')
  await page.keyboard.press('Escape')
  await expect(visionneuse).toBeHidden()
  await expect(premiere).toBeFocused()

  // Un clic sur l'image la laisse ouverte, un clic à côté la referme (issue #63)
  await premiere.click()
  await expect(visionneuse).toBeVisible()
  const image = visionneuse.locator('.image')
  await image.click()
  await expect(visionneuse).toBeVisible()
  const boite = (await image.boundingBox())!
  await page.mouse.click(boite.x + boite.width / 2, boite.y - 10)
  await expect(visionneuse).toBeHidden()
})

test('page projet : l’image survolée montre qu’elle s’ouvre en grand, pas les autres', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'pas de survol au toucher')
  await page.goto('/fr/projets/jenlain')
  const indices = page.locator('.agrandir .indice')
  await expect(indices).toHaveCount(6)
  await page.locator('.agrandir').first().hover()
  await expect(indices.first()).toHaveCSS('opacity', '1')
  await expect(indices.nth(1)).toHaveCSS('opacity', '0')
})

test('page projet : le cartel montre le nom, la discipline, puis client, année et livrables, et s’en passe s’ils sont vides', async ({
  page,
}) => {
  await page.goto('/fr/projets/jenlain')
  await expect(page.locator('h1')).toHaveText('Jenlain')
  await expect(page.locator('.discipline')).toHaveText('Identité visuelle et packaging')
  await expect(page.locator('.accroche')).toBeVisible()
  await expect(page.locator('.fiche dt')).toHaveText(['Client', 'Année', 'Livrables'])
  await expect(page.locator('.fiche dd').last()).toHaveText('Logo, Affiches, Réseaux sociaux')

  // PSWC n'a ni accroche, ni année, ni livrables dans le contenu de démonstration
  await page.goto('/fr/projets/pswc')
  await expect(page.locator('.accroche')).toHaveCount(0)
  await expect(page.locator('.fiche dt')).toHaveText(['Client'])
})
