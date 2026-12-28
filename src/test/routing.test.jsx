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

    expect(screen.getByRole("heading", { name: "Kadam Shah" })).toBeTruthy();
    expect(
      screen.getByText(/Former Cricketer.*Cricket Consultant/),
    ).toBeTruthy();
    expect(screen.getByText(/Ahmedabad.*Cricket since 2002/)).toBeTruthy();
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
    const heroHighlights = within(container).getByRole("list", {
      name: "Career highlights",
    });
    expect(within(heroHighlights).getAllByRole("listitem")).toHaveLength(3);
    expect(
      within(heroHighlights).getByText("2002", { exact: true }),
    ).toBeTruthy();
    expect(
      within(heroHighlights).getByText("Cricket journey begins"),
    ).toBeTruthy();
    expect(
      within(heroHighlights).getByText("2011", { exact: true }),
    ).toBeTruthy();
    expect(
      within(heroHighlights).getByText("World Cup net bowler"),
    ).toBeTruthy();
    expect(
      within(heroHighlights).getByText("2017", { exact: true }),
    ).toBeTruthy();
    expect(within(heroHighlights).getByText("Academy co-founder")).toBeTruthy();
    for (const name of [
      /Built on the game/,
      /Earned on the field/,
      /From player/,
      /Building KhelXI/,
      /Experience/,
      /Let’s talk cricket/,
    ])
      expect(screen.getByRole("heading", { name })).toBeTruthy();
    expect(container.querySelector(".career-timeline")).toBeNull();
    expect(container.querySelector(".achievements-grid")).toBeNull();
    expect(container.querySelectorAll(".navbar")).toHaveLength(1);
    expect(container.querySelectorAll(".footer")).toHaveLength(1);
  });

  it("links homepage previews and Hero calls to their dedicated routes", () => {
    renderAtPath("/");

    for (const [name, href] of [
      ["My journey", "/about"],
      ["Explore my journey", "/playing-career"],
      ["Award archive", "/achievements"],
      ["Academy & qualifications", "/coaching"],
      ["Explore both ventures", "/cricket-industry"],
      ["View professional journey", "/it-experience"],
      ["Let’s connect", "/contact"],
    ]) {
      expect(
        screen
          .getByRole("link", { name: new RegExp("^" + name) })
          .getAttribute("href"),
      ).toBe(href);
    }
  });
  it.each([
    ["/about", "About Kadam Shah"],
    ["/playing-career", "Cricket Journey"],
    ["/achievements", "Achievements & Recognition"],
    ["/coaching", "Coaching & Academy Journey"],
    ["/cricket-industry", "Cricket Industry & Entrepreneurship"],
    ["/it-experience", "Professional Journey & Leadership"],
    ["/contact", "Have a Conversation"],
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
        name: "A Journey Shaped by Cricket",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { level: 2, name: "Coaches & Mentors" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Beyond the Cricket Field",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { level: 2, name: "My Direction Today" }),
    ).toBeTruthy();

    const cricketJourney = screen.getByRole("region", {
      name: "A Journey Shaped by Cricket",
    });
    expect(
      within(cricketJourney).getByText(
        /Sardar Patel Stadium in Ahmedabad in 2002/,
      ),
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
      screen.getByText(/more than 15 years of experience in the IT industry/i),
    ).toBeTruthy();
  });

  it("presents the approved Playing Career milestones without implying trial selection", () => {
    renderAtPath("/playing-career");

    const timeline = screen.getByRole("list", { name: "Career milestones" });
    expect(
      within(timeline).getByText(
        /Sardar Patel Stadium in Ahmedabad under Valera Sir/,
      ),
    ).toBeTruthy();
    expect(within(timeline).getByText(/January 2003/)).toBeTruthy();
    expect(within(timeline).getByText(/May 2003/)).toBeTruthy();
    expect(
      within(timeline).getByText(/September 2003 and again in September 2004/),
    ).toBeTruthy();
    expect(
      within(timeline).getByText(
        /Under-15, Under-19 and Senior District cricket/,
      ),
    ).toBeTruthy();
    expect(
      within(timeline).getByText(/Gujarat University in competitive cricket/),
    ).toBeTruthy();
    expect(
      within(timeline).getByText(/private\/open tournaments across Gujarat/),
    ).toBeTruthy();
    expect(
      within(timeline).getByText(/received a Certificate of Participation/),
    ).toBeTruthy();
    expect(
      within(timeline).getByText(
        /net-bowling duties during the 2011 ICC Cricket World Cup/,
      ),
    ).toBeTruthy();
    expect(
      within(timeline).getByText(
        /Balance Cricket Academy, later known as GETABAT Cricket Academy/,
      ),
    ).toBeTruthy();
    expect(
      within(timeline).getByText(
        /personally conducted coaching sessions and managed academy operations/,
      ),
    ).toBeTruthy();
    expect(
      within(timeline).getByText(/gradually ended before COVID-19/),
    ).toBeTruthy();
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
    expect(
      screen.getByRole("heading", { name: "Highest Run Scorer" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Highest Wicket Taker" }),
    ).toBeTruthy();
    expect(within(container.querySelector(".awards")).getByText(/Presented by Narendra Modi/)).toBeTruthy();
    expect(within(container.querySelector(".awards")).getByText(/Presented by Narhari Amin/)).toBeTruthy();
    expect(
      screen.getByRole("img", {
        name: /Highest Run Scorer Award from Narendra Modi/,
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("img", {
        name: /Highest Wicket Taker Award from Narhari Amin/,
      }),
    ).toBeTruthy();
  });

  it("presents coaching experience, academy management and learning accurately", () => {
    renderAtPath("/coaching");

    expect(screen.getByText("Cricket Coach in Development")).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Practical Coaching Experience" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Professional Learning" }),
    ).toBeTruthy();
    expect(screen.getByText(/FOUNDED APRIL 2017/)).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Balance Cricket Academy" }),
    ).toBeTruthy();
    expect(
      screen.getByText(/later known as GETABAT Cricket Academy/),
    ).toBeTruthy();
    expect(
      screen.getByText(
        /personally conducted coaching sessions and managed academy operations while continuing my playing career/,
      ),
    ).toBeTruthy();
    expect(screen.getByText("Player Development")).toBeTruthy();
    expect(screen.getByText("Training Sessions")).toBeTruthy();
    expect(screen.getByText("Admissions & Operations")).toBeTruthy();
    expect(
      screen.getByText(
        /Approximately 50 students across the academy management period/,
      ),
    ).toBeTruthy();
    expect(screen.getByText("Completed 17 December 2026.")).toBeTruthy();
    expect(
      screen.getByText(
        /Completed through Beep Learning and passed the skill test/,
      ),
    ).toBeTruthy();
    expect(screen.getByText("Completed a course through Beep.")).toBeTruthy();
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
    expect(
      within(industryCards[0]).getByText(
        /Previous venture · circa 2012–2018\/19/,
      ),
    ).toBeTruthy();
    expect(
      within(industryCards[0]).getByText(
        /operated approximately until 2018–2019/,
      ),
    ).toBeTruthy();
    expect(
      within(industryCards[0]).getByText(
        /sourcing, procurement, manufacturing coordination, sales, marketing, customer relationships and business management/,
      ),
    ).toBeTruthy();

    expect(screen.getByRole("heading", { name: "KhelXI Sports" })).toBeTruthy();
    expect(
      within(industryCards[1]).getByText(/has not commercially launched/),
    ).toBeTruthy();
    expect(
      within(industryCards[1]).getByText(
        /exploring cricket equipment, sportswear and sports-business opportunities/,
      ),
    ).toBeTruthy();

    expect(
      screen.getByRole("heading", { name: "Areas of Professional Interest" }),
    ).toBeTruthy();
    expect(within(industryCards[2]).getByRole("list").children).toHaveLength(5);
    expect(
      within(industryCards[2]).getByText(
        "Sports technology and digital transformation",
      ),
    ).toBeTruthy();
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
      within(employmentHistory).getByText(
        "Voing Technologies (formerly Dash Technologies)",
      ),
    ).toBeTruthy();
    expect(
      within(employmentHistory).getAllByText("IndiaNIC Infotech Ltd."),
    ).toHaveLength(2);
    expect(
      within(employmentHistory).getByText("SEO Executive to Senior SEO"),
    ).toBeTruthy();

    expect(
      screen.getByText("Generative AI in project management"),
    ).toBeTruthy();
    expect(
      screen.getByText(/Certified ScrumMaster \(CSM\) — Scrum Alliance/),
    ).toBeTruthy();
    expect(
      screen.getByText(/Scrum Fundamentals Certified \(SFC\) — SCRUMstudy/),
    ).toBeTruthy();
    expect(screen.getByText("AI & Agility — Scrum Alliance")).toBeTruthy();
    expect(screen.getByText("PMI-CPMAI")).toBeTruthy();
    expect(
      screen.getByText("Bachelor of Commerce — Gujarat University, 2010"),
    ).toBeTruthy();
    expect(
      screen.getByText(/not completed sports-technology projects/),
    ).toBeTruthy();
  });

  it("provides accessible functional email and LinkedIn contact links", () => {
    renderAtPath("/contact");

    expect(
      screen
        .getByRole("link", {
          name: "Email Kadam Shah at kadamshahcric@gmail.com",
        })
        .getAttribute("href"),
    ).toBe("mailto:kadamshahcric@gmail.com");
    expect(
      screen
        .getByRole("link", { name: "Connect with Kadam Shah on LinkedIn" })
        .getAttribute("href"),
    ).toBe("https://www.linkedin.com/in/kadamshahh/");
    expect(
      screen.getByText("Cricket coaching and player development"),
    ).toBeTruthy();
    expect(
      screen.getByText("Sports management and event coordination"),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "Cricket equipment and sportswear business collaborations",
      ),
    ).toBeTruthy();
    expect(
      screen.getByText("Sports technology and IT partnerships"),
    ).toBeTruthy();
    expect(screen.getByText("Cricket business development")).toBeTruthy();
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
