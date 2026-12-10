# Java XI — Katalogu i parë me React

## Çfarë realizova
- Projekt Vite + React (JavaScript).
- Komponentët `App`, `ActivityCard`, `FilterBar` (te `src/components/`).
- Të dhënat vijnë nga `src/data.js` dhe i dërgohen kartave përmes props.
- Kërkim me input të kontrolluar (`useState`); filtrimi bëhet gjatë render-it.
- `key={activity.id}`, numri i rezultateve dhe gjendja bosh.
- Pa `querySelector`, `innerHTML` ose ndryshim manual të DOM.

## Hapat e hapjes
```sh
cd JavaXI
npm install
npm run dev     # hap URL-në që tregon Vite
npm run build   # kontroll prodhimi
```

## Testet
| Hyrje | Rezultati i pritur | Rezultati i marrë |
|---|---|---|
| Hapja e faqes | 8 aktivitete, "Rezultate: 8" | 8 aktivitete, "Rezultate: 8" |
| Kërkimi `POSTER` | 1 kartë (Poster me tipografi) | 1 kartë |
| Kërkimi `zzzz` | Mesazhi "Nuk u gjet asnjë aktivitet." | Shfaqet mesazhi bosh |
| Ndryshoj `title` në data.js | Karta përkatëse ndryshon pa prekur komponentët | Ndryshon |

## Reflektim
Me React nuk e ndryshoj DOM-in me dorë: ndryshoj gjendjen (`query`) dhe
ndërfaqja rillogaritet nga ajo. Lista e filtruar nuk ruhet si gjendje më vete,
sepse mund të llogaritet nga `query` dhe `activities`.

## Deklarimi i AI/burimeve
Kam përdorur Claude për ndihmë me strukturën e kodit; e kam lexuar dhe e kuptoj çdo rresht.
Burime: libri (kap. 11), dokumentacioni i React.
