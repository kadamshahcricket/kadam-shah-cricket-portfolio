import { Link } from "react-router";
import Hero from "../sections/Hero";
import { AwardGallery } from "../sections/Achievements";
import { Actions } from "../components/Actions";
import { Icon } from "../components/Details";
import "./HomePage.css";

const paths = [
  [
    "people",
    "Coaching & mentoring",
    "Personal guidance in Ahmedabad and online.",
    "/coaching",
  ],
  [
    "ball",
    "My cricket journey",
    "Explore my playing career, milestones and achievements.",
    "/playing-career",
  ],
  [
    "case",
    "Work with me",
    "Cricket, business and professional collaboration.",
    "/contact",
  ],
];
const milestones = [
  [
    "2002",
    "Where it began",
    "Training under Valera Sir at Sardar Patel Stadium.",
  ],
  [
    "2003",
    "Gujarat Under-14",
    "Represented Gujarat at the National School Games.",
  ],
  [
    "2011–12",
    "Inter-Zonal Champions",
    "Part of the college team that won the championship.",
  ],
];
const services = [
  [
    "bat",
    "Personal Cricket Coaching",
    "Individual guidance in batting, bowling and cricket fundamentals, tailored to your playing level.",
  ],
  [
    "ball",
    "Fast-Bowling Development",
    "Develop your bowling technique, rhythm, accuracy and consistency.",
  ],
  [
    "video",
    "Online Cricket Mentoring",
    "Personal video sessions, practice-video feedback and guidance for your development.",
  ],
];

function Journey() {
  return (
    <section id="journey" tabIndex={-1}>
      <div className="wrap">
        <h2 id="playing-career">My Cricket Journey</h2>
        <p>
          From learning the game at age 13 under Valera Sir to competitive
          cricket and international practice nets.
        </p>
        <div className="nets home-split">
          <div>
            <strong>2011</strong>
            <b>ICC Cricket World Cup</b>
            <p>Net-bowling duties · Ahmedabad</p>
          </div>
          <div>
            <h3>Inside the World Cup Nets</h3>
            <p>
              Selected by the Gujarat Cricket Association, I bowled in practice
              sessions involving India, Australia, New Zealand and Zimbabwe.
            </p>
            <p>
              Seeing international players prepare at close range reinforced the
              importance of discipline, fitness and getting the basics right.
            </p>
          </div>
        </div>
        <div className="home-three">
          {milestones.map(([year, title, detail]) => (
            <div key={year}>
              <b>{year}</b>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </div>
          ))}
        </div>
        <Actions ids={["career"]} />
      </div>
    </section>
  );
}
function Services() {
  return (
    <section id="coaching">
      <div className="wrap">
        <h2>Cricket Coaching & Mentoring</h2>
        <p>Strong fundamentals. Better understanding. Purposeful practice.</p>
        <div className="home-three">
          {services.map(([icon, title, detail]) => (
            <div key={title}>
              <Icon name={icon} />
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="availability-line">
          <span>
            <Icon name="pin" />
            Ahmedabad
          </span>{" "}
          ·{" "}
          <span>
            <Icon name="world" />
            Online worldwide
          </span>{" "}
          ·{" "}
          <span>
            <Icon name="calendar" />
            By appointment
          </span>
        </div>
        <Actions ids={["book", "services"]} />
      </div>
    </section>
  );
}
function Philosophy() {
  return (
    <section id="academy">
      <div className="wrap">
        <h2>Coaching Philosophy &amp; Academy Experience</h2>
        <div className="home-split">
          <div>
            <h3>Learn the game before chasing results.</h3>
            <p>
              I believe young cricketers should develop strong fundamentals,
              discipline and confidence through purposeful practice, rather than
              chase immediate results.
            </p>
            <p>
              <b>Cricket should begin with interest, not expectation.</b>
            </p>
          </div>
          <div className="academy-note">
            <h3>Building a cricket learning environment</h3>
            <p>
              In April 2017, I co-founded Balance Cricket Academy, later renamed
              GETABAT Cricket Academy. My role included coaching, student
              admissions and daily academy operations.
            </p>
            <div>
              <span>
                <b>2017</b> Academy co-founded
              </span>
              <span>
                <b>~50</b> Students at its peak
              </span>
            </div>
          </div>
        </div>
        <div className="qualification-line">
          <Icon name="award" />
          <div>
            <b>ICC Coaching Foundation Certificate</b> — Completed 17 December
            2026.
          </div>
        </div>
      </div>
    </section>
  );
}
function Beyond() {
  return (
    <section id="home-cricket-industry">
      <div className="wrap">
        <h2>Beyond the Cricket Field</h2>
        <div className="home-split beyond">
          <div id="sportsgood">
            <Icon name="case" />
            <h3>Cricket Industry &amp; Entrepreneurship</h3>
            <p>
              From co-founding Sportsgood to developing KhelXI Sports, my
              experience spans cricket equipment, sportswear and business
              operations.
            </p>
            <p>
              <b>KhelXI Sports · In development</b>
            </p>
            <Link to="/cricket-industry">Explore Cricket Ventures</Link>
          </div>
          <div id="it-experience">
            <Icon name="screen" />
            <h3>IT Experience &amp; Leadership</h3>
            <p>
              Nearly 15 years in IT, with experience in quality assurance,
              project delivery and team coordination. I’m interested in applying
              these capabilities within cricket.
            </p>
            <Link to="/it-experience">Explore My Professional Journey</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export default function HomePage() {
  return (
    <div className="homepage">
      <Hero />
      <section>
        <div className="wrap">
          <h2>What brings you here?</h2>
          <div className="home-three">
            {paths.map(([icon, title, detail, to]) => (
              <Link key={to} to={to}>
                <Icon name={icon} />
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Journey />
      <section id="home-achievements">
        <div className="wrap">
          <h2>Achievements &amp; Recognition</h2>
          <AwardGallery compact />
          <Actions ids={["recognition"]} />
        </div>
      </section>
      <Services />
      <Philosophy />
      <Beyond />
      <section id="home-contact">
        <div className="wrap home-split">
          <div>
            <h2>Let's Talk Cricket.</h2>
            <p>
              Looking for coaching, mentoring or a professional collaboration?
              I'd be happy to hear from you.
            </p>
            <p>
              <b>Ahmedabad, Gujarat, India</b>
              <br />
              In-person by appointment · Online worldwide
            </p>
          </div>
          <div>
            <Actions ids={["message", "email"]} />
            <Link to="/contact">View all contact options</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
