import { Icon } from "../components/Details";
import { Actions } from "../components/Actions";
export default function ITExperiencePage() {
  return (
    <section id="it-experience" className="it-experience-section">
      <h1>IT Experience & Leadership</h1>
      <strong>
        A professional journey shaped by quality, planning and teamwork.
      </strong>
      <div className="opening">
        <div>
          <p>
            Alongside my cricket journey, I built a professional career spanning
            nearly 15 years in the IT industry, starting in digital marketing
            and SEO before progressing into quality assurance, Agile delivery
            and project management.
          </p>
        </div>
        <div>
          <p>
            Working with cross-functional teams, international stakeholders and
            complex projects strengthened my understanding of leadership,
            operational planning, communication and accountability.
          </p>
          <p>
            Today, I see opportunities to bring these capabilities into cricket
            academy operations, sports business management and practical
            technology solutions.
          </p>
        </div>
      </div>
      <div className="metrics experience">
        {[
          ["screen", "~15", "Years of IT experience"],
          ["chart", "~7", "Years in SEO & digital marketing"],
          ["check", "~5", "Years in quality assurance"],
          ["plan", "3+", "Years in Project Management & Agile."],
        ].map(([icon, count, label]) => (
          <div key={label}>
            <b>
              <Icon name={icon} />
              {count}
            </b>{" "}
            {label}
          </div>
        ))}
      </div>
      <section aria-label="Professional Career Timeline">
        <h2>Professional Career Timeline</h2>
        <ol aria-label="Employment history">
          {[
            [
              "April 2011 – December 2017",
              "IndiaNIC Infotech Ltd.",
              "SEO Executive → Senior SEO",
              "Developed professional experience in search engine optimisation, digital marketing, client communication, analytical reporting and managing digital initiatives.",
            ],
            [
              "January 2018 – September 2020",
              "IndiaNIC Infotech Ltd.",
              "QA Engineer → Senior QA Engineer",
              "Transitioned into software quality assurance, gaining experience in functional testing, regression testing, defect management and coordinating with development teams.",
            ],
            [
              "September 2020 – August 2022",
              "Voing Technologies",
              "Senior Quality Analyst",
              "Contributed to software quality assurance, release readiness, test planning and team coordination while developing experience with Agile delivery practices.",
            ],
            [
              "August 2022 – June 2024",
              "Solvios Technology",
              "Project Manager / Scrum Master",
              "Managed Agile project delivery, coordinated cross-functional teams and supported distributed teams across international working environments.",
            ],
            [
              "July 2024 – July 2025",
              "DRC Systems India Limited",
              "Assistant Project Manager",
              "Supported enterprise project delivery through planning, stakeholder communication, Agile team coordination, progress reporting and operational improvement.",
            ],
            [
              "September 2025 – February 2026",
              "Cloudexis Technolabs LLP",
              "Project Manager",
              "Managed software product delivery, working with development, design and quality assurance teams across planning, execution and release activities.",
            ],
          ].map(([period, company, role, body]) => (
            <li className="it-experience-item" key={period}>
              <span className="it-experience-period">{period}</span>
              <div>
                <h3>{role}</h3>
                <b>{company}</b>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section aria-label="Professional Capabilities">
        <h2>Professional Capabilities</h2>
        <div className="copy-grid">
          <article>
            <h3 className="with-icon">
              <Icon name="people" />
              Team Leadership
            </h3>
            <p>
              Cross-functional team coordination, communication and
              accountability.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="plan" />
              Project Management
            </h3>
            <p>
              Planning, execution, progress tracking and delivery coordination.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="check" />
              Quality Assurance
            </h3>
            <p>
              Quality standards, defect identification and continuous
              improvement.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="repeat" />
              Agile & Scrum
            </h3>
            <p>
              Structured delivery, collaborative planning and iterative
              improvement.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="chart" />
              Digital Marketing & SEO
            </h3>
            <p>Search visibility, digital strategy and analytical reporting.</p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="message" />
              Stakeholder Management
            </h3>
            <p>
              Client communication, requirement understanding and expectation
              management.
            </p>
          </article>
        </div>
      </section>
      <section aria-label="How My IT Experience Contributes to Cricket">
        <h2>How My IT Experience Contributes to Cricket</h2>
        <div className="copy-grid">
          <article>
            <h3 className="with-icon">
              <Icon name="plan" />
              Cricket Academy Operations
            </h3>
            <p>
              Applying structured planning and operational thinking to areas
              such as academy schedules, admissions processes, coach
              coordination, facilities management and day-to-day administration.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="chart" />
              Player Development Processes
            </h3>
            <p>
              Exploring structured practice plans, individual development goals,
              regular feedback and organised progress tracking for developing
              cricketers.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="case" />
              Sports Business Management
            </h3>
            <p>
              Applying project planning, supplier coordination, process
              improvement and operational visibility to sports businesses and
              entrepreneurial initiatives.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="screen" />
              Sports Technology
            </h3>
            <p>
              Exploring practical digital solutions for cricket organisations,
              including player records, academy management, communication and
              business workflows.
            </p>
          </article>
        </div>
        <p className="note">
          These are potential applications of my professional experience, not
          claims of completed sports technology projects or consulting
          engagements.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Professional experience</th>
              <th scope="col">Potential cricket application</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Quality assurance</th>
              <td>
                Clear practice standards and identifying improvement areas
              </td>
            </tr>
            <tr>
              <th scope="row">Project planning</th>
              <td>Structured coaching programmes and academy schedules</td>
            </tr>
            <tr>
              <th scope="row">Agile management</th>
              <td>
                Reviewing player progress and adapting training priorities
              </td>
            </tr>
            <tr>
              <th scope="row">Stakeholder communication</th>
              <td>Coordination between coaches, players, parents and staff</td>
            </tr>
            <tr>
              <th scope="row">Digital marketing and SEO</th>
              <td>Improving cricket organisation visibility</td>
            </tr>
            <tr>
              <th scope="row">Process management</th>
              <td>Academy administration and sports business operations</td>
            </tr>
            <tr>
              <th scope="row">Technology experience</th>
              <td>Identifying opportunities for useful digital solutions</td>
            </tr>
          </tbody>
        </table>
      </section>
      <div className="pair credentials">
        <section aria-label="Education & Professional Qualifications">
          <h2>Education & Professional Qualifications</h2>
          <ul>
            <li>Bachelor of Commerce (B.Com), Gujarat University, 2010.</li>
            <li>Certified ScrumMaster (CSM), Scrum Alliance.</li>
            <li>Scrum Fundamentals, SCRUMstudy.</li>
            <li>AI & Agility, Scrum Alliance — Professional development.</li>
            <li>
              Generative AI for Project Management, Project Management Institute
              (PMI) — Professional development.
            </li>
          </ul>
        </section>
        <section aria-label="Professional Tools & Working Knowledge">
          <h2>Professional Tools & Working Knowledge</h2>
          <h3>Project & Delivery Management</h3>
          <ul className="tools">
            <li>Jira</li>
            <li>Confluence</li>
            <li>Asana</li>
            <li>Trello</li>
            <li>ClickUp</li>
            <li>Notion</li>
          </ul>
          <h3>Team Communication & Coordination</h3>
          <ul className="tools">
            <li>Microsoft Teams</li>
            <li>Slack</li>
            <li>Agile / Scrum</li>
          </ul>
        </section>
      </div>
      <section className="note" aria-label="Professional Direction Today">
        <h2>Professional Direction Today</h2>
        <div className="pair closing">
          <div>
            <p>
              My professional journey in technology has given me a broader
              perspective on leadership, structured delivery and operational
              management.
            </p>
            <p>
              I am interested in bringing these capabilities into cricket and
              sports environments where better planning, communication,
              technology and efficient processes can support player development
              and organisational growth.
            </p>
            <p>
              I remain open to professional opportunities involving cricket
              operations, academy management, sports business development and
              technology-enabled improvements across India and internationally.
            </p>
          </div>
          <div className="invitation">
            <h3>Explore Professional Opportunities</h3>
            <p>
              I welcome conversations with cricket organisations, academy
              owners, sports businesses and technology teams interested in
              exploring relevant collaborations.
            </p>
            <Actions ids={["professional", "linkedin"]} />
          </div>
        </div>
      </section>
    </section>
  );
}
