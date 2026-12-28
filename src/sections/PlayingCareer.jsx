function PlayingCareer() {
  const careerMilestones = [
    {
      period: "2002",
      title: "Cricket Beginnings",
      description:
        "Began the cricket journey at Sardar Patel Stadium in Ahmedabad under Valera Sir.",
      category: "Playing Career",
    },
    {
      period: "January 2003",
      title: "Under-14 National School Games",
      description:
        "Represented Gujarat at the Under-14 National School Games in Vijayawada, Andhra Pradesh.",
      category: "School Games",
    },
    {
      period: "May 2003",
      title: "Sports Authority of Gujarat Cricket Camp",
      description:
        "Attended the Sports Authority of Gujarat cricket coaching camp.",
      category: "Coaching Camp",
    },
    {
      period: "September 2003 & September 2004",
      title: "Gujarat Under-15 Selection Trials",
      description:
        "Attended Gujarat Under-15 selection trials in September 2003 and again in September 2004.",
      category: "Selection Trials",
    },
    {
      period: "Dates not specified",
      title: "Ahmedabad District Cricket",
      description:
        "Represented Ahmedabad District in Under-15, Under-19 and Senior District cricket.",
      category: "District Representation",
    },
    {
      period: "Dates not specified",
      title: "Gujarat University Cricket",
      description: "Represented Gujarat University in competitive cricket.",
      category: "University Representation",
    },
    {
      period: "Across Gujarat · dates not specified",
      title: "GCA and Open Tournaments",
      description:
        "Participated in Gujarat Cricket Association-organised tournaments and private/open tournaments across Gujarat.",
      category: "Tournament Participation",
    },
    {
      period: "Ahmedabad · date not specified",
      title: "Kolkata Knight Riders Selection Trials",
      description:
        "Attended Kolkata Knight Riders selection trials in Ahmedabad and received a Certificate of Participation.",
      category: "Selection Trials",
    },
    {
      period: "2011",
      title: "ICC Cricket World Cup Net-Bowling",
      description:
        "Selected through the Gujarat Cricket Association for net-bowling duties during the 2011 ICC Cricket World Cup, bowling in practice sessions for Australia, Zimbabwe, New Zealand, India and the West Indies. This was a net-bowling role, separate from tournament squad selection.",
      category: "Net-Bowling",
    },
    {
      period: "April 2017",
      title: "Co-founded Balance Cricket Academy",
      description:
        "Co-founded Balance Cricket Academy, later known as GETABAT Cricket Academy. Alongside playing, personally conducted coaching sessions and managed academy operations.",
      category: "Academy & Coaching",
    },
    {
      period: "Before COVID-19 and afterward",
      title: "A Gradual Shift from Competitive Cricket",
      description:
        "Regular competitive playing gradually ended before COVID-19. Occasional casual cricket continued afterward.",
      category: "Playing Career",
    },
  ];

  return (
    <section id="playing-career" className="playing-career-section">
      <div className="career-container">
        <div className="career-heading">
          <p className="section-label">PLAYING CAREER</p>
          <h1>
            Cricket <span>Journey</span>
          </h1>
          <p>
            From early school cricket and representative play to net-bowling,
            coaching and academy management.
          </p>
        </div>

        <div className="career-layout">
          <ol className="career-timeline" aria-label="Career milestones">
            {careerMilestones.map((milestone, index) => (
              <li className="career-item" key={milestone.title}>
                <span className="career-marker" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <article className="career-card">
                  <span className="career-period">{milestone.period}</span>
                  <h2>{milestone.title}</h2>
                  <p>{milestone.description}</p>
                  <span className="career-category">{milestone.category}</span>
                </article>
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
      </div>
    </section>
  );
}

export default PlayingCareer;
