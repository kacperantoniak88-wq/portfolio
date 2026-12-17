type Platform = "YouTube" | "Instagram" | "TikTok";
export type Film = {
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
export const films = [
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

const details: Record<string, string> = {
  DgfFYCGMOrN: "Zbliżenie na torebkę Chanel La Habana z kolorowym nadrukiem",
  DgmpAw7Iz5w: "Prowadząca na tle pałacu w centrum Warszawy",
  DZ0TND3JEYP: "Zegarek Rolex Day-Date w dłoni w granatowej rękawiczce",
  Dg2V06PoFQe:
    "Prowadząca pokazuje pomysły na prezenty przy wieszaku z ubraniami",
  Dd1ZW20tlXX: "Prezentacja zegarka Cartier Panthère na tle monitora",
  DgCnjw1Myca: "Wejście do restauracji pod łukiem Pałacu Zamoyskich",
  DguaueBM1wB: "Prowadząca z dwiema torebkami na tle drzew",
  nPHcGcqoqgk: "Miniatura vloga z panoramą Dubaju i flagami",
  kdsdKUxBbB4: "Dwaj twórcy i niebieskie Lamborghini na tle Dubaju",
  VC2bD6Ual10: "Telefon w dłoni i grafika płatności Apple Pay",
  DWGotqRsOQg: "But Air Jordan 5 na ciemnym tle",
  DSXuJF4DOBK: "Prezentacja zegarka Rolex Daytona w studiu",
  ZNRuseRR3: "Przejazd quadem przez las",
  DZAPT9FtV8P: "Trzy ujęcia treningu bicepsa na siłowni",
  "DR-jpk2jDRC": "Zbliżenie tarczy zegarka Rolex Day-Date 40 w pudełku",
  ZNRusFajp: "Porównanie jogurtów białkowych w kuchni",
  DUYXS5vDbAn: "Prowadzący z gotowym omletem w kuchni",
  mateusz: "Prowadzący omawia błędy treningowe",
  DUdV2vYjE5F: "Kadr z kuchni z zapowiedzią jadłospisu na redukcji",
};
export const stillAlt = (f: Film) =>
  (details[f.id] || f.title) + " – " + f.name;
export const projects = [
  {
    slug: "realizacje/montaz-wideo-fish-your-kicks",
    brand: fyk,
    alias: "Fish Your Kicks",
    role: "Montaż wideo",
    service: "montaz-rolek",
    link: "Montaż rolek",
    title: "Montaż wideo dla FishYourKicks (FYK) | Kacper Antoniak",
    summary:
      "Dla FishYourKicks montuję rolki produktowe. W wybranych klipach odpowiadam też za color grading.",
    intro:
      "Dla Fish Your Kicks (FYK) montuję rolki o sneakersach i modzie. Wybieram ujęcia i układam je tak, żeby widz w kilka sekund dostrzegł różnicę między modelami. Przy części filmów zajmuję się też kolorem.",
    focus: "Jeden produkt czy siedem?",
    process:
      "W rolce „7 pomysłów na prezent” każdy kolejny produkt potrzebuje czytelnego wejścia. Przy pojedynczej torebce Chanel La Habana mogę zostawić dłuższe zbliżenie, żeby pokazać nadruk i fakturę. W wybranych klipach po montażu wyrównuję też kolory między planem ogólnym a detalem.",
    ids: ["DgfFYCGMOrN", "Dg2V06PoFQe", "DguaueBM1wB", "DWGotqRsOQg"],
  },
  {
    slug: "realizacje/montaz-wideo-og-life",
    brand: "OGLIFE",
    alias: "OG Life",
    role: "Montaż vlogów na YouTube",
    service: "montaz-filmow",
    link: "Montaż filmów na YouTube",
    title: "Montaż vlogów OGLIFE na YouTube | Kacper Antoniak",
    summary:
      "Od marca 2025 montuję vlogi dla OGLIFE. Zobacz odcinki z Dubaju, urodzinową niespodziankę i prank z Apple Pay.",
    intro:
      "Przy vlogach na kanał OGLIFE (OG Life) pracuję z nagraniami z całego dnia. Szukam momentu, do którego warto poprowadzić widza, a potem układam wokół niego odcinek.",
    focus: "Ile pokazać przed niespodzianką?",
    process:
      "W odcinku z Lamborghini tytuł zdradza prezent. To, na co widz czeka, to reakcja obdarowanego. Przy montażu takiej sceny skracam przygotowania, a przy samym wręczeniu zostawiam miejsce na pauzę, spojrzenie i pierwsze słowa.",
    ids: ["kdsdKUxBbB4", "nPHcGcqoqgk", "VC2bD6Ual10"],
  },
  {
    slug: "realizacje/montaz-rolek-exotico-watches",
    brand: watch,
    alias: "",
    role: "Montaż rolek produktowych",
    service: "reklamy-produktowe",
    link: "Reklamy produktowe",
    title: "Montaż rolek dla Exotico Watches | Kacper Antoniak",
    summary:
      "Dla Exotico Watches montuję krótkie filmy o zegarkach. Łączę ujęcia całego modelu ze zbliżeniami na tarczę i bransoletę.",
    intro:
      "W rolkach dla Exotico Watches widz ogląda zegarek na ekranie telefonu. Dobieram skalę kolejnych ujęć tak, żeby można było przyjrzeć się wykończeniu i jednocześnie ocenić proporcje modelu.",
    focus: "Cięcie w rytmie ruchu",
    process:
      "Przy zegarkach zwracam uwagę na to, kiedy światło przesuwa się po kopercie. To dobry moment, żeby przejść do detalu. Na zbliżeniu tarczy zwalniam tempo, żeby widz zdążył przeczytać oznaczenia.",
    ids: ["DZ0TND3JEYP", "Dd1ZW20tlXX", "DSXuJF4DOBK", "DR-jpk2jDRC"],
  },
  {
    slug: "realizacje/montaz-rolek-ete",
    brand: ete,
    alias: "",
    role: "Montaż rolek dla restauracji",
    service: "montaz-rolek",
    link: "Montaż rolek",
    title: "Montaż rolek dla restauracji ETE | Kacper Antoniak",
    summary:
      "Montuję rolki dla restauracji ETE w Warszawie. Zobacz dwa filmy o wnętrzach i lokalizacji w Pałacu Zamoyskich.",
    intro:
      "W filmach dla ETE montuję wypowiedzi prowadzącej razem z ujęciami miejsca. Widz ma rozpoznać wejście z ulicy i zobaczyć, co czeka na niego w środku.",
    focus: "Od wejścia do stolika",
    process:
      "Łuk przy wejściu do Pałacu Zamoyskich to naturalny punkt orientacyjny. Po szerokim planie mogę przejść do bliższych ujęć wnętrza. Przy zmianie planów zostawiam ciągłość wypowiedzi, żeby prowadząca mogła dokończyć myśl już nad kolejnym kadrem.",
    ids: ["DgCnjw1Myca", "DgmpAw7Iz5w"],
  },
];
export type Project = (typeof projects)[number];
export const projectFor = (f: Film) =>
  projects.find((p) => p.ids.includes(f.id));
export const projectFilms = (p: Project) =>
  p.ids.map((id) => {
    const f = films.find((v) => v.id === id);
    if (!f) throw Error("Brak realizacji " + id);
    return f;
  });
