export const pageMetadata = {
  "/": {
    title: "Kadam Shah | Cricket Coach in Ahmedabad & Online Mentor",
    description:
      "Meet Kadam Shah, former competitive cricketer, cricket coach and mentor in Ahmedabad and founder of KhelXI Sports. Explore his career and hybrid coaching services.",
  },
  "/about": {
    title: "About Kadam Shah | Cricketer, Coach & Entrepreneur",
    description:
      "Meet Kadam Shah, a former competitive cricketer, cricket coach and mentor from Ahmedabad, academy co-founder and founder of KhelXI Sports.",
  },
  "/playing-career": {
    title: "Playing Career & Cricket Journey | Kadam Shah",
    description:
      "Explore Kadam Shah's cricket career since 2002, Gujarat age-group and university cricket, KKR Talent Hunt selection and 2011 World Cup net-bowling experience.",
  },
  "/achievements": {
    title: "Cricket Achievements & Awards | Kadam Shah",
    description:
      "Discover Kadam Shah's cricket achievements, including CBCA Leading Run-Scorer and Leading Wicket-Taker awards, team honours and representative cricket milestones.",
  },
  "/coaching": {
    title: "Cricket Coach in Ahmedabad & Online Mentor | Kadam Shah",
    description:
      "Personal cricket coaching in Ahmedabad, fast-bowling training, batting fundamentals, video analysis and online cricket mentoring with Kadam Shah.",
  },
  "/cricket-industry": {
    title: "Cricket Industry & Entrepreneurship | Kadam Shah",
    description:
      "Explore Kadam Shah's cricket industry experience, Sportsgood journey, KhelXI Sports venture and collaboration interests in equipment, sportswear and technology.",
  },
  "/it-experience": {
    title: "IT Experience & Sports Leadership | Kadam Shah",
    description:
      "Explore Kadam Shah's nearly 15 years of IT experience in quality assurance, Agile and project management, with potential applications in cricket operations and sports management.",
  },
  "/contact": {
    title: "Contact Kadam Shah | Cricket Coach in Ahmedabad",
    description:
      "Contact Kadam Shah for personal cricket coaching in Ahmedabad, online cricket mentoring, academy development guidance and cricket business opportunities.",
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
