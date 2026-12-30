import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CATS, PLACES as HIST, JANAPADAS, SARASVATI, MAP_LABELS, RIVERS as RIVERS0, EXTRA_RIVERS as EXTRA0, RIVER_LABELS as RL0, REGION_CAPITALS } from './data.js';
import { ENV_PLACES } from './env.js';
import { GEO_PLACES, RANGES, TRIB_LINES, RIVERS2, RIVER_SYSTEMS, RIVER_ALIASES } from './geodata.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

{
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  Object.assign(CATS, {
    mtn: { name: 'Mountains', long: 'Mountain peaks and ranges', color: '#495057', era: 'Peaks range by range (Karakoram, Himalaya, North-East, Aravalli, Vindhya, Satpura, Western and Eastern Ghats, islands) with heights; ranges are drawn as brown ridgelines', shape: 'peak' },
    pas: { name: 'Passes', long: 'Mountain passes and gaps', color: '#c92a2a', era: 'Through the Himalaya, the north-west frontier and the Western Ghats', shape: 'ring' },
    riv: { name: 'Rivers & tributaries', long: 'Rivers, tributaries and distributaries', color: '#1c7ed6', era: 'Each river system with its left- and right-bank tributaries and distributaries', shape: 'wave' },
    ntp: { name: 'National parks', long: 'National parks', color: '#5c940d', era: 'India’s national parks, state by state (locations approximate)', shape: 'tree' },
    tgr: { name: 'Tiger reserves', long: 'Tiger reserves', color: '#f76707', era: 'All 58 tiger reserves under Project Tiger (NTCA list, October 2026)', shape: 'sphere' },
    ele: { name: 'Elephant reserves', long: 'Elephant reserves', color: '#9775fa', era: 'All 33 elephant reserves under Project Elephant, in 14 states (locations approximate)', shape: 'eleph' },
    wet: { name: 'Wetlands', long: 'Other important wetlands', color: '#0ca678', era: 'Salt marshes, mangroves and lagoons; Ramsar sites are a separate layer', shape: 'pill' },
    ram: { name: 'Ramsar sites', long: 'Ramsar sites', color: '#1971c2', era: 'All 103 Wetlands of International Importance in India (as of 15 October 2026)', shape: 'drop' },
    wls: { name: 'Wildlife sanctuaries', long: 'Wildlife sanctuaries', color: '#8d5b2e', era: 'A selection of well-known sanctuaries', shape: 'penta' },
    lak: { name: 'Lakes', long: 'Lakes', color: '#4dabf7', era: 'Natural lakes, lagoons and major reservoirs', shape: 'disc' },
  });
  const ONE = { mtn: 'Mountain peak', pas: 'Mountain pass', ntp: 'National park', tgr: 'Tiger reserve', ele: 'Elephant reserve', wet: 'Wetland', ram: 'Ramsar site', wls: 'Wildlife sanctuary', lak: 'Lake' };
  const ONE1 = { mtn: 'Mountain', pas: 'Pass', ntp: 'National park', tgr: 'Tiger reserve', ele: 'Elephant reserve', wet: 'Wetland', ram: 'Ramsar site', wls: 'Wildlife sanctuary', lak: 'Lake' };
  const SECTIONS = [
    { id: 'his', n: 'Ancient History', layers: ['har', 'jai', 'pal', 'mes', 'neo', 'bud', 'mjp'] },
    { id: 'geo', n: 'Geography', layers: ['mtn', 'pas', 'riv'] },
    { id: 'env', n: 'Environment', layers: ['ntp', 'tgr', 'ele', 'wet', 'ram', 'wls', 'lak'] },
  ];
  const ORDER = ['mjp', 'bud', 'jai', 'har', 'neo', 'mes', 'pal', 'tgr', 'ele', 'ntp', 'wls', 'ram', 'wet', 'lak', 'mtn', 'pas'];
  const LAYERS = ['pal', 'mes', 'neo', 'har', 'mjp', 'bud', 'jai', 'mtn', 'pas', 'riv', 'ntp', 'tgr', 'ele', 'wls', 'wet', 'ram', 'lak'];
  const LIST_ORDER = LAYERS;
  const RIVERS = {};
  for (const k in RIVERS0) RIVERS[k] = { ...RIVERS0[k], ...(RIVERS2[k] || {}) };
  for (const k in RIVERS2) if (!RIVERS[k]) RIVERS[k] = { ...RIVERS2[k] };
  const EXTRA_RIVERS = [...EXTRA0, ...TRIB_LINES];
  const trKey = (n) => n.toLowerCase().replace(/[^a-z]/g, '');
  const midPt = (c) => c[Math.floor(c.length / 2)];
  const RIVER_LABELS = [...RL0, ...TRIB_LINES.map((t) => [trKey(t.n), t.n, ...midPt(t.c), 'minor']),
    ['tista', 'Tista', 88.55, 26.6, 'minor'], ['luhit', 'Luhit', 96.2, 27.9, 'minor'], ['tel', 'Tel', 83.3, 20.3, 'minor'], ['wainganga', 'Wainganga', 79.9, 21.3, 'minor'],
    ['indravati', 'Indravati', 81.5, 19.2, 'minor'], ['bhima', 'Bhima', 75.9, 17.7, 'minor'], ['kolidam', 'Kolidam', 79.4, 11.2, 'minor'], ['mahi', 'Mahi', 73.6, 22.9, 'minor'],
    ['brahmani', 'Brahmani', 85.3, 21.3, 'minor'], ['penner', 'Penner', 79.2, 14.6, 'minor'], ['palar', 'Palar', 79.3, 12.6, 'minor'],
    ['banas', 'Banas', 75.0, 25.6, 'minor'], ['sankh', 'Sankh', 84.3, 22.7, 'minor'], ['helmand', 'Helmand', 64.3, 31.5, 'minor'],
    ['chindwin', 'Chindwin', 94.9, 23.5, 'minor'], ['irrawaddy', 'Ayeyarwady', 95.8, 21.0, 'minor']];
  const PM = new Map();
  for (const p of [...HIST, ...ENV_PLACES, ...GEO_PLACES]) {
    const e = PM.get(p.id);
    if (e) { Object.assign(e.f, p.f); e.p = Math.min(e.p, p.p); } else PM.set(p.id, { ...p, f: { ...p.f } });
  }
  const PLACES = [...PM.values()];
  const RANGE_DUP = new Set(['H I M A L A Y A', 'Hindu Kush', 'Karakoram', 'Vindhya Range', 'Satpura Range', 'Aravalli', 'Western Ghats', 'Eastern Ghats']);
  const isFeature = (id) => /^(river|range)-/.test(id || '');
  const sysMembers = (x) => [...(x.head || []), ...x.left, ...x.right, ...x.dist, ...(x.others || [])];
  const JP_ORDER = ['Anga', 'Magadha', 'Kashi', 'Kosala', 'Vajji', 'Malla', 'Chedi', 'Vatsa', 'Kuru', 'Panchala', 'Matsya', 'Surasena', 'Assaka', 'Avanti', 'Gandhara', 'Kamboja'];
  const ICON = {
    brick: '<rect x="1.5" y="4" width="11" height="6.5" rx="1"/>',
    tetra: '<path d="M7 2.2 13 12H1z"/>',
    cone: '<path d="M7 1 9.7 13H4.3z"/>',
    capsule: '<rect x="4" y="1.2" width="6" height="11.6" rx="3"/>',
    dome: '<path d="M2.6 10.2a4.4 4.4 0 0 1 8.8 0z"/><rect x="1.4" y="10.2" width="11.2" height="2.3" rx=".6"/><rect x="6.2" y="3.4" width="1.6" height="2.4"/>',
    diamond: '<path d="M7 1.2 12.4 7 7 12.8 1.6 7z"/>',
    hex: '<path d="M4 2h6l3 5-3 5H4L1 7z"/>',
    peak: '<path d="M5 3l4.6 9.5H.4zM10 5.6l3.6 6.9H6.4z"/>',
    ring: '<path fill-rule="evenodd" d="M7 2a5 5 0 1 1 0 10A5 5 0 0 1 7 2zm0 2.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z"/>',
    wave: '<path d="M1 5.2c2-2 4-2 6 0s4 2 6 0v3.6c-2 2-4 2-6 0s-4-2-6 0z"/>',
    tree: '<path d="M7 1l4.6 7H9.2l3 4.5H1.8l3-4.5H2.4z"/>',
    sphere: '<circle cx="7" cy="7" r="5"/>',
    eleph: '<ellipse cx="3" cy="5.2" rx="2.7" ry="3.7"/><ellipse cx="11" cy="5.2" rx="2.7" ry="3.7"/><path d="M4 4.6a3 3 0 0 1 6 0c0 2-1.7 3-1.7 5.2V13H5.7V9.8C5.7 7.6 4 6.6 4 4.6z"/>',
    pill: '<rect x="1" y="4.5" width="12" height="5" rx="2.5"/>',
    drop: '<path d="M7 1.5S2.8 6.4 2.8 9a4.2 4.2 0 0 0 8.4 0C11.2 6.4 7 1.5 7 1.5z"/>',
    penta: '<path d="M7 1.5l5.5 4-2.1 6.5H3.6L1.5 5.5z"/>',
    disc: '<ellipse cx="7" cy="7" rx="6" ry="3.4"/>',
  };
  const icon = (c) => `<svg class="ic" viewBox="0 0 14 14" aria-hidden="true" style="fill:${CATS[c].color}">${ICON[CATS[c].shape]}</svg>`;

  const state = { enabled: Object.fromEntries(LAYERS.map((c) => [c, false])), sel: null, region: null, hover: null, q: '', sec: null };
  const opt = { labels: true, rivers: true, rnames: true, borders: true, states: true, regions: true, exag: 22 };
  const norm = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '').toLowerCase();
  const rvLine = (k) => { const r = RIVERS[k]; return r.rv ? `Rigvedic: ${r.rv}` : r.anc ? `Ancient: ${r.anc.split(' · ')[0].split(',')[0].replace(/ \(.*\)$/, '')}` : ''; };

  // ---------- loading with progress ----------
  const loaderBar = $('#loadbar'), loaderTxt = $('#loadtxt');
  let got = 0;
  const bump = (n) => { got += n; loaderTxt.textContent = `Loading terrain · ${Math.round(got / 1024)} KB`; loaderBar.style.width = Math.min(98, got / 6400) + '%'; };
  async function fetchBytes(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(url + ' ' + r.status);
    const rd = r.body.getReader(); const parts = [];
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); bump(value.length); }
    return new Blob(parts);
  }

  const fail = (msg) => { loaderTxt.textContent = msg; $('#loader').classList.add('fail'); };
  const hasGL2 = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } })();
  const toBitmap = (blob) => (window.createImageBitmap ? createImageBitmap(blob) : Promise.reject(new Error('no ImageBitmap')))
    .catch(() => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(blob); }));
  const emb = window.__EMBED, VERSION = '9';
  if (!hasGL2) fail('This browser cannot show the 3D map (WebGL 2 is switched off or not supported). Please open it in an up-to-date Chrome or Safari.');
  else Promise.all([
    emb ? Promise.resolve(emb.geo) : fetchBytes('geo.json?v=' + VERSION).then((b) => b.text()).then(JSON.parse),
    emb ? toBitmap(new Blob([Uint8Array.from(atob(emb.relief), (c) => c.charCodeAt(0))], { type: 'image/jpeg' })) : fetchBytes('relief.jpg?v=' + VERSION).then(toBitmap),
    document.fonts ? Promise.race([document.fonts.load('30px "Rozha One"'), new Promise((r) => setTimeout(r, 2500))]).catch(() => null) : null,
  ]).then(([geo, relief]) => init(geo, relief)).catch((e) => {
    fail('Could not start the map. Please reload the page.'); console.error(e);
  });

  function init(geo, relief) {
    const [LON0, LON1, LAT0, LAT1] = geo.bounds;
    const LONC = (LON0 + LON1) / 2, LATC = (LAT0 + LAT1) / 2, KX = Math.cos(LATC * Math.PI / 180);
    const W = (LON1 - LON0) * KX, H = LAT1 - LAT0;
    const MW = geo.heights.w, MH = geo.heights.h;
    const q = Uint8Array.from(atob(geo.heights.b64), (c) => c.charCodeAt(0));
    const M2U = 1 / 111000, SEA = -0.025, BASE = -0.5;
    const yOfQ = (v) => (v ? ((v - 1) / 254) * geo.heights.max * M2U * opt.exag : SEA);
    const toX = (lon) => (lon - LONC) * KX, toZ = (lat) => -(lat - LATC);
    function groundY(lon, lat) {
      const fx = Math.min(MW - 1.001, Math.max(0, (lon - LON0) / (LON1 - LON0) * (MW - 1)));
      const fy = Math.min(MH - 1.001, Math.max(0, (LAT1 - lat) / (LAT1 - LAT0) * (MH - 1)));
      const x0 = fx | 0, y0 = fy | 0, tx = fx - x0, ty = fy - y0, i = y0 * MW + x0;
      const a = yOfQ(q[i]), b = yOfQ(q[i + 1]), c = yOfQ(q[i + MW]), d = yOfQ(q[i + MW + 1]);
      return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
    }

    const labelsEl = $('#labels'), panel = $('#panel'), optsEl = $('#opts');
    // ---------- regions (states, provinces, countries) ----------
    const REG = geo.vec.regions.map((r) => {
      let x0 = 180, x1 = -180, y0 = 90, y1 = -90, area = 0;
      for (const ring of r.rings) {
        for (const [x, y] of ring) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) area += (ring[j][0] - ring[i][0]) * (ring[j][1] + ring[i][1]) / 2;
      }
      return { ...r, bb: [x0, y0, x1, y1], area: Math.abs(area), cap: REGION_CAPITALS[r.id] };
    }).sort((a, b) => a.area - b.area);
    const regById = Object.fromEntries(REG.map((r) => [r.id, r]));
    function inRings(rings, x, y) {
      let inside = false;
      for (const ring of rings) for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    }
    function regionAt(lon, lat) {
      for (const r of REG) { const b = r.bb; if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue; if (inRings(r.rings, lon, lat)) return r; }
      return null;
    }
    function nearestRegion(lon, lat) {
      let best = null, bd = Infinity;
      for (const r of REG) for (const ring of r.rings) for (const [x, y] of ring) { const d = (x - lon) ** 2 + (y - lat) ** 2; if (d < bd) { bd = d; best = r; } }
      return bd < 1 ? best : null;
    }
    const placeRegion = Object.fromEntries(PLACES.map((p) => [p.id, (regionAt(p.lon, p.lat) || nearestRegion(p.lon, p.lat) || {}).id]));
    // every river line drawn on the map belongs to a river with details
    const RV_NAMES = {};
    for (const [k, match] of RIVER_LABELS) (RV_NAMES[k] ||= new Set()).add(norm(match));
    for (const [n, k] of Object.entries(RIVER_ALIASES)) (RV_NAMES[k] ||= new Set()).add(norm(n));
    const lineKey = new Map();
    for (const k in RV_NAMES) for (const n of RV_NAMES[k]) if (!lineKey.has(n)) lineKey.set(n, k);
    const RV_LINES = Object.fromEntries(Object.keys(RV_NAMES).filter((k) => RIVERS[k]).map((k) => [k, []]));
    if (RV_LINES.ghaggar) RV_LINES.ghaggar.push(SARASVATI);
    for (const x of [...geo.vec.rivers, ...EXTRA_RIVERS]) {
      // two short unnamed Natural Earth lines: a headwater of the Indus in Tibet, and a channel of the Padma–Meghna mouth
      const k = x.n ? lineKey.get(norm(x.n)) : (x.c[0][0] < 85 ? 'indus' : 'padma');
      if (k && RV_LINES[k]) RV_LINES[k].push(x.c);
    }
    function riversIn(r) {
      const b = r.bb;
      return Object.keys(RV_LINES).filter((k) => RV_LINES[k].some((line) => line.some(([x, y]) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && inRings(r.rings, x, y))));
    }
    const MAJOR_RV = new Set(['indus', 'ganga', 'yamuna', 'ghaggar', 'narmada', 'godavari', 'krishna', 'kaveri', 'brahmaputra']);
    // ---------- renderer / scene ----------
    const canvas = $('#gl');
    const LOW = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 820;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: LOW ? 'default' : 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, LOW ? 1.5 : 2));
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); $('#loader').classList.remove('done'); fail('The phone ran short of graphics memory. Please reload the page.'); });
    let dirty = true, selT = 0, lastPulse = false;
    const invalidate = () => { dirty = true; };
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.25, 300);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9c6aa, 0.98));
    const sun = new THREE.DirectionalLight(0xfff4e6, 0.5); sun.position.set(-20, 26, -16); scene.add(sun);

    // ---------- map texture (relief + overlays) ----------
    const TW = LOW ? 1800 : 2400, TH = Math.round(TW * H / (LON1 - LON0));
    const tcv = document.createElement('canvas'); tcv.width = TW; tcv.height = TH;
    const ctx = tcv.getContext('2d');
    const tex = new THREE.CanvasTexture(tcv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const px = (lon, lat) => [(lon - LON0) / (LON1 - LON0) * TW, (LAT1 - lat) / (LAT1 - LAT0) * TH];
    const pathRing = (ring) => { ctx.beginPath(); ring.forEach(([x, y], i) => { const [a, b] = px(x, y); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); };

    function drawMap() {
      ctx.globalAlpha = 1; ctx.setLineDash([]);
      ctx.drawImage(relief, 0, 0, TW, TH);
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      if (opt.regions && state.enabled.mjp) {
        for (const j of JANAPADAS) {
          const [cx, cy] = px(j.lon, j.lat);
          ctx.beginPath(); ctx.ellipse(cx, cy, j.rx / (LON1 - LON0) * TW, j.ry / (LAT1 - LAT0) * TH, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(59,91,219,.15)'; ctx.fill();
          ctx.setLineDash([9, 6]); ctx.strokeStyle = 'rgba(47,74,190,.75)'; ctx.lineWidth = 2.4; ctx.stroke(); ctx.setLineDash([]);
        }
      }
      if (opt.states) {
        ctx.strokeStyle = 'rgba(92,66,44,.30)'; ctx.lineWidth = 1.3;
        for (const r of REG) if (r.c === 'IND') for (const ring of r.rings) { pathRing(ring); ctx.stroke(); }
      }
      const sr = state.region && regById[state.region];
      if (sr) {
        ctx.beginPath(); ctx.rect(0, 0, TW, TH);
        for (const ring of sr.rings) ring.forEach(([x, y], i) => { const [a, b] = px(x, y); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); });
        ctx.fillStyle = 'rgba(40,28,18,.42)'; ctx.fill('evenodd');
        ctx.beginPath();
        for (const ring of sr.rings) ring.forEach(([x, y], i) => { const [a, b] = px(x, y); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); });
        ctx.fillStyle = 'rgba(255,146,43,.12)'; ctx.fill('evenodd');
        ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 11; ctx.stroke();
        ctx.strokeStyle = '#f76707'; ctx.lineWidth = 6; ctx.stroke();
      }
      if (state.enabled.mtn) {
        for (const [id, , , c] of RANGES) {
          const hi = state.sel === 'range-' + id;
          pathRing(c); ctx.strokeStyle = hi ? 'rgba(247,103,7,.55)' : 'rgba(80,55,30,.16)'; ctx.lineWidth = hi ? 30 : 24; ctx.stroke();
        }
      }
      if (opt.rivers) {
        ctx.strokeStyle = '#3d84bd';
        for (const rv of geo.vec.rivers) {
          ctx.lineWidth = rv.r <= 3 ? 3.4 : rv.r <= 5 ? 2.6 : rv.r <= 7 ? 1.9 : 1.5;
          pathRing(rv.c); ctx.stroke();
        }
        ctx.lineWidth = 1.9;
        for (const er of EXTRA_RIVERS) { ctx.strokeStyle = er.dist ? '#1098ad' : '#3d84bd'; ctx.setLineDash(er.dash ? [8, 6] : []); pathRing(er.c); ctx.stroke(); }
        ctx.strokeStyle = '#3d84bd'; ctx.setLineDash([10, 7]); ctx.lineWidth = 2.6; pathRing(SARASVATI); ctx.stroke(); ctx.setLineDash([]);
      }
      const rsel = state.sel && state.sel.startsWith('river-') ? state.sel.slice(6) : null;
      if (rsel) {
        const sys = RIVER_SYSTEMS.find((x) => x.main === rsel);
        const drawRv = (k, w, col) => { for (const c of RV_LINES[k] || []) { pathRing(c); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = w + 5; ctx.stroke(); pathRing(c); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); } };
        if (sys) for (const k of [...(sys.head || []), ...sys.left, ...sys.right, ...sys.dist]) drawRv(k, 3.2, '#ff922b');
        drawRv(rsel, 5.5, '#e8590c');
      }
      if (opt.borders) {
        ctx.strokeStyle = 'rgba(70,52,40,.55)'; ctx.lineWidth = 1.7;
        for (const r of geo.vec.countries) { pathRing(r); ctx.stroke(); }
        for (const r of geo.vec.india) { pathRing(r); ctx.strokeStyle = 'rgba(255,250,240,.55)'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = '#8c3412'; ctx.lineWidth = 2.6; ctx.stroke(); }
      }
      for (const [t, lon, lat, size, rot, kind] of MAP_LABELS) {
        if (kind === 'river' && !opt.rivers) continue;
        if (kind === 'mtn' && state.enabled.mtn && RANGE_DUP.has(t)) continue;
        const [x, y] = px(lon, lat);
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
        ctx.font = `${kind === 'river' ? 'italic ' : ''}${size}px "Rozha One", Georgia, serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = kind === 'sea' ? 0 : 4; ctx.strokeStyle = 'rgba(255,250,240,.55)';
        if (kind !== 'sea') ctx.strokeText(t, 0, 0);
        ctx.fillStyle = kind === 'sea' ? 'rgba(36,88,128,.55)' : kind === 'river' ? 'rgba(28,92,150,.95)' : 'rgba(84,58,38,.72)';
        ctx.fillText(t, 0, 0); ctx.restore();
      }
      tex.needsUpdate = true; invalidate();
    }
    drawMap();

    // ---------- terrain ----------
    const STEP = LOW ? 2 : 1, GW = Math.floor((MW - 1) / STEP) + 1, GH = Math.floor((MH - 1) / STEP) + 1;
    const tgeo = new THREE.PlaneGeometry(W, H, GW - 1, GH - 1); tgeo.rotateX(-Math.PI / 2);
    const terrain = new THREE.Mesh(tgeo, new THREE.MeshLambertMaterial({ map: tex }));
    scene.add(terrain);
    // side walls of the relief block
    const loop = [];
    for (let c = 0; c < GW; c++) loop.push(c);
    for (let r = 1; r < GH; r++) loop.push(r * GW + GW - 1);
    for (let c = GW - 2; c >= 0; c--) loop.push((GH - 1) * GW + c);
    for (let r = GH - 2; r >= 0; r--) loop.push(r * GW);
    const sPos = new Float32Array(loop.length * 6), sIdx = [];
    for (let k = 0; k < loop.length - 1; k++) { const a = 2 * k; sIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const sgeo = new THREE.BufferGeometry();
    sgeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3)); sgeo.setIndex(sIdx);
    const skirt = new THREE.Mesh(sgeo, new THREE.MeshLambertMaterial({ color: 0x7a5f4c, side: THREE.DoubleSide }));
    scene.add(skirt);
    const bottom = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ color: 0x4a382c }));
    bottom.rotation.x = Math.PI / 2; bottom.position.y = BASE; scene.add(bottom);

    let hVer = 0, camVer = 0;
    function applyHeights() {
      hVer++;
      const p = tgeo.attributes.position;
      for (let r = 0; r < GH; r++) for (let c = 0; c < GW; c++) p.setY(r * GW + c, yOfQ(q[r * STEP * MW + c * STEP]));
      p.needsUpdate = true; tgeo.computeVertexNormals();
      loop.forEach((vi, k) => {
        const x = p.getX(vi), z = p.getZ(vi);
        sPos.set([x, p.getY(vi), z, x, BASE, z], k * 6);
      });
      sgeo.attributes.position.needsUpdate = true; sgeo.computeVertexNormals(); invalidate();
    }
    applyHeights();

    // ---------- pins ----------
    const SH = {};
    SH.brick = new THREE.BoxGeometry(0.27, 0.15, 0.17);
    SH.tetra = new THREE.TetrahedronGeometry(0.17); SH.tetra.rotateX(-0.62); SH.tetra.rotateZ(0.0);
    SH.cone = new THREE.ConeGeometry(0.1, 0.3, 14);
    SH.capsule = new THREE.CapsuleGeometry(0.075, 0.12, 4, 12);
    SH.dome = new THREE.LatheGeometry([[0, 0], [0.155, 0], [0.155, 0.045], [0.125, 0.045], ...Array.from({ length: 9 }, (_, i) => { const a = (i + 1) / 9 * Math.PI / 2; return [0.125 * Math.cos(a), 0.045 + 0.125 * Math.sin(a)]; }), [0.028, 0.17], [0.028, 0.215], [0, 0.215]].map(([x, y]) => new THREE.Vector2(x, y)), 22);
    SH.dome.translate(0, -0.1, 0);
    SH.diamond = new THREE.OctahedronGeometry(0.145); SH.diamond.scale(1, 1.15, 1);
    SH.hex = new THREE.CylinderGeometry(0.15, 0.15, 0.1, 6);
    SH.peak = new THREE.ConeGeometry(0.14, 0.3, 4);
    SH.ring = new THREE.TorusGeometry(0.1, 0.035, 8, 22);
    SH.tree = new THREE.ConeGeometry(0.12, 0.3, 7);
    SH.sphere = new THREE.SphereGeometry(0.115, 18, 12);
    { // elephant head: skull, two flat ears and a trunk
      const ear = (s) => { const g = new THREE.SphereGeometry(0.095, 12, 8); g.scale(0.85, 1.15, 0.25); g.translate(s * 0.12, 0.03, -0.01); return g; };
      const skull = new THREE.SphereGeometry(0.095, 14, 10);
      const trunk = new THREE.CylinderGeometry(0.045, 0.025, 0.2, 8); trunk.translate(0, -0.12, 0.05);
      SH.eleph = mergeGeometries([skull, ear(-1), ear(1), trunk]);
    }
    SH.pill = new THREE.CapsuleGeometry(0.06, 0.16, 4, 10); SH.pill.rotateZ(Math.PI / 2);
    SH.drop = new THREE.LatheGeometry([[0, -0.11], [0.06, -0.09], [0.095, -0.05], [0.1, 0], [0.08, 0.05], [0.045, 0.1], [0, 0.16]].map(([x, y]) => new THREE.Vector2(x, y)), 18);
    SH.penta = new THREE.DodecahedronGeometry(0.13);
    SH.disc = new THREE.CylinderGeometry(0.15, 0.15, 0.05, 20);
    const MAT = Object.fromEntries(ORDER.map((c) => [c, new THREE.MeshLambertMaterial({ color: CATS[c].color, emissive: CATS[c].color, emissiveIntensity: 0.3 })]));
    const stickGeo = new THREE.CylinderGeometry(0.014, 0.014, 1, 6); stickGeo.translate(0, 0.5, 0);
    const stickMat = new THREE.MeshLambertMaterial({ color: 0x3a2e27 });

    const mkIM = (g, m, n) => { const im = new THREE.InstancedMesh(g, m, Math.max(1, n)); im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(im); return im; };
    const stickIM = mkIM(stickGeo, stickMat, PLACES.length);

    // ---------- 3D mountains: peaks and ridgelines ----------
    const hash01 = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return ((h >>> 0) % 10000) / 10000; };
    const YAX = new THREE.Vector3(0, 1, 0);
    const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const C = (hex) => new THREE.Color(hex);
    const PAL = {
      rockD: C(0x6d6259), rock: C(0x8f8579), rockL: C(0xaaa196), snow: C(0xfbfcfd), snowS: C(0xdfe6ee),
      forest: C(0x648a42), forestL: C(0x87a458), scrub: C(0xa89e68), tan: C(0xbfab86), tanL: C(0xd6c8a8),
    };
    const mix = (out, a, b, t) => out.copy(a).lerp(b, Math.max(0, Math.min(1, t)));
    // colour of a mountain surface from relative height h (0..1), steepness (0 flat..1 cliff), a noise value and kind
    function paint(out, h, steep, n, snowy) {
      if (snowy) {
        mix(out, PAL.rockD, PAL.rock, h * 1.6 + n * 0.3);
        if (steep < 0.75) mix(out, out, PAL.rockL, 0.25);
        const line = 0.5 + n * 0.12 - (1 - steep) * 0.12;            // snow lies lower on gentle slopes
        const s = smooth(line - 0.04, line + 0.05, h);
        if (s > 0) mix(out, out, steep > 0.8 ? PAL.snowS : PAL.snow, s * (steep > 0.9 ? 0.55 : 1));
      } else {
        mix(out, PAL.forest, PAL.forestL, h * 2 + n * 0.4);
        mix(out, out, PAL.scrub, smooth(0.35, 0.6, h + n * 0.1));
        mix(out, out, PAL.tan, smooth(0.62, 0.85, h + n * 0.08));
        if (steep > 0.75) mix(out, out, PAL.rock, (steep - 0.75) * 2.4);
        mix(out, out, PAL.tanL, smooth(0.9, 1, h));
      }
      return out;
    }
    const nz = (x, z, s) => Math.sin(x * 7.1 + s) * Math.cos(z * 6.3 - s * 0.7) * 0.5 + Math.sin(x * 13.7 - z * 11.3 + s * 2.1) * 0.3 + Math.sin(x * 23 + z * 19 - s) * 0.2;
    // one mountain massif on a polar grid: a main summit, two shoulders, radial ridges and gullies
    function peakGeo(snowy, seed) {
      const R = 16, A = 40, pos = [], idx = [];
      const subs = [[0, 0, 1, 1.0], [0.42 * Math.cos(seed), 0.42 * Math.sin(seed), 0.66, 0.62], [0.5 * Math.cos(seed + 2.4), 0.5 * Math.sin(seed + 2.4), 0.54, 0.55]];
      const H = (x, z) => {
        const r = Math.hypot(x, z), a = Math.atan2(z, x);
        let h = 0;
        for (const [cx, cz, hh, rad] of subs) { const d = Math.hypot(x - cx, z - cz) / rad; if (d < 1) h = Math.max(h, hh * Math.pow(1 - d, 1.25)); }
        const ridge = 1 - Math.abs(Math.sin(a * 2.5 + seed));          // spurs running down from the top
        h += 0.09 * (1 - r) * (ridge - 0.5) + 0.035 * nz(x, z, seed) * (1 - r * 0.5);
        return Math.max(0, h) * (1 - Math.pow(Math.min(1, r), 6));    // edge meets the ground
      };
      pos.push(0, H(0, 0), 0);
      for (let i = 1; i <= R; i++) for (let j = 0; j < A; j++) {
        const r = Math.pow(i / R, 0.9), a = (j / A) * Math.PI * 2, x = r * Math.cos(a), z = r * Math.sin(a);
        pos.push(x, H(x, z), z);
      }
      for (let j = 0; j < A; j++) idx.push(0, 1 + ((j + 1) % A), 1 + j);
      for (let i = 1; i < R; i++) for (let j = 0; j < A; j++) {
        const a = 1 + (i - 1) * A + j, b = 1 + (i - 1) * A + ((j + 1) % A), c = a + A, d = b + A;
        idx.push(a, b, d, a, d, c);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const nrm = g.attributes.normal, col = new Float32Array(pos.length), out = new THREE.Color();
      for (let v = 0; v < pos.length / 3; v++) {
        const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
        paint(out, y, 1 - nrm.getY(v), nz(x * 1.7, z * 1.7, seed + 3), snowy);
        col.set([out.r, out.g, out.b], v * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      return g;
    }
    const mtnMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x2a241d });
    const SNOW_M = 4500;
    const mtnKind = (h) => (h >= SNOW_M ? 'snow' : 'low');
    // two shapes of each kind so neighbouring peaks don't look identical
    const MTN_SHAPES = ['snow0', 'snow1', 'low0', 'low1'];
    const mtnN = Object.fromEntries(MTN_SHAPES.map((s) => [s, 0]));
    const shapeOf = (pl) => mtnKind(pl.h || 0) + (hash01(pl.id + 's') < 0.5 ? 0 : 1);
    for (const pl of PLACES) if (pl.f.mtn) mtnN[shapeOf(pl)]++;
    const mtnIM = Object.fromEntries(MTN_SHAPES.map((s, i) => [s, mkIM(peakGeo(s.startsWith('snow'), 0.9 + i * 1.7), mtnMat, mtnN[s])]));
    const mtnIdx = Object.fromEntries(MTN_SHAPES.map((s) => [s, 0]));

    // ridgelines: a continuous 3D ridge along each mountain range
    const ridgeMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x1a1612 });
    const ridgeMatHi = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0xd9480f, emissiveIntensity: 0.35 });
    const ridgeGroup = new THREE.Group(); scene.add(ridgeGroup);
    const ridgeMesh = {};
    const PROF = [-1, -0.74, -0.5, -0.26, 0, 0.26, 0.5, 0.74, 1];       // across the ridge
    function buildRidges() {
      for (const k in ridgeMesh) { ridgeGroup.remove(ridgeMesh[k]); ridgeMesh[k].geometry.dispose(); }
      const ex = opt.exag / 22, out = new THREE.Color();
      for (const [id, , , c] of RANGES) {
        const seed = hash01(id) * 50;
        // resample the line every ~0.07 units
        const pts = [];
        for (let i = 0; i + 1 < c.length; i++) {
          const ax = toX(c[i][0]), az = toZ(c[i][1]), bx = toX(c[i + 1][0]), bz = toZ(c[i + 1][1]), len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(len / 0.07));
          for (let s = 0; s < n; s++) pts.push([ax + (bx - ax) * s / n, az + (bz - az) * s / n]);
        }
        pts.push([toX(c[c.length - 1][0]), toZ(c[c.length - 1][1])]);
        let total = 0; const along = pts.map((p, i) => (total += i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0));
        const pos = [], col = [], idx = [], rel = [], snowAt = [];
        pts.forEach(([x, z], i) => {
          const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
          let tx = p1[0] - p0[0], tz = p1[1] - p0[1]; const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
          const s = along[i], taper = smooth(0, 0.5, s) * smooth(0, 0.5, total - s);
          // crest height: a chain of summits and saddles
          const crest = (0.12 + 0.07 * (0.5 + 0.5 * Math.sin(s * 3.1 + seed)) + 0.06 * Math.max(0, Math.sin(s * 7.3 + seed * 1.7)) + 0.05 * Math.pow(Math.abs(Math.sin(s * 12.7 + seed * 0.3)), 3) + 0.02 * Math.sin(s * 23 + seed)) * ex * taper;
          const W = (0.3 + 0.05 * Math.sin(s * 2.3 + seed)) * (0.6 + 0.4 * taper);
          for (const u of PROF) {
            const off = u * W * (1 + 0.12 * Math.sin(s * 9 + u * 3 + seed)), vx = x - tz * off, vz = z + tx * off;
            const lon = vx / KX + LONC, lat = LATC - vz, g = Math.max(SEA, groundY(lon, lat));
            const hr = Math.pow(1 - Math.abs(u), 1.35) * (1 + 0.14 * Math.sin(s * 11 + u * 5 + seed) * Math.abs(u));   // spurs and gullies down the flanks
            pos.push(vx, g + crest * hr - 0.015, vz);
            rel.push(hr); snowAt.push(g / (M2U * opt.exag) + crest * hr / (M2U * 22) > 3600);
          }
        });
        const NP = PROF.length;
        for (let i = 0; i + 1 < pts.length; i++) for (let j = 0; j + 1 < NP; j++) {
          const a = i * NP + j, b = a + 1, c2 = a + NP, d = c2 + 1;
          idx.push(a, b, c2, b, d, c2);   // counter-clockwise seen from above
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
        const nrm = g.attributes.normal;
        for (let v = 0; v < rel.length; v++) {
          const st = Math.min(1, (1 - nrm.getY(v)) * 1.8), n = nz(pos[v * 3] * 2.3, pos[v * 3 + 2] * 2.3, seed);
          paint(out, snowAt[v] ? rel[v] * 0.78 - st * 0.1 : rel[v] * 0.92, st, n, snowAt[v]);
          col.push(out.r, out.g, out.b);
        }
        g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
        const mesh = new THREE.Mesh(g, ridgeMat); mesh.frustumCulled = false;
        ridgeMesh[id] = mesh; ridgeGroup.add(mesh);
      }
    }
    let ridgeH = -1, ridgeSel = null;
    function updateRidges() {
      ridgeGroup.visible = !!state.enabled.mtn;
      if (!ridgeGroup.visible) return;
      if (ridgeH !== hVer) { buildRidges(); ridgeH = hVer; ridgeSel = undefined; }
      const sel = state.sel && state.sel.startsWith('range-') ? state.sel.slice(6) : null;
      if (sel !== ridgeSel) { for (const k in ridgeMesh) ridgeMesh[k].material = k === sel ? ridgeMatHi : ridgeMat; ridgeSel = sel; }
    }
    const headIM = {}, headN = {};
    for (const c of ORDER) { headN[c] = 0; headIM[c] = mkIM(SH[CATS[c].shape], MAT[c], PLACES.filter((p) => p.f[c]).length); }
    const pins = PLACES.map((pl, i) => {
      const hi = {};
      for (const c of ORDER) if (pl.f[c]) hi[c] = headN[c]++;
      const pin = { pl, i, hi, pos: new THREE.Vector3(), visible: true, L: 0.6, active: [], sx: 0, sy: 0, vis: false, s: 1 };
      if (pl.f.mtn) {
        const h = pl.h || 0, kind = shapeOf(pl);
        // taller peaks get taller mountains (about 0.36 to 0.7 units before zoom scaling)
        pin.mt = { kind, idx: mtnIdx[kind]++, mh: 0.46 + 0.3 * Math.max(0, Math.min(1, (h - 1000) / 7800)), q: new THREE.Quaternion().setFromAxisAngle(YAX, hash01(pl.id) * Math.PI * 2) };
      }
      pin.label = makeLabel(pin);
      return pin;
    });
    const byId = Object.fromEntries(pins.map((p) => [p.pl.id, p]));

    function layoutPin(pin) {
      const anyOn = LAYERS.some((c) => state.enabled[c]);
      const inReg = !state.region || placeRegion[pin.pl.id] === state.region;
      pin.active = inReg ? ORDER.filter((c) => pin.pl.f[c] && (state.enabled[c] || (state.region && !anyOn))) : [];
      if (!pin.active.length && pin.pl.id === state.sel) pin.active = ORDER.filter((c) => pin.pl.f[c]);
      pin.visible = pin.active.length > 0;
      pin.L = 0.62 + 0.22 * Math.max(0, pin.active.length - 1);
      if (pin.mt && pin.active.includes('mtn')) pin.L = pin.mt.mh - 0.1 + 0.22 * (pin.active.length - 1);
      pin.pos.set(toX(pin.pl.lon), groundY(pin.pl.lon, pin.pl.lat), toZ(pin.pl.lat));
      const dots = pin.label.querySelector('.dots');
      dots.innerHTML = pin.active.map((c) => `<i style="background:${CATS[c].color}"></i>`).join('');
      pin.w = 0; invalidate();
    }
    const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P3 = new THREE.Vector3(), S3 = new THREE.Vector3(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
    // mountains keep a minimum size, so close up they still look like mountains and not dots
    const mtnScale = (p, k) => { const hv = k > p.s ? 1.35 : 1; return Math.min(0.85 * hv, Math.max(k, 0.5 * hv)); };
    function writePin(p) {
      const k = p.visible ? p.s * (p === state.hover || p.pl.id === state.sel ? 1.35 : 1) : 0;
      const mt = p.mt && p.active.includes('mtn') ? p.mt : null;
      if (p.mt && !(k && mt)) mtnIM[p.mt.kind].setMatrixAt(p.mt.idx, ZERO);
      if (!k) { stickIM.setMatrixAt(p.i, ZERO); for (const c in p.hi) headIM[c].setMatrixAt(p.hi[c], ZERO); return; }
      if (mt) {
        // a peak is drawn as a 3D mountain instead of a pin; any other layers stack above its summit
        const km = mtnScale(p, k);
        mtnIM[mt.kind].setMatrixAt(mt.idx, M4.compose(P3.set(p.pos.x, p.pos.y - 0.02 * km, p.pos.z), mt.q, S3.set(km * 0.36, km * mt.mh * 1.25, km * 0.36)));
        stickIM.setMatrixAt(p.i, ZERO);
        const others = p.active.filter((c) => c !== 'mtn');
        for (const c in p.hi) {
          const j = others.indexOf(c);
          headIM[c].setMatrixAt(p.hi[c], j < 0 ? ZERO : M4.compose(P3.set(p.pos.x, p.pos.y + mt.mh * 1.25 * km + (0.12 + j * 0.22) * k, p.pos.z), Q0, S3.set(k, k, k)));
        }
        return;
      }
      stickIM.setMatrixAt(p.i, M4.compose(p.pos, Q0, S3.set(k, k * p.L, k)));
      for (const c in p.hi) {
        const j = p.active.indexOf(c);
        headIM[c].setMatrixAt(p.hi[c], j < 0 ? ZERO : M4.compose(P3.set(p.pos.x, p.pos.y + (p.L + 0.07 - j * 0.22) * k, p.pos.z), Q0, S3.set(k, k, k)));
      }
    }
    function flushPins() { stickIM.instanceMatrix.needsUpdate = true; for (const c in headIM) headIM[c].instanceMatrix.needsUpdate = true; for (const c in mtnIM) mtnIM[c].instanceMatrix.needsUpdate = true; }

    // selection ring
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.23, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, depthTest: false }));
    ring.renderOrder = 10;
    ring.rotation.x = -Math.PI / 2; ring.visible = false; scene.add(ring);

    // ---------- labels ----------
    // a mouse click waits a moment so a double-click (reset view) doesn't also select something
    let clickT = 0;
    const later = (e, fn) => { clearTimeout(clickT); if (e.detail >= 1 && e.pointerType !== 'touch' && e.pointerType !== 'pen') clickT = setTimeout(fn, 260); else fn(); };
    function makeLabel(pin) {
      const el = document.createElement('button');
      el.className = 'lbl'; el.type = 'button';
      el.innerHTML = `<span class="dots"></span><span class="nm">${esc(pin.pl.n)}</span>`;
      el.addEventListener('click', (e) => { e.stopPropagation(); later(e, () => select(pin.pl.id, true)); });
      el.addEventListener('pointerenter', () => { state.hover = pin; invalidate(); });
      el.addEventListener('pointerleave', () => { if (state.hover === pin) { state.hover = null; invalidate(); } });
      labelsEl.appendChild(el);
      return el;
    }
    const regionLabels = JANAPADAS.map((j) => {
      const el = document.createElement('div'); el.className = 'rlbl'; el.textContent = j.n; labelsEl.appendChild(el);
      return { j, el, w: 0, vis: false };
    });
    const riverLabels = RIVER_LABELS.map(([k, match, lon, lat, minor]) => {
      const lines = RV_LINES[k];
      let best = [lon, lat], bd = Infinity;
      for (const c of lines) for (const [x, y] of c) { const d = (x - lon) ** 2 + (y - lat) ** 2; if (d < bd) { bd = d; best = [x, y]; } }
      const el = document.createElement('button'); el.type = 'button'; el.className = 'rvl';
      el.innerHTML = `<b>${esc(RIVERS[k].now)}</b><span>${esc(rvLine(k))}</span>`;
      el.addEventListener('click', (e) => { e.stopPropagation(); later(e, () => select('river-' + k, true)); });
      labelsEl.appendChild(el);
      return { k, lon: best[0], lat: best[1], el, w: 0, vis: false, minor: !!minor };
    });
    const rangeLabels = RANGES.map(([id, n, , c]) => {
      const el = document.createElement('button'); el.type = 'button'; el.className = 'rgl'; el.textContent = n;
      el.addEventListener('click', (e) => { e.stopPropagation(); later(e, () => select('range-' + id, true)); });
      labelsEl.appendChild(el);
      const m = midPt(c);
      return { id, lon: m[0], lat: m[1], el, w: 0, vis: false };
    });
    const stateLabels = REG.map((r) => {
      const el = document.createElement('button'); el.type = 'button'; el.className = 'stl'; el.textContent = r.id === 'dadra-and-nagar-haveli-and-daman-and-diu' ? 'Daman, Diu & DNH' : r.n.replace(/ and /g, ' & ').replace(' Capital Territory', '');
      el.addEventListener('click', (e) => { e.stopPropagation(); later(e, () => selectRegion(r.id, true)); });
      labelsEl.appendChild(el);
      return { r, el, w: 0, vis: false };
    });

    // ---------- camera / controls ----------
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.maxPolarAngle = 1.22; controls.minDistance = 2.5; controls.maxDistance = 115;
    controls.screenSpacePanning = false; controls.zoomToCursor = true;
    controls.autoRotateSpeed = 0.7;
    const topEl = $('#top');
    const home = () => {
      const wide = innerWidth >= 900, VHh = innerHeight;
      const availW = wide ? innerWidth - (panel.offsetWidth + 24) : innerWidth;
      const barB = topEl.offsetTop + topEl.offsetHeight + 8;
      const availH = wide ? VHh - barB : VHh - topEl.offsetHeight - 70;
      const a = availW / VHh, portrait = innerWidth / innerHeight < 0.85;
      const polar = portrait ? 0.42 : 0.6;
      const Weff = portrait ? 29 * KX : W, m = portrait ? 1.0 : 1.1;
      const d = Math.max(H * Math.cos(polar) * m * VHh / (0.63 * availH), Weff * m / (0.63 * a));
      return { t: new THREE.Vector3(toX(portrait ? 81 : 79), 0.3, toZ(portrait ? 21.8 : 22.4)), d: Math.min(110, d), polar, az: 0 };
    };
    function setView(v) {
      controls.target.copy(v.t);
      camera.position.set(v.t.x + v.d * Math.sin(v.polar) * Math.sin(v.az), v.t.y + v.d * Math.cos(v.polar), v.t.z + v.d * Math.sin(v.polar) * Math.cos(v.az));
      controls.update();
    }
    setView(home());
    controls.addEventListener('change', () => {
      invalidate();   // zoom is applied inside the wheel handler; without this the frame was skipped
      const t = controls.target, hx = W / 2, hz = H / 2;
      const cx = Math.max(-hx, Math.min(hx, t.x)), cz = Math.max(-hz, Math.min(hz, t.z));
      if (cx !== t.x || cz !== t.z) { const dx = cx - t.x, dz = cz - t.z; t.x = cx; t.z = cz; camera.position.x += dx; camera.position.z += dz; }
    });

    let fly = null;
    // drop leftover drag/zoom momentum so a fly lands exactly where intended
    const stopInertia = () => { controls._sphericalDelta?.set(0, 0, 0); controls._panOffset?.set(0, 0, 0); zoomPend = 0; };
    function flyTo(target, dist) {
      stopInertia();
      const dir = camera.position.clone().sub(controls.target).normalize();
      const d = dist ?? camera.position.distanceTo(controls.target);
      const end = { t: target.clone(), p: target.clone().add(dir.multiplyScalar(d)) };
      if (reduceMotion) { controls.target.copy(end.t); camera.position.copy(end.p); controls.update(); return; }
      fly = { t0: performance.now(), dur: 950, st: controls.target.clone(), sp: camera.position.clone(), end };
    }
    function flyHome() {
      stopInertia();
      const v = home();
      const p = new THREE.Vector3(v.t.x + v.d * Math.sin(v.polar) * Math.sin(v.az), v.t.y + v.d * Math.cos(v.polar), v.t.z + v.d * Math.sin(v.polar) * Math.cos(v.az));
      if (reduceMotion) { setView(v); return; }
      fly = { t0: performance.now(), dur: 1100, st: controls.target.clone(), sp: camera.position.clone(), end: { t: v.t, p } };
    }

    // ---------- layout / view offset ----------
    let VW = 0, VH = 0, offX = 0, offY = 0, obstacles = [];
    function resize() {
      if (VW !== innerWidth || VH !== innerHeight) { VW = innerWidth; VH = innerHeight; renderer.setSize(VW, VH, false); }
      camera.aspect = VW / VH;
      const wide = VW >= 900;
      offX = 0; offY = 0;
      if (wide) {
        offX = (panel.offsetWidth + 24) / 2;
        offY = -(topEl.offsetTop + topEl.offsetHeight + 8) / 2;
      } else {
        const freeTop = topEl.offsetTop + topEl.offsetHeight, freeBot = VH - panel.offsetHeight;
        offY = VH / 2 - (freeTop + freeBot) / 2;
      }
      camera.setViewOffset(VW, VH, offX, offY, VW, VH);
      camera.updateProjectionMatrix();
      obstacles = [];
      for (const el of [topEl, panel, optsEl]) { const b = el.getBoundingClientRect(); if (b.width && b.height) obstacles.push({ x: b.left, y: b.top, w: b.width, h: b.height }); }
      invalidate();
    }
    addEventListener('resize', resize);
    const ro = new ResizeObserver(resize); ro.observe(panel); ro.observe(topEl);
    resize();

    // ---------- picking ----------
    let down = null, multi = false;
    const ptrs = new Set();
    canvas.addEventListener('pointerdown', (e) => {
      if (e.isPrimary) ptrs.clear();
      ptrs.add(e.pointerId);
      // a second finger turns the gesture into a pinch; nothing in it counts as a tap
      if (ptrs.size > 1) { multi = true; down = null; clearTimeout(clickT); }
      else { multi = false; down = { x: e.clientX, y: e.clientY, t: performance.now() }; }
      fly = null; controls.autoRotate = false; $('#spin').setAttribute('aria-pressed', 'false');
    });
    const ptrGone = (e) => { ptrs.delete(e.pointerId); };
    canvas.addEventListener('pointercancel', (e) => { ptrGone(e); down = null; });
    canvas.addEventListener('pointermove', (e) => {
      if (e.buttons) { if (canvas.style.cursor !== 'grabbing') canvas.style.cursor = 'grabbing'; showTip(null); return; }
      const R = e.pointerType === 'touch' ? 24 : 11, x = e.clientX, y = e.clientY, h = state.hover;
      let p = pick(x, y, R);
      // stickiness: keep the current pin unless the cursor clearly moved to another one
      if (h && h.vis && p !== h && pinDist(h, x, y) < R + 5 && (!p || pinDist(p, x, y) > pinDist(h, x, y) - 4)) p = h;
      const ln = !p && e.pointerType !== 'touch' ? lineAt(x, y, 6) : null;
      showTip(ln, x, y);
      const cur = p || ln ? 'pointer' : 'grab';
      if (canvas.style.cursor !== cur) canvas.style.cursor = cur;
      if (p !== state.hover) { state.hover = p; invalidate(); }
    });
    canvas.addEventListener('pointerleave', (e) => {
      showTip(null);
      // moving onto a pin's own label is not leaving that pin
      if (e.relatedTarget && state.hover && e.relatedTarget.closest && e.relatedTarget.closest('.lbl') === state.hover.label) return;
      if (state.hover) { state.hover = null; invalidate(); }
    });
    canvas.addEventListener('pointerup', (e) => {
      canvas.style.cursor = state.hover ? 'pointer' : 'grab';
      ptrGone(e);
      const touch = e.pointerType === 'touch';
      if (multi || !down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > (touch ? 10 : 6) || (touch && performance.now() - down.t > 500)) { if (!ptrs.size) down = null; return; }
      down = null;
      const x = e.clientX, y = e.clientY;
      const act = () => {
        const p = pick(x, y, touch ? 24 : 11);
        if (p) { select(p.pl.id, true); return; }
        const ln = lineAt(x, y, touch ? 14 : 7);
        if (ln) { showTip(null); select(ln, true); return; }
        const g = groundAt(x, y);
        const r = g && regionAt(g.lon, g.lat);
        if (r && r.id !== state.region) selectRegion(r.id, true);
      };
      clearTimeout(clickT);
      if (e.pointerType === 'mouse') clickT = setTimeout(act, 260); else act();
    });
    // smooth wheel zoom towards the cursor (touch pinch still uses OrbitControls)
    let zoomPend = 0, zoomHasPt = false, lastNow = 0;
    const zoomPt = new THREE.Vector3(), zDir = new THREE.Vector3();
    addEventListener('wheel', (e) => {
      if (!(e.target === canvas || labelsEl.contains(e.target))) return;
      e.preventDefault(); e.stopPropagation();
      let dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      if (e.ctrlKey) dy *= 6;                       // trackpad pinch
      dy = Math.max(-240, Math.min(240, dy));
      zoomPend = Math.max(-2.5, Math.min(2.5, zoomPend + dy * 0.0024));
      const g = groundAt(e.clientX, e.clientY);
      zoomHasPt = !!g;
      if (g) zoomPt.set(toX(g.lon), Math.max(SEA, groundY(g.lon, g.lat)), toZ(g.lat));
      fly = null; controls.autoRotate = false; $('#spin').setAttribute('aria-pressed', 'false');
      invalidate();
    }, { capture: true, passive: false });
    function stepZoom(dt) {
      if (!zoomPend) return false;
      let step = zoomPend * (1 - Math.exp(-dt * 16));
      if (Math.abs(zoomPend) < 0.002) step = zoomPend;
      zoomPend -= step;
      const d = camera.position.distanceTo(controls.target);
      const nd = Math.min(controls.maxDistance, Math.max(controls.minDistance, d * Math.exp(step))), s = nd / d;
      if (Math.abs(s - 1) < 1e-6) { zoomPend = 0; return false; }
      const P = zoomHasPt ? zoomPt : controls.target, ty = controls.target.y;
      camera.position.sub(P).multiplyScalar(s).add(P);
      controls.target.sub(P).multiplyScalar(s).add(P);
      // keep the orbit centre at its height by sliding it along the view direction
      zDir.subVectors(controls.target, camera.position).normalize();
      if (Math.abs(zDir.y) > 0.05) controls.target.addScaledVector(zDir, (ty - controls.target.y) / zDir.y);
      return true;
    }
    function resetView() { clearTimeout(clickT); controls.autoRotate = false; $('#spin').setAttribute('aria-pressed', 'false'); flyHome(); }
    canvas.addEventListener('dblclick', (e) => { e.preventDefault(); resetView(); });
    labelsEl.addEventListener('dblclick', (e) => { e.preventDefault(); resetView(); });
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    function groundAt(cx, cy) {
      ndc.set(cx / VW * 2 - 1, -(cy / VH) * 2 + 1); ray.setFromCamera(ndc, camera);
      const o = ray.ray.origin, d = ray.ray.direction;
      if (d.y > -1e-4) return null;
      let h = 0, x = 0, z = 0;
      for (let i = 0; i < 10; i++) {
        const t = (h - o.y) / d.y; x = o.x + t * d.x; z = o.z + t * d.z;
        const nh = Math.max(SEA, groundY(x / KX + LONC, LATC - z));
        h = i < 4 ? nh : (h + nh) / 2;
      }
      const lon = x / KX + LONC, lat = LATC - z;
      return lon < LON0 || lon > LON1 || lat < LAT0 || lat > LAT1 ? null : { lon, lat };
    }
    const pinDist = (p, x, y) => Math.min(Math.hypot(p.sx - x, p.sy - y), Math.hypot(p.bx - x, p.by - y) + 6);
    function pick(x, y, r) {
      let best = null, bd = r;
      for (const p of pins) {
        if (!p.vis) continue;
        const d = pinDist(p, x, y);
        if (d < bd) { bd = d; best = p; }
      }
      return best;
    }

    // ---------- clicking river and mountain-range lines ----------
    const LINES = [];
    for (const k in RV_LINES) for (const c of RV_LINES[k]) LINES.push({ id: 'river-' + k, kind: 'riv', c });
    for (const [id, , , c] of RANGES) LINES.push({ id: 'range-' + id, kind: 'rng', c });
    const lv3 = new THREE.Vector3();
    let lnH = -1, lnC = -1;
    function lineAt(x, y, tol) {
      if (!opt.rivers && !state.enabled.mtn) return null;
      if (lnH !== hVer) {
        for (const L of LINES) {
          L.w = new Float32Array(L.c.length * 3);
          L.c.forEach(([lon, lat], i) => { L.w[i * 3] = toX(lon); L.w[i * 3 + 1] = Math.max(SEA, groundY(lon, lat)) + 0.01; L.w[i * 3 + 2] = toZ(lat); });
        }
        lnH = hVer; lnC = -1;
      }
      if (lnC !== camVer) {
        for (const L of LINES) {
          const n = L.c.length; if (!L.s) L.s = new Float32Array(n * 2);
          for (let i = 0; i < n; i++) {
            lv3.set(L.w[i * 3], L.w[i * 3 + 1], L.w[i * 3 + 2]).project(camera);
            const ok = lv3.z < 1 && lv3.z > -1;
            L.s[i * 2] = ok ? (lv3.x * 0.5 + 0.5) * VW : NaN; L.s[i * 2 + 1] = (-lv3.y * 0.5 + 0.5) * VH;
          }
        }
        lnC = camVer;
      }
      let best = null, bd = Infinity;
      for (const L of LINES) {
        if (L.kind === 'riv' ? !opt.rivers : !state.enabled.mtn) continue;
        const t = L.kind === 'rng' ? tol + 5 : tol, s = L.s;   // ridges are drawn wider than rivers
        for (let i = 0; i + 3 < s.length; i += 2) {
          const ax = s[i], ay = s[i + 1], bx = s[i + 2], by = s[i + 3];
          if (ax !== ax || bx !== bx) continue;
          const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
          const u = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2)) : 0;
          const d = Math.hypot(ax + u * dx - x, ay + u * dy - y);
          // rivers win over ridges at the same distance
          const score = d / t + (L.kind === 'rng' ? 0.05 : 0);
          if (d < t && score < bd) { bd = score; best = L.id; }
        }
      }
      return best;
    }
    const lineName = (id) => {
      if (id.startsWith('river-')) { const k = id.slice(6), r = RIVERS[k], sub = rvLine(k); return `<b>${esc(r.now)}</b>${sub ? ` · ${esc(sub)}` : ''}`; }
      const g = RANGES.find((r) => 'range-' + r[0] === id); return `<b>${esc(g[1])}</b> · mountain range`;
    };
    const tip = document.createElement('div'); tip.id = 'tip'; tip.setAttribute('aria-hidden', 'true'); document.body.appendChild(tip);
    let tipId = null;
    function showTip(id, x, y) {
      if (id !== tipId) { tipId = id; tip.style.display = id ? '' : 'none'; if (id) tip.innerHTML = `<div>${lineName(id)}</div><span>Click for details</span>`; }
      if (id) tip.style.transform = `translate3d(${Math.round(Math.min(x + 14, VW - tip.offsetWidth - 8))}px,${Math.round(y + 16)}px,0)`;
    }
    showTip(null);

    // ---------- per-frame label placement ----------
    const v3 = new THREE.Vector3();
    function project(x, y, z) {
      v3.set(x, y, z).project(camera);
      return { x: (v3.x * 0.5 + 0.5) * VW, y: (-v3.y * 0.5 + 0.5) * VH, ok: v3.z < 1 && v3.z > -1 };
    }
    function placeLabels() {
      const placed = obstacles.slice();
      const hit = (r) => placed.some((o) => r.x < o.x + o.w && r.x + r.w > o.x && r.y < o.y + o.h && r.y + r.h > o.y);
      const camD = camera.position.distanceTo(controls.target);
      const cand = [];
      for (const p of pins) {
        if (!p.visible) { p.vis = false; hideLbl(p); writePin(p); continue; }
        const s = Math.min(1.3, Math.max(0.05, Math.pow(camera.position.distanceTo(p.pos) / 40, 0.92)));
        p.s = s; writePin(p);
        const top = project(p.pos.x, p.pos.y + (p.mt && p.active.includes('mtn') ? p.mt.mh * 1.25 * mtnScale(p, s) + 0.05 * s + 0.22 * s * (p.active.length - 1) : (p.L + 0.16) * s), p.pos.z);
        const base = project(p.pos.x, p.pos.y, p.pos.z);
        p.sx = top.x; p.sy = top.y; p.bx = base.x; p.by = base.y; p.vis = top.ok && top.x > -40 && top.x < VW + 40 && top.y > -40 && top.y < VH + 40;
        if (!p.vis) { hideLbl(p); continue; }
        // hover never changes the layout (a moving label under the cursor caused an enter/leave loop)
        const pri = p.pl.id === state.sel ? -2 : p.pl.p;
        if (!opt.labels && pri >= 0) { hideLbl(p); continue; }
        if (pri === 3 && camD > 30) { hideLbl(p); continue; }
        cand.push({ p, pri });
      }
      for (const r of regionLabels) {
        r.show = opt.regions && state.enabled.mjp && opt.labels;
        if (!r.show) { if (r.vis) { r.el.style.display = 'none'; r.vis = false; } continue; }
        const pt = project(toX(r.j.lon), groundY(r.j.lon, r.j.lat) + 0.05, toZ(r.j.lat));
        r.sx = pt.x; r.sy = pt.y; r.ok = pt.ok;
        cand.push({ r, pri: 1.5 });
      }
      const rsel = state.sel && state.sel.startsWith('river-') ? state.sel.slice(6) : null;
      for (const r of riverLabels) {
        if (!(opt.rivers && opt.rnames && opt.labels) || (r.minor && !state.enabled.riv && r.k !== rsel)) { if (r.vis) { r.el.style.display = 'none'; r.vis = false; } continue; }
        const pt = project(toX(r.lon), groundY(r.lon, r.lat) + 0.02, toZ(r.lat));
        r.sx = pt.x; r.sy = pt.y; r.ok = pt.ok && pt.x > -60 && pt.x < VW + 60 && pt.y > -30 && pt.y < VH + 30;
        cand.push({ r, pri: r.k === rsel ? 0.3 : MAJOR_RV.has(r.k) ? 1.8 : r.minor ? 2.9 : 2.6 });
      }
      for (const r of rangeLabels) {
        if (!(state.enabled.mtn && opt.labels)) { if (r.vis) { r.el.style.display = 'none'; r.vis = false; } continue; }
        const pt = project(toX(r.lon), groundY(r.lon, r.lat) + 0.05, toZ(r.lat));
        r.sx = pt.x; r.sy = pt.y; r.ok = pt.ok && pt.x > -60 && pt.x < VW + 60 && pt.y > -30 && pt.y < VH + 30;
        cand.push({ r, pri: state.sel === 'range-' + r.id ? 0.3 : 2.2 });
      }
      for (const s of stateLabels) {
        if (!(opt.labels && opt.states)) { if (s.vis) { s.el.style.display = 'none'; s.vis = false; } continue; }
        const [lon, lat] = s.r.lp;
        const pt = project(toX(lon), groundY(lon, lat) + 0.02, toZ(lat));
        s.sx = pt.x; s.sy = pt.y; s.ok = pt.ok && pt.x > -60 && pt.x < VW + 60 && pt.y > -20 && pt.y < VH + 20;
        cand.push({ r: s, pri: s.r.id === state.region ? 0.5 : s.r.area > 8 ? 1.9 : 2.8 });
        s.el.classList.toggle('on', s.r.id === state.region);
      }
      flushPins();
      for (const p of pins) if (p.vis) placed.push({ x: p.sx - 5, y: p.sy - 5, w: 10, h: 10 });
      cand.sort((a, b) => a.pri - b.pri);
      for (const c of cand) {
        if (c.r) {
          const r = c.r;
          if (!r.ok) { r.el.style.display = 'none'; r.vis = false; continue; }
          if (!r.vis) { r.el.style.display = ''; r.vis = true; }
          if (!r.w) { r.w = r.el.offsetWidth; r.h = r.el.offsetHeight; }
          let rect = null;
          for (const dy of r.r ? [0, -20, 20, -38, 38] : [0]) {
            const t = { x: r.sx - r.w / 2, y: r.sy - r.h / 2 + dy, w: r.w, h: r.h };
            if (!hit(t)) { rect = t; break; }
          }
          if (!rect) { r.el.style.display = 'none'; r.vis = false; continue; }
          placed.push(rect); mv(r, r.el, rect.x, rect.y);
          continue;
        }
        const p = c.p, el = p.label;
        if (!p.lv) { el.style.display = ''; p.lv = true; }
        if (!p.w) { p.w = el.offsetWidth; p.h = el.offsetHeight; }
        // keep the side the label was last on, so labels don't hop left/right
        const sides = p.side === 'L' ? ['L', 'R'] : ['R', 'L'];
        let rect = null;
        for (const sd of sides) {
          const t = { x: sd === 'R' ? p.sx + 7 : p.sx - p.w - 7, y: p.sy - p.h / 2, w: p.w, h: p.h };
          if (!hit(t)) { rect = t; break; }
        }
        if (!rect) {
          if (c.pri >= 0) { hideLbl(p); continue; }
          rect = { x: sides[0] === 'R' ? p.sx + 7 : p.sx - p.w - 7, y: p.sy - p.h / 2, w: p.w, h: p.h };
        }
        p.side = rect.x < p.sx ? 'L' : 'R';
        placed.push({ x: rect.x - 2, y: rect.y - 1, w: rect.w + 4, h: rect.h + 2 });
        placed.push({ x: p.sx - 6, y: p.sy - 6, w: 12, h: 12 });
        mv(p, el, rect.x, rect.y);
        setOn(p, c.pri < 0 || p === state.hover);
      }
      // hovered pin whose label was decluttered: float it on top without moving anything else
      const hv = state.hover;
      if (hv && hv.vis && hv.visible) {
        if (!hv.lv) {
          hv.label.style.display = ''; hv.lv = true;
          if (!hv.w) { hv.w = hv.label.offsetWidth; hv.h = hv.label.offsetHeight; }
          mv(hv, hv.label, hv.side === 'L' ? hv.sx - hv.w - 7 : hv.sx + 7, hv.sy - hv.h / 2);
        }
        setOn(hv, true);
      }
    }
    function setOn(p, on) { if (p.on !== on) { p.on = on; p.label.classList.toggle('on', on); } }
    function mv(o, el, x, y) { const t = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`; if (o.t !== t) { el.style.transform = t; o.t = t; } }
    function hideLbl(p) { if (p.lv !== false) { p.label.style.display = 'none'; p.lv = false; } }

    // ---------- animate ----------
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    function frame(now) {
      requestAnimationFrame(frame);
      let moving = false;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000)); lastNow = now;
      if (stepZoom(dt)) moving = true;
      if (fly) {
        const t = Math.min(1, (now - fly.t0) / fly.dur), k = ease(t);
        controls.target.lerpVectors(fly.st, fly.end.t, k);
        camera.position.lerpVectors(fly.sp, fly.end.p, k);
        if (t >= 1) fly = null;
        moving = true;
      }
      if (controls.update()) moving = true;
      const sp = state.sel && byId[state.sel];
      const pulsing = !!sp && !reduceMotion && now - selT < 2600;
      if (pulsing || lastPulse) dirty = true;
      lastPulse = pulsing;
      if (!dirty && !moving) return;
      dirty = false;
      placeLabels();
      updateRidges();
      if (sp && sp.visible) {
        ring.visible = true; ring.position.set(sp.pos.x, sp.pos.y + 0.012, sp.pos.z);
        const pulse = pulsing ? 1 + 0.25 * Math.sin((now - selT) / 260) : 1;
        ring.scale.setScalar(sp.s * 1.6 * pulse * (sp.mt ? 1.6 : 1)); ring.material.color.set(CATS[sp.active[0]].color);
      } else ring.visible = false;
      camVer++;
      renderer.render(scene, camera);
    }

    // ---------- UI: menu bar and layer chips ----------
    const counts = Object.fromEntries(LAYERS.map((c) => [c, c === 'riv' ? new Set(RIVER_SYSTEMS.flatMap((x) => [x.main, ...sysMembers(x)]).filter(Boolean)).size : PLACES.filter((p) => p.f[c]).length]));
    const chipsEl = $('#chips'), menuEls = [...document.querySelectorAll('.mi')];
    for (const mi of menuEls) {
      const sct = SECTIONS.find((x) => x.id === mi.dataset.s);
      mi.querySelector('.dd').innerHTML = `<button type="button" role="menuitem" class="ddi all" data-show="${sct.id}">All of ${esc(sct.n)}</button>` +
        sct.layers.map((c) => `<button type="button" role="menuitem" class="ddi" data-show="${c}" style="--c:${CATS[c].color}">${icon(c)}<span>${esc(CATS[c].name)}</span><b>${counts[c]}</b></button>`).join('');
      mi.querySelector('.mb').addEventListener('click', (e) => {
        e.stopPropagation();
        const open = mi.classList.contains('open');
        closeMenus();
        if (!open) { mi.classList.add('open'); mi.querySelector('.mb').setAttribute('aria-expanded', 'true'); mi.querySelector('.dd').hidden = false; const f = mi.querySelector('.ddi'); if (f) f.focus(); }
      });
      mi.querySelector('.dd').addEventListener('click', (e) => { const b = e.target.closest('[data-show]'); if (b) { show(b.dataset.show); closeMenus(); } });
    }
    function closeMenus() {
      for (const mi of menuEls) { mi.classList.remove('open'); mi.querySelector('.mb').setAttribute('aria-expanded', 'false'); mi.querySelector('.dd').hidden = true; }
    }
    addEventListener('click', (e) => { if (!e.target.closest('.mi')) closeMenus(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(); });
    function show(target) {
      const sct = SECTIONS.find((x) => x.id === target);
      const keep = sct ? sct.layers : [target];
      for (const c of LAYERS) state.enabled[c] = keep.includes(c);
      state.sec = (sct || SECTIONS.find((x) => x.layers.includes(target))).id;
      if (state.sel && !isFeature(state.sel) && byId[state.sel] && !byId[state.sel].active.length) state.sel = null;
      if (state.sel && isFeature(state.sel) && !state.enabled[state.sel.startsWith('river-') ? 'riv' : 'mtn']) state.sel = null;
      pins.forEach(layoutPin); drawMap(); updateMenuUI(); renderPanel(); invalidate();
      const vis = PLACES.filter((p) => keep.some((c) => p.f[c]));
      if (!state.region && vis.length) {
        const xs = vis.map((p) => p.lon), ys = vis.map((p) => p.lat);
        if (target === 'riv') flyHome(); else flyToBox(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
      }
    }
    function updateMenuUI() {
      for (const mi of menuEls) mi.classList.toggle('cur', state.sec === mi.dataset.s);
      const sct = SECTIONS.find((x) => x.id === state.sec);
      const none = !LAYERS.some((c) => state.enabled[c]);
      const reg = state.region && regById[state.region];
      $('#showing').textContent = none ? (reg ? `Everything in ${reg.n}. Pick a menu to show one layer.` : 'Pick a menu to show places, or click a state.') : (reg ? reg.n + ' · ' : '') + (sct ? sct.n + ':' : 'Custom view:');
      chipsEl.innerHTML = none ? '' : (sct ? sct.layers : LAYERS).map((c) => `<button type="button" class="chip" data-c="${c}" aria-pressed="${state.enabled[c]}" style="--c:${CATS[c].color}">${icon(c)}<span>${esc(CATS[c].name)}</span><b>${counts[c]}</b></button>`).join('');
      $('#allcats').hidden = none && !state.region;
      document.body.classList.toggle('show-all', none);
    }
    chipsEl.addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      const c = b.dataset.c; state.enabled[c] = !state.enabled[c];
      b.setAttribute('aria-pressed', String(state.enabled[c]));
      pins.forEach(layoutPin); drawMap(); renderPanel(); invalidate();
    });
    // clear the map back to empty
    function showRegionAll() {
      for (const c of LAYERS) state.enabled[c] = false;
      state.sec = null;
      pins.forEach(layoutPin); drawMap(); updateMenuUI(); renderPanel(); invalidate();
    }
    function clearMap() {
      for (const c of LAYERS) state.enabled[c] = false;
      state.sec = null; state.sel = null; state.region = null; state.q = ''; $('#q').value = '';
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      pins.forEach(layoutPin); drawMap(); updateMenuUI(); renderPanel(); invalidate(); flyHome();
    }
    $('#allcats').addEventListener('click', clearMap);
    $('#brand').addEventListener('click', clearMap);
    function refreshPins() {
      pins.forEach(layoutPin);
      renderPanel();
    }
    updateMenuUI();

    // ---------- UI: options ----------
    const exag = $('#exag'), exagOut = $('#exagout');
    exag.addEventListener('input', () => {
      opt.exag = +exag.value; exagOut.textContent = `×${opt.exag}`;
      applyHeights(); pins.forEach((p) => p.pos.setY(groundY(p.pl.lon, p.pl.lat))); invalidate();
    });
    for (const k of ['labels', 'rivers', 'rnames', 'borders', 'states', 'regions']) {
      const el = $('#o-' + k);
      el.checked = opt[k];
      el.addEventListener('change', () => { opt[k] = el.checked; if (k !== 'labels' && k !== 'rnames') drawMap(); invalidate(); });
    }
    $('#reset').addEventListener('click', resetView);
    $('#spin').addEventListener('click', (e) => { controls.autoRotate = !controls.autoRotate; invalidate(); e.currentTarget.setAttribute('aria-pressed', String(controls.autoRotate)); });
    $('#optbtn').addEventListener('click', (e) => { const o = document.body.classList.toggle('opts-open'); e.currentTarget.setAttribute('aria-expanded', String(o)); resize(); });

    // ---------- UI: panel ----------
    const body = $('#pbody');
    function km(a, b) {
      const R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
      const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2;
      return 2 * R * Math.asin(Math.sqrt(h));
    }
    function matches(pl) {
      if (!state.q) return true;
      const s = (pl.n + ' ' + pl.loc + ' ' + (pl.jp || '') + ' ' + Object.values(pl.f).join(' ') + ' ' + Object.values(pl.u || {}).flat().join(' ') + ' ' + (pl.r || []).map((k) => Object.values(RIVERS[k]).join(' ')).join(' ')).toLowerCase();
      return state.q.split(/\s+/).every((w) => s.includes(w));
    }
    function groupHTML(c, list, short) {
      const items = list.filter((p) => p.f[c]);
      if (c === 'mjp') items.sort((a, b) => JP_ORDER.indexOf(a.jp) - JP_ORDER.indexOf(b.jp));
      else items.sort((a, b) => a.p - b.p || a.n.localeCompare(b.n));
      if (!items.length) return null;
      const sub = (p) => c === 'mjp' ? p.jp : short ? p.loc.split(',')[0] : p.loc;
      return { n: items.length, html: `<section class="grp" style="--c:${CATS[c].color}"><h3>${icon(c)}${esc(CATS[c].long)}<small>${items.length}</small></h3><p class="era">${esc(CATS[c].era)}</p><ul>` +
        items.map((p) => `<li><button type="button" data-id="${p.id}"><span class="nm">${esc(p.n)}</span><span class="ar">${esc(sub(p))}</span></button></li>`).join('') + '</ul></section>' };
    }
    const rvBtn = (k) => RIVERS[k] ? `<button type="button" class="lnk" data-id="river-${k}">${esc(RIVERS[k].now)}</button>` : '';
    function riversListHTML() {
      const q = state.q;
      const sys = RIVER_SYSTEMS.filter((x) => !q || [x.n, ...[x.main, ...sysMembers(x)].filter(Boolean).map((k) => Object.values(RIVERS[k] || {}).join(' '))].join(' ').toLowerCase().includes(q));
      if (!sys.length) return '';
      const row = (lab, ks) => ks.length ? `<p class="rsl"><b>${lab}</b> ${ks.map(rvBtn).join(', ')}</p>` : '';
      return `<section class="grp" style="--c:${CATS.riv.color}"><h3>${icon('riv')}${esc(CATS.riv.long)}<small>${sys.length}</small></h3><p class="era">${esc(CATS.riv.era)}</p>` +
        sys.map((x) => `<div class="rsys">${x.main ? `<button type="button" class="rsh" data-id="river-${x.main}">${esc(x.n)}</button>` : `<p class="rsh0">${esc(x.n)}</p>`}${row('Headstreams:', x.head || [])}${row('Left bank:', x.left)}${row('Right bank:', x.right)}${row('Distributaries:', x.dist)}${row('', x.others || [])}</div>`).join('') + '</section>';
    }
    function rangesListHTML() {
      const rs = RANGES.filter(([, n, t]) => !state.q || (n + ' ' + t).toLowerCase().includes(state.q));
      if (!rs.length) return '';
      return `<section class="grp" style="--c:#8a5a2b"><h3><svg class="ic" viewBox="0 0 14 14" aria-hidden="true" style="fill:#8a5a2b">${ICON.peak}</svg>Mountain ranges<small>${rs.length}</small></h3><ul>` +
        rs.map(([id, n, t]) => `<li><button type="button" data-id="range-${id}"><span class="nm">${esc(n)}</span><span class="ar">${esc(t.split(';')[0])}</span></button></li>`).join('') + '</ul></section>';
    }
    function groupsHTML(list, short) {
      let html = '', total = 0;
      const anyOn = LAYERS.some((c) => state.enabled[c]);
      for (const c of LIST_ORDER) {
        if (anyOn && !state.enabled[c]) continue;
        const items = list.filter((p) => p.f[c]);
        if (c === 'mjp') items.sort((a, b) => JP_ORDER.indexOf(a.jp) - JP_ORDER.indexOf(b.jp));
        else items.sort((a, b) => a.p - b.p || a.n.localeCompare(b.n));
        if (!items.length) continue;
        total += items.length;
        html += `<section class="grp" style="--c:${CATS[c].color}"><h3>${icon(c)}${esc(CATS[c].long)}<small>${items.length}</small></h3><p class="era">${esc(CATS[c].era)}</p><ul>` +
          items.map((p) => `<li><button type="button" data-id="${p.id}"><span class="nm">${esc(p.n)}</span><span class="ar">${esc(c === 'mjp' ? p.jp : short ? p.loc.split(',')[0] : p.loc)}</span></button></li>`).join('') + '</ul></section>';
      }
      return { html, total };
    }
    const regCount = (id) => PLACES.filter((p) => placeRegion[p.id] === id).length;
    const regionSelectHTML = () => {
      const opts = (c) => REG.filter((r) => (c === 'other' ? !['IND', 'PAK'].includes(r.c) : r.c === c)).sort((a, b) => a.n.localeCompare(b.n))
        .map((r) => `<option value="${r.id}">${esc(r.n)} (${regCount(r.id)})</option>`).join('');
      return `<label class="bystate"><span>Browse by state</span><select id="regsel"><option value="">Choose a state, province or country…</option><optgroup label="India: states and union territories">${opts('IND')}</optgroup><optgroup label="Pakistan: provinces">${opts('PAK')}</optgroup><optgroup label="Neighbouring countries">${opts('other')}</optgroup></select></label>`;
    };
    function renderPanel() {
      $('#q').closest('.search').hidden = !!(state.sel || state.region);
      if (state.sel && isFeature(state.sel)) return renderFeature(state.sel);
      if (state.sel) return renderDetail(byId[state.sel].pl);
      if (state.region) return renderRegion(regById[state.region]);
      let html = '', total = 0;
      const list = PLACES.filter(matches);
      const anyOn = LAYERS.some((c) => state.enabled[c]);
      for (const sct of SECTIONS) {
        let sh = '';
        for (const c of sct.layers) {
          if (!state.enabled[c] && !(state.q && !anyOn)) continue;
          if (c === 'riv') { const r = riversListHTML(); if (r) { sh += r; total++; } continue; }
          const g = groupHTML(c, list, false);
          if (g) { sh += g.html; total += g.n; }
          if (c === 'mtn') { const r = rangesListHTML(); if (r) { sh += r; total++; } }
        }
        if (sh) html += `<h2 class="sec">${esc(sct.n)}</h2>` + sh;
      }
      if (!total) html = `<p class="empty">${state.q ? 'No sites match “' + esc(state.q) + '”.' : anyOn ? 'All layers are switched off. Turn a layer on above to list its sites.' : 'The map is empty. Pick Ancient History, Geography or Environment from the menu, click a state on the map, or search for a place.'}</p>`;
      body.innerHTML = (state.q ? '' : regionSelectHTML()) + html + riversHTML + aboutHTML;
      $('#ptitle').textContent = state.q ? 'Search results' : state.sec ? SECTIONS.find((x) => x.id === state.sec).n : anyOn ? 'On the map' : 'Start here';
    }
    const RV_ICON = '<svg class="ic" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 4c2-1.6 4-1.6 6 0s4 1.6 6 0M1 8c2-1.6 4-1.6 6 0s4 1.6 6 0M1 12c2-1.6 4-1.6 6 0s4 1.6 6 0" fill="none" stroke="#3d84bd" stroke-width="1.6" stroke-linecap="round"/></svg>';
    function riverRow(k) {
      const r = RIVERS[k];
      const right = r.rv ? `<em>${esc(r.rv)}</em><span>Rigvedic name</span>` : r.anc ? `<em class="anc">${esc(r.anc.split(' · ')[0])}</em><span>ancient name · not in the Rigveda</span>` : '<span class="nr">Not named in the Rigveda</span>';
      return `<div class="rvrow"><div class="rvn"><b>${esc(r.now)}</b><span>present name</span></div><div class="rvv">${right}</div>${r.note ? `<p>${esc(r.note)}</p>` : ''}</div>`;
    }
    function renderFeature(id) {
      const key = id.slice(6);
      if (id.startsWith('river-')) {
        const r = RIVERS[key];
        const sys = RIVER_SYSTEMS.find((x) => x.main === key || sysMembers(x).includes(key));
        const role = !sys ? 'River' : sys.main === key ? 'Main river' : (sys.head || []).includes(key) ? 'Headstream' : sys.left.includes(key) ? 'Left-bank tributary' : sys.right.includes(key) ? 'Right-bank tributary' : sys.dist.includes(key) ? 'Distributary' : 'River';
        const sites = PLACES.filter((p) => (p.r || []).includes(key));
        const row = (lab, ks) => ks.length ? `<p class="rsl"><b>${lab}</b> ${ks.map(rvBtn).join(', ')}</p>` : '';
        $('#ptitle').textContent = 'River';
        body.innerHTML = `<button type="button" class="back" id="back">← Back to the list</button>
          <h2>${esc(r.now)}</h2>
          <p class="loc">${esc(role)}${sys && sys.main && sys.main !== key ? ` · ${esc(sys.n)}` : sys && sys.main === key ? ` · ${esc(sys.n)}` : ''}</p>
          <section class="rivers"><h4>${RV_ICON}Names</h4>${riverRow(key)}${r.anc ? `<p class="rvanc">Other names: ${esc(r.anc)}</p>` : ''}${r.aka ? `<p class="rvanc">Also called: ${esc(r.aka)}</p>` : ''}</section>
          ${r.o || r.m ? `<dl class="rfacts">${r.o ? `<dt>Rises</dt><dd>${esc(r.o)}</dd>` : ''}${r.m ? `<dt>Ends</dt><dd>${esc(r.m)}</dd>` : ''}</dl>` : ''}
          ${sys && sys.main === key ? `<section class="facet" style="--c:${CATS.riv.color}"><h4>${icon('riv')}${esc(sys.n)}</h4>${row('Headstreams:', sys.head || [])}${row('Left-bank tributaries:', sys.left)}${row('Right-bank tributaries:', sys.right)}${row('Distributaries:', sys.dist)}${sys.note ? `<p>${esc(sys.note)}</p>` : ''}</section>` : sys && sys.main ? `<p class="inreg">Part of the <button type="button" class="lnk" data-id="river-${sys.main}">${esc(sys.n)}</button></p>` : ''}
          ${sites.length ? `<h5>Sites on this river</h5><ul class="near">${sites.map((o) => `<li><button type="button" data-id="${o.id}">${ORDER.filter((c) => o.f[c]).map(icon).join('')}<span class="nm">${esc(o.n)}</span><span class="ar">${esc(o.loc.split(',')[0])}</span></button></li>`).join('')}</ul>` : ''}
          <p class="note">River courses for smaller tributaries are drawn approximately.</p>`;
      } else {
        const g = RANGES.find((x) => x[0] === key);
        const near = (cat) => PLACES.filter((p) => p.f[cat] && g[3].some(([x, y]) => (x - p.lon) ** 2 + (y - p.lat) ** 2 < 0.8));
        const pk = near('mtn'), ps = near('pas');
        const li = (o) => `<li><button type="button" data-id="${o.id}">${ORDER.filter((c) => o.f[c]).map(icon).join('')}<span class="nm">${esc(o.n)}</span><span class="ar">${esc((o.f.mtn || o.f.pas || '').split('.')[0])}</span></button></li>`;
        $('#ptitle').textContent = 'Mountain range';
        body.innerHTML = `<button type="button" class="back" id="back">← Back to the list</button>
          <h2>${esc(g[1])}</h2><p class="loc">Mountain range</p>
          <section class="facet" style="--c:#8a5a2b"><p>${esc(g[2])}</p></section>
          ${pk.length ? `<h5>Peaks on or near it</h5><ul class="near">${pk.map(li).join('')}</ul>` : ''}
          ${ps.length ? `<h5>Passes on or near it</h5><ul class="near">${ps.map(li).join('')}</ul>` : ''}
          <p class="note">Ridgelines are drawn approximately.</p>`;
      }
      $('#back').addEventListener('click', () => select(null));
      body.scrollTop = 0;
    }
    function renderRegion(r) {
      const sites = PLACES.filter((p) => placeRegion[p.id] === r.id);
      const kindWord = r.k === 'Country' ? 'Country' : r.k.startsWith('Province') || r.k.startsWith('Federal') ? 'Province' : 'State';
      $('#ptitle').textContent = kindWord + ' details';
      const stats = LIST_ORDER.map((c) => [c, sites.filter((p) => p.f[c]).length]).filter(([, n]) => n);
      const jps = JANAPADAS.filter((j) => inRings(r.rings, j.lon, j.lat)).map((j) => j.n);
      for (const p of sites) if (p.f.mjp && !jps.includes(p.jp)) jps.push(p.jp);
      jps.sort((a, b) => JP_ORDER.indexOf(a) - JP_ORDER.indexOf(b));
      const rv = [...new Set([...riversIn(r), ...sites.flatMap((p) => p.r || [])])].sort((a, b) => (RIVERS[a].rv ? 0 : 1) - (RIVERS[b].rv ? 0 : 1));
      const finds = sites.filter((p) => p.u);
      const groups = groupsHTML(sites, true);
      const pickedC = LIST_ORDER.filter((c) => state.enabled[c] && sites.some((p) => p.f[c]));
      const picked = LAYERS.some((c) => state.enabled[c]) ? (pickedC.length ? pickedC.map((c) => CATS[c].name.toLowerCase()).join(', ') : 'the picked layers') : '';
      body.innerHTML = `<button type="button" class="back" id="back">← Back to all of India</button>
        <h2>${esc(r.n)}</h2>
        <p class="loc">${esc(r.k)}${r.cap ? ` · Capital today: ${esc(r.cap)}` : ''}</p>
        ${stats.length ? `<div class="rstats">${stats.map(([c, n]) => `<button type="button" data-layer="${c}" aria-pressed="${!!state.enabled[c]}" style="--c:${CATS[c].color}">${icon(c)}<b>${n}</b> ${c === 'mjp' ? `Mahajanapada capital${n > 1 ? 's' : ''}` : esc(n === 1 && ONE1[c] ? ONE1[c] : CATS[c].name)}</button>`).join('')}</div>${picked ? `<p class="rhint">Showing only ${esc(picked)} in ${esc(r.n)}. <button type="button" class="lnk" id="regall">Show everything in ${esc(r.n)}</button></p>${groups.html}` : '<p class="rhint">Tap a count to list and show only those places.</p>'}` : `<p class="empty">None of the sites on this map lie in ${esc(r.n)}.</p>`}
        ${jps.length ? `<section class="facet" style="--c:${CATS.mjp.color}"><h4>${icon('mjp')}Mahajanapadas here</h4><ul class="jpl">${jps.map((n) => { const caps = PLACES.filter((p) => p.jp === n && p.f.mjp); return `<li><b>${esc(n)}</b> — capital${caps.length > 1 ? 's' : ''} ${caps.map((p) => `<button type="button" class="lnk" data-id="${p.id}">${esc(p.n)}</button>`).join(', ')}</li>`; }).join('')}</ul></section>` : ''}
        ${finds.length ? `<section class="facet kfs" style="--c:var(--accent)"><h4>Key finds from sites here</h4><ul class="kf">${finds.map((p) => `<li><button type="button" data-id="${p.id}"><b>${esc(p.n)}</b><span>${esc(Object.values(p.u).flat().slice(0, 3).join(' · '))}</span></button></li>`).join('')}</ul></section>` : ''}
        ${rv.length ? `<section class="rivers"><h4>${RV_ICON}Rivers in ${esc(r.n)}</h4>${rv.map(riverRow).join('')}</section>` : ''}
        ${groups.total && !picked ? `<h5>All sites in ${esc(r.n)}</h5>${groups.html}` : ''}`;
      $('#back').addEventListener('click', () => selectRegion(null));
      for (const b of body.querySelectorAll('[data-layer]')) b.addEventListener('click', () => {
        const c = b.dataset.layer;
        // tapping the only picked count again goes back to everything in the state
        if (state.enabled[c] && LAYERS.filter((x) => state.enabled[x]).length === 1) showRegionAll(); else show(c);
      });
      const ra = $('#regall'); if (ra) ra.addEventListener('click', showRegionAll);
      body.scrollTop = 0;
    }
    function renderDetail(pl) {
      const near = PLACES.filter((o) => o !== pl).map((o) => ({ o, d: km(pl, o) })).sort((a, b) => a.d - b.d).slice(0, 4);
      $('#ptitle').textContent = 'Site details';
      const rg = regById[placeRegion[pl.id]];
      body.innerHTML = `<button type="button" class="back" id="back">← ${state.region ? esc(regById[state.region].n) : 'All sites'}</button>
        <h2>${esc(pl.n)}</h2>
        <p class="loc">${esc(pl.loc)} · ${pl.lat.toFixed(2)}° N, ${pl.lon.toFixed(2)}° E</p>
        ${rg && !state.region ? `<p class="inreg">In <button type="button" class="lnk" id="toreg">${esc(rg.n)}</button>: see all its sites</p>` : ''}
        ${ORDER.filter((c) => pl.f[c]).map((c) => `<section class="facet" style="--c:${CATS[c].color}"><h4>${icon(c)}${c === 'mjp' ? 'Capital of ' + esc(pl.jp) : esc(ONE[c] || CATS[c].name + ' site')}</h4><p>${esc(pl.f[c])}</p>${pl.u && pl.u[c] ? `<h6>Unique finds</h6><ul class="uf">${pl.u[c].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</section>`).join('')}
        ${pl.r ? `<section class="rivers"><h4>${RV_ICON}${pl.r.length > 1 ? 'Rivers nearby' : 'River nearby'}</h4>${pl.r.map(riverRow).join('')}</section>` : ''}
        <h5>Nearby</h5><ul class="near">${near.map(({ o, d }) => `<li><button type="button" data-id="${o.id}">${ORDER.filter((c) => o.f[c]).map(icon).join('')}<span class="nm">${esc(o.n)}</span><span class="ar">${Math.round(d)} km</span></button></li>`).join('')}</ul>`;
      $('#back').addEventListener('click', () => select(null));
      const tr = $('#toreg'); if (tr) tr.addEventListener('click', () => selectRegion(rg.id, true));
      body.scrollTop = 0;
    }
    const riversHTML = `<details class="about rvref"><summary>Rivers: present and Rigvedic names</summary><table><thead><tr><th>Present name</th><th>Rigvedic name</th></tr></thead><tbody>${Object.values(RIVERS).filter((r) => r.rv).map((r) => `<tr><td>${esc(r.now)}</td><td><em>${esc(r.rv)}</em></td></tr>`).join('')}</tbody></table><p>Rivers not named in the Rigveda show their ancient name on the map instead, for example Narmada (Reva) and Son (Shona).</p></details>`;
    const aboutHTML = `<details class="about"><summary>About this map</summary>
      <p>Pins show the sites; colours and shapes mark the period or tradition. A pin with several heads belongs to more than one layer. Mahajanapada outlines are indicative only, and a few prehistoric sites are placed at the nearest known village.</p>
      <p>Terrain: ETOPO1 at 10′ (NOAA, via Fatiando a Terra), vertically exaggerated. Boundaries: Natural Earth (India’s official view) — all of J&amp;K and Ladakh shown within India. Rivers: Natural Earth; the Ghaggar–Hakra palaeochannel is drawn approximately.</p></details>`;
    body.addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b) select(b.dataset.id, true); });
    body.addEventListener('change', (e) => { if (e.target.id === 'regsel' && e.target.value) selectRegion(e.target.value, true); });
    $('#q').addEventListener('input', (e) => { state.q = e.target.value.trim().toLowerCase(); renderPanel(); });
    $('#sheetbtn').addEventListener('click', () => { const o = document.body.classList.toggle('sheet-open'); $('#sheetbtn').setAttribute('aria-expanded', String(o)); resize(); });

    function select(id, doFly) {
      if (isFeature(id)) return selectFeature(id, doFly);
      const wasFeature = isFeature(state.sel);
      state.sel = id;
      if (wasFeature) drawMap();
      if (id && state.region && placeRegion[id] !== state.region) { state.region = null; drawMap(); updateMenuUI(); }
      if (id) {
        const p = byId[id];
        refreshPins();
        if (doFly) flyTo(p.pos.clone(), Math.min(camera.position.distanceTo(controls.target), 11));
        selT = performance.now();
        try { history.replaceState(null, '', '#' + id); } catch (e) { /* ignore */ }
        if (innerWidth < 900 && !document.body.classList.contains('sheet-open')) { document.body.classList.add('sheet-open'); $('#sheetbtn').setAttribute('aria-expanded', 'true'); resize(); }
      } else {
        pins.forEach(layoutPin);
        try { history.replaceState(null, '', state.region ? '#region-' + state.region : location.pathname + location.search); } catch (e) { /* ignore */ }
      }
      renderPanel(); invalidate();
    }
    function fitDist(w, h) {
      const wide = innerWidth >= 900, VHh = innerHeight;
      const availW = (wide ? innerWidth - (panel.offsetWidth + 24) : innerWidth) - 32;
      const availH = wide ? VHh - (topEl.offsetTop + topEl.offsetHeight + 8) - 32 : VHh - (topEl.offsetTop + topEl.offsetHeight) - VHh * 0.54 - 16;
      const ch = Math.cos(controls.getPolarAngle());
      const d = Math.max(h * (0.35 + 0.65 * ch) * VHh / (0.63 * Math.max(120, availH)), w * VHh / (0.63 * Math.max(120, availW)));
      return Math.min(60, Math.max(controls.minDistance + 0.5, d * 1.08));
    }
    function flyToBox(x0, y0, x1, y1) {
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, size = Math.max((x1 - x0) * KX, y1 - y0);
      flyTo(new THREE.Vector3(toX(cx), Math.max(0, groundY(cx, cy)), toZ(cy)), Math.min(60, Math.max(6, size * 2.3)));
    }
    function featureLines(id) {
      return id.startsWith('river-') ? (RV_LINES[id.slice(6)] || []) : [(RANGES.find((r) => r[0] === id.slice(6)) || [])[3] || []];
    }
    function selectFeature(id, doFly) {
      state.sel = id; state.region = null;
      const need = id.startsWith('river-') ? 'riv' : 'mtn';
      if (id.startsWith('range-') && !state.enabled.mtn) { state.enabled.mtn = true; updateMenuUI(); pins.forEach(layoutPin); }
      drawMap();
      const pts = featureLines(id).flat();
      if (doFly && pts.length) flyToBox(Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1])));
      try { history.replaceState(null, '', '#' + id); } catch (e) { /* ignore */ }
      if (innerWidth < 900 && !document.body.classList.contains('sheet-open')) { document.body.classList.add('sheet-open'); $('#sheetbtn').setAttribute('aria-expanded', 'true'); resize(); }
      void need;
      renderPanel(); invalidate();
    }
    function selectRegion(id, doFly) {
      state.region = id; state.sel = null;
      pins.forEach(layoutPin); drawMap(); updateMenuUI();
      if (id) {
        const r = regById[id], b = r.bb;
        if (innerWidth < 900 && !document.body.classList.contains('sheet-open')) { document.body.classList.add('sheet-open'); $('#sheetbtn').setAttribute('aria-expanded', 'true'); resize(); }
        const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
        flyTo(new THREE.Vector3(toX(cx), Math.max(0, groundY(cx, cy)), toZ(cy)), fitDist((b[2] - b[0]) * KX, b[3] - b[1]));
        try { history.replaceState(null, '', '#region-' + id); } catch (e) { /* ignore */ }
      } else {
        flyHome();
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      }
      renderPanel(); invalidate();
    }
    addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (state.sel) select(null); else if (state.region) selectRegion(null); });
    addEventListener('hashchange', () => {
      const id = location.hash.slice(1);
      if ((byId[id] || isFeature(id)) && id !== state.sel) select(id, true);
      else if (id.startsWith('region-') && regById[id.slice(7)] && id.slice(7) !== state.region) selectRegion(id.slice(7), true);
    });

    refreshPins();
    const h0 = location.hash.slice(1);
    if (byId[h0] || (isFeature(h0) && (RV_LINES[h0.slice(6)] || RANGES.some((r) => 'range-' + r[0] === h0)))) select(h0, true);
    else if (h0.startsWith('region-') && regById[h0.slice(7)]) selectRegion(h0.slice(7), true);
    $('#loader').classList.add('done');
    requestAnimationFrame(frame);
    window.__map = { camera, controls, select, selectRegion, regionAt, groundAt, placeRegion, pins, opt, renderer, lineAt, LINES, state, RV_LINES };
  }
}
