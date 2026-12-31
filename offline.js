// Navi без интернета: маршрут и поиск по скачанной карте. Работает в отдельном потоке, чтобы карта не дёргалась
const OFF = 'nav-offline', HOST = 'https://tiles.openfreemap.org/off/', E = 4096, N = 16384 * E;
const toX = lng => (lng + 180) / 360 * N, toY = lat => { const a = lat * Math.PI / 180; return (1 - Math.log(Math.tan(a) + 1 / Math.cos(a)) / Math.PI) / 2 * N; };
const toLL = (x, y) => [x / N * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * y / N))) * 180 / Math.PI];
const metres = y => 40075016.686 * Math.cos(toLL(0, y)[1] * Math.PI / 180) / N; // длина одной единицы сетки
// Разбор векторной клетки (формат MVT): берём только нужные слои
function read(buf, wanted) {
  const b = new Uint8Array(buf), dv = new DataView(buf), txt = new TextDecoder(), out = {};
  let p = 0;
  const vi = () => { let r = 0, m = 1, c; do { c = b[p++]; r += (c & 127) * m; m *= 128; } while (c > 127); return r; };
  const each = (end, f) => { while (p < end) { const t = vi(), w = t & 7; let stop = 0; if (w === 2) { const n = vi(); stop = p + n; } const at = p; f(t >> 3, w, stop); if (w === 2) p = stop; else if (p === at) { if (w === 0) vi(); else p += w === 5 ? 4 : 8; } } };
  const str = end => txt.decode(b.subarray(p, end));
  each(b.length, (f, w, end) => {
    if (f !== 3) return;
    const from = p; let name = '';
    each(end, (g, w2, e2) => { if (g === 1) name = str(e2); });
    if (!wanted.includes(name)) return;
    p = from;
    const keys = [], vals = [], feats = []; let ext = E;
    each(end, (g, w2, e2) => {
      if (g === 3) keys.push(str(e2));
      else if (g === 5) ext = vi();
      else if (g === 2) feats.push([p, e2]);
      else if (g === 4) { let v = null; each(e2, (h, w3, e3) => { if (h === 1) v = str(e3); else if (h === 2) { v = dv.getFloat32(p, true); p += 4; } else if (h === 3) { v = dv.getFloat64(p, true); p += 8; } else if (h === 6) { const z = vi(); v = z % 2 ? -(z + 1) / 2 : z / 2; } else { v = vi(); if (h === 7) v = !!v; } }); vals.push(v); }
    });
    out[name] = feats.map(([a, z]) => {
      const o = {}, lines = []; p = a;
      each(z, (g, w2, e2) => {
        if (g === 2) while (p < e2) { const k = keys[vi()]; o[k] = vals[vi()]; }
        else if (g === 4) {
          let x = 0, y = 0, line = null;
          while (p < e2) {
            const c = vi(), id = c & 7;
            if (id === 7) continue;
            for (let i = c >> 3; i > 0; i--) { const q = vi(), r = vi(); x += q % 2 ? -(q + 1) / 2 : q / 2; y += r % 2 ? -(r + 1) / 2 : r / 2; if (id === 1) lines.push(line = []); line.push(x * E / ext, y * E / ext); }
          }
        }
      });
      return { o, lines };
    });
  });
  return out;
}
const tiles = new Map();
async function tile(x, y) {
  const k = x + '/' + y;
  if (tiles.has(k)) return tiles.get(k);
  const hit = await (await caches.open(OFF)).match(HOST + '14/' + k), t = hit ? read(await hit.arrayBuffer(), ['transportation', 'transportation_name']) : null;
  if (tiles.size > 1500) tiles.clear();
  tiles.set(k, t);
  return t;
}
const CAR = { motorway: 105, trunk: 85, primary: 48, secondary: 42, tertiary: 36, minor: 26, service: 13 };
function speed(o, mode) {
  const c = o.class, s = o.subclass;
  if (/construction/.test(c + s) || o.indoor && mode !== 'foot') return 0;
  if (mode === 'car') return o.access === 'no' || o.access === false ? 0 : CAR[c] ? Math.min(o.ramp ? 50 : 200, CAR[c]) : 0;
  if (mode === 'bike') return /^(primary|secondary|tertiary|minor|service|track)$/.test(c) ? (o.bicycle === 'no' ? 0 : 16) : c === 'path' && !/steps|corridor|platform/.test(s) && o.bicycle !== 'no' ? 14 : 0;
  return /^(primary|secondary|tertiary|minor|service|track|path|pier)$/.test(c) && o.foot !== 'no' ? (s === 'steps' ? 3 : 4.8) : 0;
}
let graph = null;
async function build(x0, y0, x1, y1, mode, avoid) {
  const key = [x0, y0, x1, y1, mode, avoid].join();
  if (graph && graph.key === key) return graph;
  const lines = [], names = new Map();
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
    const t = await tile(x, y);
    if (!t) continue;
    names.set(x + '/' + y, t.transportation_name || []);
    for (const f of t.transportation || []) {
      let v = speed(f.o, mode);
      if (!v) continue;
      let slow = 1;
      if (mode === 'car' && avoid.includes('motorway') && f.o.class === 'motorway') slow = 12;
      if (mode === 'car' && avoid.includes('toll') && f.o.toll) slow = 12;
      const lvl = f.o.brunnel === 'bridge' || f.o.brunnel === 'tunnel' ? f.o.brunnel + (f.o.layer || 0) : '';
      for (const l of f.lines) {
        const pts = [];
        for (let i = 0; i < l.length; i += 2) { const a = x * E + Math.round(l[i]), b = y * E + Math.round(l[i + 1]); if (!pts.length || pts[pts.length - 2] !== a || pts[pts.length - 1] !== b) pts.push(a, b); }
        if (pts.length > 3) lines.push({ pts, v, slow, lvl, ow: mode === 'foot' ? 0 : f.o.oneway || 0, ramp: !!f.o.ramp, cls: f.o.class, tile: x + '/' + y });
      }
    }
  }
  if (!lines.length) return null;
  const C = 512, nx = [], ny = [], ids = new Map(), grid = new Map(), S = []; // S: отрезки [x1, y1, x2, y2, линия, узел a, узел b]
  const node = (x, y) => { const k = x * 67108864 + y; let i = ids.get(k); if (i === undefined) { i = nx.length; nx.push(x); ny.push(y); ids.set(k, i); } return i; };
  const ck = (a, b) => a * 131072 + b;
  lines.forEach((l, n) => {
    const p = l.pts;
    for (let i = 2; i < p.length; i += 2) {
      const s = [p[i - 2], p[i - 1], p[i], p[i + 1], n, node(p[i - 2], p[i - 1]), node(p[i], p[i + 1])], id = S.push(s) - 1;
      for (let a = Math.floor((Math.min(s[0], s[2]) - 4) / C); a <= Math.floor((Math.max(s[0], s[2]) + 4) / C); a++) for (let b = Math.floor((Math.min(s[1], s[3]) - 4) / C); b <= Math.floor((Math.max(s[1], s[3]) + 4) / C); b++) { const k = ck(a, b), g = grid.get(k); if (g) g.push(id); else grid.set(k, [id]); }
    }
  });
  const cuts = new Map(), links = [], cut = (s, t, n) => { const c = cuts.get(s); if (c) c.push([t, n]); else cuts.set(s, [[t, n]]); };
  // Концы улиц: если до другой дороги меньше метра, они соединены
  lines.forEach((l, n) => {
    const p = l.pts;
    for (const i of [0, p.length - 2]) {
      const x = p[i], y = p[i + 1], me = node(x, y);
      for (const id of grid.get(ck(Math.floor(x / C), Math.floor(y / C))) || []) {
        const s = S[id];
        if (s[4] === n || s[5] === me || s[6] === me) continue;
        const dx = s[2] - s[0], dy = s[3] - s[1], t = Math.max(0, Math.min(1, ((x - s[0]) * dx + (y - s[1]) * dy) / (dx * dx + dy * dy))), d = Math.hypot(s[0] + t * dx - x, s[1] + t * dy - y);
        if (d > 3.5) continue;
        const len = Math.hypot(dx, dy);
        if (t * len < 4) links.push([me, s[5]]); else if ((1 - t) * len < 4) links.push([me, s[6]]); else if (lines[s[4]].lvl === l.lvl) cut(id, t, me);
      }
    }
  });
  // Две дороги на земле пересеклись: это перекрёсток, даже если общей точки в клетке нет
  for (const [k, g] of grid) for (let i = 0; i < g.length; i++) {
    const a = S[g[i]];
    if (lines[a[4]].lvl) continue;
    for (let j = i + 1; j < g.length; j++) {
      const b = S[g[j]];
      if (a[4] === b[4] || lines[b[4]].lvl || a[5] === b[5] || a[5] === b[6] || a[6] === b[5] || a[6] === b[6]) continue;
      const ax = a[2] - a[0], ay = a[3] - a[1], bx = b[2] - b[0], by = b[3] - b[1], z = ax * by - ay * bx;
      if (Math.abs(z) < .1 * Math.hypot(ax, ay) * Math.hypot(bx, by)) continue;
      const t = ((b[0] - a[0]) * by - (b[1] - a[1]) * bx) / z, u = ((b[0] - a[0]) * ay - (b[1] - a[1]) * ax) / z;
      if (t <= 0 || t >= 1 || u <= 0 || u >= 1) continue;
      const x = Math.round(a[0] + t * ax), y = Math.round(a[1] + t * ay);
      if (ck(Math.floor(x / C), Math.floor(y / C)) !== k) continue;
      const n = node(x, y); cut(g[i], t, n); cut(g[j], u, n);
    }
  }
  const from = [], to = [], len = [], cost = [], line = [], unit = metres((y0 + y1 + 1) / 2 * E), up = Array.from(nx, (v, i) => i);
  const root = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  const edge = (a, b, l) => {
    if (a === b) return;
    const d = Math.hypot(nx[a] - nx[b], ny[a] - ny[b]) * unit, o = l < 0 ? null : lines[l], c = o ? d / o.v * 3.6 * o.slow : 0;
    if (!o || o.ow !== -1) { from.push(a); to.push(b); len.push(d); cost.push(c); line.push(l); }
    if (!o || o.ow !== 1) { from.push(b); to.push(a); len.push(d); cost.push(c); line.push(l); }
    up[root(a)] = root(b);
  };
  S.forEach((s, i) => { let at = s[5]; for (const [, n] of (cuts.get(i) || []).sort((a, b) => a[0] - b[0])) { edge(at, n, s[4]); at = n; } edge(at, s[6], s[4]); });
  for (const [a, b] of links) edge(a, b, -1);
  const first = new Int32Array(nx.length + 1), order = new Int32Array(from.length);
  for (const a of from) first[a + 1]++;
  for (let i = 0; i < nx.length; i++) first[i + 1] += first[i];
  const fill = first.slice(); from.forEach((a, e) => { order[fill[a]++] = e; });
  const size = new Map(); for (let i = 0; i < nx.length; i++) { const k = root(i); size.set(k, (size.get(k) || 0) + 1); }
  return graph = { key, mode, lines, names, nx, ny, from, to, len, cost, line, first, order, unit, root, main: [...size].sort((a, b) => b[1] - a[1])[0][0] };
}
// Ближайшая дорога из общей сети, а не с закрытого двора
function snap(g, x, y, skip = new Set()) {
  let best = null, bd = 1500 / g.unit;
  for (let e = 0; e < g.from.length; e++) {
    const a = g.from[e], b = g.to[e];
    if (g.line[e] < 0 || skip.has(g.line[e]) || Math.min(g.nx[a], g.nx[b]) - bd > x || Math.max(g.nx[a], g.nx[b]) + bd < x || Math.min(g.ny[a], g.ny[b]) - bd > y || Math.max(g.ny[a], g.ny[b]) + bd < y || g.root(a) !== g.main) continue;
    const dx = g.nx[b] - g.nx[a], dy = g.ny[b] - g.ny[a], t = Math.max(0, Math.min(1, ((x - g.nx[a]) * dx + (y - g.ny[a]) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(g.nx[a] + t * dx - x, g.ny[a] + t * dy - y);
    if (d < bd - .01) { bd = d; best = { e, t, d }; }
  }
  if (!best) return null;
  const { e, t } = best, a = g.from[e], b = g.to[e], spot = { x: g.nx[a] + t * (g.nx[b] - g.nx[a]), y: g.ny[a] + t * (g.ny[b] - g.ny[a]), on: [[e, t]], line: g.line[e] };
  for (let i = g.first[b]; i < g.first[b + 1]; i++) { const r = g.order[i]; if (g.to[r] === a && g.line[r] === g.line[e]) spot.on.push([r, 1 - t]); }
  return spot;
}
function find(g, A, B, face) {
  const n = g.nx.length, dist = new Float64Array(n + 1).fill(Infinity), prev = new Int32Array(n + 1).fill(-1), done = new Uint8Array(n + 1), heap = [], fast = 105 / 3.6;
  const est = i => i === n ? 0 : Math.hypot(g.nx[i] - B.x, g.ny[i] - B.y) * g.unit / fast;
  const push = (i, f) => { let k = heap.push([f, i]) - 1; while (k) { const q = (k - 1) >> 1; if (heap[q][0] <= heap[k][0]) break; [heap[q], heap[k]] = [heap[k], heap[q]]; k = q; } };
  const pop = () => { const r = heap[0], z = heap.pop(); if (heap.length) { heap[0] = z; let k = 0; for (;;) { let c = 2 * k + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[k][0] <= heap[c][0]) break; [heap[k], heap[c]] = [heap[c], heap[k]]; k = c; } } return r[1]; };
  // Лишние повороты стоят времени, разворот стоит дорого
  const way = e => Math.atan2(g.nx[g.to[e]] - g.nx[g.from[e]], g.ny[g.from[e]] - g.ny[g.to[e]]) * 180 / Math.PI;
  const bend = (p, e) => { const was = p < -1 ? -p - 3 : p; if (was < 0 || g.line[was] < 0 || g.line[e] < 0) return 0; const a = Math.abs(swing(way(e) - way(was))); return a > 170 ? 60 : a > 45 ? 7 : 0; };
  const tail = new Map(); // дорога, где стоит цель: сколько осталось от её начала
  for (const [e, t] of B.on) { const o = tail.get(g.from[e]) || []; o.push([e, t]); tail.set(g.from[e], o); }
  let last = null;
  for (const [e, t] of A.on) {
    const b = g.to[e], turn = face == null ? 0 : (Math.abs(((Math.atan2(g.nx[b] - g.nx[g.from[e]], g.ny[g.from[e]] - g.ny[b]) * 180 / Math.PI - face + 540) % 360) - 180) > 90 ? 90 : 0), c = g.cost[e] * (1 - t) + turn;
    for (const [e2, t2] of B.on) if (e2 === e && t2 >= t) { const z = g.cost[e] * (t2 - t) + turn; if (z < dist[n]) { dist[n] = z; prev[n] = -2; last = e; push(n, z); } }
    if (c < dist[b]) { dist[b] = c; prev[b] = -2 - e - 1; push(b, c + est(b)); }
  }
  while (heap.length) {
    const u = pop();
    if (done[u]) continue;
    done[u] = 1;
    if (u === n) break;
    for (const [e, t] of tail.get(u) || []) { const c = dist[u] + g.cost[e] * t; if (c < dist[n]) { dist[n] = c; prev[n] = u; last = e; push(n, c); } }
    for (let i = g.first[u]; i < g.first[u + 1]; i++) { const e = g.order[i], v = g.to[e], c = dist[u] + g.cost[e] + bend(prev[u], e); if (c < dist[v]) { dist[v] = c; prev[v] = e; push(v, c + est(v)); } }
  }
  if (dist[n] === Infinity) return null;
  const path = [last]; // последний отрезок до цели
  if (prev[n] !== -2) for (let u = prev[n]; ;) { const e = prev[u]; if (e < -1) { path.push(-e - 3); break; } path.push(e); u = g.from[e]; }
  return path.reverse();
}
function naming(g, l) {
  const o = g.lines[l];
  if (o.name !== undefined) return o.name;
  const [tx, ty] = o.tile.split('/').map(Number), p = o.pts, m = Math.floor(p.length / 4) * 2, i = Math.max(2, m), x = (p[i] + p[i - 2]) / 2 - tx * E, y = (p[i + 1] + p[i - 1]) / 2 - ty * E;
  let best = '', bd = 9;
  for (const f of g.names.get(o.tile) || []) if (f.o.name) for (const q of f.lines) for (let k = 2; k < q.length; k += 2) {
    const dx = q[k] - q[k - 2], dy = q[k + 1] - q[k - 1], t = Math.max(0, Math.min(1, ((x - q[k - 2]) * dx + (y - q[k - 1]) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(q[k - 2] + t * dx - x, q[k - 1] + t * dy - y);
    if (d < bd) { bd = d; best = f.o.name; }
  }
  return o.name = best;
}
const swing = a => ((a + 540) % 360) - 180;
function tell(g, A, B, path) {
  const legs = path.filter((e, i) => g.line[e] >= 0 || !i), P = [[A.x, A.y]], E2 = []; // E2: отрезок пути с дорогой
  legs.forEach((e, i) => { const b = i === legs.length - 1 ? [B.x, B.y] : [g.nx[g.to[e]], g.ny[g.to[e]]], a = P[P.length - 1], d = Math.hypot(a[0] - b[0], a[1] - b[1]) * g.unit; if (d < .05) return; P.push(b); E2.push({ d, l: g.line[e], n: g.to[e], from: g.from[e] }); });
  if (!E2.length) return null;
  const sum = [0]; E2.forEach(e => sum.push(sum[sum.length - 1] + e.d));
  const near = (i, m) => { let k = i; const s = Math.sign(m); while (k + s >= 0 && k + s < P.length && Math.abs(sum[k] - sum[i]) < Math.abs(m)) k += s; return P[k]; };
  const head = (a, b) => Math.atan2(b[0] - a[0], a[1] - b[1]) * 180 / Math.PI;
  const time = e => { const o = g.lines[e.l]; return e.d / o.v * 3.6 * 1.05; };
  const steps = [], loc = p => toLL(p[0], p[1]), start = (i, type, modifier) => steps.push({ distance: 0, duration: 0, name: i < E2.length ? naming(g, E2[i].l) : '', mode: 'driving', maneuver: { type, modifier, location: loc(P[i]), bearing_after: Math.round((head(P[i], near(i, 12)) + 360) % 360) }, at: sum[i], ang: 0 });
  start(0, 'depart', '');
  const word = a => { const s = a > 0 ? 'right' : 'left', b = Math.abs(a); return b > 168 && g.mode !== 'foot' ? 'uturn' : b > 130 ? 'sharp ' + s : b > 50 ? s : b > 12 ? 'slight ' + s : 'straight'; };
  for (let i = 0; i < E2.length; i++) {
    if (i) {
      const a = swing(head(P[i], near(i, 14)) - head(near(i, -14), P[i])), o = g.lines[E2[i].l], was = g.lines[E2[i - 1].l], u = E2[i - 1].n, last = steps[steps.length - 1];
      let ways = new Set(); for (let k = g.first[u]; k < g.first[u + 1]; k++) { const e = g.order[k]; if (g.line[e] < 0) { const v = g.to[e]; for (let q = g.first[v]; q < g.first[v + 1]; q++) ways.add(g.to[g.order[q]]); } else ways.add(g.to[e]); }
      const fork = ways.size > 2, n1 = naming(g, E2[i].l), n0 = steps[steps.length - 1].name, off = o.ramp && !was.ramp && fork;
      if (fork && Math.abs(a) > 38 || off) {
        if (last.maneuver.type === 'turn' && sum[i] - last.at < 28 && last.ang * a > 0 && (g.mode !== 'foot' || Math.abs(last.ang + a) < 130)) { last.ang += a; last.maneuver.modifier = word(Math.max(-180, Math.min(180, last.ang))); last.name = n1 || last.name; }
        else { start(i, off && Math.abs(a) <= 38 ? 'off ramp' : 'turn', off && Math.abs(a) <= 38 ? 'slight ' + (a >= 0 ? 'right' : 'left') : word(a)); steps[steps.length - 1].ang = a; }
      } else if (n1 && n1 !== n0) { if (n0 && sum[i] - last.at > 60) start(i, 'new name', 'straight'); else if (!n0) last.name = n1; }
    }
    const s = steps[steps.length - 1]; s.distance += E2[i].d; s.duration += time(E2[i]);
  }
  steps.push({ distance: 0, duration: 0, name: steps[steps.length - 1].name, mode: 'driving', maneuver: { type: 'arrive', modifier: '', location: loc(P[P.length - 1]), bearing_after: 0 } });
  const by = {}; for (const s of steps) if (s.name) by[s.name] = (by[s.name] || 0) + s.distance;
  const distance = sum[sum.length - 1], duration = steps.reduce((a, s) => a + s.duration, 0);
  return { distance, duration, geometry: { type: 'LineString', coordinates: P.map(loc) }, legs: [{ distance, duration, summary: Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]).join(', '), steps }] };
}
async function route({ points, mode, face, avoid = [] }) {
  const xy = points.map(p => [toX(p[0]), toY(p[1])]), xs = xy.map(p => p[0]), ys = xy.map(p => p[1]), pad = 2500 / metres(ys[0]) + .2 * Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const box = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) + pad, Math.max(...ys) + pad].map(v => Math.floor(v / E));
  if ((box[2] - box[0] + 1) * (box[3] - box[1] + 1) > 1600) return null;
  for (const [x, y] of xy) if (!await tile(Math.floor(x / E), Math.floor(y / E))) return null;
  const g = await build(...box, mode, avoid);
  if (!g) return null;
  let all = null;
  for (let i = 1; i < xy.length; i++) {
    let A = snap(g, ...xy[i - 1]), B = snap(g, ...xy[i]), path = A && B && find(g, A, B, i === 1 ? face : null);
    // Ближайшая дорога может быть тупиком для выезда: пробуем соседние с обоих концов
    const noA = new Set(), noB = new Set();
    for (let k = 0; !path && A && B && k < 14; k++) {
      if (k % 2) { noA.add(A.line); A = snap(g, ...xy[i - 1], noA) || A; } else { noB.add(B.line); B = snap(g, ...xy[i], noB) || B; }
      path = find(g, A, B, null);
    }
    const r = path && tell(g, A, B, path);
    if (!r) return null;
    if (!all) all = r; else { all.distance += r.distance; all.duration += r.duration; all.geometry.coordinates.push(...r.geometry.coordinates.slice(1)); all.legs.push(...r.legs); }
  }
  return { code: 'Ok', offline: true, routes: [all] };
}
// После скачивания собираем список улиц и мест, чтобы искать без сети
async function index({ id, keys }) {
  const c = await caches.open(OFF), seen = new Set(), out = [];
  for (const k of keys) {
    if (!k.startsWith('14/')) continue;
    const hit = await c.match(HOST + k); if (!hit) continue;
    const [, x, y] = k.split('/').map(Number), t = read(await hit.arrayBuffer(), ['transportation_name', 'poi']);
    for (const [layer, kind] of [['transportation_name', ''], ['poi', 1]]) for (const f of t[layer] || []) {
      const n = f.o.name, l = f.lines[0]; if (!n || !l) continue;
      const m = Math.floor(l.length / 4) * 2, p = toLL(x * E + l[m], y * E + l[m + 1]), key = n + (kind ? p.map(v => v.toFixed(3)).join() : Math.floor(x / 3) + '_' + Math.floor(y / 3));
      if (seen.has(key)) continue;
      seen.add(key); out.push([n, +p[0].toFixed(5), +p[1].toFixed(5), kind ? f.o.subclass || f.o.class || 'x' : '']);
    }
  }
  await c.put(HOST + 'names/' + id, new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } }));
  tiles.clear(); graph = null;
  return out.length;
}
self.onmessage = async e => { let r = null; try { r = await { route, index }[e.data.do](e.data); } catch (err) { r = null; } self.postMessage({ n: e.data.n, r }); };
