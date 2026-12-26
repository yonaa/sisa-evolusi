# Sisa Evolusi di Tubuh Manusia

Evolutionary leftovers in the human body (goosebumps, wisdom teeth, the hiccup and more): 33 items with a clickable body map, sources, videos and Wikipedia links, in seven languages.

Pages:
- `index.html`: card gallery and body map. Each era label opens the globe at that time.
- `bones.html`: limb and neck homology across species.
- `embryo.html`: the embryo hourglass, Haeckel vs. the data.
- `brownian.html`: Brownian motion, with a crowded *E. coli* scene inspired by David Goodsell's cell paintings (own shapes, speeds fitted to measured values).
- Tree of life: a card on the home page opens [Silsilah](https://github.com/yonaa/silsilah), a separate project.
- `globe.html` + `dots.json`, `plates.json`, `fine.bin`, `tracks.json`, `flow.json`, `heights.webp`: copy of [Ancient dots](https://github.com/yonaa/ancient-dots) (plate model of Merdith et al. 2021; seas and heights from PaleoDEM, Scotese & Wright 2018; both CC BY 4.0).

Data: `remnants.json` (base, Indonesian) plus `<lang>.json` translations; `build.sh` regenerates `data.js`.

Body map polygons from react-body-highlighter (MIT).

Card glow ported to plain JavaScript from [React Bits](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) MagicBento, Copyright (c) 2026 David Haz (MIT + Commons Clause).
