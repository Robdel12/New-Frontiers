import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.beforeEach(async ({ page }) => {
  await page.route('https://**', (route) => route.abort())
})

test('find a talk by keyboard and share a filtered timeline', async ({
  page,
}) => {
  await page.goto('/')
  let type = page.getByRole('combobox', { name: 'Filter by type' })
  await type.focus()
  await page.keyboard.press('t')
  await expect(type).toHaveValue('talks')
  await expect(
    page.getByText('Accessibility Debt', { exact: true })
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Took over DropKick.js' })
  ).toBeHidden()
  await page.getByLabel('Filter by year').selectOption('2018')
  await page.getByRole('searchbox').fill('JSConf US')
  await expect(page.getByRole('status')).toHaveText('1 entry')
  let url = page.url()
  await page.goto('/')
  await page.goto(url)
  await expect(page.getByRole('searchbox')).toHaveValue('JSConf US')
  await page.getByRole('link', { name: /JSConf US.*Testing Big/i }).click()
  await expect(page).toHaveURL(/\/2018\/08\/22\/js-conf-talk-big-test\/$/)
  await expect(page.getByTitle(/Robert DeLuca presents/)).toBeVisible()
  await page.goBack()
  await expect(type).toHaveValue('talks')
  await page.getByRole('searchbox').fill('banana')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(
    page.getByRole('heading', { name: 'Took over DropKick.js' })
  ).toBeVisible()
  await page.goBack()
  await expect(page.getByText(/No matches/)).toBeVisible()
})

test('narrow the timeline from a phone and reset it while reading', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('/#timeline')
  let type = page.getByLabel('Filter by type')
  let year = page.getByLabel('Filter by year')
  let count = page.getByRole('status')
  let total = await count.textContent()
  await type.selectOption('talks')
  await expect(year.getByRole('option', { name: '2016 (0)' })).toHaveJSProperty(
    'disabled',
    true
  )
  await year.selectOption({ label: '2018 (4)' })
  await expect(count).toHaveText('4 entries')
  await page.getByRole('button', { name: 'Search timeline' }).click()
  await expect(page.getByRole('searchbox')).toBeFocused()
  await page.getByRole('searchbox').fill('Byteconf')
  await expect(count).toHaveText('1 entry')
  await page.reload()
  await expect(page.getByRole('searchbox')).toHaveValue('Byteconf')
  await expect(
    page.getByRole('heading', { name: /BigTest in React/ })
  ).toBeVisible()
  let reset = page.getByRole('button', { name: 'Clear filters' })
  await reset.click()
  await expect(type).toBeFocused()
  await expect(count).toHaveText(total)
  await type.selectOption('writing')
  await page
    .getByText('My JSConf US recap', { exact: true })
    .scrollIntoViewIfNeeded()
  await expect(reset).toBeInViewport()
  await reset.click()
  await expect(page.getByRole('heading', { name: 'Timeline' })).toBeInViewport()
  await expect(count).toHaveText(total)
  await expect(page).toHaveURL(/\/#timeline$/)
})

test('find the Austin slide decks by meetup and topic', async ({ page }) => {
  await page.goto('/?type=talks#timeline')
  for (let [query, path] of [
    ['Ember Austin', 'getting-started-with-ember-cli-deprecation-workflow'],
    [
      'ReactJS Austin React Native',
      'crossing-platforms-with-javascript-and-react',
    ],
  ]) {
    await page.getByRole('searchbox').fill(query)
    await expect(page.getByRole('status')).toHaveText('1 entry')
    await expect(page.getByRole('link', { name: /Austin/ })).toHaveAttribute(
      'href',
      'https://speakerdeck.com/robdel12/' + path
    )
  }
})

test('follow the Miata link to onboard videos on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  let photo = page.getByRole('img', { name: /#20 Spec Miata/ })
  await photo.evaluate((img) => img.decode())
  await page.getByRole('link', { name: '1997 Spec Miata' }).click()
  await expect(page.getByLabel('Filter by type')).toHaveValue('racing')
  await expect(
    page.getByRole('link', { name: /Onboard video.*Circuit of the Americas/ })
  ).toHaveAttribute('href', /youtube\.com/)
})

test('without JavaScript the archive and primary links still work', async ({
  browser,
}) => {
  let page = await browser.newPage({ javaScriptEnabled: false })
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: 'Accessibility Debt' })
  ).toBeVisible()
  await expect(page.getByRole('searchbox')).toHaveCount(0)
  await page.getByRole('link', { name: 'Visa Checkout', exact: true }).click()
  await expect(
    page.getByRole('heading', { name: 'Making Visa Checkout accessible' })
  ).toBeVisible()
  await expect(page.getByText(/WCAG 2.0/)).toBeVisible()
  await page.close()
})

test('no horizontal scroll or accessibility violations at phone width', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Dark mode' }).click()
  for (let path of [
    '/',
    '/talks/',
    '/work/',
    '/work/visa-checkout/',
    '/apps/',
    '/open-source/',
    '/community/',
    '/blog/',
  ]) {
    await page.goto(path)
    await expect(
      page.getByRole('button', { name: 'Dark mode' })
    ).toHaveAttribute('aria-pressed', 'true')
    await page.evaluate(() => document.fonts.ready)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path
    ).toBeLessThanOrEqual(320)
    let { violations } = await new AxeBuilder({ page }).analyze()
    expect
      .soft(
        violations.map((v) => [
          v.id,
          v.nodes[0].html,
          v.nodes[0].failureSummary,
        ]),
        path
      )
      .toEqual([])
  }
})

test('published URLs, canonical metadata, and feeds agree', async ({
  request,
  page,
}) => {
  let sitemap = await (await request.get('/sitemap-0.xml')).text()
  let feed = await (await request.get('/rss.xml')).text()
  for (let path of [
    '/',
    '/talks/',
    '/work/visa-checkout/',
    '/2018/08/22/js-conf-talk-big-test/',
    '/2017/09/03/single-page-apps-routers-are-broken/',
  ]) {
    let canonical = 'https://robertdelu.ca' + path
    expect(sitemap).toContain(canonical)
    if (path.startsWith('/20')) expect(feed).toContain(canonical)
    let response = await page.goto(path)
    expect(response.status()).toBe(200)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      canonical
    )
    let schema = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent()
    )
    expect(schema['@graph']).toContainEqual(
      expect.objectContaining({ '@type': 'Person', name: 'Robert DeLuca' })
    )
  }
  expect((await request.get('/does-not-exist/')).status()).toBe(404)
})

test('the introduction fits beside the photo at intermediate widths', async ({
  page,
}) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  for (let width of [320, 390, 540, 740, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    let image = await page
      .getByRole('img', { name: 'Robert DeLuca', exact: true })
      .boundingBox()
    let text = await page
      .getByText('I’m a software engineer.', { exact: false })
      .boundingBox()
    expect(
      image.y + image.height <= text.y || image.x >= text.x + text.width,
      'portrait overlaps intro at ' + width
    ).toBe(true)
  }
  let { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map((v) => v.id)).toEqual([])
})
