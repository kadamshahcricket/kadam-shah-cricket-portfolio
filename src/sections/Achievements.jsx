import highestWicketAward from '../assets/cbca-highest-wicket-taker-2012-13.jpg';
import highestRunAward from '../assets/cbca-highest-run-scorer-2010-11.jpg';

function Achievements() {
  const awards = [
    {
      year: '2010–2011',
      title: 'Highest Run Scorer',
      organization: 'CBCA Award',
      presentedBy: 'Narendra Modi',
      image: highestRunAward,
      alt: 'Kadam Shah receiving the CBCA Highest Run Scorer Award from Narendra Modi.',
      description:
        'CBCA recognition as Highest Run Scorer for the 2010–2011 award period.',
    },
    {
      year: '2012–2013',
      title: 'Highest Wicket Taker',
      organization: 'CBCA Award',
      presentedBy: 'Narhari Amin',
      image: highestWicketAward,
      alt: 'Kadam Shah receiving the CBCA Highest Wicket Taker Award from Narhari Amin.',
      description:
        'CBCA recognition as Highest Wicket Taker for the 2012–2013 award period.',
    },
  ];

  return (
    <section id="achievements" className="achievements-section">
      <div className="achievements-container">
        <div className="achievements-heading">
          <p className="section-label">CBCA AWARDS</p>

          <h2>
            Achievements <span>& Recognition</span>
          </h2>

          <p>
            Two CBCA performance awards: Highest Run Scorer in 2010–2011 and
            Highest Wicket Taker in 2012–2013.
          </p>
        </div>

        <div className="achievements-grid">
          {awards.map((award) => (
            <article
              className="achievement-card"
              key={award.year}
            >
              <div className="achievement-image">
                <img
                  src={award.image}
                  alt={award.alt}
                  loading="lazy"
                />
              </div>

              <span className="achievement-year">
                {award.year}
              </span>

              <h3>{award.title}</h3>

              <p className="achievement-organization">
                {award.organization}
              </p>

              <p className="achievement-description">
                {award.description}
              </p>

              <p className="achievement-presenter">
                Presented by: {award.presentedBy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
