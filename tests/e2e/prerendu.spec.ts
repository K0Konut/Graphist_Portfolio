import { expect, test } from '@playwright/test'

// Le HTML brut, sans JavaScript : ce que lisent les moteurs et les réseaux (UX §8)
const pages = [
  {
    chemin: '/fr/',
    lang: 'fr',
    titre: 'Mandolina, graphiste',
    h1: 'Mandolina, graphiste — projets',
  },
  {
    chemin: '/fr/projets/jenlain/',
    lang: 'fr',
    titre: 'Jenlain · Mandolina, graphiste',
    h1: 'Jenlain — Identité visuelle et packaging',
  },
  { chemin: '/fr/a-propos/', lang: 'fr', titre: 'À propos · Mandolina, graphiste', h1: 'À propos' },
]

for (const { chemin, lang, titre, h1 } of pages) {
  test(`${chemin} est pré-rendue en français, avec son titre, sans hreflang`, async ({
    request,
  }) => {
    const res = await request.get(chemin)
    expect(res.status()).toBe(200)
    const html = await res.text()
    expect(html).toContain(`<html lang="${lang}"`)
    expect(html).toContain(`<title>${titre}</title>`)
    expect(html).toMatch(new RegExp(`<h1[^>]*>${h1}</h1>`))
    expect(html).not.toContain('hreflang')
  })
}

test('les mentions légales et la page introuvable sont en noindex', async ({ request }) => {
  for (const chemin of ['/fr/mentions-legales/', '/fr/404/'])
    expect(await (await request.get(chemin)).text()).toContain('name="robots" content="noindex"')
})

test('sans JavaScript, l’accueil est une liste des 17 liens de projets', async ({ request }) => {
  const html = await (await request.get('/fr/')).text()
  expect(
    html.match(/<a[^>]*class="[^"]*projet[^"]*"[^>]*href="\/fr\/projets\//g) ?? [],
  ).toHaveLength(17)
})

test('le sitemap liste les projets, en français seul', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  expect(xml).toContain('/fr/projets/jenlain</loc>')
  expect(xml).not.toContain('/en')
  expect(xml).not.toContain('/404</loc>')
})
