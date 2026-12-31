import { Icon } from "../components/Details";
import { Actions } from "../components/Actions";

import { useRef, useState } from "react";
import runs from "../assets/cbca-highest-run-scorer-2010-11.jpg";
import wickets from "../assets/cbca-highest-wicket-taker-2012-13.jpg";
const photos = ["/images/kadam-shah-cricket-hero.webp", null, runs, wickets];
const awards = ["Highest Run Scorer", "Highest Wicket-Taker"];
const captions = [
  "CBCA Highest Run Scorer · 2010–11 · Presented by Narendra Modi",
  "CBCA Highest Wicket-Taker · 2012–13 · Presented by Narhari Amin",
];
export default function Achievements({ preview = false }) {
  return (
    <section id="home-achievements">
      <div className="wrap">
        <div className="row">
          <div>
            <div className="label">Recognition</div>
            {preview ? (
              <>
                <h2>Achievements & Recognition</h2>
                <p>
                  Recognition for both batting and bowling reflects my
                  contribution as a bowling-first all-rounder.
                </p>
              </>
            ) : (
              <>
                <h1 className="archive">Cricket Honours & Achievements</h1>
                <div className="pair">
                  <p>
                    Throughout my playing career, I have been fortunate to
                    receive recognition for both my batting and bowling
                    performances, alongside opportunities to represent teams and
                    participate in competitive cricket.
                  </p>
                  <p>
                    These achievements reflect the importance of preparation,
                    consistency and contributing to the team — principles that
                    continue to guide my approach to cricket coaching today.
                  </p>
                </div>
                <h2>Individual Awards</h2>
              </>
            )}
          </div>
        </div>
        <AwardGallery preview={preview} />
        {preview ? (
          <Actions ids={["awards"]} />
        ) : (
          <>
            <section
              className="note team"
              aria-label="Inter-Zonal Championship Winners (2011–12)"
            >
              <h2>Inter-Zonal Championship Winners (2011–12)</h2>
              <p>
                Being part of the college cricket team that won the Inter-Zonal
                Championship during the 2011–12 season was a memorable
                experience in my university cricket journey.
              </p>
              <p>
                This achievement reinforced my belief that cricket is
                fundamentally a team game.
              </p>
            </section>
            <section aria-label="Representative Cricket & Selection Milestones">
              <h2>Representative Cricket & Selection Milestones</h2>
              <ul>
                <li>
                  2002–03 — Gujarat Under-14 National School Games
                  representation (certificate).
                </li>
                <li>
                  2008 — Kolkata Knight Riders Talent Hunt selection
                  (certificate).
                </li>
                <li>
                  2009–10 & 2011–12 — Gujarat University Cricket (certificate).
                </li>
                <li>
                  2011 — GCA selection for ICC Cricket World Cup net-bowling
                  duties (personal photographs).
                </li>
              </ul>
              <Actions ids={["career"]} />
            </section>
            <section aria-label="What My Achievements Mean to Me">
              <h2>What My Achievements Mean to Me</h2>
              <p>
                Being recognised as both a leading run-scorer and a leading
                wicket-taker has particular significance for me as a
                bowling-first all-rounder.
              </p>
              <p>
                Cricket taught me that individual performances matter, but so
                does the ability to contribute wherever the team needs you.
              </p>
              <p>
                These experiences influence what I encourage in developing
                cricketers today: discipline, adaptability, strong fundamentals
                and a commitment to continuous improvement.
              </p>
              <Actions ids={["coach", "playing"]} />
            </section>
          </>
        )}
      </div>
    </section>
  );
}

export function AwardGallery({ compact = false, preview = true }) {
  const [opened, show] = useState(false);
  const ref = useRef(),
    [index, set] = useState(0);
  function move(d) {
    set((i) => (i + d + 3) % 3);
  }
  return (
    <>
      {" "}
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
                sizes={
                  compact
                    ? "(max-width:799px) 37vw, (max-width:1240px) 48vw, 588px"
                    : "(max-width:740px) 90vw, 48vw"
                }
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
              <span>
                <Icon name="arrowExpand" />
              </span>
            </button>
            <figcaption>
              <small>CBCA · {i ? "2012–13" : "2010–11"}</small>
              <h3 className="award-title">
                {i ? "Leading Wicket-Taker" : "Leading Run-Scorer"}
              </h3>
              <p className="presenter">
                Presented by{compact ? "" : ":"}{" "}
                {i ? "Narhari Amin" : "Narendra Modi"}.
              </p>
              {compact ? null : preview ? (
                <p>
                  {i
                    ? "Recognised for bowling performance during the 2012–13 season."
                    : "Recognised for batting performance during the 2010–11 season."}
                </p>
              ) : i ? (
                <>
                  <p>
                    Recognised for my bowling performances during the 2012–13
                    cricket season.
                  </p>
                  <p>
                    As a right-arm fast bowler, this recognition remains one of
                    the most significant individual achievements of my playing
                    career.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Recognised for my batting performances during the 2010–11
                    cricket season.
                  </p>
                  <p>
                    As a bowling-first all-rounder, this achievement was
                    particularly meaningful to me and reflected my contribution
                    with the bat.
                  </p>
                </>
              )}
              {!compact && <p className="source">Original award photograph.</p>}
            </figcaption>
          </figure>
        ))}
      </div>
      {!compact && (
        <button
          className="text"
          onClick={() => {
            set(2);
            show(true);
            ref.current.showModal();
          }}
        >
          View cricket gallery · 3 photographs <Icon name="arrowDiagonal" />
        </button>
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
          <button onClick={() => move(-1)}>
            <Icon name="arrowLeft" /> Previous
          </button>
          <button onClick={() => move(1)}>
            Next <Icon name="arrowRight" />
          </button>
        </div>
      </dialog>
    </>
  );
}
