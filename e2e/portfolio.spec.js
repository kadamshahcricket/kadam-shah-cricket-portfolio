import { expect, test } from "@playwright/test";
import { SITE_URL } from "../src/config/site.js";

const pages = [
  [
    "/",
    "Kadam Shah",
    "Kadam Shah | Cricket Coach in Ahmedabad & Online Mentor",
    "Meet Kadam Shah, former competitive cricketer, cricket coach and mentor in Ahmedabad and founder of KhelXI Sports. Explore his career and hybrid coaching services.",
  ],
  [
    "/about",
    "About Kadam Shah",
    "About Kadam Shah | Cricketer, Coach & Entrepreneur",
    "Meet Kadam Shah, a former competitive cricketer, cricket coach and mentor from Ahmedabad, academy co-founder and founder of KhelXI Sports.",
  ],
  [
    "/playing-career",
    "My Cricket Journey Since 2002",
    "Playing Career & Cricket Journey | Kadam Shah",
    "Explore Kadam Shah's cricket career since 2002, Gujarat age-group and university cricket, KKR Talent Hunt selection and 2011 World Cup net-bowling experience.",
  ],
  [
    "/achievements",
    "Cricket Honours & Achievements",
    "Cricket Achievements & Awards | Kadam Shah",
    "Discover Kadam Shah's cricket achievements, including CBCA Leading Run-Scorer and Leading Wicket-Taker awards, team honours and representative cricket milestones.",
  ],
  [
    "/coaching",
    "Cricket Coaching & Mentoring in Ahmedabad",
    "Cricket Coach in Ahmedabad & Online Mentor | Kadam Shah",
    "Personal cricket coaching in Ahmedabad, fast-bowling training, batting fundamentals, video analysis and online cricket mentoring with Kadam Shah.",
  ],
  [
    "/cricket-industry",
    "Cricket Industry & Entrepreneurship",
    "Cricket Industry & Entrepreneurship | Kadam Shah",
    "Explore Kadam Shah's cricket industry experience, Sportsgood journey, KhelXI Sports venture and collaboration interests in equipment, sportswear and technology.",
  ],
  [
    "/it-experience",
    "IT Experience & Leadership",
    "IT Experience & Sports Leadership | Kadam Shah",
    "Explore Kadam Shah's nearly 15 years of IT experience in quality assurance, Agile and project management, with potential applications in cricket operations and sports management.",
  ],
  [
    "/contact",
    "Let's Talk Cricket.",
    "Contact Kadam Shah | Cricket Coach in Ahmedabad",
    "Contact Kadam Shah for personal cricket coaching in Ahmedabad, online cricket mentoring, academy development guidance and cricket business opportunities.",
  ],
];

test.describe("portfolio routes", () => {
  for (const [path, heading, title, description] of pages) {
    test(`loads and refreshes ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(
        page.getByRole("heading", { name: heading, exact: true, level: 1 }),
      ).toBeVisible();
      await expect(page).toHaveTitle(title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        description,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${SITE_URL}${path}`,
      );
      if (path === "/about") {
        const portrait = page.getByRole("img", {
          name: "Portrait of Kadam Shah",
        });
        await expect(portrait).toHaveAttribute(
          "src",
          "/images/kadam-shah-about.webp",
        );
        await expect
          .poll(() =>
            portrait.evaluate(
              (image) => image.complete && image.naturalWidth > 0,
            ),
          )
          .toBe(true);
      }

      await page.reload();
      await expect(
        page.getByRole("heading", { name: heading, exact: true, level: 1 }),
      ).toBeVisible();
      await expect(page).toHaveTitle(title);
      if (path === "/about") {
        const portrait = page.getByRole("img", {
          name: "Portrait of Kadam Shah",
        });
        await expect
          .poll(() =>
            portrait.evaluate(
              (image) => image.complete && image.naturalWidth > 0,
            ),
          )
          .toBe(true);
      }
      await expect(page).toHaveURL(
        new RegExp(`${path === "/" ? "/$" : `${path}/?$`}`),
      );
    });
  }
});

