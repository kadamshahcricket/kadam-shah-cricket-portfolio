import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Link, MemoryRouter, useNavigate } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App.jsx";

function renderAtPath(path, additionalContent = null) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      {additionalContent}
    </MemoryRouter>,
  );
}

function HistoryControls() {
  const navigate = useNavigate();

  return (
    <div>
      <button onClick={() => navigate(-1)}>Test Back</button>
      <button onClick={() => navigate(1)}>Test Forward</button>
    </div>
  );
}

function HashNavigationLink() {
  return <Link to="/#home-about">Jump to About preview</Link>;
}

function setScrollY(top) {
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    value: top,
  });
  window.dispatchEvent(new Event("scroll"));
}

function mockScrollTo() {
  return vi.spyOn(window, "scrollTo").mockImplementation((position, top) => {
    setScrollY(typeof position === "number" ? top : position.top);
  });
}

beforeEach(() => {
  setScrollY(0);
});

afterEach(() => {
  vi.restoreAllMocks();
  setScrollY(0);
});

describe("portfolio routes", () => {
  it("renders the concise homepage previews with one shared layout", () => {
    const { container } = renderAtPath("/");

    expect(
      screen.getByRole("heading", { level: 1, name: "Kadam Shah" }),
    ).toBeTruthy();
    expect(screen.getByText("Cricket Coach & Mentor.")).toBeTruthy();
    expect(screen.getByText("Ahmedabad · In-person & online")).toBeTruthy();
    const heroPhoto = screen.getByRole("img", {
      name: "Kadam Shah in cricket whites tossing a red cricket ball on a cricket ground.",
    });
    expect(heroPhoto.getAttribute("src")).toBe(
      "/images/kadam-shah-cricket-hero.webp",
    );
    expect(heroPhoto.getAttribute("width")).toBe("1200");
    expect(heroPhoto.getAttribute("height")).toBe("1600");
    expect(heroPhoto.getAttribute("loading")).toBe("eager");
    expect(heroPhoto.getAttribute("fetchpriority")).toBe("high");
    expect(container.querySelectorAll(".homepage > section")).toHaveLength(8);
    expect(
      within(screen.getByRole("main"))
        .getAllByRole("heading", { level: 2 })
        .map((h) => h.textContent),
    ).toEqual([
      "What brings you here?",
      "My Cricket Journey",
      "Achievements & Recognition",
      "Cricket Coaching & Mentoring",
      "Coaching Philosophy & Academy Experience",
      "Beyond the Cricket Field",
      "Let's Talk Cricket.",
    ]);
    expect(screen.getByText("KhelXI Sports · In development")).toBeTruthy();
    expect(container.querySelector(".career-timeline")).toBeNull();
    expect(container.querySelector(".achievements-grid")).toBeNull();
    expect(container.querySelectorAll(".navbar")).toHaveLength(1);
    expect(container.querySelectorAll(".footer")).toHaveLength(1);
  });

  it("links homepage previews and Hero calls to their dedicated routes", () => {
    renderAtPath("/");

    for (const [name, href] of [
      ["About Me", "/about"],
      ["Explore My Playing Career", "/playing-career"],
      ["Explore My Achievements", "/achievements"],
      ["Explore All Coaching Services", "/coaching"],
      ["Explore Cricket Ventures", "/cricket-industry"],
      ["Explore My Professional Journey", "/it-experience"],
      ["Contact", "/contact"],
    ]) {
      const matches = screen.getAllByRole("link", { name, exact: true });
      for (const link of matches) expect(link.getAttribute("href")).toBe(href);
    }
  });
  it("keeps the three visitor paths and both coaching enquiry links", () => {
    const { container } = renderAtPath("/");
    expect(
      [...container.querySelectorAll(".home-three a")].map((a) => a.pathname),
    ).toEqual(["/coaching", "/playing-career", "/contact"]);
    const bookings = screen.getAllByRole("link", {
      name: /Book a Coaching Session/,
    });
    expect(bookings).toHaveLength(2);
    expect(bookings[0].href).toBe(bookings[1].href);
    expect(new URL(bookings[0].href).searchParams.get("text")).toBe(
      "Hello Kadam,\n\nI am interested in cricket coaching and would like to know more about your sessions and availability.",
    );
    expect(screen.getByRole("link", { name: "Discover My Journey" }).hash).toBe(
      "#journey",
    );
  });
  it.each([
    ["/about", "About Kadam Shah"],
    ["/playing-career", "My Cricket Journey Since 2002"],
    ["/achievements", "Cricket Honours & Achievements"],
    ["/coaching", "Cricket Coaching & Mentoring in Ahmedabad"],
    ["/cricket-industry", "Cricket Industry & Entrepreneurship"],
    ["/it-experience", "IT Experience & Leadership"],
    ["/contact", "Let's Talk Cricket."],
  ])("renders %s directly with the shared layout", (path, heading) => {
    const { container } = renderAtPath(path);

    expect(screen.getByRole("heading", { name: heading })).toBeTruthy();
    expect(container.querySelectorAll(".navbar")).toHaveLength(1);
    expect(container.querySelectorAll(".footer")).toHaveLength(1);
  });

  it("presents the About page with one H1 and distinct mentor groups", () => {
    renderAtPath("/about");

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "About Kadam Shah" }),
    ).toBeTruthy();
    const portrait = screen.getByRole("img", {
      name: "Portrait of Kadam Shah",
    });
    expect(portrait.getAttribute("src")).toBe("/images/kadam-shah-about.webp");
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "My Cricket Journey",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { level: 2, name: "Coaches & Mentors" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Life Beyond the Cricket Field",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { level: 2, name: "My Direction Today" }),
    ).toBeTruthy();

    const cricketJourney = screen.getByRole("region", {
      name: "My Cricket Journey",
    });
    expect(
      within(cricketJourney).getByText(/began in 2002, at the age of 13/),
    ).toBeTruthy();
    expect(
      within(cricketJourney).getByText("Right-arm fast bowler", {
        exact: true,
      }),
    ).toBeTruthy();
    expect(
      within(cricketJourney).getByText("Bowling-first all-rounder", {
        exact: true,
      }),
    ).toBeTruthy();
    expect(
      within(cricketJourney).getByText("Nos. 4, 5 and 6", { exact: true }),
    ).toBeTruthy();

    const personalCoaches = screen.getByRole("region", {
      name: "Coaches I trained and played under",
    });
    const gcaStaff = screen.getByRole("region", {
      name: "Gujarat Cricket Association coaching staff",
    });
    expect(within(personalCoaches).getByText("Valera Sir")).toBeTruthy();
    expect(within(personalCoaches).getByText("Govind Panchasra")).toBeTruthy();
    expect(within(personalCoaches).getByText("Kishor Sir")).toBeTruthy();
    expect(within(personalCoaches).getByText("Kalpesh Sir")).toBeTruthy();
    expect(within(gcaStaff).getByText("Mukund Parmar")).toBeTruthy();
    expect(within(gcaStaff).getByText("Anshuman Gaekwad")).toBeTruthy();
    expect(within(gcaStaff).getByText("Chetan Sir")).toBeTruthy();
    expect(within(gcaStaff).getByText("Bhavin Mehta")).toBeTruthy();
    expect(
      screen.getByText(/nearly 15 years in the IT industry/i),
    ).toBeTruthy();
  });

  it("presents the approved Playing Career milestones without implying trial selection", () => {
    renderAtPath("/playing-career");

    const timeline = screen.getByRole("list", { name: "Career milestones" });
    for (const [period, name, body] of [
      [
        "2002",
        "Beginning of My Cricket Journey",
        "I began cricket training at Sardar Patel Stadium in Ahmedabad at the age of 13 under the guidance of Valera Sir, developing the fundamentals of fast bowling, batting, fitness and discipline.",
      ],
      [
        "2002–03 · January 2003",
        "Gujarat Under-14 Representation",
        "Represented Gujarat at the Under-14 National School Games held in Vijayawada, Andhra Pradesh.",
      ],
      [
        "8–28 May 2003",
        "Sports Authority of Gujarat Coaching Camp",
        "Participated in a structured cricket coaching camp organised by the Sports Authority of Gujarat, gaining further exposure to organised training and player development.",
      ],
      [
        "September 2003 & September 2004",
        "Gujarat Under-15 Selection Trials",
        "Attended Gujarat Under-15 cricket selection trials in two consecutive years, gaining valuable experience in competitive age-group selection processes.",
      ],
      [
        "2–3 September 2008",
        "Kolkata Knight Riders Talent Hunt",
        "Selected for the Kolkata Knight Riders Talent Hunt held at ADSA Railway Ground, Ahmedabad, organised by Omtex Sports Academy.",
      ],
      [
        "2009–10 & 2011–12",
        "Gujarat University Cricket",
        "Represented Gujarat University in inter-university cricket competitions, contributing as a fast-bowling all-rounder.",
      ],
      [
        "2010–11",
        "CBCA Leading Run-Scorer",
        "Received the CBCA Leading Run-Scorer award, presented by Narendra Modi.",
      ],
      [
        "2011",
        "ICC Cricket World Cup — Net-Bowling Experience",
        "Selected by the Gujarat Cricket Association for net-bowling duties during the 2011 ICC Cricket World Cup in Ahmedabad, gaining first-hand exposure to international cricket preparation.",
      ],
      [
        "2011–12",
        "Inter-Zonal Championship",
        "Member of the college cricket team that won the Inter-Zonal Championship during the 2011–12 season.",
      ],
      [
        "2011–12 & 2012–13",
        "GCA Inter-District Cricket",
        "Participated in Gujarat Cricket Association inter-district cricket competitions.",
      ],
      [
        "2012–13",
        "CBCA Leading Wicket-Taker",
        "Received the CBCA Leading Wicket-Taker award, presented by Narhari Amin.",
      ],
      [
        "April 2017",
        "Transition Towards Coaching",
        "Co-founded Balance Cricket Academy, later renamed GETABAT Cricket Academy, while continuing my involvement in competitive cricket.",
      ],
    ]) {
      expect(within(timeline).getByText(period)).toBeTruthy();
      expect(within(timeline).getByText(name)).toBeTruthy();
      expect(within(timeline).getByText(body)).toBeTruthy();
    }
    for (const name of [
      "Ahmedabad District Under-15 Cricket",
      "Ahmedabad District Under-19 Cricket",
      "Senior District Cricket",
      "GCA-organised Tournaments",
      "Private Cricket Tournaments",
      "Corporate Cricket",
      "I had the opportunity to bowl in practice sessions involving India, Australia, Zimbabwe and New Zealand. Among the experiences I remember most were sharing practice sessions with international bowlers such as Zaheer Khan, Munaf Patel, S. Sreesanth, Brett Lee and Shane Watson.",
      "I also had opportunities to bowl to Indian international cricketers including Gautam Gambhir, Virender Sehwag, Yuvraj Singh, MS Dhoni and Virat Kohli.",
      "I also had the opportunity to bowl during West Indies team practice sessions in Ahmedabad on a separate occasion, further expanding my exposure to international cricket preparation.",
      "My regular involvement in competitive cricket gradually reduced before the COVID-19 pandemic. However, my interest in the game continued through coaching, academy development, cricket equipment and sports entrepreneurship.",
    ])
      expect(screen.getByText(name)).toBeTruthy();
    expect(timeline.textContent).not.toContain("West Indies");
    expect(screen.getByText("Right-handed batsman")).toBeTruthy();
    expect(screen.getByText("Bowling-first all-rounder")).toBeTruthy();
    expect(screen.getByText("Nos. 4, 5 and 6")).toBeTruthy();
    expect(timeline.textContent).not.toMatch(
      /selected for the Gujarat Under-15 team|KKR squad/i,
    );
  });

  it("presents the two CBCA awards separately from career milestones", () => {
    const { container } = renderAtPath("/achievements");

    expect(screen.getByText("Recognition")).toBeTruthy();
    expect(container.querySelectorAll(".achievement-card")).toHaveLength(2);
    for (const [i, season] of ["2010–11", "2012–13"].entries())
      expect(
        container.querySelectorAll(".achievement-card small")[i].textContent,
      ).toBe("CBCA · " + season);
    expect(
      screen.getByRole("heading", {
        name: "Leading Run-Scorer",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        name: "Leading Wicket-Taker",
      }),
    ).toBeTruthy();
    expect(
      within(container.querySelector(".awards")).getByText(
        /Presented by: Narendra Modi/,
      ),
    ).toBeTruthy();
    expect(
      within(container.querySelector(".awards")).getByText(
        /Presented by: Narhari Amin/,
      ),
    ).toBeTruthy();
    expect(
      screen.getByRole("img", {
        name: /Highest Run Scorer Award from Narendra Modi/,
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("img", {
        name: /Highest Wicket-Taker Award from Narhari Amin/,
      }),
    ).toBeTruthy();
  });

  it("presents coaching experience, academy management and learning accurately", () => {
    renderAtPath("/coaching");

    for (const text of [
      "Cricket Coaching & Mentoring Services",
      "Personal Cricket Coaching",
      "Fast-Bowling Coaching",
      "Batting Fundamentals",
      "Online Cricket Mentoring",
      "Cricket Video Analysis",
      "Cricket Career Guidance",
      "Cricket Academy Development Guidance",
      "Building a Cricket Learning Environment",
      "Balance Cricket Academy — Later GETABAT Cricket Academy; Co-founded in April 2017",
      "In April 2017, I co-founded Balance Cricket Academy, which later became GETABAT Cricket Academy.",
      "While continuing my playing career, I was actively involved in coaching, student admissions and day-to-day operations. At our peak, the academy had approximately 50 students.",
      "Our training activities included batting and bowling drills, net sessions, open nets, practice matches, recovery and yoga sessions. There were also occasions when experienced state and Ranji Trophy players joined practice activities.",
      "One of the biggest challenges was maintaining the academy premises and ensuring basic facilities, practice nets, equipment, ground staff and a positive training environment.",
      "Coaching Qualifications & Professional Development",
      "ICC Coaching Foundation Certificate",
      "International Cricket Council; completed 17 December 2026.",
      "Cricket Coach Skills Programme",
      "Beep Learning; completed and passed skill assessment.",
      "Sports Management Fundamentals",
      "Beep Learning; completed 15 December 2026.",
    ])
      expect(screen.getByText(text)).toBeTruthy();
    expect(
      screen.queryByText(
        /ICC Level 2|Level 3|current academy owner|active coaching appointment/i,
      ),
    ).toBeNull();
  });

  it("presents Sportsgood as a past venture and KhelXI as an unlaunched initiative", () => {
    const { container } = renderAtPath("/cricket-industry");

    const industryCards = container.querySelectorAll(".industry-card");
    expect(industryCards).toHaveLength(3);
    expect(screen.getByRole("heading", { name: "Sportsgood" })).toBeTruthy();
    for (const [index, expected] of [
      [
        "2012–2018/19 · Previous venture",
        "I co-founded Sportsgood in 2012, focusing on cricket apparel, equipment and related sports products.",
        "Through Sportsgood, I gained hands-on experience in supplier coordination, product sourcing, manufacturing coordination, sales and customer relationships.",
      ],
      [
        "KhelXI Sports",
        "Founder · In development",
        "The initial focus is sportswear, with future opportunities in cricket equipment and the wider sports industry.",
        "The brand has not yet commercially launched.",
      ],
      [
        "Professional Collaboration Areas",
        "Cricket Equipment & Sportswear",
        "Sports Business Partnerships",
        "Sports Technology",
      ],
    ].entries())
      for (const text of expected)
        expect(within(industryCards[index]).getByText(text)).toBeTruthy();
    expect(industryCards[2].querySelectorAll("article")).toHaveLength(3);
  });

  it("presents the approved IT history, capabilities, certifications and education", () => {
    renderAtPath("/it-experience");

    const employmentHistory = screen.getByRole("list", {
      name: "Employment history",
    });
    expect(within(employmentHistory).getByText("Project Manager")).toBeTruthy();
    expect(
      within(employmentHistory).getByText("September 2025 – February 2026"),
    ).toBeTruthy();
    expect(
      within(employmentHistory).getByText("Assistant Project Manager"),
    ).toBeTruthy();
    expect(
      within(employmentHistory).getByText("Project Manager / Scrum Master"),
    ).toBeTruthy();
    expect(
      within(employmentHistory).getByText("Senior Quality Analyst"),
    ).toBeTruthy();
    expect(
      within(employmentHistory).getByText("Voing Technologies"),
    ).toBeTruthy();
    expect(
      within(employmentHistory).getAllByText("IndiaNIC Infotech Ltd."),
    ).toHaveLength(2);
    expect(
      within(employmentHistory).getByText("SEO Executive → Senior SEO"),
    ).toBeTruthy();

    for (const text of [
      "These are potential applications of my professional experience, not claims of completed sports technology projects or consulting engagements.",
      "Bachelor of Commerce (B.Com), Gujarat University, 2010.",
      "Certified ScrumMaster (CSM), Scrum Alliance.",
      "Scrum Fundamentals, SCRUMstudy.",
      "AI & Agility, Scrum Alliance — Professional development.",
      "Generative AI for Project Management, Project Management Institute (PMI) — Professional development.",
    ])
      expect(screen.getByText(text)).toBeTruthy();
    expect(screen.getByText("3+").parentElement.textContent).toContain(
      "3+ Years in Project Management & Agile",
    );
    expect(screen.queryByText(/PMI-CPMAI/)).toBeNull();
  });

  it("provides accessible functional email and LinkedIn contact links", () => {
    renderAtPath("/contact");

    expect(
      screen
        .getByRole("link", {
          name: "Email: kadamshahcric@gmail.com",
        })
        .getAttribute("href"),
    ).toBe("mailto:kadamshahcric@gmail.com");
    expect(
      screen
        .getByRole("link", {
          name: "LinkedIn (opens in new tab)",
        })
        .getAttribute("href"),
    ).toBe("https://www.linkedin.com/in/kadamshahh/");
    for (const text of [
      "For parents, beginners, developing players and competitive cricketers looking for personal coaching, fast-bowling guidance, batting fundamentals, video analysis or online mentoring.",
      "For academies, clubs, manufacturers and sports businesses interested in equipment sourcing, sportswear, academy development and potential sports technology collaborations.",
      "Open to conversations involving cricket coaching, sports management, academy operations, leadership and technology-enabled opportunities across India and internationally.",
      "For children, enquiries should be made by a parent or guardian. Please do not include sensitive personal or medical information.",
    ])
      expect(screen.getByText(text)).toBeTruthy();
    expect(
      screen
        .getByText("Phone & WhatsApp: +91 95100 37787")
        .getAttribute("href"),
    ).toBe("tel:+919510037787");
  });

  it("renders a not-found page with a working home link", () => {
    renderAtPath("/unknown-route");

    expect(
      screen.getByRole("heading", { name: "Page Not Found" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Return to Home" }).getAttribute("href"),
    ).toBe("/");
  });

  it("scrolls to the top and focuses main content after route navigation", async () => {
    const user = userEvent.setup();
    const scrollTo = mockScrollTo();
    renderAtPath("/");
    setScrollY(420);

    const navigation = within(
      screen.getByRole("navigation", { name: "Main navigation" }),
    );
    await user.click(navigation.getByRole("link", { name: "About" }));

    await waitFor(() => {
      expect(scrollTo).toHaveBeenCalledWith({
        left: 0,
        top: 0,
        behavior: "instant",
      });
    });
    expect(document.activeElement).toBe(
      document.getElementById("main-content"),
    );
  });

  it("captures scroll events by history entry and restores them on Back and Forward", async () => {
    const user = userEvent.setup();
    const scrollTo = mockScrollTo();
    renderAtPath("/", <HistoryControls />);
    setScrollY(360);

    const navigation = within(
      screen.getByRole("navigation", { name: "Main navigation" }),
    );
    await user.click(navigation.getByRole("link", { name: "About" }));
    await waitFor(() =>
      expect(scrollTo).toHaveBeenCalledWith({
        left: 0,
        top: 0,
        behavior: "instant",
      }),
    );

    setScrollY(210);
    await user.click(screen.getByRole("button", { name: "Test Back" }));
    await waitFor(() =>
      expect(scrollTo).toHaveBeenLastCalledWith({
        left: 0,
        top: 360,
        behavior: "instant",
      }),
    );

    setScrollY(480);
    await user.click(screen.getByRole("button", { name: "Test Forward" }));
    await waitFor(() =>
      expect(scrollTo).toHaveBeenLastCalledWith({
        left: 0,
        top: 210,
        behavior: "instant",
      }),
    );
  });

  it("scrolls to hash targets without moving focus to the main content", async () => {
    const user = userEvent.setup();
    const scrollTo = mockScrollTo();
    const { container } = renderAtPath("/", <HashNavigationLink />);
    const target = container.querySelector("#home-about");
    target.scrollIntoView = vi.fn();
    const hashLink = screen.getByRole("link", {
      name: "Jump to About preview",
    });

    await user.click(hashLink);

    await waitFor(() => expect(target.scrollIntoView).toHaveBeenCalledOnce());
    expect(document.activeElement).toBe(hashLink);
    expect(scrollTo).not.toHaveBeenCalled();
  });
});

it("preserves the footer destinations and accessible SVG controls", () => {
  renderAtPath("/");
  const footer = screen.getByRole("contentinfo");
  const scope = within(footer);
  for (const name of ["Explore", "Connect"]) {
    expect(scope.getByRole("navigation", { name })).toBeTruthy();
  }
  expect(
    within(footer.querySelector(".footer-columns"))
      .getAllByRole("link")
      .map((a) => a.getAttribute("href")),
  ).toEqual([
    "/",
    "https://www.linkedin.com/in/kadamshahh/",
    "https://www.instagram.com/kadam_shah/",
    "https://www.facebook.com/kadamshah24",
    "https://www.youtube.com/@kadamshah",
    "/about",
    "/playing-career",
    "/achievements",
    "/coaching",
    "/contact#professional-opportunities",
    "https://wa.me/919510037787?text=" +
      encodeURIComponent(
        "Hello Kadam,\n\nI came across your website and would like to connect with you.",
      ),
    "mailto:kadamshahcric@gmail.com",
    "/contact",
  ]);
  for (const platform of ["LinkedIn", "Instagram", "Facebook", "YouTube"]) {
    const link = scope.getByRole("link", { name: new RegExp(platform) });
    expect(link.querySelector("svg")).toHaveProperty("ariaHidden", "true");
  }
  expect(
    scope.getByRole("button", { name: "Back to top" }).querySelector("svg"),
  ).toHaveProperty("ariaHidden", "true");
  expect(footer.querySelector(".word").textContent).toBe("KADAM SHAH");
});
