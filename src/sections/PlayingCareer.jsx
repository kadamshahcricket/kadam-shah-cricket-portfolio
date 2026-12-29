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
export default function PlayingCareer() {
  return (
    <section id="playing-career" className="playing-career-section">
      <div className="career-container">
        <h1>My Cricket Journey Since 2002</h1>
        <p>
          My cricket journey began at the age of 13 at Sardar Patel Stadium in
          Ahmedabad. As a right-arm fast bowler and bowling-first all-rounder, I
          progressed through age-group, district, university and competitive
          cricket.
        </p>
        <p>
          Over the years, I experienced representative cricket, competitive
          selection processes and international team practice sessions. These
          experiences shaped my understanding of the game and continue to
          influence my approach to coaching and player development.
        </p>
        <div className="career-layout">
          <ol className="career-timeline" aria-label="Career milestones">
            {careerMilestones.map(([period, name, body], index) => (
              <li key={name} className="career-item">
                <span className="career-marker" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <details className="faq" open={index === 0}>
                  <summary>
                    <span>
                      <span className="career-period">{period}</span>
                      {name}
                    </span>
                  </summary>
                  <p>{body}</p>
                </details>
              </li>
            ))}
          </ol>
          <aside className="career-sidebar" aria-label="Playing profile">
            <section
              className="playing-profile"
              aria-labelledby="playing-profile-heading"
            >
              <h2 id="playing-profile-heading">Playing Profile</h2>
              <dl>
                <div>
                  <dt>Cricket journey began</dt>
                  <dd>2002</dd>
                </div>
                <div>
                  <dt>Primary role</dt>
                  <dd>Right-arm fast bowler</dd>
                </div>
                <div>
                  <dt>Batting</dt>
                  <dd>Right-handed batsman</dd>
                </div>
                <div>
                  <dt>Playing style</dt>
                  <dd>Bowling-first all-rounder</dd>
                </div>
                <div>
                  <dt>Batting positions</dt>
                  <dd>Nos. 4, 5 and 6</dd>
                </div>
              </dl>
            </section>
          </aside>
        </div>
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
        <section aria-label="Inside the World Cup Nets">
          <h2>Inside the World Cup Nets</h2>
          <div className="label">International cricket exposure · 2011</div>
          <p>
            In 2011, I was selected by the Gujarat Cricket Association for
            net-bowling duties during the ICC Cricket World Cup in Ahmedabad.
          </p>
          <p>
            I had the opportunity to bowl in practice sessions involving India,
            Australia, Zimbabwe and New Zealand. Among the experiences I
            remember most were sharing practice sessions with international
            bowlers such as Zaheer Khan, Munaf Patel, S. Sreesanth, Brett Lee
            and Shane Watson.
          </p>
          <p>
            I also had opportunities to bowl to Indian international cricketers
            including Gautam Gambhir, Virender Sehwag, Yuvraj Singh, MS Dhoni
            and Virat Kohli.
          </p>
          <p>
            Observing international players at close range reinforced my
            understanding of preparation, discipline, fitness and the importance
            of strong cricketing fundamentals.
          </p>
          <p>
            This was a net-bowling assignment through the Gujarat Cricket
            Association, not selection into a World Cup tournament squad.
          </p>
          <p>Teams: India, Australia, Zimbabwe, New Zealand.</p>
        </section>
        <section aria-label="West Indies Cricket Team — separate experience">
          <h2>West Indies Cricket Team — separate experience</h2>
          <p>
            I also had the opportunity to bowl during West Indies team practice
            sessions in Ahmedabad on a separate occasion, further expanding my
            exposure to international cricket preparation.
          </p>
        </section>
        <section aria-label="KKR Talent Hunt — certificate">
          <h2>KKR Talent Hunt — certificate</h2>
          <p>
            Selected for the Kolkata Knight Riders Talent Hunt held on 2–3
            September 2008 at ADSA Railway Ground, Ahmedabad, organised by Omtex
            Sports Academy.
          </p>
        </section>
        <section aria-label="Competitive cricket to coaching">
          <h2>Competitive cricket to coaching</h2>
          <p>
            My regular involvement in competitive cricket gradually reduced
            before the COVID-19 pandemic. However, my interest in the game
            continued through coaching, academy development, cricket equipment
            and sports entrepreneurship.
          </p>
          <p>
            The experiences gained throughout my playing career now influence
            how I guide developing cricketers, particularly in fast-bowling
            fundamentals, discipline, technical development and match
            preparation.
          </p>
          <Actions ids={["coach", "awards"]} />
        </section>
      </div>
    </section>
  );
}
