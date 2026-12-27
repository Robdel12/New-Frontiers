import { test, expect } from '@playwright/test'
import { readFile, writeFile, symlink, unlink } from 'node:fs/promises'
import { checkFiles } from '../scripts/site-security.js'

test('reject unexpected files and credentials before publishing', async ({}, info) => {
  let root = info.outputPath('.')
  for (let name of ['.env.local', 'notes.md', 'app.js.map', 'resume.pdf']) {
    let path = info.outputPath(name)
    await writeFile(path, 'not for the site')
    await expect(checkFiles(root)).rejects.toThrow(name)
    await unlink(path)
  }
  let example = 'ghp_' + 'example'.repeat(5)
  await writeFile(info.outputPath('index.html'), example)
  await expect(checkFiles(root)).rejects.toThrow(/Possible private/)
  await writeFile(info.outputPath('index.html'), 'public')
  await symlink(info.outputPath('index.html'), info.outputPath('404.html'))
  await expect(checkFiles(root)).rejects.toThrow('404.html')
})

test('production pages run with the Netlify policy and no unexpected requests', async ({
  page,
  request,
}) => {
  let rules = await readFile('dist/_headers', 'utf8')
  let blocked = []
  let external = new Set()
  page.on('console', (message) => {
    if (/content security policy/i.test(message.text()))
      blocked.push(message.text())
  })
  page.on('pageerror', (error) => blocked.push(error.message))
  await page.route('https://**', (route) => {
    external.add(new URL(route.request().url()).hostname)
    return route.abort()
  })
  let sitemap = await (await request.get('/sitemap-0.xml')).text()
  let paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname
  )
  expect(paths).toContain('/')
  for (let path of [...paths, '/404.html']) {
    let response = await page.goto(path)
    expect(response.status(), path).toBe(200)
    let policy = response.headers()['content-security-policy']
    expect(policy).toContain("frame-ancestors 'none'")
    expect(policy).toContain("default-src 'none'")
    expect(policy.match(/script-src [^;]+/)[0]).not.toMatch(/unsafe-|\*/)
    expect(rules).toContain('Content-Security-Policy: ' + policy)
    expect(response.headers()['x-content-type-options']).toBe('nosniff')
    expect(await page.content(), path).not.toContain('medium.com/_/stat')
    await expect(
      page.locator('script:not([src]):not([type="application/ld+json"])')
    ).toHaveCount(0)
  }
  expect(blocked).toEqual([])
  for (let host of external) {
    expect([
      'cdn-images-1.medium.com',
      'www.youtube-nocookie.com',
      'codepen.io',
      'i.imgur.com',
    ]).toContain(host)
  }
})

test('unpublished paths and directories get a plain not-found page', async ({
  request,
}) => {
  for (let path of [
    '/assets/',
    '/drafts/',
    '/PORTFOLIO.md',
    '/src/data/career.js',
    '/package.json',
  ]) {
    let response = await request.get(path)
    expect(response.status(), path).toBe(404)
    expect(await response.text()).toContain('That page is missing.')
  }
})

test('analytics loads only on a clean production URL', async ({ page }) => {
  // Serve the local build at the production origin without contacting the live site.
  let analytics = []
  await page.route('**/*', async (route) => {
    let url = new URL(route.request().url())
    if (url.origin !== 'https://robertdelu.ca') {
      analytics.push(url.href)
      return route.abort()
    }
    if (route.request().isNavigationRequest()) {
      let missing = url.pathname === '/unknown/'
      return route.fulfill({
        body: await readFile(missing ? 'dist/404.html' : 'dist/index.html'),
        contentType: 'text/html',
        status: missing ? 404 : 200,
      })
    }
    if (route.request().resourceType() === 'script') {
      return route.fulfill({
        contentType: 'application/javascript',
        body: await readFile('dist' + url.pathname),
      })
    }
    return route.abort()
  })
  for (let path of ['/unknown/', '/?type=talks&q=Ember', '/#timeline']) {
    await page.goto('https://robertdelu.ca' + path)
    await expect(page.getByRole('button', { name: 'Dark mode' })).toBeVisible()
    if (path !== '/#timeline') expect(analytics).toEqual([])
  }
  expect(analytics).toEqual([
    'https://counterscale.robertdeluca19.workers.dev/tracker.js',
  ])
})
