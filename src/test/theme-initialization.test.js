import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import { afterEach, describe, expect, it, vi } from "vitest";

const indexHtml = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const initializerMatch = indexHtml.match(/<script src="\/theme.js"/);
const initializerScript = readFileSync(
  resolve(process.cwd(), "public/theme.js"),
  "utf8",
);
let dom;

function runInitializer({
  systemPreference = "dark",
  savedPreference,
  matchMediaFails = false,
  storageReadFails = false,
} = {}) {
  dom = new JSDOM(indexHtml, {
    url: "http://localhost/",
    runScripts: "outside-only",
  });

  const matchMedia = vi.fn(() => {
    if (matchMediaFails) {
      throw new Error("matchMedia unavailable");
    }

    return { matches: systemPreference === "light" };
  });

  Object.defineProperty(dom.window, "matchMedia", {
    configurable: true,
    value: matchMedia,
  });

  if (savedPreference !== undefined) {
    dom.window.localStorage.setItem("theme", savedPreference);
  }

  if (storageReadFails) {
    vi.spyOn(dom.window.Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("localStorage unavailable");
    });
  }

  dom.window.eval(initializerScript);
  return dom.window.document.documentElement.getAttribute("data-theme");
}

afterEach(() => {
  vi.restoreAllMocks();
  dom?.window.close();
  dom = undefined;
});

describe("early theme initialization", () => {
  it("defaults to light with a dark system preference on a first visit", () => {
    expect(runInitializer({ systemPreference: "dark" })).toBe("light");
  });

  it("uses the system light preference on a first visit", () => {
    expect(runInitializer({ systemPreference: "light" })).toBe("light");
  });

  it("defaults to light when matchMedia fails", () => {
    expect(runInitializer({ matchMediaFails: true })).toBe("light");
  });

  it("lets a saved light preference override a dark system preference", () => {
    expect(
      runInitializer({ systemPreference: "dark", savedPreference: "light" }),
    ).toBe("light");
  });

  it("lets a saved dark preference override a light system preference", () => {
    expect(
      runInitializer({ systemPreference: "light", savedPreference: "dark" }),
    ).toBe("dark");
  });

  it("falls back to the system preference for an invalid saved value", () => {
    expect(
      runInitializer({ systemPreference: "light", savedPreference: "sepia" }),
    ).toBe("light");
  });

  it("falls back safely when localStorage reads fail", () => {
    expect(
      runInitializer({ systemPreference: "light", storageReadFails: true }),
    ).toBe("light");
  });

  it("runs the extracted head initializer before the React module entry point", () => {
    expect(initializerMatch).not.toBeNull();
    const moduleEntryIndex = indexHtml.indexOf(
      '<script type="module" src="/src/main.jsx"></script>',
    );
    expect(initializerMatch.index).toBeLessThan(moduleEntryIndex);

    expect(runInitializer({ systemPreference: "light" })).toBe("light");
    expect(dom.window.document.querySelector("#root").childElementCount).toBe(
      0,
    );
  });
});
