export const pageMetadata = {
  "/": {
    title:
      "Kadam Shah | Former Cricketer, Cricket Consultant & Cricket Entrepreneur",
    description:
      "Explore Kadam Shah’s cricket playing career, coaching and academy experience, cricket industry initiatives, and complementary IT background.",
  },
  "/about": {
    title: "About Kadam Shah | Cricket and Professional Journey",
    description:
      "Learn about Kadam Shah’s cricket journey since 2002, playing profile, coaches and mentors, IT experience, and current professional interests.",
  },
  "/playing-career": {
    title: "Playing Career | Kadam Shah Cricket Portfolio",
    description:
      "Review Kadam Shah’s cricket profile and career milestones, including district and university representation, selection trials, and 2011 World Cup net-bowling duties.",
  },
  "/achievements": {
    title: "Cricket Awards and Achievements | Kadam Shah",
    description:
      "See Kadam Shah’s CBCA Highest Run Scorer Award for 2010–2011 and Highest Wicket Taker Award for 2012–2013.",
  },
  "/coaching": {
    title: "Cricket Coaching and Academy Experience | Kadam Shah",
    description:
      "Explore Kadam Shah’s practical cricket coaching and academy management experience, alongside his professional coaching and sports management learning.",
  },
  "/cricket-industry": {
    title: "Cricket Industry and Entrepreneurship | Kadam Shah",
    description:
      "Learn about Kadam Shah’s previous Sportsgood venture, KhelXI Sports development initiative, and interests across cricket business and sports technology.",
  },
  "/it-experience": {
    title: "Professional Journey & Leadership | Kadam Shah",
    description:
      "Review Kadam Shah’s IT career in project management, Scrum, quality assurance and SEO, plus his certifications, education, and transferable capabilities.",
  },
  "/contact": {
    title: "Contact Kadam Shah | Cricket and Sports Collaboration",
    description:
      "Contact Kadam Shah by email, WhatsApp or LinkedIn about cricket coaching, academy operations, sports management, cricket business, or sports technology partnerships.",
  },
};

export const sharePath = (path) =>
  "/images/share-" + (path.slice(1) || "home") + ".jpg";
export function schema(path, site) {
  const page = pageMetadata[path];
  if (!page) return {};
  const url = site + path;
  const person = { "@id": site + "/#person" };
  const graph = [
    {
      "@type": "WebSite",
      "@id": site + "/#website",
      url: site + "/",
      name: "Kadam Shah Cricket Portfolio",
      publisher: person,
    },
    {
      "@type": ["/", "/about"].includes(path) ? "ProfilePage" : "WebPage",
      url,
      name: page.title,
      description: page.description,
      about: person,
      ...(["/", "/about"].includes(path) ? { mainEntity: person } : {}),
      image: site + sharePath(path),
    },
    {
      ...person,
      "@type": "Person",
      name: "Kadam Shah",
      url: site + "/about",
      image: site + "/images/kadam-shah-about-share.jpg",
      sameAs: [
        "https://www.linkedin.com/in/kadamshahh/",
        "https://www.instagram.com/kadam_shah/",
        "https://www.youtube.com/@kadamshah",
      ],
    },
  ];
  if (path !== "/")
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
        {
          "@type": "ListItem",
          position: 2,
          name: page.title.split(" | ")[0],
          item: url,
        },
      ],
    });
  return { "@context": "https://schema.org", "@graph": graph };
}
