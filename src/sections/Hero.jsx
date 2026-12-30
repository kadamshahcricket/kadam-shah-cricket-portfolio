import { Actions } from "../components/Actions";
export default function Hero() {
  return (
    <div className="wrap" id="home-about">
      <div className="hero">
        <div className="intro">
          <div className="label dot">
            AHMEDABAD · IN-PERSON & ONLINE CRICKET COACHING
          </div>
          <h1 aria-label="Kadam Shah">
            KADAM <span>SHAH.</span>
          </h1>
          <h2>
            Former Cricketer · Cricket Coach & Mentor · Founder of KhelXI Sports
          </h2>
          <p>
            My cricket journey began in 2002 at Sardar Patel Stadium in
            Ahmedabad. I played competitive cricket, was selected by the Gujarat
            Cricket Association for 2011 ICC Cricket World Cup net-bowling
            duties, and later co-founded a cricket academy. Today, I offer
            personal cricket coaching in Ahmedabad and online mentoring across
            India and internationally.
          </p>
          <Actions ids={["book", "journey"]} />
        </div>
        <PlayingPhoto />{" "}
      </div>
      <div role="list" aria-label="Career highlights" className="stats">
        {[
          ["2002", "Cricket Journey Began"],
          ["2011", "World Cup Net-Bowling"],
          ["2017", "Academy Co-founded"],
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

export function PlayingPhoto({ archive = false }) {
  return (
    <div className="photo">
      <img
        loading="eager"
        fetchPriority="high"
        src="/images/kadam-shah-cricket-hero.webp"
        srcSet="/images/playing-480.webp 480w, /images/playing-800.webp 800w, /images/kadam-shah-cricket-hero.webp 1200w"
        sizes="(max-width: 799px) 100vw, (max-width: 1280px) 42vw, 504px"
        width="1200"
        height="1600"
        alt="Kadam Shah in cricket whites tossing a red cricket ball on a cricket ground."
      />
      <small>
        {archive
          ? "From my playing years · Personal archive"
          : "From the playing years"}
      </small>
    </div>
  );
}
