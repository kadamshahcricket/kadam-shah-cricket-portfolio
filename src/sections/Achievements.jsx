import { Link } from "react-router";
import Social from "../components/Social";
import { useRef, useState } from "react";
import runs from "../assets/cbca-highest-run-scorer-2010-11.jpg";
import wickets from "../assets/cbca-highest-wicket-taker-2012-13.jpg";
const photos = ["/images/kadam-shah-cricket-hero.webp", null, runs, wickets];
const awards = ["Highest Run Scorer", "Highest Wicket Taker"];
const captions = [
  "CBCA · 2010–11 · Presented by Narendra Modi",
  "CBCA · 2012–13 · Presented by Narhari Amin",
];
export default function Achievements({ preview = false }) {
  const [opened, show] = useState(false);
  const ref = useRef(),
    [index, set] = useState(0);
  function move(d) {
    set((i) => (i + d + 3) % 3);
  }
  return (
    <section id="home-achievements">
      <div className="wrap">
        <div className="row">
          <div>
            <div className="label">Recognition</div>
            {preview ? (
              <h2>Earned on the field.</h2>
            ) : (
              <h1 className="archive">Achievements &amp; Recognition</h1>
            )}
          </div>
          <Social ids={[4]} />
        </div>
        <div className="awards">
          {awards.map((name, i) => (
            <figure className="achievement-card" key={name}>
              <button
                aria-label={"Enlarge " + name}
                onClick={() => {
                  set(i);
                  show(true);
                  ref.current.showModal();
                }}
              >
                <img
                  loading={preview ? "lazy" : "eager"}
                  width={i ? 960 : 2048}
                  height={i ? 640 : 1360}
                  sizes="(max-width:740px) 90vw, 48vw"
                  srcSet={
                    i
                      ? "/images/ball-600.webp 600w, " + wickets + " 960w"
                      : "/images/bat-600.webp 600w, /images/bat-1000.webp 1000w, " +
                        runs +
                        " 2048w"
                  }
                  src={photos[i + 2]}
                  alt={
                    "Kadam Shah receiving the CBCA " +
                    name +
                    " Award from " +
                    (i ? "Narhari Amin" : "Narendra Modi")
                  }
                />
                <span>⤢</span>
              </button>
              <figcaption>
                <h2 className="award-title">{name}</h2>
                {captions[i]}
              </figcaption>
            </figure>
          ))}
        </div>
        <button
          className="text"
          onClick={() => {
            set(2);
            show(true);
            ref.current.showModal();
          }}
        >
          View cricket gallery · 3 photographs ↗
        </button>
        {preview && (
          <Link className="text" to="/achievements">
            Award archive ↗
          </Link>
        )}
        <dialog
          aria-label="Cricket photographs"
          ref={ref}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
        >
          <div className="row">
            <b>{index + 1} / 3</b>
            <button onClick={() => ref.current.close()}>Close ×</button>
          </div>
          {opened && (
            <img
              key={index}
              src={opened ? photos[[2, 3, 0][index]] : undefined}
              alt={awards[index] || "Kadam tossing a cricket ball"}
            />
          )}
          <p aria-live="polite">
            {captions[index] || "From the playing years · Kadam Shah"}
          </p>
          <div className="row">
            <button onClick={() => move(-1)}>← Previous</button>
            <button onClick={() => move(1)}>Next →</button>
          </div>
        </dialog>
      </div>
    </section>
  );
}
