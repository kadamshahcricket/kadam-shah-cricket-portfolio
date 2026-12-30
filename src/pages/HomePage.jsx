import { Icon, Highlights, Facts } from "../components/Details";
import { Link } from "react-router";
import Hero from "../sections/Hero";
import Achievements from "../sections/Achievements";
import Social from "../components/Social";
import { Actions, Brand, ContactDetails } from "../components/Actions";
export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="coaching" className="tint">
        <div className="wrap">
          <h2>Cricket Coaching & Mentoring Services</h2>
          <p>
            I offer personalised cricket coaching in Ahmedabad and online
            mentoring for beginners, developing players and adults. My approach
            focuses on strong fundamentals, individual feedback and purposeful
            practice.
          </p>
          <div className="pair groups">
            <div>
              <article>
                <h3 className="with-icon">
                  <Icon name="people" />
                  Personal Cricket Coaching
                </h3>
                <p>
                  Individual sessions tailored to a player's ability and goals.
                </p>
              </article>
              <article>
                <h3>Batting Fundamentals</h3>
                <p>Stance, balance, footwork and shot selection.</p>
              </article>
            </div>
            <div>
              <article>
                <h3 className="with-icon">
                  <Icon name="target" />
                  Fast-Bowling Coaching
                </h3>
                <p>
                  Rhythm, control, accuracy, body positioning and workload
                  awareness.
                </p>
              </article>
            </div>
            <div>
              <article>
                <h3 className="with-icon">
                  <Icon name="video" />
                  Online Cricket Mentoring
                </h3>
                <p>
                  Personal video sessions and development guidance across India
                  and internationally.
                </p>
              </article>
              <article>
                <h3>Cricket Video Analysis</h3>
                <p>Feedback on recorded bowling and batting practice.</p>
              </article>
              <article>
                <h3>Cricket Career Guidance</h3>
                <p>Practical guidance for players and parents.</p>
              </article>
            </div>
            <div>
              <article>
                <h3 className="with-icon">
                  <Icon name="plan" />
                  Academy Development Guidance
                </h3>
                <p>
                  Training programme planning, admissions and operational
                  guidance.
                </p>
              </article>
            </div>
          </div>

          <div className="audiences">
            {[
              [
                "Parents & Young Cricketers",
                "Building strong foundations, confidence and genuine interest in cricket.",
              ],
              [
                "Aspiring & Competitive Players",
                "Improving technique, performance and understanding of the game.",
              ],
              [
                "Online Cricket Learners",
                "Personalised mentoring, practice-video feedback and career guidance.",
              ],
              [
                "Cricket Academies & Clubs",
                "Practical guidance and opportunities for professional collaboration.",
              ],
            ].map(([title, body]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <Facts
            className="highlights strip availability"
            items={[
              [
                "calendar",
                "Availability",
                "Available by appointment across Ahmedabad (Sardar Patel Stadium), with online mentoring worldwide.",
              ],
              ["people", "Formats", "Individual, group and online"],
              ["message", "Languages", "Gujarati, Hindi and English"],
              [
                "ball",
                "Age and fees",
                "Generally from around age 5–6 depending on readiness. Fees discussed during enquiry.",
              ],
            ]}
          />
          <Actions ids={["book", "coach"]} />
        </div>
      </section>
      <section id="playing-career" className="">
        <div className="wrap">
          <h2>My Cricket Journey</h2>

          <p>
            I began cricket training in 2002 at Sardar Patel Stadium in
            Ahmedabad. As a right-arm fast bowler and bowling-first all-rounder,
            I progressed through age-group, district, university and competitive
            cricket.
          </p>
          <div className="grid">
            <div className="feature green">
              <strong>2011</strong>
              <h3>ICC Cricket World Cup Net-Bowling</h3>
              <p>
                Selected through the Gujarat Cricket Association for net-bowling
                duties.
              </p>
            </div>
            <div>
              <details name="timeline" open>
                <summary>
                  <small>2002–03</small>Gujarat Under-14 Representation
                </summary>
                <p>National School Games, Vijayawada, January 2003.</p>
              </details>
              <details name="timeline">
                <summary>
                  <small>2003 & 2004</small>Gujarat Under-15 Selection Trials
                </summary>
                <p>
                  Attended state Under-15 selection trials in two consecutive
                  years.
                </p>
              </details>
              <details name="timeline">
                <summary>
                  <small>2008</small>Kolkata Knight Riders Talent Hunt
                </summary>
                <p>
                  Selected for the Talent Hunt held on 2–3 September in
                  Ahmedabad.
                </p>
              </details>

              <details name="timeline">
                <summary>District & University Cricket</summary>
                <p>Representative and competitive cricket experience.</p>
              </details>
              <Actions ids={["career"]} />
            </div>
          </div>
        </div>
      </section>
      <Achievements preview />
      <section id="academy" className="green">
        <div className="wrap">
          <h2>Coaching Philosophy & Academy Experience</h2>
          <div className="grid">
            <div>
              <p>
                Cricket is a team game built on discipline, focus, respect and
                strong fundamentals. I believe young players should develop
                their skills through purposeful practice and learn to understand
                their own abilities, rather than chase immediate results or
                force pace.
              </p>
              <Highlights
                items={[
                  ["check", "Discipline"],
                  ["pulse", "Physical readiness"],
                  ["bat", "Strong Fundamentals"],
                  ["people", "Teamwork"],
                  ["heart", "Passion"],
                ]}
              />
            </div>
            <div>
              <h3>Balance Cricket Academy — Later GETABAT Cricket Academy</h3>
              <p>
                In April 2017, I co-founded Balance Cricket Academy, later
                renamed GETABAT Cricket Academy. Alongside playing, I coached,
                handled student admissions and contributed to daily academy
                operations.
              </p>
              <p>
                At its peak the academy had roughly 50 students. Maintaining
                facilities, nets, ground staff and a positive learning
                environment taught me what academy development requires beyond
                coaching.
              </p>
            </div>
          </div>
          <div className="facts">
            <div>
              <b>2017</b>Academy Co-founded
            </div>
            <div>
              <b>~50</b>Students at Peak
            </div>
            <div>
              ICC Coaching Foundation Certificate — completed 17 December 2026.
            </div>
          </div>
          <Link className="text" to="/coaching">
            Explore Coaching & Mentoring
          </Link>
        </div>
      </section>
      <section id="home-cricket-industry" className="tint">
        <div className="wrap">
          <h2>Cricket Industry & Entrepreneurship</h2>
          <p>
            My involvement in cricket extends beyond playing and coaching.
            Through my entrepreneurial journey, I have gained practical
            experience in cricket equipment, sportswear, product sourcing and
            business operations.
          </p>
          <div className="grid venture">
            <div>
              <Brand />
              <Social ids={[6, 7]} />
            </div>
            <div>
              <h3>Founder · In development — Building KhelXI Sports</h3>
              <p>
                I founded KhelXI Sports to bring my cricket experience and
                understanding of sports products into an independent brand. The
                initial focus is sportswear, with potential opportunities in
                cricket equipment and the wider sports industry.
              </p>
              <p>
                The brand is currently in development and has not yet
                commercially launched.
              </p>
              <Actions ids={["visit"]} />
              <div id="sportsgood">
                <h3>2012–2018/19 · Previous venture — Sportsgood</h3>
                <p>
                  I co-founded Sportsgood, a cricket apparel and equipment
                  venture where I gained hands-on experience in product
                  sourcing, supplier coordination, manufacturing, sales and
                  customer relationships.
                </p>
                <Social ids={[5]} />
              </div>
            </div>
          </div>
          <h3>Professional Collaboration Areas</h3>
          <p>
            I am open to working with cricket academies, clubs, manufacturers
            and sports businesses in areas that combine my cricket experience,
            entrepreneurial background and technology expertise.
          </p>
          <div className="copy-grid">
            <article>
              <h3 className="with-icon">
                <Icon name="shirt" />
                Cricket Equipment & Sportswear
              </h3>
              <p>
                Product sourcing, custom teamwear, supplier relationships and
                manufacturing coordination.
              </p>
            </article>
            <article>
              <h3 className="with-icon">
                <Icon name="link" />
                Sports Business Partnerships
              </h3>
              <p>
                Exploring collaboration opportunities with manufacturers,
                cricket academies, clubs and sports businesses.
              </p>
            </article>
            <article>
              <h3 className="with-icon">
                <Icon name="screen" />
                Sports Technology
              </h3>
              <p>
                Exploring practical digital solutions for cricket organisations,
                academy operations and player development.
              </p>
            </article>
          </div>
          <Actions ids={["ventures"]} />
        </div>
      </section>
      <section id="it-experience" className="">
        <div className="wrap">
          <h2>Professional Journey & Leadership</h2>
          <div className="grid lead">
            <img
              loading="lazy"
              srcSet="/images/profile-480.webp 480w, /images/kadam-shah-about.webp 1200w"
              sizes="(max-width:740px) 60vw, 340px"
              width="1200"
              height="1798"
              src="/images/kadam-shah-about.webp"
              alt="Kadam Shah"
            />
            <div>
              <p>
                My professional journey extends beyond the cricket field.
                Alongside my involvement in cricket, I spent nearly 15 years in
                the IT industry, progressing through SEO, quality assurance,
                Agile delivery and project management.
              </p>
              <p>
                Working with diverse teams and managing complex projects taught
                me the importance of discipline, planning, accountability and
                continuous improvement. These are qualities I value equally in
                cricket.
              </p>
              <p>
                I see opportunities to bring this experience into academy
                operations, player development programmes, sports business
                management and practical technology solutions for cricket
                organisations.
              </p>
              <div className="metrics">
                <div>~15 Years of IT Experience</div>
                <div>3+ Years in Project Management & Agile</div>
                <div>Certified ScrumMaster (CSM).</div>
              </div>
            </div>
          </div>
          <h3>Professional capabilities</h3>
          <div className="copy-grid">
            <article>
              <h3>Leadership & Team Management</h3>
              <p>
                Team coordination, communication, responsibility and creating a
                disciplined working environment.
              </p>
            </article>
            <article>
              <h3>Planning & Operations</h3>
              <p>
                Structured training programmes, academy administration, resource
                planning and operational improvement.
              </p>
            </article>
            <article>
              <h3>Technology & Digital Solutions</h3>
              <p>
                Exploring digital tools for player progress tracking, academy
                management and cricket business operations.
              </p>
            </article>
          </div>
          <Actions ids={["it"]} />
        </div>
      </section>
      <section id="home-contact" className="contact-band">
        <div className="wrap">
          <h2>Let's Talk Cricket.</h2>
          <div className="grid">
            <div>
              <p>
                Whether you are a parent looking for the right cricket coach for
                your child, a player looking to improve your game, or a cricket
                organisation exploring new opportunities, I would be happy to
                hear from you.
              </p>
              <Actions ids={["book", "email"]} />
              <p>
                I offer personal cricket coaching in Ahmedabad and online
                cricket mentoring for players across India and internationally.
                I am also open to academy development, sports business
                collaborations and professional opportunities within the cricket
                industry.
              </p>
              <ContactDetails />
              <Social ids={[0, 3]} />
            </div>
            <div>
              <h3>Areas of Opportunity</h3>
              <div className="opportunities">
                <p>
                  <b>Cricket Coaching & Mentoring</b> — Personal coaching,
                  fast-bowling development, batting fundamentals, video analysis
                  and cricket career guidance.
                </p>
                <p>
                  <b>Academy Development</b> — Training programme planning,
                  academy development and operational guidance.
                </p>
                <p>
                  <b>Business Collaborations</b> — Cricket equipment,
                  sportswear, sports technology and industry partnerships.
                </p>
                <p>
                  <b>Professional Opportunities</b> — Coaching, cricket
                  operations, sports management and international cricket
                  industry opportunities.
                </p>
              </div>
            </div>
          </div>
          <div className="enquiry-info">
            <p>
              Location: Ahmedabad, Gujarat, India. In-person coaching across
              Ahmedabad · Sardar Patel Stadium.
            </p>
            <p>
              Online Mentoring: India & International. Individual video sessions
              and practice-video feedback.
            </p>
            <p className="appointment">
              Coaching by appointment · Gujarati, Hindi and English · Children
              and adults · Individual, group and online sessions.
            </p>
            <p>
              For coaching enquiries, please share the player's age, current
              playing level, areas they wish to improve and preference for
              in-person or online sessions.
            </p>
            <p>
              For children, enquiries should be made by a parent or guardian.
              Please do not include sensitive personal or medical information.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
