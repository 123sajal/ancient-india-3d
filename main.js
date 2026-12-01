import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CATS, ORDER, PLACES, JANAPADAS, SARASVATI, MAP_LABELS, RIVERS, EXTRA_RIVERS, RIVER_LABELS } from './data.js';

{
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LIST_ORDER = ['pal', 'mes', 'neo', 'har', 'mjp', 'bud', 'jai'];
  const JP_ORDER = ['Anga', 'Magadha', 'Kashi', 'Kosala', 'Vajji', 'Malla', 'Chedi', 'Vatsa', 'Kuru', 'Panchala', 'Matsya', 'Surasena', 'Assaka', 'Avanti', 'Gandhara', 'Kamboja'];
  const ICON = {
    brick: '<rect x="1.5" y="4" width="11" height="6.5" rx="1"/>',
    tetra: '<path d="M7 2.2 13 12H1z"/>',
    cone: '<path d="M7 1 9.7 13H4.3z"/>',
    capsule: '<rect x="4" y="1.2" width="6" height="11.6" rx="3"/>',
    dome: '<path d="M2.6 10.2a4.4 4.4 0 0 1 8.8 0z"/><rect x="1.4" y="10.2" width="11.2" height="2.3" rx=".6"/><rect x="6.2" y="3.4" width="1.6" height="2.4"/>',
    diamond: '<path d="M7 1.2 12.4 7 7 12.8 1.6 7z"/>',
    hex: '<path d="M4 2h6l3 5-3 5H4L1 7z"/>',
  };
  const icon = (c) => `<svg class="ic" viewBox="0 0 14 14" aria-hidden="true" style="fill:${CATS[c].color}">${ICON[CATS[c].shape]}</svg>`;

  const state = { enabled: Object.fromEntries(ORDER.map((c) => [c, true])), sel: null, hover: null, q: '' };
  const opt = { labels: true, rivers: true, rnames: true, borders: true, states: true, regions: true, exag: 22 };
  const norm = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '').toLowerCase();
  const rvLine = (k) => { const r = RIVERS[k]; return r.rv ? `Rigvedic: ${r.rv}` : r.anc ? `Ancient: ${r.anc.split(' · ')[0]}` : ''; };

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
  const emb = window.__EMBED;
  if (!hasGL2) fail('This browser cannot show the 3D map (WebGL 2 is switched off or not supported). Please open it in an up-to-date Chrome or Safari.');
  else Promise.all([
    emb ? Promise.resolve(emb.geo) : fetchBytes('geo.json').then((b) => b.text()).then(JSON.parse),
    emb ? toBitmap(new Blob([Uint8Array.from(atob(emb.relief), (c) => c.charCodeAt(0))], { type: 'image/jpeg' })) : fetchBytes('relief.jpg').then(toBitmap),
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
    const camera = new THREE.PerspectiveCamera(35, 1, 0.05, 400);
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
        for (const r of geo.vec.states) { pathRing(r); ctx.stroke(); }
      }
      if (opt.rivers) {
        ctx.strokeStyle = '#3d84bd';
        for (const rv of geo.vec.rivers) {
          ctx.lineWidth = rv.r <= 3 ? 3.4 : rv.r <= 5 ? 2.6 : rv.r <= 7 ? 1.9 : 1.5;
          pathRing(rv.c); ctx.stroke();
        }
        ctx.lineWidth = 1.9;
        for (const er of EXTRA_RIVERS) { ctx.setLineDash(er.dash ? [8, 6] : []); pathRing(er.c); ctx.stroke(); }
        ctx.setLineDash([10, 7]); ctx.lineWidth = 2.6; pathRing(SARASVATI); ctx.stroke(); ctx.setLineDash([]);
      }
      if (opt.borders) {
        ctx.strokeStyle = 'rgba(70,52,40,.55)'; ctx.lineWidth = 1.7;
        for (const r of geo.vec.countries) { pathRing(r); ctx.stroke(); }
        for (const r of geo.vec.india) { pathRing(r); ctx.strokeStyle = 'rgba(255,250,240,.55)'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = '#8c3412'; ctx.lineWidth = 2.6; ctx.stroke(); }
      }
      for (const [t, lon, lat, size, rot, kind] of MAP_LABELS) {
        if (kind === 'river' && !opt.rivers) continue;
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

    function applyHeights() {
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
    const MAT = Object.fromEntries(ORDER.map((c) => [c, new THREE.MeshLambertMaterial({ color: CATS[c].color, emissive: CATS[c].color, emissiveIntensity: 0.3 })]));
    const stickGeo = new THREE.CylinderGeometry(0.014, 0.014, 1, 6); stickGeo.translate(0, 0.5, 0);
    const stickMat = new THREE.MeshLambertMaterial({ color: 0x3a2e27 });
    const footGeo = new THREE.CircleGeometry(0.05, 16); footGeo.rotateX(-Math.PI / 2);
    const footMat = new THREE.MeshBasicMaterial({ color: 0x2a201a, transparent: true, opacity: 0.55 });

    const mkIM = (g, m, n) => { const im = new THREE.InstancedMesh(g, m, Math.max(1, n)); im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(im); return im; };
    const stickIM = mkIM(stickGeo, stickMat, PLACES.length), footIM = mkIM(footGeo, footMat, PLACES.length);
    const headIM = {}, headN = {};
    for (const c of ORDER) { headN[c] = 0; headIM[c] = mkIM(SH[CATS[c].shape], MAT[c], PLACES.filter((p) => p.f[c]).length); }
    const pins = PLACES.map((pl, i) => {
      const hi = {};
      for (const c of ORDER) if (pl.f[c]) hi[c] = headN[c]++;
      const pin = { pl, i, hi, pos: new THREE.Vector3(), visible: true, L: 0.6, active: [], sx: 0, sy: 0, vis: false, s: 1 };
      pin.label = makeLabel(pin);
      return pin;
    });
    const byId = Object.fromEntries(pins.map((p) => [p.pl.id, p]));

    function layoutPin(pin) {
      pin.active = ORDER.filter((c) => pin.pl.f[c] && state.enabled[c]);
      pin.visible = pin.active.length > 0;
      pin.L = 0.62 + 0.22 * Math.max(0, pin.active.length - 1);
      pin.pos.set(toX(pin.pl.lon), groundY(pin.pl.lon, pin.pl.lat), toZ(pin.pl.lat));
      const dots = pin.label.querySelector('.dots');
      dots.innerHTML = pin.active.map((c) => `<i style="background:${CATS[c].color}"></i>`).join('');
      pin.w = 0; invalidate();
    }
    const M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), P3 = new THREE.Vector3(), S3 = new THREE.Vector3(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
    function writePin(p) {
      const k = p.visible ? p.s * (p === state.hover || p.pl.id === state.sel ? 1.35 : 1) : 0;
      if (!k) { stickIM.setMatrixAt(p.i, ZERO); footIM.setMatrixAt(p.i, ZERO); for (const c in p.hi) headIM[c].setMatrixAt(p.hi[c], ZERO); return; }
      stickIM.setMatrixAt(p.i, M4.compose(p.pos, Q0, S3.set(k, k * p.L, k)));
      footIM.setMatrixAt(p.i, M4.compose(P3.set(p.pos.x, p.pos.y + 0.005, p.pos.z), Q0, S3.set(k, k, k)));
      for (const c in p.hi) {
        const j = p.active.indexOf(c);
        headIM[c].setMatrixAt(p.hi[c], j < 0 ? ZERO : M4.compose(P3.set(p.pos.x, p.pos.y + (p.L + 0.07 - j * 0.22) * k, p.pos.z), Q0, S3.set(k, k, k)));
      }
    }
    function flushPins() { stickIM.instanceMatrix.needsUpdate = true; footIM.instanceMatrix.needsUpdate = true; for (const c in headIM) headIM[c].instanceMatrix.needsUpdate = true; }

    // selection ring
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.23, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.visible = false; scene.add(ring);

    // ---------- labels ----------
    function makeLabel(pin) {
      const el = document.createElement('button');
      el.className = 'lbl'; el.type = 'button';
      el.innerHTML = `<span class="dots"></span><span class="nm">${esc(pin.pl.n)}</span>`;
      el.addEventListener('click', (e) => { e.stopPropagation(); select(pin.pl.id, true); });
      el.addEventListener('pointerenter', () => { state.hover = pin; invalidate(); });
      el.addEventListener('pointerleave', () => { if (state.hover === pin) { state.hover = null; invalidate(); } });
      labelsEl.appendChild(el);
      return el;
    }
    const regionLabels = JANAPADAS.map((j) => {
      const el = document.createElement('div'); el.className = 'rlbl'; el.textContent = j.n; labelsEl.appendChild(el);
      return { j, el, w: 0, vis: false };
    });
    const riverLabels = RIVER_LABELS.map(([k, match, lon, lat]) => {
      const lines = match === 'Sarasvati' ? [SARASVATI] : [...geo.vec.rivers.filter((r) => norm(r.n) === norm(match)).map((r) => r.c), ...EXTRA_RIVERS.filter((r) => r.n === match).map((r) => r.c)];
      let best = [lon, lat], bd = Infinity;
      for (const c of lines) for (const [x, y] of c) { const d = (x - lon) ** 2 + (y - lat) ** 2; if (d < bd) { bd = d; best = [x, y]; } }
      const el = document.createElement('div'); el.className = 'rvl';
      el.innerHTML = `<b>${esc(RIVERS[k].now)}</b><span>${esc(rvLine(k))}</span>`;
      labelsEl.appendChild(el);
      return { k, lon: best[0], lat: best[1], el, w: 0, vis: false };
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
      const availH = wide ? VHh : VHh - topEl.offsetHeight - 70;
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
      const t = controls.target, hx = W / 2, hz = H / 2;
      const cx = Math.max(-hx, Math.min(hx, t.x)), cz = Math.max(-hz, Math.min(hz, t.z));
      if (cx !== t.x || cz !== t.z) { const dx = cx - t.x, dz = cz - t.z; t.x = cx; t.z = cz; camera.position.x += dx; camera.position.z += dz; }
    });

    let fly = null;
    function flyTo(target, dist) {
      const dir = camera.position.clone().sub(controls.target).normalize();
      const d = dist ?? camera.position.distanceTo(controls.target);
      const end = { t: target.clone(), p: target.clone().add(dir.multiplyScalar(d)) };
      if (reduceMotion) { controls.target.copy(end.t); camera.position.copy(end.p); controls.update(); return; }
      fly = { t0: performance.now(), dur: 950, st: controls.target.clone(), sp: camera.position.clone(), end };
    }
    function flyHome() {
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
        document.documentElement.style.setProperty('--ptop', (topEl.offsetHeight + 28) + 'px');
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
    let down = null;
    canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; controls.autoRotate = false; $('#spin').setAttribute('aria-pressed', 'false'); });
    canvas.addEventListener('pointermove', (e) => {
      if (e.buttons) return;
      const p = pick(e.clientX, e.clientY, e.pointerType === 'touch' ? 28 : 16);
      if (p !== state.hover) { state.hover = p; canvas.style.cursor = p ? 'pointer' : 'grab'; invalidate(); }
    });
    canvas.addEventListener('pointerleave', () => { if (state.hover) { state.hover = null; invalidate(); } });
    canvas.addEventListener('pointerup', (e) => {
      if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
      const p = pick(e.clientX, e.clientY, e.pointerType === 'touch' ? 30 : 18);
      if (p) select(p.pl.id, true);
    });
    function pick(x, y, r) {
      let best = null, bd = r;
      for (const p of pins) {
        if (!p.vis) continue;
        const d = Math.min(Math.hypot(p.sx - x, p.sy - y), Math.hypot(p.bx - x, p.by - y) + 6);
        if (d < bd) { bd = d; best = p; }
      }
      return best;
    }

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
        const top = project(p.pos.x, p.pos.y + (p.L + 0.16) * s, p.pos.z);
        const base = project(p.pos.x, p.pos.y, p.pos.z);
        p.sx = top.x; p.sy = top.y; p.bx = base.x; p.by = base.y; p.vis = top.ok && top.x > -40 && top.x < VW + 40 && top.y > -40 && top.y < VH + 40;
        if (!p.vis) { hideLbl(p); continue; }
        const pri = p.pl.id === state.sel ? -2 : p === state.hover ? -1 : p.pl.p;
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
      for (const r of riverLabels) {
        if (!(opt.rivers && opt.rnames && opt.labels)) { if (r.vis) { r.el.style.display = 'none'; r.vis = false; } continue; }
        const pt = project(toX(r.lon), groundY(r.lon, r.lat) + 0.02, toZ(r.lat));
        r.sx = pt.x; r.sy = pt.y; r.ok = pt.ok && pt.x > -60 && pt.x < VW + 60 && pt.y > -30 && pt.y < VH + 30;
        cand.push({ r, pri: MAJOR_RV.has(r.k) ? 1.8 : 2.6 });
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
          const rect = { x: r.sx - r.w / 2, y: r.sy - r.h / 2, w: r.w, h: r.h };
          if (hit(rect)) { r.el.style.display = 'none'; r.vis = false; continue; }
          placed.push(rect); mv(r, r.el, rect.x, rect.y);
          continue;
        }
        const p = c.p, el = p.label;
        if (!p.lv) { el.style.display = ''; p.lv = true; }
        if (!p.w) { p.w = el.offsetWidth; p.h = el.offsetHeight; }
        let rect = { x: p.sx + 7, y: p.sy - p.h / 2, w: p.w, h: p.h };
        if (c.pri >= 0 && hit(rect)) { rect = { x: p.sx - p.w - 7, y: p.sy - p.h / 2, w: p.w, h: p.h }; if (hit(rect)) { hideLbl(p); continue; } }
        placed.push({ x: rect.x - 2, y: rect.y - 1, w: rect.w + 4, h: rect.h + 2 });
        placed.push({ x: p.sx - 6, y: p.sy - 6, w: 12, h: 12 });
        mv(p, el, rect.x, rect.y);
        if (p.on !== c.pri < 0) { p.on = c.pri < 0; el.classList.toggle('on', p.on); }
      }
    }
    function mv(o, el, x, y) { const t = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`; if (o.t !== t) { el.style.transform = t; o.t = t; } }
    function hideLbl(p) { if (p.lv !== false) { p.label.style.display = 'none'; p.lv = false; } }

    // ---------- animate ----------
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    function frame(now) {
      requestAnimationFrame(frame);
      let moving = false;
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
      if (sp && sp.visible) {
        ring.visible = true; ring.position.set(sp.pos.x, sp.pos.y + 0.012, sp.pos.z);
        const pulse = pulsing ? 1 + 0.25 * Math.sin((now - selT) / 260) : 1;
        ring.scale.setScalar(sp.s * 1.6 * pulse); ring.material.color.set(CATS[sp.active[0]].color);
      } else ring.visible = false;
      renderer.render(scene, camera);
    }

    // ---------- UI: chips ----------
    const counts = Object.fromEntries(ORDER.map((c) => [c, PLACES.filter((p) => p.f[c]).length]));
    const chipsEl = $('#chips');
    chipsEl.innerHTML = LIST_ORDER.map((c) => `<button type="button" class="chip" data-c="${c}" aria-pressed="true" style="--c:${CATS[c].color}">${icon(c)}<span>${esc(CATS[c].name)}</span><b>${counts[c]}</b></button>`).join('');
    chipsEl.addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      const c = b.dataset.c; state.enabled[c] = !state.enabled[c];
      b.setAttribute('aria-pressed', String(state.enabled[c]));
      refreshPins(); if (c === 'mjp') drawMap();
    });
    $('#allcats').addEventListener('click', () => {
      const anyOff = ORDER.some((c) => !state.enabled[c]);
      ORDER.forEach((c) => (state.enabled[c] = anyOff));
      chipsEl.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(anyOff)));
      $('#allcats').textContent = anyOff ? 'Hide all' : 'Show all';
      refreshPins(); drawMap();
    });
    function refreshPins() {
      pins.forEach(layoutPin);
      $('#allcats').textContent = ORDER.some((c) => !state.enabled[c]) ? 'Show all' : 'Hide all';
      renderPanel();
    }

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
    $('#reset').addEventListener('click', () => { controls.autoRotate = false; $('#spin').setAttribute('aria-pressed', 'false'); flyHome(); });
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
    function renderPanel() {
      $('#q').closest('.search').hidden = !!state.sel;
      if (state.sel) return renderDetail(byId[state.sel].pl);
      let html = '', total = 0;
      for (const c of LIST_ORDER) {
        if (!state.enabled[c]) continue;
        let items = PLACES.filter((p) => p.f[c] && matches(p));
        if (c === 'mjp') items.sort((a, b) => JP_ORDER.indexOf(a.jp) - JP_ORDER.indexOf(b.jp));
        else items.sort((a, b) => a.p - b.p || a.n.localeCompare(b.n));
        if (!items.length) continue;
        total += items.length;
        html += `<section class="grp" style="--c:${CATS[c].color}"><h3>${icon(c)}${esc(CATS[c].long)}<small>${items.length}</small></h3><p class="era">${esc(CATS[c].era)}</p><ul>` +
          items.map((p) => `<li><button type="button" data-id="${p.id}"><span class="nm">${esc(p.n)}</span><span class="ar">${esc(c === 'mjp' ? p.jp : p.loc)}</span></button></li>`).join('') + '</ul></section>';
      }
      if (!total) html = `<p class="empty">${state.q ? 'No sites match “' + esc(state.q) + '”.' : 'All layers are switched off. Turn a layer on above to list its sites.'}</p>`;
      body.innerHTML = html + riversHTML + aboutHTML;
      $('#ptitle').textContent = state.q ? `${total} matching` : 'All sites';
    }
    function renderDetail(pl) {
      const near = PLACES.filter((o) => o !== pl).map((o) => ({ o, d: km(pl, o) })).sort((a, b) => a.d - b.d).slice(0, 4);
      $('#ptitle').textContent = 'Site details';
      body.innerHTML = `<button type="button" class="back" id="back">← All sites</button>
        <h2>${esc(pl.n)}</h2>
        <p class="loc">${esc(pl.loc)} · ${pl.lat.toFixed(2)}° N, ${pl.lon.toFixed(2)}° E</p>
        ${ORDER.filter((c) => pl.f[c]).map((c) => `<section class="facet" style="--c:${CATS[c].color}"><h4>${icon(c)}${c === 'mjp' ? 'Capital of ' + esc(pl.jp) : esc(CATS[c].name) + ' site'}</h4><p>${esc(pl.f[c])}</p>${pl.u && pl.u[c] ? `<h6>Unique finds</h6><ul class="uf">${pl.u[c].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</section>`).join('')}
        ${pl.r ? `<section class="rivers"><h4><svg class="ic" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 4c2-1.6 4-1.6 6 0s4 1.6 6 0M1 8c2-1.6 4-1.6 6 0s4 1.6 6 0M1 12c2-1.6 4-1.6 6 0s4 1.6 6 0" fill="none" stroke="#3d84bd" stroke-width="1.6" stroke-linecap="round"/></svg>${pl.r.length > 1 ? 'Rivers nearby' : 'River nearby'}</h4>${pl.r.map((k) => { const r = RIVERS[k]; return `<div class="rvrow"><div class="rvn"><b>${esc(r.now)}</b><span>present name</span></div><div class="rvv">${r.rv ? `<em>${esc(r.rv)}</em><span>Rigvedic name</span>` : '<span class="nr">Not named in the Rigveda</span>'}</div>${r.anc || r.note ? `<p>${r.anc ? esc(r.anc) : ''}${r.anc && r.note ? '. ' : ''}${r.note ? esc(r.note) : ''}</p>` : ''}</div>`; }).join('')}</section>` : ''}
        <h5>Nearby</h5><ul class="near">${near.map(({ o, d }) => `<li><button type="button" data-id="${o.id}">${ORDER.filter((c) => o.f[c]).map(icon).join('')}<span class="nm">${esc(o.n)}</span><span class="ar">${Math.round(d)} km</span></button></li>`).join('')}</ul>`;
      $('#back').addEventListener('click', () => select(null));
      body.scrollTop = 0;
    }
    const riversHTML = `<details class="about rvref"><summary>Rivers: present and Rigvedic names</summary><table><thead><tr><th>Present name</th><th>Rigvedic name</th></tr></thead><tbody>${Object.values(RIVERS).filter((r) => r.rv).map((r) => `<tr><td>${esc(r.now)}</td><td><em>${esc(r.rv)}</em></td></tr>`).join('')}</tbody></table><p>Rivers not named in the Rigveda show their ancient name on the map instead, for example Narmada (Reva) and Son (Shona).</p></details>`;
    const aboutHTML = `<details class="about"><summary>About this map</summary>
      <p>Pins show the sites; colours and shapes mark the period or tradition. A pin with several heads belongs to more than one layer. Mahajanapada outlines are indicative only, and a few prehistoric sites are placed at the nearest known village.</p>
      <p>Terrain: ETOPO1 at 10′ (NOAA, via Fatiando a Terra), vertically exaggerated. Boundaries: Natural Earth (India’s official view) — all of J&amp;K and Ladakh shown within India. Rivers: Natural Earth; the Ghaggar–Hakra palaeochannel is drawn approximately.</p></details>`;
    body.addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b) select(b.dataset.id, true); });
    $('#q').addEventListener('input', (e) => { state.q = e.target.value.trim().toLowerCase(); renderPanel(); });
    $('#sheetbtn').addEventListener('click', () => { const o = document.body.classList.toggle('sheet-open'); $('#sheetbtn').setAttribute('aria-expanded', String(o)); resize(); });

    function select(id, doFly) {
      state.sel = id;
      if (id) {
        const p = byId[id];
        for (const c of ORDER) if (p.pl.f[c] && !state.enabled[c]) { state.enabled[c] = true; chipsEl.querySelector(`[data-c="${c}"]`).setAttribute('aria-pressed', 'true'); }
        refreshPins();
        if (doFly) flyTo(p.pos.clone(), Math.min(camera.position.distanceTo(controls.target), 11));
        selT = performance.now();
        try { history.replaceState(null, '', '#' + id); } catch (e) { /* ignore */ }
        if (innerWidth < 900 && !document.body.classList.contains('sheet-open')) { document.body.classList.add('sheet-open'); $('#sheetbtn').setAttribute('aria-expanded', 'true'); resize(); }
      } else {
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      }
      renderPanel(); invalidate();
    }
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.sel) select(null); });
    addEventListener('hashchange', () => { const id = location.hash.slice(1); if (byId[id] && id !== state.sel) select(id, true); });

    refreshPins();
    const h0 = location.hash.slice(1);
    if (byId[h0]) select(h0, true);
    $('#loader').classList.add('done');
    requestAnimationFrame(frame);
    window.__map = { camera, controls, select, pins, opt, renderer };
  }
}
