import { Link } from "react-router";
export default function Hero() {
  return (
    <div className="wrap" id="home-about">
      <div className="hero">
        <div className="photo">
          <img
            loading="eager"
            fetchPriority="high"
            src="/images/kadam-shah-cricket-hero.webp"
            srcSet="/images/playing-480.webp 480w, /images/playing-800.webp 800w, /images/kadam-shah-cricket-hero.webp 1200w"
            sizes="(max-width:740px) 90vw, (max-width:1440px) 49vw, 692px"
            width="1200"
            height="1600"
            alt="Kadam Shah in cricket whites tossing a red cricket ball on a cricket ground."
          />
          <small>From the playing years</small>
        </div>
        <div className="intro">
          <div className="label dot">Ahmedabad · Cricket since 2002</div>
          <h1 aria-label="Kadam Shah">
            KADAM
            <br />
            <span>SHAH.</span>
          </h1>
          <h2>
            A life in cricket.
            <br />A vision beyond it.
          </h2>
          <p>
            Former Cricketer · Cricket Consultant
            <br />
            Cricket Entrepreneur · Founder of KhelXI Sports
          </p>
          <div className="actions">
            <Link className="btn" to="/playing-career">
              Explore my journey
            </Link>
            <Link className="btn second" to="/contact">
              Let’s connect
            </Link>
          </div>
        </div>
      </div>
      <div role="list" aria-label="Career highlights" className="stats">
        {[
          ["2002", "Cricket journey begins"],
          ["2011", "World Cup net bowler"],
          ["2017", "Academy co-founder"],
        ].map(([y, t]) => (
          <div role="listitem" key={y}>
            <b>{y}</b>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}
