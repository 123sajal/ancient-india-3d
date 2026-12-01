# Ancient India in 3D

An interactive 3D relief map of the Indian subcontinent showing:

- Palaeolithic, Mesolithic and Neolithic sites
- Harappan (Indus Valley) sites, with their unique finds
- The 16 Mahajanapadas and their capitals
- Buddhist and Jain sites
- Rivers with their present names and Rigvedic names (Ravi – Parushni, Jhelum – Vitasta, and so on)
- Every Indian state and union territory (shown as on India's official map), Pakistan's provinces and neighbouring countries: click one to see all its sites, Mahajanapadas, rivers and key finds

Click any pin for the site's key facts, finds, nearby rivers and nearby sites, or click a state (or pick it from the list) for everything in that state. Built with [three.js](https://threejs.org).

## Run it

Live site: https://123sajal.github.io/ancient-india-3d/

To run it on your own computer, serve this folder with any static web server, for example:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Edit and rebuild

- `data.js` – all sites, facts, unique finds, Mahajanapadas, river names and state capitals
- `main.js` – the 3D map and interface
- `index.html` – page layout and styles

```
npm install
npm run build
```

`prep.py` regenerates the terrain image, map lines and state outlines (`relief.jpg`, `geo.json`); see the notes at the top of that file.

## Data sources

- Terrain: ETOPO1 global relief at 10 arc-minutes (NOAA), via Fatiando a Terra
- Boundaries, states and rivers: Natural Earth (India's official point of view)
- Mahajanapada extents and some prehistoric site locations are approximate.
