function CricketIndustry() {
  const industryHighlights = [
    {
      number: '01',
      title: 'Sportsgood',
      subtitle: 'Cricket Apparel & Equipment',
      description:
        'Co-founded a cricket apparel and equipment venture around 2012–2013, building early experience in the cricket business ecosystem.',
    },
    {
      number: '02',
      title: 'KhelXI Sports',
      subtitle: 'Building a Cricket-First Brand',
      description:
        'Developing a cricket-focused sports brand with an ambition to serve players through apparel and equipment.',
    },
    {
      number: '03',
      title: 'Sports Business',
      subtitle: 'Industry & Operations',
      description:
        'Exploring the business side of cricket, including product development, manufacturing, operations and market opportunities.',
    },
  ];

  return (
    <section
      id="cricket-industry"
      className="cricket-industry-section"
    >
      <div className="industry-container">
        <div className="industry-heading">
          <p className="section-label">
            CRICKET BEYOND THE FIELD
          </p>

          <h2>
            Cricket Industry & <span>Entrepreneurship</span>
          </h2>

          <p>
            My connection with cricket extends into sports
            entrepreneurship, apparel, equipment and the
            business opportunities surrounding the game.
          </p>
        </div>

        <div className="industry-grid">
          {industryHighlights.map((item) => (
            <article
              className="industry-card"
              key={item.number}
            >
              <span className="industry-number">
                {item.number}
              </span>

              <h3>{item.title}</h3>

              <h4>{item.subtitle}</h4>

              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CricketIndustry;