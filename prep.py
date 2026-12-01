"""Builds the map's terrain, borders, rivers and state regions (geo.json, relief.jpg).

Inputs (put them in ./data/):
  topo.nc  - ETOPO1 10-arc-minute grid:
             https://github.com/fatiando-data/earth-topography-10arcmin/releases/download/v1/earth-topography-10arcmin.nc
  Natural Earth GeoJSON from https://github.com/nvkelso/natural-earth-vector/tree/master/geojson
             ne_10m_admin_0_countries_ind.geojson  (India's official point of view)
             ne_10m_admin_1_states_provinces.geojson
             ne_10m_rivers_lake_centerlines.geojson
Requires: pip install numpy scipy pillow shapely netCDF4
Run from the repository folder:  python prep.py
"""
import json, math, numpy as np, netCDF4 as nc
from scipy import ndimage
from PIL import Image, ImageDraw, ImageFilter
from shapely.geometry import shape, box, mapping, LineString, MultiLineString, Polygon, MultiPolygon
from shapely.ops import unary_union
import base64

LON0, LON1, LAT0, LAT1 = 60.5, 97.5, 5.5, 38.0
D = 'data/'
# ---------- DEM crop ----------
d = nc.Dataset(D+'topo.nc')
lon = d['longitude'][:]; lat = d['latitude'][:]
i0 = int(round((LON0+180)*6)); i1 = int(round((LON1+180)*6))
j0 = int(round((LAT0+90)*6)); j1 = int(round((LAT1+90)*6))
z = np.array(d['topography'][j0:j1+1, i0:i1+1], dtype=np.float32)[::-1]  # north at top
print('dem', z.shape, z.min(), z.max())
ny, nx = z.shape

def resample(arr, W, H, order=3):
    ys = np.linspace(0, arr.shape[0]-1, H); xs = np.linspace(0, arr.shape[1]-1, W)
    yy, xx = np.meshgrid(ys, xs, indexing='ij')
    return ndimage.map_coordinates(arr, [yy, xx], order=order, mode='nearest')

# ---------- land mask from Natural Earth (India POV) ----------
countries = json.load(open(D+'ne_10m_admin_0_countries_ind.geojson'))
bb = box(LON0-1, LAT0-1, LON1+1, LAT1+1)
geoms = {}
for f in countries['features']:
    g = shape(f['geometry'])
    if not g.intersects(bb): continue
    a3 = f['properties']['ADM0_A3']
    geoms[a3] = g.intersection(bb)
print('countries', sorted(geoms))

def to_px(lo, la, W, H):
    return ((lo-LON0)/(LON1-LON0)*W, (LAT1-la)/(LAT1-LAT0)*H)

def polys(g):
    if isinstance(g, Polygon): return [g]
    if isinstance(g, MultiPolygon): return list(g.geoms)
    return [p for p in getattr(g,'geoms',[]) if isinstance(p, Polygon)]

def raster(gs, W, H, ss=2):
    im = Image.new('L', (W*ss, H*ss), 0); dr = ImageDraw.Draw(im)
    for g in gs:
        for p in polys(g):
            dr.polygon([to_px(x, y, W*ss, H*ss) for x, y in p.exterior.coords], fill=255)
            for r in p.interiors:
                dr.polygon([to_px(x, y, W*ss, H*ss) for x, y in r.coords], fill=0)
    if ss > 1: im = im.resize((W, H), Image.LANCZOS)
    return np.asarray(im, dtype=np.float32)/255.

# ---------- texture ----------
TW, TH = 1776, 1560
land = raster(list(geoms.values()), TW, TH)
india = raster([geoms['IND']], TW, TH)
zt = resample(z, TW, TH, 3)
# fractal detail scaled by local relief
rng = np.random.default_rng(7)
noise = np.zeros((TH, TW), np.float32)
for o, amp in [(24, 1.0), (48, .55), (96, .3), (192, .17), (384, .09)]:
    g = rng.standard_normal((int(TH/TW*o)+2, o+2)).astype(np.float32)
    noise += amp*resample(g, TW, TH, 3)
