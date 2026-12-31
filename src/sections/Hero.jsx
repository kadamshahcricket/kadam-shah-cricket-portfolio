import { Icon } from "../components/Details";
import { Actions } from "../components/Actions";

export default function Hero() {
  return (
    <section id="home-about">
      <div className="wrap home-split">
        <div>
          <h1>Kadam Shah</h1>
          <strong>Cricket Coach & Mentor.</strong>
          <p>
            Helping cricketers develop strong fundamentals, confidence and a
            better understanding of the game.
          </p>
          <p className="hero-location">
            <Icon name="pin" />
            Ahmedabad · In-person &amp; online
          </p>
          <Actions ids={["book", "discover"]} />
          <p className="credential">
            Selected by GCA for 2011 ICC Cricket World Cup net-bowling duties.
          </p>
        </div>
        <PlayingPhoto archive />
      </div>
    </section>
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