test("all public routes remain responsive and load without browser or resource errors", async ({
  page,
}) => {
  const problems = [];
  page.on("pageerror", (error) => problems.push(`page: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(`console: ${message.text()}`);
  });
  page.on("requestfailed", (request) =>
    problems.push(`request: ${request.url()}`),
  );
  page.on("response", (response) => {
    if (response.status() >= 400)
      problems.push(`HTTP ${response.status()}: ${response.url()}`);
  });

  for (const [path] of pages) {
    await page.goto(path);

    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await expect
        .poll(
          () =>
            page.evaluate(
              () =>
                document.documentElement.scrollWidth <=
                document.documentElement.clientWidth,
            ),
          { message: `${path} has horizontal overflow at ${width}px` },
        )
        .toBe(true);
    }

    const images = page.locator("main img:not(dialog img)");
    for (let index = 0; index < (await images.count()); index += 1) {
      const image = images.nth(index);
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (element) => element.complete && element.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
  }

  expect(problems).toEqual([]);
});

test("robots.txt and sitemap expose the approved public routes", async ({
  request,
}) => {
  const robotsResponse = await request.get("/robots.txt");
  expect(robotsResponse.ok()).toBe(true);
  const robotsText = await robotsResponse.text();
  expect(robotsText).not.toContain("Disallow:");
  expect(robotsText).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemapText = await sitemapResponse.text();
  expect(sitemapText.match(/<url>/g) ?? []).toHaveLength(8);
  for (const [path] of pages) {
    expect(sitemapText).toContain(`${SITE_URL}${path}`);
  }

  const sharingImage = await request.get("/images/kadam-shah-about-share.jpg");
  expect(sharingImage.ok()).toBe(true);
  expect(sharingImage.headers()["content-type"]).toContain("image/jpeg");
  expect((await sharingImage.body()).byteLength).toBeGreaterThan(100_000);
});

test("homepage previews and Hero calls to action reach their pages", async ({
  page,
}) => {
  await page.goto("/");

  const heroImage = page.getByRole("img", {
    name: "Kadam Shah in cricket whites tossing a red cricket ball on a cricket ground.",
  });
  await expect(heroImage).toHaveAttribute(
    "src",
    "/images/kadam-shah-cricket-hero.webp",
  );
  await expect(heroImage).toHaveAttribute("width", "1200");
  await expect(heroImage).toHaveAttribute("height", "1600");
  await expect(heroImage).toHaveAttribute("fetchpriority", "high");
  await expect
    .poll(() =>
      heroImage.evaluate(
        (image) =>
          image.complete &&
          image.naturalWidth >= 480 &&
          image.naturalHeight >= 640,
      ),
    )
    .toBe(true);
  await expect(
    page.getByText("Cricket Coach & Mentor.", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".homepage > section")).toHaveCount(8);
  await page.getByRole("link", { name: "Discover My Journey" }).press("Enter");
  await expect(page.locator("#journey h2")).toBeInViewport();
  const previewLinks = [
    ["About Me", "/about"],
    ["Explore My Playing Career", "/playing-career"],
    ["Achievements", "/achievements"],
    ["Explore All Coaching Services", "/coaching"],
    ["Explore Cricket Ventures", "/cricket-industry"],
    ["Explore My Professional Journey", "/it-experience"],
    ["Contact", "/contact"],
  ];

  for (const [name, destination] of previewLinks) {
    const matches = page.getByRole("link", { name, exact: true });
    await expect(matches).toHaveCount(1);
    for (const link of await matches.all())
      await expect(link).toHaveAttribute("href", destination);
  }

  await page
    .getByRole("link", { name: "Explore My Playing Career", exact: true })
    .click();
  await expect(page).toHaveURL(/\/playing-career$/);
  await expect(
    page.getByRole("heading", { name: "My Cricket Journey Since 2002" }),
  ).toBeVisible();

  await page.goto("/");
  await page
    .getByRole("link", { name: "Contact", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/contact$/);
});

test("About portrait loads and follows the responsive intro layout", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");

  const portrait = page.getByRole("img", { name: "Portrait of Kadam Shah" });
  await expect
    .poll(() =>
      portrait.evaluate((image) => image.complete && image.naturalWidth > 0),
    )
    .toBe(true);

  const mobileLayout = await page.evaluate(() => {
    const imageRect = document
      .querySelector(".about-portrait")
      .getBoundingClientRect();
    const introRect = document
      .querySelector(".about-intro-copy")
      .getBoundingClientRect();
    return {
      imageBottom: imageRect.bottom,
      introTop: introRect.top,
      hasHorizontalOverflow:
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    };
  });
  expect(mobileLayout.imageBottom).toBeLessThanOrEqual(mobileLayout.introTop);
  expect(mobileLayout.hasHorizontalOverflow).toBe(false);

  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopLayout = await page.evaluate(() => {
    const imageRect = document
      .querySelector(".about-portrait")
      .getBoundingClientRect();
    const introRect = document
      .querySelector(".about-intro-copy")
      .getBoundingClientRect();
    return { imageLeft: imageRect.left, introRight: introRect.right };
  });
  expect(desktopLayout.imageLeft).toBeLessThan(desktopLayout.introRight);
});

test("Hero stays responsive across viewport sizes and themes", async ({
  page,
}) => {
  const viewports = [
    [320, 568],
    [390, 844],
    [440, 956],
    [768, 1024],
    [1024, 768],
    [1366, 768],
    [1440, 900],
  ];

  test.setTimeout(120000);
  for (const [width, height] of viewports) {
    for (const theme of ["dark", "light"]) {
      await page.setViewportSize({ width, height });
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(
        page.getByRole("heading", { name: "Kadam Shah", level: 1 }),
      ).toBeVisible();
      const image = page.getByRole("img", {
        name: "Kadam Shah in cricket whites tossing a red cricket ball on a cricket ground.",
      });
      await expect
        .poll(() =>
          image.evaluate(
            (element) => element.complete && element.naturalWidth > 0,
          ),
        )
        .toBe(true);
      await expect(
        page.getByRole("link", { name: "Discover My Journey", exact: true }),
      ).toBeVisible();
      await expect(
        page
          .locator("#home-about")
          .getByRole("link", { name: /Book a Coaching Session/ }),
      ).toBeVisible();

      const layout = await page.evaluate(() => {
        const navbarBottom = document
          .querySelector(".navbar")
          .getBoundingClientRect().bottom;
        const headingTop = document
          .querySelector("#home-about h1")
          .getBoundingClientRect().top;
        const heroContent = document
          .querySelector("#home-about .wrap > div")
          .getBoundingClientRect();
        const heroImage = document
          .querySelector(".photo img")
          .getBoundingClientRect();
        const actions = document
          .querySelector(".actions")
          .getBoundingClientRect();
        const highlights = document
          .querySelector(".credential")
          .getBoundingClientRect();
        return {
          gap: Math.round(headingTop - navbarBottom),
          overflow:
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth,
          contentRight: heroContent.right,
          imageLeft: heroImage.left,
          imageTop: heroImage.top,
          imageBottom: heroImage.bottom,
          actionsBottom: actions.bottom,
          highlightsTop: highlights.top,
          heroHeadingFits:
            document.querySelector("#home-about h1").scrollWidth <=
            document.querySelector("#home-about h1").clientWidth,
        };
      });
      await expect(
        page.locator(
          "#home-about .home-split > div:first-child > :first-child",
        ),
      ).toHaveText("Kadam Shah");
      await expect(
        page.locator(
          "#home-about h1 + strong + p + .hero-location:has(+ .actions)",
        ),
      ).toHaveText("Ahmedabad · In-person & online");
      await expect(page.locator(".hero-location svg")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      const spacingRange = width < 800 ? [24, 90] : [24, 190];

      expect(
        layout.gap,
        `${width}x${height} ${theme} navbar-to-Hero gap`,
      ).toBeGreaterThanOrEqual(spacingRange[0]);
      expect(
        layout.gap,
        `${width}x${height} ${theme} navbar-to-Hero gap`,
      ).toBeLessThanOrEqual(spacingRange[1]);
      expect(
        layout.overflow,
        `${width}x${height} ${theme} horizontal overflow`,
      ).toBe(false);
      expect(
        layout.heroHeadingFits,
        `${width}x${height} ${theme} Hero heading clipping`,
      ).toBe(true);
      expect(
        layout.highlightsTop,
        `${width}x${height} ${theme} credential follows the actions`,
      ).toBeGreaterThanOrEqual(layout.actionsBottom);
      if (width < 800) {
        expect(
          layout.imageTop,
          `${width}x${height} ${theme} image follows CTAs`,
        ).toBeGreaterThanOrEqual(layout.actionsBottom);
      } else {
        expect(
          layout.imageLeft,
          `${width}x${height} ${theme} image sits to the right of text`,
        ).toBeGreaterThanOrEqual(layout.contentRight - 1);
      }
    }
  }
});

test("Coaching and Cricket Industry pages fit mobile width without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const [path, heading] of [
    ["/coaching", "Cricket Coaching & Mentoring in Ahmedabad"],
    ["/cricket-industry", "Cricket Industry & Entrepreneurship"],
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      )
      .toBe(true);
  }
});

test("IT Experience and Contact routes fit mobile width and expose working contact links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/it-experience");
  await expect(
    page.getByRole("heading", { name: "IT Experience & Leadership" }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    )
    .toBe(true);

  await page.goto("/contact");
  await expect(
    page.getByRole("heading", { name: "Let's Talk Cricket." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", {
      name: "Email: kadamshahcric@gmail.com",
    }),
  ).toHaveAttribute("href", "mailto:kadamshahcric@gmail.com");
  await expect(
    page.getByRole("link", {
      name: "LinkedIn (opens in new tab)",
      exact: true,
    }),
  ).toHaveAttribute("href", "https://www.linkedin.com/in/kadamshahh/");
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    )
    .toBe(true);
});

test("Navbar and Footer links navigate and indicate the active route", async ({
  page,
}) => {
  await page.goto("/");

  const navbar = page.getByRole("navigation", { name: "Main navigation" });
  await navbar.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(
    navbar.getByRole("link", { name: "About", exact: true }),
  ).toHaveAttribute("aria-current", "page");

  const footer = page.locator("footer");
  const footerCareerLink = footer.getByRole("link", {
    name: "Playing Career",
    exact: true,
  });
  await footerCareerLink.scrollIntoViewIfNeeded();
  await footerCareerLink.click();
  await expect(page).toHaveURL(/\/playing-career$/);
  await expect(
    footer.getByRole("link", { name: "Playing Career", exact: true }),
  ).toHaveAttribute("aria-current", "page");

  await page.getByRole("link", { name: "KADAM SHAH" }).first().click();
  await expect(page).toHaveURL("/");
});

test("mobile navigation opens, navigates, closes, and leaves theme control available", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await expect(
    page.getByRole("button", { name: /Switch to (light|dark) theme/ }),
  ).toBeVisible();
  await menuButton.click();
  await expect(
    page.getByRole("button", { name: "Close navigation menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(
    navigation.getByRole("link", { name: "About", exact: true }),
  ).toBeVisible();

  await navigation.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(
    page.getByRole("button", { name: "Open navigation menu" }),
  ).toHaveAttribute("aria-expanded", "false");
  await expect(
    page.getByRole("button", { name: /Switch to (light|dark) theme/ }),
  ).toBeVisible();
});

test("theme starts light on a dark system and explicit choices persist after reload", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("theme")))
    .toBe("dark");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("theme")))
    .toBe("light");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("route navigation scrolls to the top and focuses the main landmark", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#home-contact").scrollIntoViewIfNeeded();
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);

  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "About", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "About Kadam Shah", exact: true }),
  ).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect
    .poll(() => page.evaluate(() => document.activeElement?.id))
    .toBe("main-content");
});

test("Back and Forward restore entry positions when leaving the longer homepage for About", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 500 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await scrollAndWaitForEvent(page, 450);
  const homePosition = await page.evaluate(() => window.scrollY);
  expect(homePosition).toBeGreaterThan(0);

  // Avoid Playwright scrolling the off-screen navbar into view; this test
  // measures restoration of the position saved on the Home history entry.
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "About", exact: true })
    .evaluate((link) => link.click());
  await expect(page).toHaveURL(/\/about$/);
  await expect(
    page.getByRole("heading", { name: "About Kadam Shah", exact: true }),
  ).toBeVisible();
  await scrollAndWaitForEvent(page, 500);
  const aboutPosition = await page.evaluate(() => window.scrollY);
  expect(aboutPosition).toBeGreaterThan(0);

  await page.goBack();
  await expect(page).toHaveURL("/");
  const restoredHomePosition = await page.evaluate(() => window.scrollY);

  await page.goForward();
  await expect(page).toHaveURL(/\/about$/);
  const restoredAboutPosition = await page.evaluate(() => window.scrollY);

  expect({
    back: restoredHomePosition,
    forward: restoredAboutPosition,
  }).toEqual({
    back: homePosition,
    forward: aboutPosition,
  });
});

async function scrollAndWaitForEvent(page, top) {
  await page.evaluate((nextTop) => {
    window.scrollTo({ left: 0, top: nextTop, behavior: "instant" });
  }, top);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(top);
}

test("direct hash navigation scrolls to the matching homepage preview", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#home-contact");
  const target = page.locator("#home-contact h2");

  await expect(target).toBeInViewport({ ratio: 0.1 });
  await expect(target).toBeInViewport({ ratio: 0.9 });
});

test("mobile homepage has no horizontal overflow at narrow widths", async ({
  page,
}) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));

    expect(
      dimensions.document,
      `horizontal overflow at ${width}px`,
    ).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("Entrepreneurship stays on one line at mobile and desktop widths", async ({
  page,
}) => {
  for (const width of [320, 360, 390, 430, 600, 601, 900, 901, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const previewHeading = page.locator("#sportsgood h3");
    await expect(previewHeading).toBeVisible();
    const previewWordLayout = await getWordLayout(
      previewHeading,
      "Entrepreneurship",
    );
    expect(previewWordLayout.lines).toBe(1);

    await page.goto("/cricket-industry");
    const pageHeading = page.locator(".industry-heading h1");
    await expect(pageHeading).toBeVisible();
    const pageWordLayout = await getWordLayout(pageHeading, "Entrepreneurship");
    expect(pageWordLayout.lines).toBe(1);
    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      )
      .toBe(true);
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

test("keyboard timeline, gallery and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
  await page.goto("/playing-career");
  for (const s of await page.locator("summary").all()) {
    await s.focus();
    await page.keyboard.press("Enter");
    await expect(s).toBeFocused();
    expect(await s.evaluate((el) => el.matches(":focus-visible"))).toBe(true);
  }
  await page.goto("/");
  await expect(page.locator("figure button")).toHaveCount(2);
  for (const b of await page.locator("figure button").all()) {
    await b.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect
      .poll(() => dialog.locator("img").evaluate((i) => i.naturalWidth))
      .toBeGreaterThan(0);
    await page.keyboard.press("ArrowRight");
    await dialog.getByText("Next", { exact: false }).click();
    await dialog.getByText("Previous", { exact: false }).click();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(b).toBeFocused();
  }
  await page.locator("footer button").click();
  await expect(page.locator("#top")).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
test.describe("Back to top with smooth scrolling", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    reducedMotion: "no-preference",
  });

  test("one tap reaches zero without sticky header focus interrupting the scroll", async ({
    page,
  }) => {
    await page.goto("/#journey");
    await expect(page.locator("#journey h2")).toBeInViewport();
    const button = page.getByRole("button", { name: /Back to top/ });
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await expect(button).toBeInViewport();
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

    await button.tap();
    await expect(page.locator("#top")).toBeFocused();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page).toHaveURL(/\/#journey$/);
  });
});

const coachingMessage =
  "Hello Kadam,\n\nI am interested in cricket coaching and would like to know more about your sessions and availability.";
const businessMessage =
  "Hello Kadam,\n\nI would like to discuss a potential collaboration in cricket and sports.";
const generalMessage =
  "Hello Kadam,\n\nI came across your website and would like to connect with you.";

test("WhatsApp and safe external links", async ({ page }) => {
  for (const [path] of pages) {
    await page.goto(path);
    await expect(page.locator(".whatsapp")).toHaveCount(1);
    const expected = {
      "/": [coachingMessage, coachingMessage, generalMessage],
      "/coaching": [coachingMessage, coachingMessage, coachingMessage],
      "/cricket-industry": [businessMessage, businessMessage],
      "/contact": [generalMessage, coachingMessage, businessMessage],
    };
    const links = page.locator('a[href^="https://wa.me/"]');
    const messages = [
      ...(expected[path] || []),
      generalMessage,
      generalMessage,
    ];
    await expect(links).toHaveCount(messages.length);
    for (const [i, message] of messages.entries()) {
      await expect(links.nth(i)).toHaveAttribute(
        "href",
        "https://wa.me/919510037787?text=" + encodeURIComponent(message),
      );
    }
    expect(
      await page
        .locator('a[href^="https:"]')
        .evaluateAll((links) =>
          links.every(
            (a) => a.target === "_blank" && a.rel.includes("noopener"),
          ),
        ),
    ).toBe(true);
  }
});

test("category messages, phone and keyboard FAQs", async ({ page }) => {
  for (const [path, count] of [
    ["/coaching", 9],
    ["/contact", 5],
  ]) {
    await page.goto(path);
    const items = page.locator(".faq");
    await expect(items).toHaveCount(count);
    for (const item of await items.all()) {
      await item.locator("summary").press("Enter");
      await expect(item.locator("p")).toBeVisible();
    }
  }
  await expect(page.locator('a[href="tel:+919510037787"]')).toBeVisible();
  for (const [label, text] of [
    ["Book a Coaching Session", coachingMessage],
    ["Discuss a Collaboration", businessMessage],
  ]) {
    const links = page.getByRole("link", { name: new RegExp(label) });
    await expect(links).toHaveCount(1);
    await expect(
      page.locator(".enquiries").getByRole("link", { name: new RegExp(label) }),
    ).toBeVisible();
    for (const link of await links.all()) {
      const url = new URL(await link.getAttribute("href"));
      expect(url.origin + url.pathname).toBe("https://wa.me/919510037787");
      expect(url.searchParams.get("text")).toBe(text);
    }
  }
  await expect(
    page.getByRole("link", { name: "Discuss Professional Opportunities" }),
  ).toHaveAttribute(
    "href",
    "mailto:kadamshahcric@gmail.com?subject=Professional%20Opportunity",
  );
});

test("Career landmarks, disclosures and history", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/playing-career");
  const open = page.locator("#eras details[open]");
  await expect(open).toHaveCount(1);
  await expect(open).toHaveId("era-foundation");
  await expect(page.locator(".entry")).toHaveCount(12);
  await expect(page.locator("#milestones + section li")).toHaveCount(6);
  for (const id of ["origins", "nets", "transition"]) {
    await page.locator('.stats a[href$="#' + id + '"]').click();
    await expect(page.locator("#" + id)).toBeInViewport();
  }
  const recollections = page.locator("#nets summary");
  await recollections.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText(/Brett Lee/)).toBeVisible();
  await page.getByRole("button", { name: "Expand all" }).click();
  await expect(open).toHaveCount(4);
  await page.getByRole("button", { name: "Collapse all" }).click();
  await expect(open).toHaveCount(0);
  for (const id of ["foundation", "progression", "recognition", "coaching"]) {
    const anchor = "#era-" + id;
    await page.locator('.era-links a[href$="' + anchor + '"]').click();
    await expect(page.locator(anchor)).toHaveJSProperty("open", true);
    await expect
      .poll(() =>
        page.locator(anchor).evaluate((el) => el.getBoundingClientRect().top),
      )
      .toBeGreaterThan(64);
  }
  await page.locator("#era-recognition summary").click();
  await page.goBack();
  await expect(page.locator("#era-recognition")).toHaveJSProperty("open", true);
  await page.goForward();
  await expect(page.locator("#era-coaching")).toBeInViewport();
  await page.reload();
  await expect(page.locator("#era-coaching")).toHaveJSProperty("open", true);
});
test("Native archive and FAQs remain readable without scripts", async ({
  browser,
  baseURL,
}) => {
  test.skip(process.env.TEST_BUILD !== "1", "Requires prerendered HTML");
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto("/playing-career");
  await expect(page.locator(".expand")).toBeHidden();
  await page.locator("#era-recognition summary").click();
  await expect(page.locator("#era-recognition article")).toHaveCount(5);
  await page.locator("#nets summary").click();
  await expect(page.getByText(/Brett Lee/)).toBeVisible();
  for (const [route, count] of [
    ["/contact", 5],
    ["/coaching", 9],
  ]) {
    await page.goto(route);
    await expect(page.locator("details")).toHaveCount(count);
    for (const summary of await page.locator("summary").all())
      await summary.press("Enter");
    await expect(page.locator("details[open]")).toHaveCount(count);
  }
  await page.close();
});

for (const width of [320, 390, 1440]) {
  test("shared footer at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const footer = page.locator("footer");
    const arrows = page.locator(
      "#home-about .actions .direction, footer button .direction",
    );
    await expect(arrows).toHaveCount(3);
    for (const arrow of await arrows.all()) {
      await expect(arrow).toHaveAttribute("aria-hidden", "true");
      expect(
        await arrow.evaluate(
          (el) =>
            getComputedStyle(el).color ===
            getComputedStyle(el.parentElement).color,
        ),
      ).toBe(true);
    }
    const boxes = await footer
      .locator(".social a")
      .evaluateAll((links) =>
        links.map((a) => a.getBoundingClientRect().toJSON()),
      );
    expect(boxes).toHaveLength(4);
    for (const box of boxes) {
      expect(box.y).toBe(boxes[0].y);
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    }
    expect(
      await footer.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    await footer.getByText("Professional Opportunities").click();
    await expect(page.locator("#professional-opportunities")).toBeInViewport();
    await expect(page).toHaveURL(/contact#professional-opportunities$/);
    if (width === 320) {
      await page.evaluate(() => {
        document.documentElement.style.fontSize = "200%";
      });
      const [explore, connect] = await footer
        .locator("nav")
        .evaluateAll((items) =>
          items.map((item) => item.getBoundingClientRect().toJSON()),
        );
      expect(connect.top).toBeGreaterThanOrEqual(explore.bottom);
      expect(
        await footer.evaluate((el) => el.scrollWidth <= el.clientWidth),
      ).toBe(true);
    }
  });
}
