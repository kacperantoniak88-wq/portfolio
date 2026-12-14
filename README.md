# Kacper Antoniak — portfolio
Gotowa strona znajduje się w dist/index.html. Otwórz ją w przeglądarce albo prześlij na hosting. Wymaga internetu do oglądania filmów. Nawigacja używa adresów z #. Strona działa bez serwera aplikacji.

## Edycja
Zainstaluj Node.js 22 lub nowszy. W folderze projektu wykonaj kolejno:
```
npm ci
npm run build
```
Po zmianach powtórz npm run build. Komenda sprawdza typy i tworzy samodzielny plik HTML z Reactem, stylami, fontem Manrope i zdjęciami. Edytuj App.tsx i style.css, nie wynik w dist.
Kolejność tablicy films ustala kolejność w obrębie formatów. Wstaw okładkę media/ID.jpg i wpis w films. Dla dowolnego własnego adresu można podać obiekt z polami id, name, title, platform, url.
Na hostingu filmy YouTube mają osadzony odtwarzacz i odsyłacz. Po otwarciu z dysku używany jest odsyłacz. Instagram i TikTok otwierają oryginalną publikację. Wycena otwiera szkic wiadomości w WhatsApp lub aplikacji pocztowej.

## Materiały
Okładki pochodzą z publikacji twórców. Na stronie głównej kolejność miniaturek w każdym formacie wynika z tablicy films. Favicon to plik favicon.svg. Zdjęcie w tle można wymienić pod nazwą media/premiere.jpg.

- Premiere Pro — Rohit Kumar, https://unsplash.com/photos/MEPpAPCXUL8
- Oś czasu w sekcji O mnie — https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d
