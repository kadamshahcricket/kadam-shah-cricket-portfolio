import { Icon, Facts } from "../components/Details";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { PlayingPhoto } from "./Hero";
import { AwardGallery } from "./Achievements";
import { Actions } from "../components/Actions";
const careerMilestones = [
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
];

const eras = [
  ["era-foundation", "2002–04", "Foundation", careerMilestones.slice(0, 4)],
  [
    "era-progression",
    "2008–10",
    "Competitive Progression",
    careerMilestones.slice(4, 6),
  ],
  [
    "era-recognition",
    "2010–13",
    "Competitive Recognition",
    careerMilestones.slice(6, 11),
  ],
  [
    "era-coaching",
    "2017",
    "Transition Towards Coaching",
    careerMilestones.slice(11),
  ],
];

function Milestones() {
  const list = useRef(null);
  const [expanded, setExpanded] = useState(false);
  function sync() {
    setExpanded(!list.current.querySelector("details:not([open])"));
  }
  function toggleAll() {
    for (const era of list.current.querySelectorAll("details"))
      era.open = !expanded;
    sync();
  }
  return (
    <section id="milestones">
      <div className="row">
        <h2>Career milestones</h2>

        <button className="expand" onClick={toggleAll} aria-controls="eras">
          {expanded ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <div className="era-links">
        {eras.map(([id, date, title]) => (
          <Link key={id} to={"#" + id}>
            <b>{date}</b>
            {title}
          </Link>
        ))}
      </div>
      <ol id="eras" ref={list} aria-label="Career milestones">
        {eras.map(([id, date, title, entries], i) => (
          <li key={id}>
            <details id={id} open={i === 0} onToggle={sync}>
              <summary>
                <span>
                  <b>{date}</b> {title} · {entries.length}{" "}
                  {entries.length === 1 ? "milestone" : "milestones"}
                </span>
              </summary>
              {entries.map(([period, name, body]) => (
                <article className="entry" key={name}>
                  <b>{period}</b>
                  <div>
                    <h3>{name}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function PlayingCareer() {
  return (
    <section id="playing-career" className="playing-career-section">
      <header className="legacy">
        <div>
          <small>Playing Career · Ahmedabad</small>
          <h1>
            My Cricket Journey <span>Since 2002</span>
          </h1>
          <p>
            My cricket journey began at the age of 13 at Sardar Patel Stadium in
            Ahmedabad.
          </p>
          <div className="actions">
            <Link className="btn" to="#nets">
              Inside the World Cup Nets <Icon name="arrowDown" />
            </Link>
            <Link className="btn second" to="#milestones">
              Career milestones <Icon name="arrowDown" />
            </Link>
          </div>
        </div>
        <PlayingPhoto archive />
      </header>
      <div className="stats">
        <Link to="#origins">
          <b>2002</b>Cricket journey began
        </Link>
        <Link to="#nets">
          <b>2011</b>World Cup net-bowling
        </Link>
        <Link to="#transition">
          <b>2017</b>Academy co-founded
        </Link>
      </div>
      <Facts
        className="profile"
        label="Playing Profile"
        items={[
          ["ball", "Primary role", "Right-arm fast bowler"],
          ["target", "Playing style", "Bowling-first all-rounder"],
          ["bat", "Batting", "Right-handed batsman"],
          ["plan", "Batting positions", "Nos. 4, 5 and 6"],
        ]}
      />
      <div className="pair">
        <p>
          As a right-arm fast bowler and bowling-first all-rounder, I progressed
          through age-group, district, university and competitive cricket.
        </p>
        <p>
          Over the years, I experienced representative cricket, competitive
          selection processes and international team practice sessions. These
          experiences shaped my understanding of the game and continue to
          influence my approach to coaching and player development.
        </p>
      </div>
      <div className="jumps">
        <Link to="#origins">Early years</Link>
        <Link to="#nets">2011 World Cup</Link>
        <Link to="#recognition">Awards</Link>
        <Link to="#milestones">Full timeline</Link>
      </div>
      <div className="pair chapters" id="origins">
        <section>
          <small>2002–04</small>
          <h2>Where It All Began</h2>
          <p>{careerMilestones[0][2]}</p>
          <div className="note">
            <small>January 2003</small>
            <h3>{careerMilestones[1][1]}</h3>
            <p>{careerMilestones[1][2]}</p>
          </div>
        </section>
        <section>
          <small>{careerMilestones[4][0]}</small>
          <h2>{careerMilestones[4][1]}</h2>
          <p>
            Selected for the Kolkata Knight Riders Talent Hunt held on 2–3
            September 2008 at ADSA Railway Ground, Ahmedabad, organised by Omtex
            Sports Academy.
          </p>

          <p className="scope">
            Selection for the Talent Hunt, not an IPL squad selection.
          </p>
        </section>
      </div>
      <section id="nets" className="signature">
        <div>
          <span>International cricket exposure</span>
          <strong>2011</strong>
          <ul>
            {["India", "Australia", "Zimbabwe", "New Zealand"].map((team) => (
              <li key={team}>{team}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Inside the World Cup Nets</h2>
          <p>
            In 2011, I was selected by the Gujarat Cricket Association for
            net-bowling duties during the ICC Cricket World Cup in Ahmedabad.
          </p>

          <p className="scope">
            This was a net-bowling assignment through the Gujarat Cricket
            Association, not selection into a World Cup tournament squad.
          </p>
          <details>
            <summary>
              <Icon name="book" />
              Explore my World Cup recollections
            </summary>
            <p>
              I had the opportunity to bowl in practice sessions involving
              India, Australia, Zimbabwe and New Zealand. Among the experiences
              I remember most were sharing practice sessions with international
              bowlers such as Zaheer Khan, Munaf Patel, S. Sreesanth, Brett Lee
              and Shane Watson.
            </p>
            <p>
              I also had opportunities to bowl to Indian international
              cricketers including Gautam Gambhir, Virender Sehwag, Yuvraj
              Singh, MS Dhoni and Virat Kohli.
            </p>
            <p>
              Observing international players at close range reinforced my
              understanding of preparation, discipline, fitness and the
              importance of strong cricketing fundamentals.
            </p>
          </details>
        </div>
      </section>
      <section id="recognition">
        <h2>Achievements & Recognition</h2>
        <AwardGallery />
        <div className="note">
          <small>2011–12</small>
          <h3>{careerMilestones[8][1]}</h3>
          <p>{careerMilestones[8][2]}</p>
        </div>
      </section>
      <Milestones />
      <section aria-label="Broader Competitive Cricket Experience">
        <h2>Broader Competitive Cricket Experience</h2>
        <p>
          My playing career also included participation in different levels of
          district, club, GCA-organised, private tournament and corporate
          cricket.
        </p>
        <ul>
          <li>Ahmedabad District Under-15 Cricket</li>
          <li>Ahmedabad District Under-19 Cricket</li>
          <li>Senior District Cricket</li>
          <li>GCA-organised Tournaments</li>
          <li>Private Cricket Tournaments</li>
          <li>Corporate Cricket</li>
        </ul>
      </section>

      <section aria-label="West Indies Cricket Team — separate experience">
        <h2>West Indies Cricket Team — separate experience</h2>
        <p>
          I also had the opportunity to bowl during West Indies team practice
          sessions in Ahmedabad on a separate occasion, further expanding my
          exposure to international cricket preparation.
        </p>
      </section>

      <section id="transition">
        <small>April 2017</small>
        <h2>Competitive cricket to coaching</h2>
        <p>
          My regular involvement in competitive cricket gradually reduced before
          the COVID-19 pandemic. However, my interest in the game continued
          through coaching, academy development, cricket equipment and sports
          entrepreneurship.
        </p>
        <p>
          The experiences gained throughout my playing career now influence how
          I guide developing cricketers, particularly in fast-bowling
          fundamentals, discipline, technical development and match preparation.
        </p>
        <Actions ids={["coach", "awards"]} />
      </section>
    </section>
  );
}
