function Achievements() {
  const achievements = [
    {
      year: '2010–2011',
      title: 'Highest Run Scorer',
      organization: 'CBCA Awards',
      description:
        'Recognised for achieving the highest run tally during the award period.',
    },
    {
      year: '2012–2013',
      title: 'Highest Wicket Taker',
      organization: 'CBCA Awards',
      description:
        'Recognised for taking the highest number of wickets during the award period.',
    },
  ];

  return (
    <section id="achievements" className="achievements-section">
      <div className="achievements-container">
        <div className="achievements-heading">
          <p className="section-label">RECOGNITION & MILESTONES</p>
          <h2>
            Achievements <span>& Recognition</span>
          </h2>
          <p>
            Recognition earned through performance,
            dedication and years of involvement in cricket.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <article
              className="achievement-card"
              key={achievement.year}
            >
              <span className="achievement-year">
                {achievement.year}
              </span>

              <h3>{achievement.title}</h3>

              <p className="achievement-organization">
                {achievement.organization}
              </p>

              <p className="achievement-description">
                {achievement.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;