# Portfolio Kacpra Antoniaka • TSX

Wgraj całą zawartość ZIP do katalogu głównego repozytorium portfolio na gałęzi main. W tym samym katalogu muszą być App.tsx, Grading.tsx, Works.tsx, build.mjs, pages.json, package.json, style.css oraz media. W Cloudflare Pages użyj npm run build i katalogu dist. Można również publikować samą zawartość dist jako stronę statyczną.

Do uruchomienia lokalnego użyj Node 22 lub 24, npm ci, npm run build i npm run check. Następnie w katalogu dist uruchom python -m http.server 8000 i otwórz http://localhost:8000/. Wersja HTML do samodzielnego podglądu nie jest przeznaczona do publikacji.

## Suwak w /color-grading/

W suwaku są już dwa kadry w media/przed.webp i media/po.webp. Ich położenie reguluje sekcja .tagsShot w style.css. Przy wymianie na równe klatki z eksportu usuń klasę tagsShot z Grading.tsx i przebuduj stronę.

## Treść i indeksowanie

Works.tsx zawiera wszystkie filmy, opisy miniatur, role i zakres czterech współprac. Zmiany w tym pliku trafiają również do danych JSON-LD i mapy. Kolejność filmów jest używana w przykładach usług w App.tsx. W pages.json znajdziesz tytuły i opisy pozostałych stron. Przy zmianie domeny zaktualizuj base w build.mjs.

Po wdrożeniu sprawdź https://www.kacperantoniak.pl/sitemap.xml i adresy realizacji. Dotychczasowy adres mapy pozostaje ten sam. W Search Console sprawdź adresy dwóch kluczowych realizacji, gdy będą publiczne. W razie potrzeby poproś o ich zindeksowanie.