relief = ndimage.generic_filter(z, np.std, size=3)
relief_t = resample(relief, TW, TH, 1)
zd = zt + noise*np.clip(relief_t*0.35 + np.clip(zt,0,None)*0.02, 0, 600)
# hillshade
latc = LAT1 - (np.arange(TH)+.5)/TH*(LAT1-LAT0)
dxm = (LON1-LON0)/TW*111320*np.cos(np.radians(latc))[:, None]
dym = (LAT1-LAT0)/TH*110570
ve = 9.0
gy, gx = np.gradient(np.where(land > .5, zd, 0)*ve)
gx = gx/dxm; gy = gy/dym
az, alt = math.radians(315), math.radians(42)
slope = np.arctan(np.hypot(gx, gy)); aspect = np.arctan2(-gx, gy)
shade = np.sin(alt)*np.cos(slope) + np.cos(alt)*np.sin(slope)*np.cos(az - aspect)
shade = np.clip(shade, 0, 1)
flat = math.sin(alt)
# hypsometric palette (m, rgb)
stops = [(-50,(158,186,132)),(150,(170,193,138)),(400,(200,204,150)),(800,(221,203,148)),(1500,(203,166,118)),
         (2500,(172,132,99)),(3800,(150,128,112)),(4900,(170,158,148)),(5900,(236,234,230)),(9000,(250,250,250))]
def ramp(v, st):
    xs = np.array([s[0] for s in st], np.float32); out = np.zeros(v.shape+(3,), np.float32)
    for c in range(3): out[..., c] = np.interp(v, xs, np.array([s[1][c] for s in st], np.float32))
    return out
zc = zt + noise*np.clip(relief_t*0.12, 0, 120)
col = ramp(zc, stops)
# aridity blobs: Thar, Baluchistan/Iran, Afghanistan, Ladakh-Tibet rain shadow
LL = np.meshgrid(LON0 + (np.arange(TW)+.5)/TW*(LON1-LON0), latc)
def blob(lo, la, r):
    return np.exp(-(((LL[0]-lo)/r[0])**2 + ((LL[1]-la)/r[1])**2))
arid = np.clip(blob(71.3, 27.0, (2.6, 2.4))*1.0 + blob(64.5, 28.5, (4.5, 3.5)) + blob(66.5, 33.5, (4.5, 3.0))*.9
               + blob(68.5, 25.5, (1.6, 1.4))*.8 + blob(84, 34, (10, 3.0))*.6, 0, 1)
sand = ramp(zc, [(-50,(226,206,160)),(800,(224,198,150)),(2000,(200,165,125)),(3800,(170,145,122)),(4900,(176,164,154)),(5900,(236,234,230)),(9000,(250,250,250))])
col = col*(1-arid[..., None]) + sand*arid[..., None]
# shading
s = (shade/flat)
col = col*np.clip(0.30 + 0.70*s, 0.22, 1.4)[..., None]
# non-India land: desaturate + lighten
grey = col.mean(axis=2, keepdims=True)
other = (col*.6 + grey*.4)*0.93 + 255*0.07
col = col*india[..., None] + other*(1-india[..., None])
# ocean
depth = np.clip(-zt, 0, 5000)
sea = ramp(depth, [(0,(178,212,226)),(200,(160,200,220)),(2000,(128,178,206)),(5000,(108,160,196))])
col = col*land[..., None] + sea*(1-land[..., None])
img = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(radius=5, percent=70, threshold=1))
img.save('relief.jpg', quality=86, optimize=True, progressive=True)

# ---------- mesh heights ----------
MW, MH = 2*(nx-1)+1, 2*(ny-1)+1
zm = resample(z, MW, MH, 3)
landm = raster(list(geoms.values()), MW, MH, ss=4)
hm = np.where(landm >= .5, np.clip(zm, 1, 8800), 0)
q = np.where(landm >= .5, 1 + np.round(hm/8800*254), 0).astype(np.uint8)
indm = raster([geoms['IND']], MW, MH, ss=4)
heights = {'w': MW, 'h': MH, 'max': 8800, 'b64': base64.b64encode(q.tobytes()).decode()}
print('mesh', MW, MH, len(heights['b64']))

# ---------- vectors ----------
def rnd(cs): return [[round(x, 3), round(y, 3)] for x, y in cs]
def lines_of(g):
    if isinstance(g, LineString): return [g]
    if isinstance(g, MultiLineString): return list(g.geoms)
    out=[]
    for p in getattr(g, 'geoms', []): out += lines_of(p)
    return out
clipb = box(LON0, LAT0, LON1, LAT1)
vec = {'countries': [], 'india': [], 'states': [], 'rivers': []}
for a3, g in geoms.items():
    g2 = g.simplify(0.02).intersection(clipb)
    for p in polys(g2):
        vec['india' if a3 == 'IND' else 'countries'].append(rnd(p.exterior.coords))
