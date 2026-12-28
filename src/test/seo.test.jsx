import { schema, sharePath } from "../config/pages";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import App from "../App.jsx";
import { SITE_URL } from "../config/site";

const routes = [
  [
    "/",
    "Kadam Shah",
    "Kadam Shah | Former Cricketer, Cricket Consultant & Cricket Entrepreneur",
  ],
  [
    "/about",
    "About Kadam Shah",
    "About Kadam Shah | Cricket and Professional Journey",
  ],
  [
    "/playing-career",
    "Cricket Journey",
    "Playing Career | Kadam Shah Cricket Portfolio",
  ],
  [
    "/achievements",
    "Achievements & Recognition",
    "Cricket Awards and Achievements | Kadam Shah",
  ],
  [
    "/coaching",
    "Coaching & Academy Journey",
    "Cricket Coaching and Academy Experience | Kadam Shah",
  ],
  [
    "/cricket-industry",
    "Cricket Industry & Entrepreneurship",
    "Cricket Industry and Entrepreneurship | Kadam Shah",
  ],
  [
    "/it-experience",
    "Professional Journey & Leadership",
    "Professional Journey & Leadership | Kadam Shah",
  ],
  [
    "/contact",
    "Have a Conversation",
    "Contact Kadam Shah | Cricket and Sports Collaboration",
  ],
];

describe("search metadata and page semantics", () => {
  it.each(routes)(
    "sets a unique title, description and canonical URL for %s",
    async (path, heading, title) => {
      render(
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>,
      );

      expect(
        await screen.findByRole("heading", {
          name: heading,
          exact: true,
          level: 1,
        }),
      ).toBeTruthy();
      await waitFor(() => expect(document.title).toBe(title));
      expect(
        document.querySelector('meta[name="description"]')?.content.length,
      ).toBeGreaterThan(40);
      expect(document.querySelector('link[rel="canonical"]')?.href).toBe(
        `${SITE_URL}${path}`,
      );
      expect(document.querySelector('meta[property="og:url"]')?.content).toBe(
        `${SITE_URL}${path}`,
      );
    },
  );

  it("marks unknown routes as noindex and removes the homepage canonical", async () => {
    render(
      <MemoryRouter initialEntries={["/unknown-route"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "Page Not Found", level: 1 }),
    ).toBeTruthy();
    await waitFor(() =>
      expect(document.title).toBe(
        "Page Not Found | Kadam Shah Cricket Portfolio",
      ),
    );
    expect(document.querySelector('meta[name="robots"]')?.content).toBe(
      "noindex,follow",
    );
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it("provides valid Person, WebSite and ProfilePage JSON-LD for confirmed public information", () => {
    const structuredData = schema("/", SITE_URL);
    const entities = structuredData["@graph"];
    expect(entities.map((entity) => entity["@type"])).toEqual([
      "WebSite",
      "ProfilePage",
      "Person",
    ]);

    const person = entities.find((entity) => entity["@type"] === "Person");
    expect(person.name).toBe("Kadam Shah");
    expect(person.sameAs).toContain("https://www.linkedin.com/in/kadamshahh/");
    expect(person.url).toBe(`${SITE_URL}/about`);
    expect(sharePath("/")).toBe("/images/share-home.jpg");
  });
});
