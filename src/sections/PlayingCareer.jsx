function PlayingCareer() {
  const careerMilestones = [
    {
      period: '2002–03',
      title: 'Under-14 National School Games',
      description:
        'Represented Gujarat at the Under-14 National School Games held in Vijayawada, Andhra Pradesh, in January 2003.',
      category: 'School Games',
    },
    {
      period: '2003',
      title: 'Sports Authority of Gujarat Coaching Camp',
      description: 'Attended a coaching camp run by the Sports Authority of Gujarat.',
      category: 'Coaching Camp',
    },
    {
      period: '2003–04',
      title: 'Gujarat Under-15 Selection-Trial Invitations',
      description:
        'Received invitations to attend Gujarat Under-15 selection trials.',
      category: 'Selection Trials',
    },
    {
      period: '2011',
      title: '2011 Cricket World Cup Net-Bowling Experience',
      description:
        'Selected as a net bowler through the Gujarat Cricket Association for the 2011 Cricket World Cup. Net-bowling experience involved participating international teams, including India.',
      category: 'Net-Bowling Experience',
    },
  ];

  const careerHighlights = [
    {
      title: 'Under-14 National School Games',
      detail: 'Participation in Vijayawada, January 2003.',
    },
    {
      title: 'District & University Cricket',
      detail:
        'Represented Ahmedabad District and Gujarat University in competitive cricket.',
    },
    {
      title: '2011 Cricket World Cup',
      detail:
        'Net-bowling experience through the Gujarat Cricket Association, including sessions involving India.',
    },
  ];

  return (
    <section id="playing-career" className="playing-career-section">
      <div className="career-container">
        <div className="career-heading">
          <p className="section-label">PLAYING CAREER</p>
          <h2>
            Cricket <span>Journey</span>
          </h2>
          <p>
            A record of school-level participation, coaching opportunities,
            competitive representation and net-bowling experience.
          </p>
        </div>

        <div className="career-layout">
          <ol className="career-timeline" aria-label="Dated career milestones">
            {careerMilestones.map((milestone, index) => (
              <li className="career-item" key={milestone.title}>
                <span className="career-marker" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <article className="career-card">
                  <span className="career-period">{milestone.period}</span>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                  <span className="career-category">{milestone.category}</span>
                </article>
              </li>
            ))}
          </ol>

          <aside className="career-sidebar" aria-label="Playing profile and highlights">
            <section className="playing-profile" aria-labelledby="playing-profile-heading">
              <h3 id="playing-profile-heading">Playing Profile</h3>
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
                  <dt>Batting style</dt>
                  <dd>Right-handed</dd>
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

            <section className="career-highlights" aria-labelledby="career-highlights-heading">
              <h3 id="career-highlights-heading">Career Highlights</h3>
              <div className="career-highlight-list">
                {careerHighlights.map((highlight) => (
                  <article className="career-highlight-card" key={highlight.title}>
                    <h4>{highlight.title}</h4>
                    <p>{highlight.detail}</p>
                  </article>
                ))}
              </div>
              <p className="career-additional">
                Also participated in KKR selection trials in Ahmedabad. Date not
                specified.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default PlayingCareer;
