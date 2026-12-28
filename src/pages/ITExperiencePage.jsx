function ITExperiencePage() {
  const experience = [
    {
      company: "Cloudexis Technolabs LLP",
      role: "Project Manager",
      period: "September 2025 – February 2026",
    },
    {
      company: "DRC Systems India Ltd.",
      role: "Assistant Project Manager",
      period: "July 2024 – July 2025",
    },
    {
      company: "Solvios Technology",
      role: "Project Manager / Scrum Master",
      period: "August 2022 – June 2024",
    },
    {
      company: "Voing Technologies (formerly Dash Technologies)",
      role: "Senior Quality Analyst",
      period: "September 2020 – August 2022",
    },
    {
      company: "IndiaNIC Infotech Ltd.",
      role: "QA Engineer to Senior QA Engineer",
      period: "January 2018 – September 2020",
    },
    {
      company: "IndiaNIC Infotech Ltd.",
      role: "SEO Executive to Senior SEO",
      period: "April 2011 – December 2017",
    },
  ];

  const capabilities = [
    "Project management and delivery",
    "Agile and Scrum",
    "Stakeholder management",
    "Quality assurance and testing",
    "Risk management and process improvement",
    "Cross-functional team coordination",
    "Generative AI in project management",
  ];

  const certifications = [
    "Certified ScrumMaster (CSM) — Scrum Alliance",
    "Scrum Fundamentals Certified (SFC) — SCRUMstudy",
    "AI & Agility — Scrum Alliance",
    "PMI-CPMAI",
  ];

  const sportsApplications = [
    "Cricket academy operations",
    "Sports management",
    "Sports technology and IT partnerships",
    "Sports business development",
  ];

  return (
    <section className="it-experience-section">
      <div className="it-experience-container">
        <header className="it-experience-heading">
          <p className="section-label">TECHNOLOGY &amp; DELIVERY</p>
          <h1>Professional Journey &amp; Leadership</h1>
          <p>
            An IT career across project management, Scrum, quality assurance and
            SEO. These professional capabilities complement my cricket
            background and may transfer to sports and academy work.
          </p>
        </header>

        <section
          className="it-experience-history"
          aria-labelledby="it-history-heading"
        >
          <h2 id="it-history-heading">Professional Experience</h2>
          <ol className="it-experience-list" aria-label="Employment history">
            {experience.map((item) => (
              <li
                className="it-experience-item"
                key={`${item.company}-${item.period}`}
              >
                <p className="it-experience-period">{item.period}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.company}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="it-supporting-grid">
          <section
            className="it-information-panel"
            aria-labelledby="it-capabilities-heading"
          >
            <h2 id="it-capabilities-heading">Core Capabilities</h2>
            <ul className="it-capability-list">
              {capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </section>

          <section
            className="it-information-panel"
            aria-labelledby="it-credentials-heading"
          >
            <h2 id="it-credentials-heading">Certifications &amp; Education</h2>
            <ul className="it-credential-list">
              {certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
            <div className="it-education">
              <h3>Education</h3>
              <p>Bachelor of Commerce — Gujarat University, 2010</p>
            </div>
          </section>
        </div>

        <section
          className="it-transferable"
          aria-labelledby="it-transferable-heading"
        >
          <div>
            <p className="section-label">TRANSFERABLE CAPABILITIES</p>
            <h2 id="it-transferable-heading">
              Potential Applications in Cricket &amp; Sport
            </h2>
            <p>
              These are potential applications of my IT capabilities, not
              completed sports-technology projects.
            </p>
          </div>
          <ul className="it-application-list">
            {sportsApplications.map((application) => (
              <li key={application}>{application}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

export default ITExperiencePage;
