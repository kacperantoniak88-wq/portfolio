import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
declare const media: Record<string, string>;
type Platform = "YouTube" | "Instagram" | "TikTok";
type Film = {
  id: string;
  name: string;
  title: string;
  platform: Platform;
  url: string;
};
const yt = (id: string, title: string): Film => ({
  id,
  title,
  name: "OGLIFE",
  platform: "YouTube",
  url: "https://www.youtube.com/watch?v=" + id,
});
const ig = (id: string, name: string, title: string): Film => ({
  id,
  title,
  name,
  platform: "Instagram",
  url: "https://www.instagram.com/reel/" + id + "/",
});
const tt = (id: string, name: string, title: string): Film => ({
  id,
  title,
  name,
  platform: "TikTok",
  url:
    id === "mateusz"
      ? "https://www.tiktok.com/@mateusz.flis_/video/7637496906414837025"
      : "https://vm.tiktok.com/" + id + "/",
});
const flis = "Mateusz Flis",
  watch = "Exotico Watches";
const fyk = "FishYourKicks",
  ete = "ETE";
const films = [
  ig("DgfFYCGMOrN", fyk, "Chanel La Habana 2017"),
  ig("DgmpAw7Iz5w", ete, "Wnętrza restauracji"),
  ig("DZ0TND3JEYP", watch, "Rolex Day-Date w różowym złocie"),
  ig("Dg2V06PoFQe", fyk, "7 pomysłów na prezent"),
  ig("Dd1ZW20tlXX", watch, "Cartier Panthère"),
  ig("DgCnjw1Myca", ete, "W Pałacu Zamoyskich"),
  ig("DguaueBM1wB", fyk, "Louis Vuitton, Chanel i Hermès"),
  yt("nPHcGcqoqgk", "Nasz typowy dzień z życia w Dubaju V2"),
  yt("kdsdKUxBbB4", "Kupiłem mu Lamborghini na urodziny!"),
  yt("VC2bD6Ual10", "Kradniemy ludziom pieniądze – prank Apple Pay"),
  ig("DWGotqRsOQg", "FishYourKicks", "Air Jordan 5"),
  ig("DSXuJF4DOBK", watch, "Rolex Daytona"),
  tt("ZNRuseRR3", "OGLIFE × SketchNight", "Współpraca twórców"),
  ig("DZAPT9FtV8P", flis, "Trzy ćwiczenia na biceps"),
  ig("DR-jpk2jDRC", watch, "Rolex Day-Date 40"),
  tt("ZNRusFajp", "Michał Zając", "Jogurty białkowe"),
  ig("DUYXS5vDbAn", flis, "Omlet à la Ferrero Rocher"),
  tt("mateusz", flis, "Błędy na treningu"),
  ig("DUdV2vYjE5F", flis, "Dzień jedzenia"),
];
const services = [
  [
    "Color grading",
    "Wyrównuję ekspozycję i balans bieli między ujęciami. Potem dopracowuję kontrast, odcienie skóry i kolory produktu. Tak pracowałem przy klipach dla FishYourKicks.",
    "DgfFYCGMOrN",
  ],
  [
    "Reels, TikTok i Shorts",
    "Wybieram mocne otwarcie, składam wypowiedź, dodaję czytelne napisy i dopasowuję muzykę do cięć. Oddaję pionowy film gotowy do publikacji.",
    "DZAPT9FtV8P",
  ],
  [
    "Filmy na YouTube",
    "Z całego dnia nagrań układam odcinek. Przeplatam główną historię z przebitkami, porządkuję dźwięk i wyrównuję kolory.",
    "nPHcGcqoqgk",
  ],
  [
    "Reklamy produktowe",
    "Pokazuję produkt w użyciu i z bliska. Łączę detale, animowane opisy i dźwięk w krótką reklamę dopasowaną do Twojej marki.",
    "DR-jpk2jDRC",
  ],
];
const nav = [
  ["portfolio", "Portfolio"],
  ["uslugi", "Usługi"],
  ["o-mnie", "O mnie"],
  ["wycena", "Wycena"],
];
const external = { target: "_blank", rel: "noreferrer" };
function Icon({ name = "arrow" }: { name?: string }) {
  const paths: Record<string, string> = {
    pause: "M9 5v14M15 5v14",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    up: "M5 19 19 5M6 5h13v13",
    down: "M12 3v18m-6-6 6 6 6-6",
    sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
    moon: "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",
    menu: "M3 8h18M3 16h18",
    close: "M5 5l14 14M19 5 5 19",
    plus: "M4 12h16M12 4v16",
    play: "M7 4v16l13-8Z",
  };
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={name === "play" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Counter({ n }: { n: number }) {
  const [x, set] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let id = 0;
    function frame(t: number) {
      const k = Math.min(1, (t - start) / 1200);
      set(Math.round(n * (1 - (1 - k) ** 3)));
      if (k < 1) id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [n]);
  return <>{x}</>;
}
function Hero() {
  const hero = useRef<HTMLElement>(null);

  const [pause, setPause] = useState(
    () =>
      typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const el = hero.current;
    if (!el || pause || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let id = 0;
    function update() {
      id = 0;
      el?.style.setProperty("--shift", Math.min(scrollY * 0.12, 80) + "px");
    }
    function track() {
      if (!id) id = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", track, { passive: true });
    return () => {
      window.removeEventListener("scroll", track);
      cancelAnimationFrame(id);
    };
  }, [pause]);
  return (
    <>
      <section ref={hero} className={"hero " + (pause ? "paused" : "")}>
        <img
          className="studio"
          src={media.premiere}
          alt="Oś czasu w Adobe Premiere Pro"
        />
        <div className="wash" />
        <div className="wrap intro">
          <div className="eyebrow">
            <em /> Montaż wideo / Color grading
          </div>
          <h1>
            <span>Kacper</span>
            <span>
              Antoniak<i>.</i>
            </span>
          </h1>
          <p>
            Jestem montażystą wideo. Montuję vlogi na YouTube dla OGLIFE, tworzę
            rolki na Instagram i TikTok oraz zajmuję się color gradingiem dla
            FishYourKicks.
          </p>
          <div className="actions">
            <a className="primary" href="#prace">
              <Icon name="play" /> Zobacz filmy
            </a>
            <a className="secondary" href="#wycena">
              Wyceń projekt <Icon name="up" />
            </a>
          </div>
        </div>
        <div className="wrap bottom">
          <div className="stats">
            {[
              [4, "lata montażu"],
              [films.length, "filmów w portfolio"],
              [2025, "start z OGLIFE"],
            ].map(([n, s], i) => (
              <div key={s}>
                <b>{i === 2 ? n : <Counter n={Number(n)} />}</b>
                <small>{s}</small>
              </div>
            ))}
          </div>
          <button
            className="round"
            aria-label={pause ? "Wznów animację" : "Zatrzymaj animację"}
            onClick={() => setPause(!pause)}
          >
            {pause ? <Icon name="play" /> : <Icon name="pause" />}
          </button>
        </div>
      </section>
    </>
  );
}
function Gallery({ all }: { all: boolean }) {
  const [filter, set] = useState("Wszystkie"),
    [expanded, expand] = useState(all),
    [selected, select] = useState<Film | null>(null);
  const available = [
    ...films.filter((f) => f.platform === "YouTube"),
    ...films.filter((f) => f.platform !== "YouTube"),
  ].filter((f) => filter === "Wszystkie" || f.platform === filter);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          obs.unobserve(entry.target);
          entry.target.animate(
            [
              { opacity: 0, transform: "translateY(34px) scale(.97)" },
              { opacity: 1, transform: "translateY(0) scale(1)" },
            ],
            {
              duration: 620,
              delay: (n++ % 5) * 75,
              easing: "cubic-bezier(.16,1,.3,1)",
              fill: "backwards",
            },
          );
        }
      },
      { threshold: 0.03 },
    );
    document.querySelectorAll(".film").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [filter, expanded]);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);
  function card(f: Film) {
    return (
      <button key={f.id} className="film" onClick={() => select(f)}>
        <span className="poster">
          <img loading="lazy" src={media[f.id]} alt="" />
          <span className="play">
            <Icon name="play" />
          </span>
        </span>
        <strong>{f.name}</strong>
        <small>{f.title}</small>
      </button>
    );
  }
  const long = available.filter((f) => f.platform === "YouTube"),
    short = available.filter((f) => f.platform !== "YouTube");
  function move(d: number) {
    if (selected)
      select(
        available[
          (available.indexOf(selected) + d + available.length) %
            available.length
        ],
      );
  }
  return (
    <section id="prace" className="wrap block">
      <div className="eyebrow">01 / Portfolio</div>
      <div className="heading">
        <h2>
          {all ? "Wszystkie filmy" : "Wybrane realizacje"}
          <i>.</i>
        </h2>
        {!all && (
          <a href="#portfolio">
            Całe portfolio <Icon name="up" />
          </a>
        )}
      </div>
      <div className="filters">
        {["Wszystkie", "YouTube", "Instagram", "TikTok"].map((v) => (
          <button
            key={v}
            aria-pressed={filter === v}
            onClick={() => {
              set(v);
              expand(all || v !== "Wszystkie");
            }}
          >
            {v}
          </button>
        ))}
      </div>
      {long.length > 0 && <div className="wide">{long.map(card)}</div>}
      {short.length > 0 && (
        <>
          <h3>{filter === "Wszystkie" ? "Reels i TikToki" : filter}</h3>
          <div className="short">
            {short.slice(0, expanded ? short.length : 5).map(card)}
          </div>
        </>
      )}
      {!all && short.length > 5 && filter === "Wszystkie" && (
        <button
          className="secondary more"
          aria-expanded={expanded}
          onClick={() => expand(!expanded)}
        >
          {expanded ? "Zwiń filmy" : `Pokaż więcej (${short.length - 5})`}
          <Icon name={expanded ? "close" : "plus"} />
        </button>
      )}
      <dialog
        ref={dialog}
        onClose={() => select(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        {selected && (
          <div className="viewer">
            <div className="heading">
              <b>
                {selected.name} · {selected.platform}
              </b>
              <button
                aria-label="Zamknij"
                className="round"
                onClick={() => dialog.current?.close()}
              >
                <Icon name="close" />
              </button>
            </div>
            {selected.platform === "YouTube" &&
            location.protocol !== "file:" ? (
              <iframe
                key={selected.id}
                allowFullScreen
                title={selected.title}
                src={
                  "https://www.youtube-nocookie.com/embed/" +
                  selected.id +
                  "?autoplay=1"
                }
              />
            ) : (
              <a className="cover" href={selected.url} {...external}>
                <img src={media[selected.id]} alt={selected.title} />
                <span className="play">
                  <Icon name="play" />
                </span>
              </a>
            )}
            <p>{selected.title}</p>
            <div className="heading">
              <button
                className="round back"
                onClick={() => move(-1)}
                aria-label="Poprzedni film"
              >
                <Icon />
              </button>
              <a className="primary" href={selected.url} {...external}>
                Otwórz film <Icon name="up" />
              </a>
              <button
                className="round"
                onClick={() => move(1)}
                aria-label="Następny film"
              >
                <Icon />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
function Services() {
  return (
    <section className="wrap block">
      <div className="eyebrow">02 / Usługi</div>
      <h2>
        W czym mogę pomóc<i>?</i>
      </h2>
      {services.map(([title, text, id], i) => (
        <details key={title} open={i === 0}>
          <summary>
            <small>0{i + 1}</small>
            {title}
            <Icon name="plus" />
          </summary>
          <div className="detail">
            <p>{text}</p>
            <a href={films.find((f) => f.id === id)!.url} {...external}>
              Obejrzyj przykład <Icon name="up" />
            </a>
          </div>
        </details>
      ))}
    </section>
  );
}
function About() {
  return (
    <section className="wrap block about">
      <img src={media.timeline} alt="Oś czasu w programie do montażu" />
      <div>
        <div className="eyebrow">03 / O mnie</div>
        <h2>Cześć, tu Kacper</h2>
        <p>
          Mam 18 lat i cztery lata doświadczenia w montażu. Od marca 2025
          montuję vlogi dla OGLIFE. W dłuższych odcinkach najbardziej lubię
          moment, kiedy z kilku godzin luźnych nagrań zaczyna się układać
          historia.
        </p>
        <p>
          Przy rolkach dla Exotico Watches i FishYourKicks pracuję nad detalami.
          Dobieram zbliżenia, rytm i dźwięk tak, żeby w kilkanaście sekund
          pokazać, co wyróżnia produkt.
        </p>
        <a href="#portfolio">
          Zobacz projekty <Icon name="up" />
        </a>
      </div>
    </section>
  );
}
function Clients() {
  return (
    <section className="wrap block cases">
      <div className="eyebrow">04 / Współprace</div>
      <h2>Praca dla marek</h2>
      {[
        [
          fyk,
          "Montaż i color grading",
          "Przy klipach FishYourKicks odpowiadałem też za kolor. W ujęciach butów i torebek szczególnie pilnuję odcienia materiału i detali w ciemnych partiach obrazu.",
          "DgfFYCGMOrN",
        ],
        [
          watch,
          "Montaż rolek produktowych",
          "Łączę ujęcia całego zegarka ze zbliżeniami na tarczę, kopertę i bransoletę. Przy detalach zostawiam więcej czasu na obejrzenie produktu.",
          "DZ0TND3JEYP",
        ],
      ].map(([brand, role, copy, id]) => (
        <article key={brand}>
          <img loading="lazy" src={media[id]} alt={brand} />
          <div>
            <h3>{brand}</h3>
            <strong>{role}</strong>
            <p>{copy}</p>
            <a href={films.find((f) => f.id === id)!.url} {...external}>
              Zobacz rolkę <Icon name="up" />
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
function Contact({ full }: { full: boolean }) {
  const [kind, choose] = useState("Rolki"),
    [description, describe] = useState("");
  const msg = encodeURIComponent(
    "Cześć Kacper! Proszę o wycenę montażu. " +
      (full ? kind + " — " + description : ""),
  );
  return (
    <section className="wrap block contact">
      <div className="eyebrow">05 / Kontakt</div>
      <h2>Porozmawiajmy o filmie</h2>
      <p>
        Prześlij liczbę filmów, ich długość, ilość surowego materiału i termin.
        Jeśli masz przykład stylu, który lubisz, dołącz link. Na tej podstawie
        wycenię montaż.
      </p>
      {full && (
        <>
          <div className="filters">
            {[
              "Rolki",
              "YouTube",
              "Reklama",
              "Color grading",
              "Inny format",
            ].map((v) => (
              <button
                key={v}
                aria-pressed={v === kind}
                onClick={() => choose(v)}
              >
                {v}
              </button>
            ))}
          </div>
          <textarea
            aria-label="Opis projektu"
            placeholder="Np. cztery rolki po 30 sekund, godzina nagrań, termin za dwa tygodnie…"
            value={description}
            onChange={(e) => describe(e.target.value)}
          />
          <small>
            Opis otworzy się w wybranej aplikacji. Wiadomość wyślesz tam
            samodzielnie.
          </small>
        </>
      )}
      <div className="actions">
        {!full && (
          <a className="primary" href="#wycena">
            Wyceń projekt <Icon name="up" />
          </a>
        )}
        <a
          className={full ? "primary" : "secondary"}
          href={"https://wa.me/48531924806?text=" + msg}
          {...external}
        >
          WhatsApp <Icon name="up" />
        </a>
        <a href={"mailto:kacper.antoniak@poczta.fm?subject=Montaż&body=" + msg}>
          E-mail <Icon name="up" />
        </a>
      </div>
    </section>
  );
}
function App() {
  const [route, go] = useState(
      typeof location === "undefined" ? "" : location.hash.slice(1),
    ),
    [light, toggle] = useState(() => {
      try {
        return localStorage.getItem("theme") === "light";
      } catch {
        return false;
      }
    }),
    [menu, open] = useState(false),
    [scrolled, scroll] = useState(false);
  const home = !nav.some(([key]) => key === route);
  useEffect(() => {
    function change() {
      go(location.hash.slice(1));
      open(false);
    }
    function track() {
      scroll(scrollY > 50);
    }
    window.addEventListener("hashchange", change);
    window.addEventListener("scroll", track);
    track();
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("scroll", track);
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {}
  }, [light]);
  useEffect(() => {
    const ob = new IntersectionObserver(
      (items) =>
        items.forEach((item) => {
          if (item.isIntersecting) item.target.classList.add("in");
        }),
      { rootMargin: "0px 0px 50px 0px" },
    );
    document.querySelectorAll(".block").forEach((el) => ob.observe(el));
    if (route === "prace")
      document.getElementById("prace")?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    else scrollTo(0, 0);
    return () => ob.disconnect();
  }, [route]);
  return (
    <>
      <header className={scrolled || !home || menu ? "solid" : ""}>
        <div className="wrap top">
          <a
            className="logo"
            href="#start"
            onClick={() => {
              open(false);
              scrollTo(0, 0);
            }}
          >
            <b>
              KA<i>.</i>
            </b>{" "}
            <span>Kacper Antoniak</span>
          </a>
          <nav className={menu ? "open" : ""}>
            {nav.map(([key, label]) => (
              <a
                key={key}
                className={route === key ? "on" : ""}
                onClick={() => open(false)}
                href={"#" + key}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              className="round"
              aria-label={light ? "Tryb ciemny" : "Tryb jasny"}
              onClick={() => toggle(!light)}
            >
              <Icon name={light ? "moon" : "sun"} />
            </button>
            <a className="primary" href="#wycena" onClick={() => open(false)}>
              Napisz do mnie <Icon name="up" />
            </a>
            <button
              className="round menu"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => open(!menu)}
            >
              <Icon name={menu ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      <main key={home ? "home" : route} className={home ? "" : "sub"}>
        {home && <Hero />}
        {(home || route === "portfolio") && <Gallery all={!home} />}
        {(home || route === "uslugi") && <Services />}
        {(home || route === "o-mnie") && (
          <>
            <About />
            <Clients />
          </>
        )}
        <Contact full={route === "wycena"} />
      </main>
      <footer className="wrap">
        <a href="#start">© Kacper Antoniak</a>
        <a href="mailto:kacper.antoniak@poczta.fm">kacper.antoniak@poczta.fm</a>
        <a href="https://www.instagram.com/xkacper_antoniak/" {...external}>
          Instagram <Icon name="up" />
        </a>
      </footer>
    </>
  );
}
export default App;
if (typeof document !== "undefined")
  createRoot(document.getElementById("root")!).render(<App />);
