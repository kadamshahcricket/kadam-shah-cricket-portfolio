import { schema, sharePath } from "../config/pages";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import App from "../App.jsx";
import PageMetadata from "../components/PageMetadata.jsx";
import { SITE_URL } from "../config/site";

const routes = [
  [
    "/",
    "Kadam Shah.",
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

function expectSocialImages(path, title) {
  for (const [attribute, key] of [
    ["property", "og:image"],
    ["name", "twitter:image"],
  ]) {
    for (const [tag, value] of [
      [key, SITE_URL + sharePath(path)],
      [key + ":alt", title],
    ]) {
      const matches = document.head.querySelectorAll(
        `meta[${attribute}="${tag}"]`,
      );
      expect([...matches].map((node) => node.content)).toEqual([value]);
    }
  }
}

describe("search metadata and page semantics", () => {
  it.each(routes)(
    "sets a unique title, description and canonical URL for %s",
    async (path, heading, title, description) => {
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
      expectSocialImages(path, title);
      expect(document.querySelector('meta[name="description"]')?.content).toBe(
        description,
      );
      expect(document.querySelector('link[rel="canonical"]')?.href).toBe(
        `${SITE_URL}${path}`,
      );
      expect(document.querySelector('meta[property="og:url"]')?.content).toBe(
        `${SITE_URL}${path}`,
      );
    },
  );

  it("updates the original social image tags in place across repeated visits", () => {
    const tags = () => [...document.head.querySelectorAll("meta")];
    render(
      <MemoryRouter initialEntries={["/"]}>
        <PageMetadata />
        <Link to="/about">Test About</Link>
        <Link to="/">Test Home</Link>
      </MemoryRouter>,
    );
    const original = tags();
    for (const [path, , title] of [routes[1], routes[0], routes[1]]) {
      fireEvent.click(
        screen.getByText(path === "/" ? "Test Home" : "Test About"),
      );
      expectSocialImages(path, title);
      expect(tags()).toHaveLength(original.length);
      tags().forEach((tag, index) => expect(tag).toBe(original[index]));
    }
  });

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
