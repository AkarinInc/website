import { test as base, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const locales = [
  { path: '/', lang: 'en', target: '/zh/', language: '中文 — Change language to Chinese',
    heading: /^\s*Technology, made\s*into useful things\.\s*$/,
    appearance: 'Choose appearance', light: 'Light', dark: 'Dark', system: 'System', menu: 'Open navigation' },
  { path: '/zh/', lang: 'zh-CN', target: '/', language: 'EN — 切换为英文',
    heading: /^\s*把技术，\s*做成好用的产品。\s*$/,
    appearance: '选择外观', light: '日间', dark: '暗黑', system: '跟随系统', menu: '打开导航菜单' },
] as const;
type Locale = typeof locales[number];
// Use the same public email environment for the export build and this suite.
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const sections = ['work', 'services', 'about', ...(email ? ['contact'] : [])];
const test = base.extend<{ pageErrors: void }>({
  pageErrors: [async ({ context }, use) => {
    const errors: string[] = [];
    const monitor = (page: Page) => {
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error' && /hydrat|minified react error/i.test(message.text())) errors.push(message.text());
      });
    };
    context.pages().forEach(monitor);
    context.on('page', monitor);
    await use();
    expect(errors, 'Uncaught browser errors').toEqual([]);
  }, { auto: true }],
});

async function documentIs(page: Page, locale: Locale) {
  await expect(page.locator('html')).toHaveAttribute('lang', locale.lang);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(locale.heading);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
}
async function choose(page: Page, locale: Locale, mode: 'light' | 'dark' | 'system') {
  await page.getByRole('button', { name: locale.appearance, exact: true }).click();
  await page.getByRole('menuitemradio', { name: locale[mode], exact: true }).click();
  await expect(page.getByRole('menu')).toBeHidden();
  if (mode !== 'system') {
    await expect(page.locator('html')).toHaveAttribute('data-color-mode', mode);
    for (const meta of await page.locator('meta[name="theme-color"]').all()) {
      await expect(meta).toHaveAttribute('content', mode === 'dark' ? '#0b1220' : '#fafbfd');
    }
  }
}
async function follow(page: Page, id: string) {
  const anchor = page.locator(`a[href="#${id}"]:visible`).first();
  await anchor.focus();
  await anchor.press('Enter');
  await expect(page).toHaveURL(new URL(`#${id}`, page.url()).href);
  await expect(page.locator(`#${id}`)).toBeInViewport();
  if (id === 'top') await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
}
async function contactIsHonest(page: Page) {
  const links = page.locator('a[href^="mailto:"]');
  if (email) {
    await expect(page.locator('#contact')).toBeVisible();
    await expect(page.locator('a[href="#contact"]').first()).toBeAttached();
    await expect(links.first()).toBeVisible();
    for (const link of await links.all()) await expect(link).toHaveAttribute('href', `mailto:${encodeURIComponent(email).replace('%40', '@')}`);
  } else {
    await expect(page.locator('#contact, a[href="#contact"]')).toHaveCount(0);
    await expect(links).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
  }
}

