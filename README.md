# Ancient India in 3D

An interactive 3D relief map of the Indian subcontinent showing:

- Palaeolithic, Mesolithic and Neolithic sites
- Harappan (Indus Valley) sites, with their unique finds
- The 16 Mahajanapadas and their capitals
- Buddhist and Jain sites
- Rivers with their present names and Rigvedic names (Ravi – Parushni, Jhelum – Vitasta, and so on)

Click any pin for the site's key facts, finds, nearby rivers and nearby sites. Built with [three.js](https://threejs.org).

## Run it

The ready-built map is in `docs/`. Serve that folder with any static web server, for example:

```
python3 -m http.server 8000 --directory docs
```

then open http://localhost:8000.

## Edit and rebuild

- `src/data.js` – all sites, facts, unique finds, Mahajanapadas and river names
- `src/main.js` – the 3D map and interface
- `src/index.html` – page layout and styles

```
npm install
npm run build
```

`tools/prep.py` regenerates the terrain image and map lines (`docs/relief.jpg`, `docs/geo.json`); see the notes at the top of that file.

## Data sources

- Terrain: ETOPO1 global relief at 10 arc-minutes (NOAA), via Fatiando a Terra
- Boundaries, states and rivers: Natural Earth (India's official point of view)
- Mahajanapada extents and some prehistoric site locations are approximate.
