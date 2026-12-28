import { Link } from "react-router";
import Social from "../components/Social";
import Hero from "../sections/Hero";
import Achievements from "../sections/Achievements";
import WhatsApp from "../components/WhatsApp";
export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="tint" id="playing-career">
        <div className="wrap">
          <div className="row heading">
            <div>
              <div className="label">Playing career</div>
              <h2>Built on the game.</h2>
            </div>
            <p>
              Right-arm fast bowler. Bowling-first all-rounder. A journey
              through representative and competitive cricket.
            </p>
          </div>
          <div className="grid">
            <div className="feature green">
              <small>A defining moment</small>
              <strong>2011</strong>
              <h3>Inside the World Cup nets.</h3>
              <p>
                The Gujarat Cricket Association selected me to bowl in the nets
                during the ICC Cricket World Cup.
              </p>
            </div>
            <div>
              {[
                [
                  "2002",
                  "The beginning",
                  "I began training at Sardar Patel Stadium in Ahmedabad under Valera Sir.",
                ],
                [
                  "Age group",
                  "Representative cricket",
                  "I represented Gujarat at the Under-14 National School Games and went on to play for Ahmedabad District and Gujarat University.",
                ],
                [
                  "Trials",
                  "KKR selection experience",
                  "I attended Kolkata Knight Riders selection trials in Ahmedabad and received a Certificate of Participation.",
                ],
                [
                  "2011",
                  "National team net sessions",
                  "I bowled in the nets for Australia, Zimbabwe, New Zealand, India and the West Indies, during the 2011 ICC Cricket World Cup. My role was limited to practice sessions.",
                ],
              ].map(([date, title, body], i) => (
                <details key={date} name="timeline" open={i === 0}>
                  <summary>
                    <small>{date}</small>
                    {title}
                  </summary>
                  <p>{body}</p>
                </details>
              ))}
              <Link className="text" to="/playing-career">
                Complete playing career ↗
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Achievements preview />
      <section id="coaching" className="green">
        <div className="wrap grid">
          <div>
            <div className="label">Academy & consulting</div>
            <h2>
              From player
              <br />
              to builder.
            </h2>
            <p>
              I co-founded Balance Cricket Academy in 2017, later renamed
              GETABAT Cricket Academy. While playing, I coached students and
              managed admissions and day-to-day operations.
            </p>
            <p>
              I welcome consulting enquiries about academy planning, coaching
              coordination and player development.
            </p>
            <Link className="text" to="/coaching">
              Academy & qualifications ↗
            </Link>
          </div>
          <div className="facts">
            {[
              ["2017", "Academy co-founder"],
              ["~50", "Students during the management period"],
              ["ICC", "Coaching Foundation Certificate"],
            ].map(([a, b]) => (
              <div key={a}>
                <b>{a}</b>
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="home-cricket-industry" className="tint">
        <div className="wrap grid venture">
          <div className="brand">
            <img loading="lazy" src="/images/khelxi.svg" alt="KhelXI Sports" />
            <small>Founder · In development</small>
          </div>
          <div>
            <div className="label">Cricket entrepreneurship</div>
            <h2>Building KhelXI.</h2>
            <p>
              I’m developing KhelXI Sports with an initial focus on sportswear,
              drawing on my playing experience and interest in cricket
              equipment. The brand has yet to launch commercially.
            </p>
            <Social ids={[6, 7, 8]} />
            <div id="sportsgood">
              <b>Sportsgood</b>
              <p>
                I previously co-founded this cricket apparel and equipment
                venture, working across sourcing, manufacturing coordination and
                sales.
              </p>
              <Social ids={[5]} />
              <Link className="text" to="/cricket-industry">
                Explore both ventures ↗
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section id="it-experience">
        <div className="wrap grid lead">
          <img
            loading="lazy"
            srcSet="/images/profile-480.webp 480w, /images/kadam-shah-about.webp 1200w" sizes="(max-width:740px) 60vw, 340px" src="/images/kadam-shah-about.webp"
            alt="Kadam Shah"
          />
          <div>
            <div className="label">Professional Journey & Leadership</div>
            <h2>
              Experience
              <br />
              beyond cricket.
            </h2>
            <p>
              Over 15 years in IT shaped how I manage teams, plan projects and
              check quality. I bring those skills to conversations about academy
              operations and sports technology.
            </p>
            <div className="skills">
              {[
                "Project management",
                "Agile leadership",
                "Quality assurance",
                "Business operations",
              ].map((t) => (
                <b key={t}>{t}</b>
              ))}
            </div>
            <Link to="/it-experience" className="text">
              View professional journey ↗
            </Link>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function ContactBand() {
  return (
    <section id="home-contact" className="contact-band">
      <div className="wrap row">
        <div>
          <h2>Let’s talk cricket.</h2>
          <p>
            For academies, associations, sports organisations and cricket
            businesses.
          </p>
          <div className="actions">
            <Social ids={[0, 3]} />
            <WhatsApp />
          </div>
        </div>
        <div>
          <Link className="btn" to="/contact">
            Discuss a collaboration
          </Link>
          <br />
          <a className="text" href="mailto:kadamshahcric@gmail.com">
            kadamshahcric@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