# regions: Indian states/UTs (India's official boundary), Pakistan provinces, neighbouring countries
import re
def slug(t): return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')
s1 = json.load(open(D+'ne_10m_admin_1_states_provinces.geojson'))
UT = {'Andaman and Nicobar', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'}
DISPLAY = {'Andaman and Nicobar': 'Andaman and Nicobar Islands', 'Delhi': 'Delhi (NCT)'}
ind_geom = {}; pak_geom = {}
for f in s1['features']:
    pr = f['properties']; g = shape(f['geometry']).buffer(0)
    if pr['adm0_a3'] == 'IND': ind_geom[pr['name']] = g
    elif pr['adm0_a3'] == 'PAK': pak_geom[pr['name']] = g
india_pov = geoms['IND'].buffer(0)
left = india_pov.difference(unary_union(list(ind_geom.values())))
azad = pak_geom['Azad Kashmir'].buffer(0.05)
for piece in polys(left):
    if piece.area < 0.02: continue
    tgt = 'Jammu and Kashmir' if piece.intersects(azad) and piece.centroid.y < 35.3 else ('Ladakh' if piece.centroid.y > 32 and piece.centroid.x < 81 else None)
    if tgt: ind_geom[tgt] = ind_geom[tgt].union(piece)
PAKN = {'Sind': 'Sindh', 'Baluchistan': 'Balochistan', 'K.P.': 'Khyber Pakhtunkhwa', 'F.A.T.A.': 'Khyber Pakhtunkhwa', 'Punjab': 'Punjab (Pakistan)', 'F.C.T.': 'Islamabad Capital Territory'}
pak2 = {}
for k, g in pak_geom.items():
    if k not in PAKN: continue
    g = g.difference(india_pov)
    pak2[PAKN[k]] = pak2[PAKN[k]].union(g) if PAKN[k] in pak2 else g
regions = []
def add(name, kind, g, country):
    g = g.simplify(0.02)
    rings = [rnd(p.exterior.coords) for p in polys(g) if p.area > 0.0005]
    rings += [rnd(r.coords) for p in polys(g) if p.area > 0.0005 for r in p.interiors if Polygon(r).area > 0.003]
    if rings:
        big = max(polys(g), key=lambda q: q.area)
        lp = big.representative_point() if not big.contains(big.centroid) else big.centroid
        regions.append({'id': slug(name), 'n': name, 'k': kind, 'c': country, 'lp': [round(lp.x, 3), round(lp.y, 3)], 'rings': rings})
for k, g in ind_geom.items(): add(DISPLAY.get(k, k), 'Union Territory of India' if k in UT else 'State of India', g, 'IND')
for k, g in pak2.items(): add(k, 'Federal territory of Pakistan' if k.startswith('Islamabad') else 'Province of Pakistan', g, 'PAK')
for a3, name in [('NPL', 'Nepal'), ('BGD', 'Bangladesh'), ('BTN', 'Bhutan'), ('LKA', 'Sri Lanka'), ('AFG', 'Afghanistan')]:
    add(name, 'Country', geoms[a3], a3)
vec['regions'] = regions
del vec['states']
print('regions', len(regions), sorted(r['id'] for r in regions))
# rivers
rv = json.load(open(D+'ne_10m_rivers_lake_centerlines.geojson'))
names = set()
for f in rv['features']:
    p = f['properties']; g = shape(f['geometry'])
    if not g.intersects(clipb): continue
    if p.get('featurecla') not in ('River',): continue
    nm = (p.get('name') or '')
    if p.get('scalerank', 10) > 7 and nm not in ('Ravi','Beas','Son','Betwa','Gandak','Tungabhadra','Banas','Wainganga','Indravati','Palar'): continue
    if p.get('scalerank', 10) > 9: continue
    g = g.intersection(clipb).simplify(0.015)
    for l in lines_of(g):
        if l.length < .15: continue
        vec['rivers'].append({'n': p.get('name') or '', 'r': p.get('scalerank'), 'c': rnd(l.coords)})
        names.add(p.get('name'))
print(sorted(n for n in names if n))
json.dump({'heights': heights, 'vec': vec, 'bounds': [LON0, LON1, LAT0, LAT1]}, open('geo.json', 'w'), separators=(',', ':'))
import os; print('geo.json', os.path.getsize('geo.json'), 'relief', os.path.getsize('relief.jpg'))
