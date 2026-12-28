import { expect, test } from '@playwright/test';
import { SITE_URL } from '../src/config/site.js';

const pages = [
  ['/', 'Kadam Shah', 'Kadam Shah | Cricketer, Coach in Development & Cricket Entrepreneur'],
  ['/about', 'About Kadam Shah', 'About Kadam Shah | Cricket and Professional Journey'],
  ['/playing-career', 'Cricket Journey', 'Playing Career | Kadam Shah Cricket Portfolio'],
  ['/achievements', 'Achievements & Recognition', 'Cricket Awards and Achievements | Kadam Shah'],
  ['/coaching', 'Coaching & Academy Journey', 'Cricket Coaching and Academy Experience | Kadam Shah'],
  ['/cricket-industry', 'Cricket Industry & Entrepreneurship', 'Cricket Industry and Entrepreneurship | Kadam Shah'],
  ['/it-experience', 'IT Experience', 'IT Experience and Professional Skills | Kadam Shah'],
  ['/contact', 'Have a Conversation', 'Contact Kadam Shah | Cricket and Sports Collaboration'],
];

test.describe('portfolio routes', () => {
  for (const [path, heading, title] of pages) {
    test(`loads and refreshes ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('heading', { name: heading, exact: true, level: 1 })).toBeVisible();
      await expect(page).toHaveTitle(title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `${SITE_URL}${path}`,
      );
      if (path === '/about') {
        const portrait = page.getByRole('img', { name: 'Portrait of Kadam Shah' });
        await expect(portrait).toHaveAttribute('src', '/images/kadam-shah-about.webp');
        await expect.poll(() => portrait.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);
      }

      await page.reload();
      await expect(page.getByRole('heading', { name: heading, exact: true, level: 1 })).toBeVisible();
      await expect(page).toHaveTitle(title);
      if (path === '/about') {
        const portrait = page.getByRole('img', { name: 'Portrait of Kadam Shah' });
        await expect.poll(() => portrait.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);
      }
      await expect(page).toHaveURL(new RegExp(`${path === '/' ? '/$' : `${path}/?$`}`));
    });
  }
});

test('all public routes remain responsive and load without browser or resource errors', async ({ page }) => {
  const problems = [];
  page.on('pageerror', (error) => problems.push(`page: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`);
  });
  page.on('requestfailed', (request) => problems.push(`request: ${request.url()}`));
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`HTTP ${response.status()}: ${response.url()}`);
  });

  for (const [path] of pages) {
    await page.goto(path);

    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await expect.poll(() => page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
      ), { message: `${path} has horizontal overflow at ${width}px` }).toBe(true);
    }

    const images = page.locator('main img');
    for (let index = 0; index < await images.count(); index += 1) {
      const image = images.nth(index);
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0))
        .toBe(true);
    }
  }

  expect(problems).toEqual([]);
});

test('robots.txt and sitemap expose the approved public routes', async ({ request }) => {
  const robotsResponse = await request.get('/robots.txt');
  expect(robotsResponse.ok()).toBe(true);
  const robotsText = await robotsResponse.text();
  expect(robotsText).not.toContain('Disallow:');
  expect(robotsText).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

  const sitemapResponse = await request.get('/sitemap.xml');
  expect(sitemapResponse.ok()).toBe(true);
  const sitemapText = await sitemapResponse.text();
  expect((sitemapText.match(/<url>/g) ?? [])).toHaveLength(8);
  for (const [path] of pages) {
    expect(sitemapText).toContain(`${SITE_URL}${path}`);
  }

  const sharingImage = await request.get('/images/kadam-shah-about-share.jpg');
  expect(sharingImage.ok()).toBe(true);
  expect(sharingImage.headers()['content-type']).toContain('image/jpeg');
  expect((await sharingImage.body()).byteLength).toBeGreaterThan(100_000);
});

test('homepage previews and Hero calls to action reach their pages', async ({ page }) => {
  await page.goto('/');

  const heroImage = page.getByRole('img', {
    name: 'Kadam Shah in cricket whites tossing a red cricket ball on a cricket ground.',
  });
  await expect(heroImage).toHaveAttribute('src', '/images/kadam-shah-cricket-hero.webp');
  await expect(heroImage).toHaveAttribute('width', '1200');
  await expect(heroImage).toHaveAttribute('height', '1600');
  await expect(heroImage).toHaveAttribute('fetchpriority', 'high');
  await expect.poll(() => heroImage.evaluate((image) => image.complete && image.naturalWidth === 1200
    && image.naturalHeight === 1600)).toBe(true);
  await expect(page.getByText(/Cricketer.*Cricket Coach in Development.*Cricket Entrepreneur/)).toBeVisible();
  await expect(page.getByText(/My cricket journey began in 2002\. I bring experience in competitive cricket/))
    .toBeVisible();
  const highlights = page.getByRole('list', { name: 'Career highlights' });
  await expect(highlights.getByRole('listitem')).toHaveCount(3);
  await expect(highlights).toContainText('2002');
  await expect(highlights).toContainText('Cricket journey began');
  await expect(highlights).toContainText('2011');
  await expect(highlights).toContainText('Cricket World Cup net bowler');
  await expect(highlights).toContainText('15+');
  await expect(highlights).toContainText('Years in IT');

  const previewLinks = [
    ['Read More', '/about'],
    ['Explore Playing Career', '/playing-career'],
    ['View Achievements', '/achievements'],
    ['Explore Coaching', '/coaching'],
    ['Explore Cricket Industry', '/cricket-industry'],
    ['View IT Experience', '/it-experience'],
    ['Contact Me', '/contact'],
  ];

  for (const [name, destination] of previewLinks) {
    const link = name === 'Contact Me'
      ? page.locator('#home-contact').getByRole('link', { name, exact: true })
      : page.getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', destination);
  }

  await page.getByRole('link', { name: 'Explore My Journey' }).click();
  await expect(page).toHaveURL(/\/playing-career$/);
  await expect(page.getByRole('heading', { name: 'Cricket Journey' })).toBeVisible();

  await page.goto('/');
  await page.getByRole('link', { name: 'Contact Me', exact: true }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
});

test('About portrait loads and follows the responsive intro layout', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/about');

  const portrait = page.getByRole('img', { name: 'Portrait of Kadam Shah' });
  await expect.poll(() => portrait.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);

  const mobileLayout = await page.evaluate(() => {
    const imageRect = document.querySelector('.about-portrait').getBoundingClientRect();
    const introRect = document.querySelector('.about-intro-copy').getBoundingClientRect();
    return {
      imageBottom: imageRect.bottom,
      introTop: introRect.top,
      hasHorizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });
  expect(mobileLayout.imageBottom).toBeLessThanOrEqual(mobileLayout.introTop);
  expect(mobileLayout.hasHorizontalOverflow).toBe(false);

  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopLayout = await page.evaluate(() => {
    const imageRect = document.querySelector('.about-portrait').getBoundingClientRect();
    const introRect = document.querySelector('.about-intro-copy').getBoundingClientRect();
    return { imageLeft: imageRect.left, introRight: introRect.right };
  });
  expect(desktopLayout.imageLeft).toBeGreaterThanOrEqual(desktopLayout.introRight);
});

test('Hero stays responsive across viewport sizes and themes', async ({ page }) => {
  const viewports = [
    [320, 568], [390, 844], [440, 956], [768, 1024],
    [1024, 768], [1366, 768], [1440, 900],
  ];

  for (const [width, height] of viewports) {
    for (const theme of ['dark', 'light']) {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ colorScheme: theme });
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.getByRole('heading', { name: 'Kadam Shah', level: 1 })).toBeVisible();
      const image = page.getByRole('img', { name: 'Kadam Shah in cricket whites tossing a red cricket ball on a cricket ground.' });
      await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0)).toBe(true);
      await expect(page.getByRole('link', { name: 'Explore My Journey' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Contact Me', exact: true }).first()).toBeVisible();

      const layout = await page.evaluate(() => {
        const navbarBottom = document.querySelector('.navbar').getBoundingClientRect().bottom;
        const headingTop = document.querySelector('.hero h1').getBoundingClientRect().top;
        const heroContent = document.querySelector('.hero-content').getBoundingClientRect();
        const heroImage = document.querySelector('.hero-photo img').getBoundingClientRect();
        const actions = document.querySelector('.hero-buttons').getBoundingClientRect();
        const highlights = document.querySelector('.hero-highlights').getBoundingClientRect();
        return {
          gap: Math.round(headingTop - navbarBottom),
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          contentRight: heroContent.right,
          imageLeft: heroImage.left,
          imageTop: heroImage.top,
          imageBottom: heroImage.bottom,
          actionsBottom: actions.bottom,
          highlightsTop: highlights.top,
          heroHeadingFits: document.querySelector('.hero h1').scrollWidth
            <= document.querySelector('.hero h1').clientWidth,
        };
      });
      const spacingRange = width <= 768 ? [28, 54] : width <= 900 ? [36, 70] : [60, 100];

      expect(layout.gap, `${width}x${height} ${theme} navbar-to-Hero gap`).toBeGreaterThanOrEqual(spacingRange[0]);
      expect(layout.gap, `${width}x${height} ${theme} navbar-to-Hero gap`).toBeLessThanOrEqual(spacingRange[1]);
      expect(layout.overflow, `${width}x${height} ${theme} horizontal overflow`).toBe(false);
      expect(layout.heroHeadingFits, `${width}x${height} ${theme} Hero heading clipping`).toBe(true);
      expect(layout.highlightsTop, `${width}x${height} ${theme} highlights follow the image`)
        .toBeGreaterThanOrEqual(layout.imageBottom);
      if (width <= 900) {
        expect(layout.imageTop, `${width}x${height} ${theme} image follows the CTAs`)
          .toBeGreaterThanOrEqual(layout.actionsBottom);
      } else {
        expect(layout.imageLeft, `${width}x${height} ${theme} image sits to the right of text`)
          .toBeGreaterThanOrEqual(layout.contentRight);
      }
    }
  }
});

test('Coaching and Cricket Industry pages fit mobile width without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const [path, heading] of [
    ['/coaching', 'Coaching & Academy Journey'],
    ['/cricket-industry', 'Cricket Industry & Entrepreneurship'],
  ]) {
    await page.goto(path);
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    await expect.poll(() => page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    )).toBe(true);
  }
});

test('IT Experience and Contact routes fit mobile width and expose working contact links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/it-experience');
  await expect(page.getByRole('heading', { name: 'IT Experience' })).toBeVisible();
  await expect.poll(() => page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  )).toBe(true);

  await page.goto('/contact');
  await expect(page.getByRole('heading', { name: 'Have a Conversation' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Email Kadam Shah at kadamshahcric@gmail.com' }))
    .toHaveAttribute('href', 'mailto:kadamshahcric@gmail.com');
  await expect(page.getByRole('link', { name: 'Connect with Kadam Shah on LinkedIn' }))
    .toHaveAttribute('href', 'https://www.linkedin.com/in/kadamshahh/');
  await expect.poll(() => page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  )).toBe(true);
});

test('Navbar and Footer links navigate and indicate the active route', async ({ page }) => {
  await page.goto('/');

  const navbar = page.getByRole('navigation', { name: 'Main navigation' });
  await navbar.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(navbar.getByRole('link', { name: 'About', exact: true })).toHaveAttribute('aria-current', 'page');

  const footer = page.locator('footer');
  const footerCareerLink = footer.getByRole('link', { name: 'Playing Career', exact: true });
  await footerCareerLink.scrollIntoViewIfNeeded();
  await footerCareerLink.click();
  await expect(page).toHaveURL(/\/playing-career$/);
  await expect(footer.getByRole('link', { name: 'Playing Career', exact: true })).toHaveAttribute('aria-current', 'page');

  await page.getByRole('link', { name: 'KADAMSHAH' }).first().click();
  await expect(page).toHaveURL('/');
});

test('mobile navigation opens, navigates, closes, and leaves theme control available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
  const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(page.getByRole('button', { name: /Switch to (light|dark) theme/ })).toBeVisible();
  await menuButton.click();
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');
  await expect(navigation.getByRole('link', { name: 'About', exact: true })).toBeVisible();

  await navigation.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('button', { name: /Switch to (light|dark) theme/ })).toBeVisible();
});

test('theme follows system preference initially and explicit choices persist after reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('theme'))).toBe('light');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('route navigation scrolls to the top and focuses the main landmark', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#home-contact').scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'About Kadam Shah', exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe('main-content');
});

test('Back and Forward restore entry positions when leaving the longer homepage for About', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 500 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await scrollAndWaitForEvent(page, 450);
  const homePosition = await page.evaluate(() => window.scrollY);
  expect(homePosition).toBeGreaterThan(0);

  // Avoid Playwright scrolling the off-screen navbar into view; this test
  // measures restoration of the position saved on the Home history entry.
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About', exact: true }).evaluate((link) => link.click());
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading', { name: 'About Kadam Shah', exact: true })).toBeVisible();
  await scrollAndWaitForEvent(page, 500);
  const aboutPosition = await page.evaluate(() => window.scrollY);
  expect(aboutPosition).toBeGreaterThan(0);

  await page.goBack();
  await expect(page).toHaveURL('/');
  const restoredHomePosition = await page.evaluate(() => window.scrollY);

  await page.goForward();
  await expect(page).toHaveURL(/\/about$/);
  const restoredAboutPosition = await page.evaluate(() => window.scrollY);

  expect({ back: restoredHomePosition, forward: restoredAboutPosition }).toEqual({
    back: homePosition,
    forward: aboutPosition,
  });
});

async function scrollAndWaitForEvent(page, top) {
  await page.evaluate((nextTop) => {
    window.scrollTo({ left: 0, top: nextTop, behavior: 'instant' });
  }, top);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(top);
}

test('direct hash navigation scrolls to the matching homepage preview', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#home-contact');
  const target = page.locator('#home-contact');

  await expect(target).toBeInViewport({ ratio: 0.1 });
  await expect.poll(() => target.evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(160);
});

test('mobile homepage has no horizontal overflow at narrow widths', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));

    expect(dimensions.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test('Entrepreneurship stays on one line at mobile and desktop widths', async ({ page }) => {
  for (const width of [320, 360, 390, 430, 600, 601, 900, 901, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const previewHeading = page.locator('#home-cricket-industry .home-preview-copy h2');
    await expect(previewHeading).toBeVisible();
    const previewWordLayout = await getWordLayout(previewHeading, 'Entrepreneurship');
    expect(previewWordLayout.lines).toBe(1);

    await page.goto('/cricket-industry');
    const pageHeading = page.locator('.industry-heading h1');
    await expect(pageHeading).toBeVisible();
    const pageWordLayout = await getWordLayout(pageHeading, 'Entrepreneurship');
    expect(pageWordLayout.lines).toBe(1);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

async function getWordLayout(heading, word) {
  return heading.evaluate((element, targetWord) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;

    while ((node = walker.nextNode())) {
      const start = node.textContent.indexOf(targetWord);
      if (start < 0) continue;

      const range = document.createRange();
      range.setStart(node, start);
      range.setEnd(node, start + targetWord.length);
      return {
        lines: range.getClientRects().length,
        fontSize: getComputedStyle(element).fontSize,
        headingWidth: element.clientWidth,
        wordRects: Array.from(range.getClientRects(), (rect) => rect.width),
      };
    }

    return 0;
  }, word);
}
