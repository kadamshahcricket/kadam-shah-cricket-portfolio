import Social from "../components/Social";
function CricketIndustry() {
  const industryInitiatives = [
    {
      number: "01",
      title: "Sportsgood",
      subtitle: "Previous venture · circa 2012–2018/19",
      description:
        "Co-founded a cricket apparel and equipment venture around 2012. It operated approximately until 2018–2019. Responsibilities included sourcing, procurement, manufacturing coordination, sales, marketing, customer relationships and business management.",
    },
    {
      number: "02",
      title: "KhelXI Sports",
      subtitle: "Founder · early-stage initiative in development",
      description:
        "An early-stage cricket and sportswear brand initiative focused on exploring cricket equipment, sportswear and sports-business opportunities. The brand has not commercially launched.",
    },
    {
      number: "03",
      title: "Areas of Professional Interest",
      subtitle: "Exploration and collaboration",
      interests: [
        "Cricket equipment and sportswear",
        "Academy management and player development",
        "Sports business development",
        "Strategic partnerships",
        "Sports technology and digital transformation",
      ],
    },
  ];

  return (
    <section id="cricket-industry" className="cricket-industry-section">
      <div className="industry-container">
        <div className="industry-heading">
          <p className="section-label">CRICKET INDUSTRY</p>

          <h1>
            Cricket Industry & <span>Entrepreneurship</span>
          </h1>

          <p>
            Previous venture experience, an early-stage brand initiative and
            professional interests across cricket and sports business.
          </p>
        </div>

        <div className="industry-grid">
          {industryInitiatives.map((item) => (
            <article className="industry-card" key={item.number}>
              <span className="industry-number">{item.number}</span>

              <h2>{item.title}</h2>

              <h3>{item.subtitle}</h3>

              {item.description && <p>{item.description}</p>}

              {item.interests && (
                <ul className="industry-interest-list">
                  {item.interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              )}
              {item.number === "01" && <Social ids={[5]} />}
              {item.number === "02" && (
                <>
                  <div className="brand">
                    <img src="/images/khelxi.svg" alt="KhelXI Sports" />
                  </div>
                  <Social ids={[6, 7, 8]} />
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CricketIndustry;
