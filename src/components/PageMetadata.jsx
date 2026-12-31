import { useEffect } from "react";
import { useLocation } from "react-router";
import { SITE_URL } from "../config/site";

import { pageMetadata, sharePath, schema } from "../config/pages";
function setMeta(selector, attribute, key, value) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement(
      selector.startsWith("meta") ? "meta" : "link",
    );
    document.head.append(element);
  }

  element.setAttribute(attribute, key);
  element.setAttribute("content", value);
}

function PageMetadata() {
  const { pathname } = useLocation();
  const pagePath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";

  useEffect(() => {
    const page = pageMetadata[pagePath];
    const isNotFound = !page;
    const metadata = page ?? {
      title: "Page Not Found | Kadam Shah Cricket Portfolio",
      description:
        "The requested page was not found on Kadam Shah’s cricket portfolio.",
    };

    document.title = metadata.title;
    const data = document.querySelector("#structured");
    if (data) data.textContent = JSON.stringify(schema(pagePath, SITE_URL));
    if (page) {
      for (const [key, attr] of [
        ["og:image", "property"],
        ["twitter:image", "name"],
      ]) {
        setMeta(
          "meta[" + attr + '="' + key + '"]',
          attr,
          key,
          SITE_URL + sharePath(pagePath),
        );
        const altKey = key + ":alt";
        setMeta(`meta[${attr}="${altKey}"]`, attr, altKey, page.title);
      }
    }
    setMeta(
      'meta[name="description"]',
      "name",
      "description",
      metadata.description,
    );
    setMeta(
      'meta[property="og:title"]',
      "property",
      "og:title",
      metadata.title,
    );
    setMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      metadata.description,
    );
    setMeta(
      'meta[name="twitter:title"]',
      "name",
      "twitter:title",
      metadata.title,
    );
    setMeta(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      metadata.description,
    );

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (isNotFound) {
      canonical?.remove();
      setMeta('meta[name="robots"]', "name", "robots", "noindex,follow");
      return;
    }

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = `${SITE_URL}${pagePath}`;
    setMeta('meta[property="og:url"]', "property", "og:url", canonical.href);

    if (!document.head.querySelector("[data-preview]"))
      document.head.querySelector('meta[name="robots"]')?.remove();
  }, [pagePath]);

  return null;
}

export default PageMetadata;
