function Coaching() {
  const coachingHighlights = [
    {
      number: '01',
      title: 'Academy Development',
      description:
        'Co-founded Balance Cricket Academy in April 2017, which later became GETABAT Cricket Academy.',
    },
    {
      number: '02',
      title: 'Academy Operations',
      description:
        'Contributed to academy administration, student admissions and day-to-day coordination.',
    },
    {
      number: '03',
      title: 'Student Development',
      description:
        'Was involved in an academy environment that supported approximately 50 students.',
    },
  ];

  return (
    <section id="coaching" className="coaching-section">
      <div className="coaching-container">
        <div className="coaching-heading">
          <p className="section-label">BEYOND THE BOUNDARY</p>

          <h2>
            Coaching & <span>Academy Journey</span>
          </h2>

          <p>
            My involvement in cricket extends beyond playing
            into academy development, administration and
            supporting the growth of young cricketers.
          </p>
        </div>

        <div className="coaching-intro">
          <div className="coaching-main-card">
            <span className="coaching-year">EST. APRIL 2017</span>

            <h3>Balance Cricket Academy</h3>

            <p>
              Co-founded Balance Cricket Academy, which was
              later renamed GETABAT Cricket Academy. The
              initiative became an important part of my
              journey beyond competitive cricket.
            </p>
          </div>

          <div className="coaching-highlights">
            {coachingHighlights.map((highlight) => (
              <article
                className="coaching-highlight-card"
                key={highlight.number}
              >
                <span>{highlight.number}</span>

                <div>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Coaching;