for (const locale of locales) for (const mode of ['light', 'dark'] as const) {
  for (const width of [320, 375, 768, 1440]) {
    test(`${locale.lang} / ${mode} / ${width}px golden path`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme: mode === 'light' ? 'dark' : 'light' });
      expect((await page.goto(locale.path))?.status()).toBe(200);
      await documentIs(page, locale);
      await choose(page, locale, mode);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('header').getByRole('link').filter({ hasText: 'Akarin' })).toBeVisible();
      const language = page.locator('header').getByRole('link', { name: locale.language, exact: true });
      await expect(language).toBeVisible();
      await expect(language).toHaveAttribute('href', locale.target);
      for (const id of ['top', 'main', ...sections]) {
        await expect(page.locator(`#${id}`)).toHaveCount(1);
        await expect(page.locator(`#${id}`)).toBeVisible();
      }
      for (const href of ['https://www.project-pigeon.com', 'https://github.com/Proj-Pigeon/GuEarth']) {
        await expect(page.locator(`a[href="${href}"]`).first()).toBeVisible();
      }
      await contactIsHonest(page);
      await expect(page.locator('.connection-art, .project-visual, .globe-drawing')).toHaveCount(0);
      await expect(page.locator('#work svg:not(.lucide)')).toHaveCount(0);
      await expect(page.locator('#work .feature-list li')).toHaveCount(4);
      await expect(page.locator('.project-stage .project-focus')).toHaveCount(1);
      await expect(page.locator('.project-stage a, .project-stage button')).toHaveCount(0);
      const backdrop = page.locator('.project-backdrop img');
      await expect(backdrop).toHaveAttribute('alt', '');
      await expect.poll(() => backdrop.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
      await backdrop.evaluate((image: HTMLImageElement) => image.decode());
      expect(await backdrop.evaluate((image: HTMLImageElement) => new URL(image.currentSrc).pathname))
        .toMatch(new RegExp(`/images/night-trails-${width < 640 ? 'tall' : 'wide'}\\.(avif|webp)$`));
      await expect(page.locator('.hero-work-link')).toHaveAttribute('href', '#work');
      await expect(page.locator('.hero-work-link')).toHaveCSS('background-color', mode === 'dark' ? 'rgb(121, 166, 255)' : 'rgb(36, 87, 231)');
      const smallText = await page.locator('main, header, footer').evaluateAll((regions) => regions.flatMap((region) =>
        [...region.querySelectorAll('*')].filter((element) => element.checkVisibility() &&
          [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) &&
          parseFloat(getComputedStyle(element).fontSize) < 12).map((element) => element.textContent),
      ));
      expect(smallText, 'All visible text stays at least 12px').toEqual([]);
      await expect.poll(() => page.evaluate(() =>
        Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) - document.documentElement.clientWidth,
      ), { message: 'No horizontal page overflow' }).toBeLessThanOrEqual(1);
      await expect.poll(() => page.evaluate(() => [...document.querySelectorAll('*')].flatMap((element) => {
        if (!element.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return [];
        return ['', '::before', '::after'].flatMap((pseudo) => {
          const style = getComputedStyle(element, pseudo || null);
          if (style.display === 'none' || style.visibility !== 'visible' || Number(style.opacity) === 0 ||
              (pseudo && ['none', 'normal'].includes(style.content))) return [];
          return /gradient\(/i.test(style.backgroundImage)
            ? [`${element.tagName}#${element.id}${pseudo}: ${style.backgroundImage}`] : [];
        });
      })), { message: 'No rendered CSS background gradients, including pseudo-elements' }).toEqual([]);
      if (width === 375 || width === 1440) {
        await page.screenshot({ path: testInfo.outputPath(`${locale.lang}-${mode}-${width}.png`), fullPage: true, animations: 'disabled' });
      }
      // Four locale/theme scans, spanning mobile and desktop. Color contrast stays enabled.
      if (width === (mode === 'light' ? 1440 : 375)) {
        const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(result.violations, JSON.stringify(result.violations, null, 2)).toEqual([]);
        expect(result.passes.map((rule) => rule.id)).toContain('color-contrast');
      }
    });
  }
}

for (const locale of locales) {
  test(`${locale.lang}: keyboard appearance menu, anchors and hash-preserving language switch`, async ({ page }) => {
    await page.goto(locale.path);
    const trigger = page.getByRole('button', { name: locale.appearance, exact: true });
    await trigger.focus();
    await trigger.press('Enter');
    await expect(page.getByRole('menuitemradio')).toHaveCount(3);
    for (const name of [locale.light, locale.dark, locale.system]) {
      await expect(page.getByRole('menuitemradio', { name, exact: true })).toBeVisible();
    }
    await expect(page.getByRole('menuitemradio', { name: locale.system, exact: true })).toHaveAttribute('aria-checked', 'true');
    await page.keyboard.press('Home');
    await expect(page.getByRole('menuitemradio', { name: locale.light, exact: true })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('menuitemradio', { name: locale.dark, exact: true })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
    await expect(page.getByRole('menu')).toBeHidden();
    await trigger.press('Enter');
    await expect(page.getByRole('menuitemradio', { name: locale.dark, exact: true })).toHaveAttribute('aria-checked', 'true');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toBeHidden();
    await expect(trigger).toBeFocused();
    for (const id of ['main', ...sections, 'top', 'about']) await follow(page, id);
    const target = new URL(`${locale.target}#about`, page.url()).href;
    await page.locator('header').getByRole('link', { name: locale.language, exact: true }).click();
    await expect(page).toHaveURL(target);
    await documentIs(page, locales.find((other) => other.path === locale.target)!);
    await expect(page.locator('#about')).toBeInViewport();
    await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
  });

  test(`${locale.lang}: mobile navigation supports keyboard, Escape and section links`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(locale.path);
    const trigger = page.getByRole('button', { name: locale.menu, exact: true });
    await trigger.focus();
    await trigger.press('Enter');
    await expect(page.getByRole('menu')).toBeVisible();
    await expect(page.getByRole('menuitem')).toHaveCount(sections.length);
    await page.keyboard.press('Home');
    await expect(page.getByRole('menuitem').first()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('menuitem').nth(1)).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toBeHidden();
    await expect(trigger).toBeFocused();
    for (const id of sections) {
      await trigger.click();
      await page.getByRole('menu').locator(`a[href="#${id}"]`).click();
      await expect(page).toHaveURL(new URL(`#${id}`, page.url()).href);
      await expect(page.locator(`#${id}`)).toBeInViewport();
      await expect(page.getByRole('menu')).toBeHidden();
    }
  });
}

