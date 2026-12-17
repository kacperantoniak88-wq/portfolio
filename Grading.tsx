import { useState } from "react";
declare const media: Record<string, string>;

export function Compare({ before, after }: { before: string; after: string }) {
  const [x, setX] = useState(50);
  const [failed, fail] = useState(false);
  const custom = before.startsWith("blob:");
  if (failed)
    return (
      <p>
        Nie udało się wczytać porównania. <a href="/portfolio/">Zobacz filmy</a>
      </p>
    );
  return (
    <figure className={"comparison" + (custom ? "" : " tagsShot")}>
      <div className="split">
        <img
          className="gradeAfter"
          src={after}
          draggable={false}
          onError={() => fail(true)}
          alt={
            custom
              ? "Po korekcji kolorów"
              : "Dłonie trzymające dwie metki z hologramami po korekcji kolorów"
          }
        />
        <div
          className="revealBefore"
          style={{ clipPath: "inset(0 " + (100 - x) + "% 0 0)" }}
        >
          <img
            className="gradeBefore"
            src={before}
            draggable={false}
            onError={() => fail(true)}
            alt={
              custom
                ? "Przed korekcją kolorów"
                : "Metki z hologramami przed korekcją kolorów"
            }
          />
        </div>
        <span className="mark markL" hidden={x < 23}>
          Przed
        </span>
        <span className="mark markR" hidden={x > 77}>
          Po
        </span>
        <div
          aria-hidden="true"
          hidden={x === 0 || x === 100}
          className="bar"
          style={{ left: x + "%" }}
        >
          <span>
            <svg
              width="26"
              height="20"
              viewBox="0 0 26 20"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            >
              <path d="M9 5 4 10l5 5m8-10 5 5-5 5" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={x}
          onChange={(e) => setX(e.currentTarget.valueAsNumber)}
          aria-label="Porównaj kadr przed i po korekcji kolorów"
          aria-valuetext={x + "% przed, " + (100 - x) + "% po"}
        />
      </div>
      <figcaption className="compareControls">
        {[
          [100, "Przed"],
          [50, "Porównaj"],
          [0, "Po"],
        ].map(([value, label]) => (
          <button
            type="button"
            key={label}
            aria-pressed={x === value}
            onClick={() => setX(Number(value))}
          >
            {label}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
export function Grading() {
  return (
    <article className="wrap block gradePage">
      <div className="gradeHero">
        <div>
          <a href="/uslugi/" className="eyebrow">
            ← Usługi
          </a>
          <h1>
            Color grading<i>.</i>
          </h1>
          <p>
            W tym ujęciu zależało mi na naturalnym odcieniu skóry i wyraźnym
            błękicie hologramów. Pogłębiłem czerń tła, zachowując detale na
            ciemnych metkach.
          </p>
          <div className="pointerText">
            <svg
              width="22"
              height="14"
              viewBox="0 0 22 14"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.6"
            >
              <path d="m6 2-5 5 5 5M1 7h20m-5-5 5 5" />
            </svg>{" "}
            Przeciągnij suwak i porównaj obraz
          </div>
        </div>
        <Compare before={media.przed} after={media.po} />
      </div>
      <div className="gradeNotes">
        <div>
          <h2>Kolor w filmach produktowych</h2>
          <p>
            Dla FishYourKicks zajmuję się przede wszystkim montażem wideo. W
            części klipów pracuję też nad kolorem. Sprawdzam, czy po cięciu
            zgadza się odcień skóry i czy w ciemnych fragmentach produktu widać
            fakturę.
          </p>
          <a href="/realizacje/montaz-wideo-fish-your-kicks/">
            Zobacz filmy FishYourKicks ↗
          </a>
        </div>
        <div>
          <h2>Co wysłać do gradingu?</h2>
          <p>
            Do wyceny wystarczą krótka próbka, długość filmu i przykładowy kadr
            z kolorem, który Ci odpowiada. Jeśli nagrywasz w LOG, dopisz model
            kamery i profil obrazu.
          </p>
          <a href="/wycena/?format=kolor">Zapytaj o color grading ↗</a>
        </div>
      </div>
    </article>
  );
}
