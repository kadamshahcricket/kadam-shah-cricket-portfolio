import { Link } from 'react-router';
import highestRunAward from '../assets/cbca-highest-run-scorer-2010-11.jpg';
import highestWicketAward from '../assets/cbca-highest-wicket-taker-2012-13.jpg';
import Hero from '../sections/Hero';

function HomePreview({
  id,
  eyebrow,
  title,
  summary,
  to,
  linkText,
  children,
  surface = false,
}) {
  const headingId = `${id}-heading`;
  const layoutClass = children
    ? 'home-preview-layout'
    : 'home-preview-layout home-preview-layout--text-only';

  return (
    <section
      id={id}
      className={`home-preview-section${surface ? ' home-preview-section--surface' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="home-preview-container">
        <div className={layoutClass}>
          <div className="home-preview-copy">
            <p className="section-label">{eyebrow}</p>
            <h2 id={headingId}>{title}</h2>
            <p>{summary}</p>
            <Link className="home-preview-link" to={to}>
              {linkText} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {children && <div className="home-preview-detail">{children}</div>}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />

      <HomePreview
        id="home-about"
        eyebrow="PROFILE"
        title="About Me"
        summary="Kadam Shah began his cricket journey in 2002 at Sardar Patel Stadium in Ahmedabad. His cricket and professional experience inform his interest in contributing to the wider game."
        to="/about"
        linkText="Read More"
        surface
      />

      <HomePreview
        id="home-playing-career"
        eyebrow="PLAYING CAREER"
        title="My Cricket Journey"
        summary="Selected milestones from Kadam Shah’s playing background."
        to="/playing-career"
        linkText="Explore Playing Career"
      >
        <ul className="home-preview-list">
          <li>Under-14 National School Games participation, 2002–03.</li>
          <li>Ahmedabad District and Gujarat University representation.</li>
          <li>KKR selection trials in Ahmedabad.</li>
          <li>2011 Cricket World Cup net-bowling experience.</li>
        </ul>
      </HomePreview>

      <HomePreview
        id="home-achievements"
        eyebrow="AWARDS"
        title="Recognition & Achievements"
        summary="Two CBCA awards recognising run-scoring and wicket-taking."
        to="/achievements"
        linkText="View Achievements"
        surface
      >
        <div className="home-award-previews">
          <article className="home-award-preview">
            <img
              src={highestRunAward}
              alt="Kadam Shah receiving the CBCA Highest Run Scorer Award from Narendra Modi."
              loading="lazy"
            />
            <h3>Highest Run Scorer</h3>
            <p>CBCA Awards · 2010–2011</p>
          </article>
          <article className="home-award-preview">
            <img
              src={highestWicketAward}
              alt="Kadam Shah receiving the CBCA Highest Wicket Taker Award from Narhari Amin."
              loading="lazy"
            />
            <h3>Highest Wicket Taker</h3>
            <p>CBCA Awards · 2012–2013</p>
          </article>
        </div>
      </HomePreview>

      <HomePreview
        id="home-coaching"
        eyebrow="ACADEMY"
        title="Coaching & Academy Experience"
        summary="Balance Cricket Academy, later GETABAT Cricket Academy, with academy management and coaching experience."
        to="/coaching"
        linkText="Explore Coaching"
      >
        <ul className="home-preview-list">
          <li>ICC Coaching Foundation Certificate.</li>
          <li>Cricket Coach Skills qualification.</li>
        </ul>
      </HomePreview>

      <HomePreview
        id="home-cricket-industry"
        eyebrow="INDUSTRY"
        title="Cricket Industry & Entrepreneurship"
        summary="Experience and interests across cricket business and brand development."
        to="/cricket-industry"
        linkText="Explore Cricket Industry"
        surface
      >
        <ul className="home-preview-list">
          <li>Sportsgood — past cricket venture.</li>
          <li>KhelXI Sports — early-stage brand initiative in development.</li>
        </ul>
      </HomePreview>

      <HomePreview
        id="home-it-experience"
        eyebrow="IT EXPERIENCE"
        title="Technology & Professional Experience"
        summary="More than 15 years of experience in the IT industry."
        to="/it-experience"
        linkText="View IT Experience"
      >
        <ul className="home-preview-list">
          <li>Project management and quality assurance.</li>
          <li>Agile practice and team collaboration.</li>
        </ul>
      </HomePreview>

      <HomePreview
        id="home-contact"
        eyebrow="CONTACT"
        title="Let's Connect"
        summary="Open to conversations about cricket development, academy operations, sports management and cricket-related collaborations."
        to="/contact"
        linkText="Contact Me"
        surface
      />
    </>
  );
}

export default HomePage;
