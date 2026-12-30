# India in 3D

An interactive 3D relief map of the Indian subcontinent with three sections, chosen from the menu bar at the top left:

- **Ancient History**: Harappan, Jain, Palaeolithic, Mesolithic, Neolithic and Buddhist sites, and the 16 Mahajanapadas with their capitals (unique finds for Harappan and Neolithic sites)
- **Geography**: mountain peaks (range by range, with the highest peak of each state and hill range) and ranges, mountain passes, and river systems with their tributaries and distributaries (present and Rigvedic names)
- **Environment**: India's national parks (state by state), all 58 tiger reserves, all 33 elephant reserves, wetlands, all 103 Ramsar sites (as of 15 October 2026), wildlife sanctuaries and lakes

The map starts empty. Picking a menu item shows only that layer. Clicking a state zooms into it, dims the rest of the map and shows everything in that state (or only the picked layer, if one is picked). Clicking a site from the list or search shows just that site. Click any pin, river, mountain range or state for details.

## Run it

Live site: https://123sajal.github.io/ancient-india-3d/

To run it on your own computer, serve this folder with any static web server, for example:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Edit and rebuild

- `data.js` – ancient sites, facts, unique finds, Mahajanapadas, river names and state capitals
- `geodata.js` – peaks, passes, mountain ranges, tributaries, distributaries and river systems
- `env.js` – tiger reserves, elephant reserves, Ramsar sites, national parks, wildlife sanctuaries, wetlands and lakes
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
- Tiger reserves: NTCA list via Wikipedia; Ramsar sites: Ramsar list via Wikipedia (October 2026)
- Elephant reserves: *Elephant Reserves of India: an atlas*, version 2 (Project Elephant, MoEF&CC and WII, 2023)
- Mahajanapada extents, mountain ridgelines, smaller tributaries and some site locations are approximate.
