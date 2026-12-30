import { Icon, Facts, Highlights } from "../components/Details";
import { Actions } from "../components/Actions";
export default function Coaching() {
  return (
    <section id="coaching" className="coaching-section">
      <header className="coaching-intro">
        <div className="label">Ahmedabad · Online & In-Person</div>
        <h1>Cricket Coaching & Mentoring in Ahmedabad</h1>
        <strong>
          Strong fundamentals. Better understanding. Purposeful practice.
        </strong>
        <div className="opening">
          <div>
            <p>
              Whether you are beginning your cricket journey, looking to improve
              your bowling or batting, or seeking guidance to progress in
              competitive cricket, I offer personalised coaching and mentoring
              based on my playing and academy experience.
            </p>
          </div>
          <div>
            <p>
              My approach focuses on understanding each player's abilities,
              strengthening their fundamentals and supporting their development
              through structured practice and individual feedback.
            </p>
          </div>
        </div>
        <Highlights
          className="strip"
          items={[
            ["pin", "In-person across Ahmedabad"],
            ["world", "Online mentoring worldwide"],
            ["people", "Children, juniors and adults"],
            ["message", "Gujarati, Hindi and English"],
          ]}
        />
        <Actions ids={["book", "requirements"]} />
      </header>
      <section aria-label="Cricket Coaching & Mentoring Services">
        <h2>Cricket Coaching & Mentoring Services</h2>
        <div className="copy-grid services">
          <article>
            <h3 className="with-icon">
              <Icon name="people" />
              Personal Cricket Coaching
            </h3>
            <p>
              Individual coaching tailored to a player's current ability,
              technical needs and development goals. Cricket fundamentals;
              individual feedback; structured practice; match preparation.
              In-person · Ahmedabad.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="target" />
              Fast-Bowling Coaching
            </h3>
            <p>
              Helping fast bowlers develop rhythm, control and an understanding
              of their bowling action without unnecessarily forcing pace. Run-up
              and delivery rhythm; bowling accuracy; body positioning and
              balance; bowling workload awareness. In-person · Online technical
              feedback.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="bat" />
              Batting Fundamentals
            </h3>
            <p>
              Supporting beginners and developing cricketers in building a sound
              batting foundation. Stance and grip; footwork and balance; shot
              selection; match awareness. In-person · Online technical feedback.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="video" />
              Online Cricket Mentoring
            </h3>
            <p>
              Personal mentoring sessions for players looking for an experienced
              cricket perspective, regardless of location. Individual video
              sessions; practice guidance; goal setting; player and parent
              discussions. India · International.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="video" />
              Cricket Video Analysis
            </h3>
            <p>
              Review of recorded bowling and batting practice to identify areas
              of improvement and provide practical feedback. Bowling action
              observations; batting technique observations; practice
              recommendations; individual feedback. Available remotely.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="chart" />
              Cricket Career Guidance
            </h3>
            <p>
              Helping players and parents better understand cricket development
              pathways and make informed decisions about their cricket journey.
              Development priorities; competitive cricket preparation; academy
              selection guidance; setting realistic expectations. Players ·
              Parents · Online & in-person.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="plan" />
              Cricket Academy Development Guidance
            </h3>
            <p>
              Drawing on my experience co-founding and operating a cricket
              academy, I am open to supporting new and growing academies in
              areas such as training programme planning, admissions and
              administration, academy facilities and daily operations, coach and
              ground staff coordination, and player development environments.
              Professional collaboration · By appointment.
            </p>
          </article>
        </div>
      </section>
      <section aria-label="Who I Work With">
        <h2>Who I Work With</h2>
        <div className="copy-grid">
          <article>
            <h3>Children & Beginners</h3>
            <p>
              Introducing cricket through enjoyable, age-appropriate practice,
              coordination and fundamental skills. Generally suitable from
              around 5–6 years of age, depending on readiness.
            </p>
          </article>
          <article>
            <h3>Junior & Developing Players</h3>
            <p>
              Supporting players in improving technique, understanding their
              strengths and developing consistent practice habits.
            </p>
          </article>
          <article>
            <h3>Competitive & Adult Cricketers</h3>
            <p>
              Helping players refine their fundamentals, identify technical
              improvement areas and prepare for competitive cricket.
            </p>
          </article>
          <article>
            <h3>International Players</h3>
            <p>
              Providing online mentoring and practice-video feedback for players
              who cannot access in-person sessions in Ahmedabad.
            </p>
          </article>
        </div>
      </section>
      <section aria-label="Coaching Formats & Availability">
        <h2>Coaching Formats & Availability</h2>
        <div className="copy-grid">
          <article>
            <h3 className="with-icon">
              <Icon name="target" />
              One-to-One Coaching
            </h3>
            <p>
              Individual attention and feedback based on the player's needs.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="people" />
              Group Coaching
            </h3>
            <p>
              Structured practice with an emphasis on learning and teamwork.
            </p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="video" />
              Online Mentoring
            </h3>
            <p>
              Remote conversations, video feedback and development guidance.
            </p>
          </article>
        </div>
        <Facts
          className="copy-grid playing-profile"
          items={[
            ["pin", "Coaching location", "Sardar Patel Stadium, Ahmedabad"],
            ["pin", "Service area", "Across Ahmedabad"],
            ["world", "Online availability", "India and international"],
            ["people", "Minimum age", "Around 5–6 years, subject to readiness"],
            ["message", "Languages", "Gujarati, Hindi and English"],
            ["calendar", "Booking", "By appointment"],
            ["message", "Pricing", "Discussed directly based on requirements"],
            ["video", "Coaching formats", "Individual, group and online"],
          ]}
        />
        <p>
          Session timing and the precise meeting location are confirmed during
          booking.
        </p>
      </section>
      <div className="pair">
        <section aria-label="Learn the Game Before Chasing Results">
          <h2>Learn the Game Before Chasing Results</h2>
          <p>
            Cricket is a game of discipline, preparation, focus and teamwork. I
            believe player development begins with understanding the
            fundamentals rather than chasing immediate results.
          </p>
          <p>
            One of the most common mistakes I have observed in young fast
            bowlers is trying to generate pace beyond their current physical
            ability. Fast bowling requires more than effort alone. Rhythm,
            balance, fitness, strength, recovery and appropriate footwear all
            matter.
          </p>
          <p>
            I believe in purposeful net practice, appropriate bowling workloads
            and helping players understand their own development rather than
            simply asking them to bowl more.
          </p>
          <h3>Values</h3>
          <Highlights
            items={[
              ["bat", "Strong Fundamentals"],
              ["pulse", "Physical Preparation"],
              ["target", "Game Awareness"],
              ["plan", "Workload Awareness"],
              ["repeat", "Consistent Practice"],
              ["people", "Teamwork & Discipline"],
            ]}
          />
        </section>
        <section className="note" aria-label="Let Your Child Discover the Game">
          <h2>Let Your Child Discover the Game</h2>
          <p>
            Before enrolling your child in a cricket academy, take time to
            understand whether they genuinely enjoy the game.
          </p>
          <p>
            Every child develops differently. Some may enjoy competitive
            cricket, while others may simply enjoy playing, learning new skills
            and being part of a team.
          </p>
          <p>
            As parents and coaches, our responsibility is to recognise their
            interests, encourage their development and create an environment
            where they can enjoy cricket without unnecessary pressure.
          </p>
          <p>Cricket should begin with interest, not expectation.</p>
        </section>
      </div>
      <section aria-label="Building a Cricket Learning Environment">
        <h2>Building a Cricket Learning Environment</h2>
        <div className="academy-story">
          <div>
            <h3>
              Balance Cricket Academy — Later GETABAT Cricket Academy;
              Co-founded in April 2017
            </h3>
            <p>
              In April 2017, I co-founded Balance Cricket Academy, which later
              became GETABAT Cricket Academy.
            </p>
            <p>
              While continuing my playing career, I was actively involved in
              coaching, student admissions and day-to-day operations. At our
              peak, the academy had approximately 50 students.
            </p>
            <p>
              Our training activities included batting and bowling drills, net
              sessions, open nets, practice matches, recovery and yoga sessions.
              There were also occasions when experienced state and Ranji Trophy
              players joined practice activities.
            </p>
            <p>
              One of the biggest challenges was maintaining the academy premises
              and ensuring basic facilities, practice nets, equipment, ground
              staff and a positive training environment.
            </p>
            <p>
              This experience taught me that running an academy involves much
              more than conducting cricket coaching sessions.
            </p>
          </div>
          <div className="metrics">
            <div>
              <b>2017</b>Academy co-founded
            </div>
            <div>
              <b>~50</b>Students at peak
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Coaching Qualifications & Professional Development">
        <h2>Coaching Qualifications & Professional Development</h2>
        <div className="copy-grid">
          <article>
            <h3 className="with-icon">
              <Icon name="award" />
              ICC Coaching Foundation Certificate
            </h3>
            <p>International Cricket Council; completed 17 December 2026.</p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="check" />
              Cricket Coach Skills Programme
            </h3>
            <p>Beep Learning; completed and passed skill assessment.</p>
          </article>
          <article>
            <h3 className="with-icon">
              <Icon name="case" />
              Sports Management Fundamentals
            </h3>
            <p>Beep Learning; completed 15 December 2026.</p>
          </article>
        </div>
      </section>
      <section aria-label="How to Get Started">
        <h2>How to Get Started</h2>
        <ol className="steps">
          <li>
            <h3>Share Your Requirements</h3>
            <p>
              Tell me about the player's age, cricket experience and areas of
              improvement.
            </p>
          </li>
          <li>
            <h3>Discuss Your Goals</h3>
            <p>
              We discuss your requirements and identify whether personal
              coaching, online mentoring or video feedback is suitable.
            </p>
          </li>
          <li>
            <h3>Arrange a Session</h3>
            <p>
              Confirm the coaching format, location, timing and applicable fees.
            </p>
          </li>
          <li>
            <h3>Work on Your Development</h3>
            <p>
              Begin coaching or mentoring with a focus on practical improvement
              and constructive feedback.
            </p>
          </li>
        </ol>
        <p>
          For children, enquiries should be made by a parent or guardian. Please
          do not include sensitive personal or medical information.
        </p>
        <Actions ids={["book"]} />
      </section>
      <section aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        <details className="faq">
          <summary>
            Where can I receive personal cricket coaching in Ahmedabad?
          </summary>
          <p>
            In-person coaching is available by appointment at Sardar Patel
            Stadium and across Ahmedabad. The precise location and timing are
            confirmed when arranging a session.
          </p>
        </details>
        <details className="faq">
          <summary>Do you provide cricket coaching for beginners?</summary>
          <p>
            Yes. Coaching is available for beginners, young cricketers and
            adults, with practice tailored to their age, experience and
            development needs.
          </p>
        </details>
        <details className="faq">
          <summary>What is the minimum age for cricket coaching?</summary>
          <p>
            Children can generally begin from around 5–6 years of age, depending
            on their interest, physical readiness and ability to participate in
            structured activities.
          </p>
        </details>
        <details className="faq">
          <summary>Do you specialise in fast-bowling coaching?</summary>
          <p>
            Yes. My playing background is as a right-arm fast bowler and
            bowling-first all-rounder. My coaching approach covers bowling
            rhythm, accuracy, balance and fundamental technique.
          </p>
        </details>
        <details className="faq">
          <summary>
            Can I receive online cricket coaching from outside India?
          </summary>
          <p>
            Yes. Online mentoring and recorded practice-video feedback are
            available for players in India and internationally, subject to
            scheduling.
          </p>
        </details>
        <details className="faq">
          <summary>Which languages are available for coaching?</summary>
          <p>Gujarati, Hindi and English.</p>
        </details>
        <details className="faq">
          <summary>What are your cricket coaching fees?</summary>
          <p>
            Fees are discussed directly based on the coaching format, individual
            requirements and session arrangements.
          </p>
        </details>
        <details className="faq">
          <summary>Do you guarantee cricket team selection?</summary>
          <p>
            No. Coaching and mentoring support player development, but
            competitive selection depends on many factors and cannot be
            guaranteed.
          </p>
        </details>
        <details className="faq">
          <summary>
            Can parents discuss their child's cricket career with you?
          </summary>
          <p>
            Yes. Parents are welcome to discuss their child's interest, current
            development, academy choices and realistic cricket goals.
          </p>
        </details>
      </section>
      <section aria-label="Ready to Develop Your Game?">
        <h2>Ready to Develop Your Game?</h2>
        <p>
          Whether you're starting your cricket journey, looking to improve your
          skills or seeking practical mentoring, let's discuss how I can support
          your development.
        </p>
        <Actions ids={["book", "discuss"]} />
        <p>Ahmedabad · Online worldwide · By appointment.</p>
      </section>
    </section>
  );
}