test('system appearance updates live; explicit light and dark persist across reloads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'light');
  const colors = () => page.locator('body').evaluate((body) => [getComputedStyle(body).color, getComputedStyle(body).backgroundColor]);
  const lightColors = await colors();
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
  await expect.poll(colors, { message: 'Theme changes affect rendered colors, not just an attribute' }).not.toEqual(lightColors);
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'light');
  for (const mode of ['dark', 'light'] as const) {
    await choose(page, locales[0], mode);
    await expect.poll(() => page.evaluate(() => localStorage.getItem('akarin-appearance'))).toBe(mode);
    await page.emulateMedia({ colorScheme: mode === 'light' ? 'dark' : 'light' });
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-color-mode', mode);
    await page.emulateMedia({ colorScheme: mode });
    await page.emulateMedia({ colorScheme: mode === 'light' ? 'dark' : 'light' });
    await expect(page.locator('html')).toHaveAttribute('data-color-mode', mode);
  }
  await choose(page, locales[0], 'system');
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'light');
});

test('blocked storage does not break rendering, appearance selection or navigation', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Storage blocked', 'SecurityError'); },
  }));
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await documentIs(page, locales[0]);
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
  await choose(page, locales[0], 'light');
  await follow(page, 'work');
  await choose(page, locales[0], 'system');
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
});

test.describe('static HTML without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  for (const locale of locales) for (const width of [375, 1440]) test(`${locale.lang}: ${width}px server-rendered content and native anchors`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto(locale.path);
    expect(response?.status()).toBe(200);
    expect(response?.headers()['content-type']).toContain('text/html');
    expect(await response!.text()).toMatch(/<h1\b/);
    await documentIs(page, locale);
    if (width === 375) {
      await expect(page.locator('.native-navigation')).toBeVisible();
      await expect(page.locator('.header-controls button:visible')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    await expect(page.locator('#work')).toContainText(locale.lang === 'en' ? 'GuEarth' : '咕咕地球');
    await contactIsHonest(page);
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 18, 32)');
    for (const id of ['main', ...sections, 'top']) await follow(page, id);
    await page.locator('header').getByRole('link', { name: locale.language, exact: true }).click();
    await documentIs(page, locales.find((other) => other.path === locale.target)!);
  });
});

for (const locale of locales) {
  test(`${locale.lang}: 200% zoom-equivalent reflow stays within a 1440px display`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 });
    const page = await context.newPage();
    try {
      await page.goto(`${baseURL}${locale.path}`);
      await documentIs(page, locale);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(720);
      for (const id of sections) await expect(page.locator(`#${id}`)).toBeVisible();
    } finally {
      await context.close();
    }
  });

  test(`${locale.lang}: saved dark appearance applies before hydration`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('akarin-appearance', 'dark'));
    await page.route('**/_next/**/*.js', (route) => route.abort());
    await page.goto(locale.path);
    await documentIs(page, locale);
    await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 18, 32)');
    for (const meta of await page.locator('meta[name="theme-color"]').all()) {
      await expect(meta).toHaveAttribute('content', '#0b1220');
    }
  });
}

test('preview returns real 404s, rejects traversal, and supports HEAD without a SPA fallback', async ({ page, request }) => {
  expect((await page.goto('/missing'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: locales[0].heading })).toHaveCount(0);
  for (const path of ['/missing/', '/package.json', '/.env', '/%2e%2e%2fpackage.json', '/%2e%2e%5cpackage.json']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
  expect((await request.get('/%E0%A4%A')).status()).toBe(400);
  expect((await request.post('/')).status()).toBe(405);
  const compressed = await request.get('/', { headers: { 'Accept-Encoding': 'gzip' } });
  expect(compressed.headers()['content-encoding']).toBe('gzip');
  expect(compressed.headers().vary).toBe('Accept-Encoding');
  expect(await compressed.text()).toContain('<h1');
  const uncompressed = await request.get('/', { headers: { 'Accept-Encoding': 'gzip;q=0' } });
  expect(uncompressed.headers()['content-encoding']).toBeUndefined();
  const response = await request.head('/');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/html');
  expect((await response.body()).length).toBe(0);
  await page.goto('/');
  for (const [selector, attribute, mime] of [
    ['link[rel="stylesheet"]', 'href', /text\/css/],
    ['script[src]', 'src', /(?:text|application)\/javascript/],
  ] as const) {
    const asset = page.locator(selector).first();
    await expect(asset).toHaveAttribute(attribute, /\S+/);
    const resource = await request.get(new URL((await asset.getAttribute(attribute))!, page.url()).href);
    expect(resource.status()).toBe(200);
    expect(resource.headers()['content-type']).toMatch(mime);
  }
});
