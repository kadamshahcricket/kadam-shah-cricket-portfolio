import { Facts, Highlights } from "../components/Details";
import { Actions } from "../components/Actions";
function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-container">
        <header className="about-intro">
          <img
            className="about-portrait"
            srcSet="/images/profile-480.webp 480w, /images/kadam-shah-about.webp 1200w"
            sizes="(max-width:740px) 60vw, 340px"
            width="1200"
            height="1798"
            src="/images/kadam-shah-about.webp"
            alt="Portrait of Kadam Shah"
          />
          <div className="about-intro-copy">
            <h1 id="about-title">About Kadam Shah</h1>
            <p className="about-lead">
              Former Cricketer · Cricket Coach & Mentor · Founder of KhelXI
              Sports
            </p>
            <p>
              Cricket has been part of my life since 2002. What began as
              training at Sardar Patel Stadium in Ahmedabad developed into
              competitive cricket, academy development, cricket entrepreneurship
              and a professional career in technology.
            </p>
            <p>
              Today, I bring these experiences together through cricket
              coaching, player mentoring and my continued involvement in the
              cricket industry.
            </p>
          </div>
        </header>

        <section
          className="about-editorial-row"
          aria-labelledby="about-cricket-title"
        >
          <div className="about-editorial-heading">
            <h2 id="about-cricket-title">My Cricket Journey</h2>
          </div>
          <div className="about-editorial-body">
            <div>
              <p>
                My cricket journey began in 2002, at the age of 13, under the
                guidance of Valera Sir at Sardar Patel Stadium in Ahmedabad.
              </p>
              <p>
                I developed as a right-arm fast bowler and bowling-first
                all-rounder, progressing through school, district, university
                and competitive cricket.
              </p>
              <p>
                Representing Gujarat at the Under-14 National School Games,
                being selected for the Kolkata Knight Riders Talent Hunt in 2008
                and undertaking net-bowling duties through the Gujarat Cricket
                Association during the 2011 ICC Cricket World Cup were
                significant experiences in my playing career.
              </p>
              <p>
                Cricket taught me discipline, teamwork, resilience and the
                importance of getting the fundamentals right.
              </p>
            </div>
            <div>
              <Facts
                className="about-playing-profile"
                items={[
                  ["ball", "Primary role", "Right-arm fast bowler"],
                  ["target", "Playing style", "Bowling-first all-rounder"],
                  ["plan", "Batting positions", "Nos. 4, 5 and 6"],
                  ["bat", "Batting", "Right-handed batsman"],
                  [
                    "calendar",
                    "Cricket journey began",
                    "2002 · Ahmedabad, Gujarat",
                  ],
                ]}
              />
              <Actions ids={["career"]} />
            </div>
          </div>
        </section>

        <section
          className="about-editorial-row"
          aria-labelledby="about-mentors-title"
        >
          <div className="about-editorial-heading">
            <h2 id="about-mentors-title">Coaches &amp; Mentors</h2>
          </div>
          <div className="pair lesson">
            <p>
              I have been fortunate to learn from coaches who contributed to my
              understanding of cricket, both technically and personally.
            </p>
            <p className="note">
              What I admired most about Valera Sir was his discipline. The
              importance he placed on fitness, focus and basic batting and
              bowling drills remains relevant to how I approach coaching today.
            </p>
          </div>
          <div className="about-mentor-groups">
            <section
              className="about-mentor-group"
              aria-labelledby="about-personal-coaches"
            >
              <h3 id="about-personal-coaches">
                Coaches I trained and played under
              </h3>
              <ul>
                <li>Valera Sir</li>
                <li>Govind Panchasra</li>
                <li>Kishor Sir</li>
                <li>Kalpesh Sir</li>
              </ul>
            </section>

            <section
              className="about-mentor-group"
              aria-labelledby="about-gca-staff"
            >
              <h3 id="about-gca-staff">
                Gujarat Cricket Association coaching staff
              </h3>
              <p>
                I also had the opportunity to learn from members of the Gujarat
                Cricket Association coaching staff.
              </p>
              <ul>
                <li>Mukund Parmar</li>
                <li>Anshuman Gaekwad</li>
                <li>Chetan Sir</li>
                <li>Bhavin Mehta</li>
              </ul>
            </section>
          </div>
        </section>

        <div className="pair">
          <section aria-label="From Playing to Coaching">
            <h2>From Playing to Coaching</h2>
            <p>
              In April 2017, I co-founded Balance Cricket Academy, which later
              became GETABAT Cricket Academy.
            </p>
            <p>
              Alongside my playing career, I was involved in coaching, student
              admissions and daily academy operations. Working with
              approximately 50 students gave me practical experience of the
              responsibilities involved in developing young cricketers and
              maintaining a productive training environment.
            </p>
            <p>
              On 17 December 2026, I completed the ICC Coaching Foundation
              Certificate to further develop my understanding of structured
              coaching and player development.
            </p>
            <p>
              Today, I offer personal cricket coaching in Ahmedabad and online
              mentoring for players across India and internationally.
            </p>
            <Actions ids={["coach"]} />
          </section>
          <section aria-label="My Philosophy of Cricket">
            <h2>My Philosophy of Cricket</h2>
            <p>
              Cricket is more than individual performance. It is a team game
              with a rich culture, built on discipline, focus, respect and the
              spirit in which it is played.
            </p>
            <p>
              During my playing years, travelling for practice and matches was
              part of our routine. Our primary focus was improving our game.
            </p>
            <p>
              Social media has changed how cricket is experienced today, but I
              believe genuine development still comes from consistent practice,
              physical preparation, patience and commitment.
            </p>
            <p>
              For young players, the most important starting point is a genuine
              interest in cricket. Children should be encouraged to enjoy and
              understand the game rather than being pressured to pursue it.
            </p>
            <h3>Values</h3>
            <Highlights
              items={[
                ["check", "Discipline"],
                ["people", "Teamwork"],
                ["heart", "Respect"],
                ["repeat", "Consistency"],
                ["book", "Continuous Learning"],
                ["ball", "Spirit of Cricket"],
              ]}
            />
          </section>
        </div>
        <div className="pair">
          <section aria-label="Life Beyond the Cricket Field">
            <h2>Life Beyond the Cricket Field</h2>
            <p>
              Alongside cricket, I spent nearly 15 years in the IT industry,
              working across SEO, quality assurance, Agile delivery and project
              management.
            </p>
            <p>
              Managing teams, coordinating projects and solving operational
              challenges strengthened my understanding of planning,
              communication and accountability.
            </p>
            <p>
              My professional experience also helps me identify opportunities to
              bring better organisation, structured processes and practical
              technology into cricket environments.
            </p>
            <h3>Education & professional qualifications</h3>
            <ul className="items">
              <li>Bachelor of Commerce, Gujarat University, 2010</li>
              <li>
                ICC Coaching Foundation Certificate, International Cricket
                Council, 2026
              </li>
              <li>Certified ScrumMaster (CSM), Scrum Alliance</li>
            </ul>
            <Actions ids={["it"]} />
          </section>
          <section aria-label="Cricket Entrepreneurship">
            <h2>Cricket Entrepreneurship</h2>
            <p>My interest in cricket extends beyond playing and coaching.</p>
            <p>
              Through Sportsgood, from 2012 to 2018/19, I gained practical
              experience in cricket apparel, equipment sourcing, supplier
              coordination and business operations.
            </p>
            <p>
              I am now developing KhelXI Sports, an independent sports brand
              with an initial focus on sportswear and future opportunities in
              cricket equipment.
            </p>
            <p>
              These experiences have helped me understand cricket from both a
              player's and a business perspective.
            </p>
            <Actions ids={["ventures"]} />
          </section>
        </div>
        <section className="note" aria-label="My Direction Today">
          <h2>My Direction Today</h2>
          <div className="pair closing">
            <div>
              <p>
                My focus today is on contributing to cricket through personal
                coaching, mentoring, player development, academy development and
                entrepreneurship.
              </p>
              <p>
                I am particularly interested in helping young and developing
                cricketers strengthen their fundamentals, understand their
                potential and make informed decisions about their cricket
                journey.
              </p>
              <p>
                I am also open to professional opportunities and collaborations
                with cricket organisations, academies, clubs and sports
                businesses across India and internationally.
              </p>
            </div>
            <div className="invitation">
              <h3>Let's Connect Through Cricket</h3>
              <p>
                Whether you are a player, parent, coach, academy owner or sports
                industry professional, I welcome meaningful conversations about
                cricket.
              </p>
              <Actions ids={["coach", "contact"]} />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
export default About;
