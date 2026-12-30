!function(e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define([],e):("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).earcut=e()}(function(){return function r(x,i,u){function f(n,e){if(!i[n]){if(!x[n]){var t="function"==typeof require&&require;if(!e&&t)return t(n,!0);if(o)return o(n,!0);throw(e=new Error("Cannot find module '"+n+"'")).code="MODULE_NOT_FOUND",e}t=i[n]={exports:{}},x[n][0].call(t.exports,function(e){return f(x[n][1][e]||e)},t,t.exports,r,x,i,u)}return i[n].exports}for(var o="function"==typeof require&&require,e=0;e<u.length;e++)f(u[e]);return f}({1:[function(e,n,t){"use strict";function r(e,n,t){t=t||2;var r,x,i,u,f,o=n&&n.length,v=o?n[0]*t:e.length,p=s(e,0,v,t,!0),y=[];if(p&&p.next!==p.prev){if(o&&(p=function(e,n,t,r){var x,i,u,f,o=[];for(x=0,i=n.length;x<i;x++)f=n[x]*r,u=x<i-1?n[x+1]*r:e.length,(f=s(e,f,u,r,!1))===f.next&&(f.steiner=!0),o.push(function(e){var n=e,t=e;for(;(n.x<t.x||n.x===t.x&&n.y<t.y)&&(t=n),n=n.next,n!==e;);return t}(f));for(o.sort(c),x=0;x<o.length;x++)t=function(e,n){var t=function(e,n){var t,r=n,x=e.x,i=e.y,u=-1/0;do{if(i<=r.y&&i>=r.next.y&&r.next.y!==r.y){var f=r.x+(i-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(f<=x&&u<f&&(u=f,t=r.x<r.next.x?r:r.next,f===x))return t}}while(r=r.next,r!==n);if(!t)return null;var o,v=t,p=t.x,y=t.y,a=1/0;r=t;for(;x>=r.x&&r.x>=p&&x!==r.x&&D(i<y?x:u,i,p,y,i<y?u:x,i,r.x,r.y)&&(o=Math.abs(i-r.y)/(x-r.x),_(r,e)&&(o<a||o===a&&(r.x>t.x||r.x===t.x&&function(e,n){return E(e.prev,e,n.prev)<0&&E(n.next,e,e.next)<0}(t,r)))&&(t=r,a=o)),r=r.next,r!==v;);return t}(e,n);if(!t)return n;n=j(t,e);return q(n,n.next),q(t,t.next)}(o[x],t);return t}(e,n,p,t)),e.length>80*t){for(var a=r=e[0],l=x=e[1],h=t;h<v;h+=t)(i=e[h])<a&&(a=i),(u=e[h+1])<l&&(l=u),r<i&&(r=i),x<u&&(x=u);f=0!==(f=Math.max(r-a,x-l))?32767/f:0}O(p,y,t,a,l,f,0)}return y}function s(e,n,t,r,x){var i,u;if(x===0<d(e,n,t,r))for(i=n;i<t;i+=r)u=f(i,e[i],e[i+1],u);else for(i=t-r;n<=i;i-=r)u=f(i,e[i],e[i+1],u);return u&&N(u,u.next)&&(C(u),u=u.next),u}function q(e,n){if(!e)return e;n=n||e;var t,r=e;do{if(t=!1,r.steiner||!N(r,r.next)&&0!==E(r.prev,r,r.next))r=r.next;else{if(C(r),(r=n=r.prev)===r.next)break;t=!0}}while(t||r!==n);return n}function O(e,n,t,r,x,i,u){if(e){if(!u&&i){for(var f=e,o=r,v=x,p=i,y=f;0===y.z&&(y.z=k(y.x,y.y,o,v,p)),y.prevZ=y.prev,y.nextZ=y.next,(y=y.next)!==f;);y.prevZ.nextZ=null,y.prevZ=null;var a,l,h,s,c,d,Z,g,w=y,M=1;do{for(l=w,c=w=null,d=0;l;){for(d++,h=l,a=Z=0;a<M&&(Z++,h=h.nextZ);a++);for(g=M;0<Z||0<g&&h;)0!==Z&&(0===g||!h||l.z<=h.z)?(l=(s=l).nextZ,Z--):(h=(s=h).nextZ,g--),c?c.nextZ=s:w=s,s.prevZ=c,c=s;l=h}}while(c.nextZ=null,M*=2,1<d)}for(var b,m,z=e;e.prev!==e.next;)if(b=e.prev,m=e.next,i?function(e,n,t,r){var x=e.prev,i=e,u=e.next;if(0<=E(x,i,u))return;var f=x.x,o=i.x,v=u.x,p=x.y,y=i.y,a=u.y,l=f<o?f<v?f:v:o<v?o:v,h=p<y?p<a?p:a:y<a?y:a,s=o<f?v<f?f:v:v<o?o:v,c=y<p?a<p?p:a:a<y?y:a,d=k(l,h,n,t,r),Z=k(s,c,n,t,r),g=e.prevZ,w=e.nextZ;for(;g&&g.z>=d&&w&&w.z<=Z;){if(g.x>=l&&g.x<=s&&g.y>=h&&g.y<=c&&g!==x&&g!==u&&D(f,p,o,y,v,a,g.x,g.y)&&0<=E(g.prev,g,g.next))return;if(g=g.prevZ,w.x>=l&&w.x<=s&&w.y>=h&&w.y<=c&&w!==x&&w!==u&&D(f,p,o,y,v,a,w.x,w.y)&&0<=E(w.prev,w,w.next))return;w=w.nextZ}for(;g&&g.z>=d;){if(g.x>=l&&g.x<=s&&g.y>=h&&g.y<=c&&g!==x&&g!==u&&D(f,p,o,y,v,a,g.x,g.y)&&0<=E(g.prev,g,g.next))return;g=g.prevZ}for(;w&&w.z<=Z;){if(w.x>=l&&w.x<=s&&w.y>=h&&w.y<=c&&w!==x&&w!==u&&D(f,p,o,y,v,a,w.x,w.y)&&0<=E(w.prev,w,w.next))return;w=w.nextZ}return 1}(e,r,x,i):function(e){var n=e.prev,t=e,e=e.next;if(0<=E(n,t,e))return;var r=n.x,x=t.x,i=e.x,u=n.y,f=t.y,o=e.y,v=r<x?r<i?r:i:x<i?x:i,p=u<f?u<o?u:o:f<o?f:o,y=x<r?i<r?r:i:i<x?x:i,a=f<u?o<u?u:o:o<f?f:o,l=e.next;for(;l!==n;){if(l.x>=v&&l.x<=y&&l.y>=p&&l.y<=a&&D(r,u,x,f,i,o,l.x,l.y)&&0<=E(l.prev,l,l.next))return;l=l.next}return 1}(e))n.push(b.i/t|0),n.push(e.i/t|0),n.push(m.i/t|0),C(e),e=m.next,z=m.next;else if((e=m)===z){u?1===u?O(e=function(e,n,t){var r=e;do{var x=r.prev,i=r.next.next}while(!N(x,i)&&U(x,r,r.next,i)&&_(x,i)&&_(i,x)&&(n.push(x.i/t|0),n.push(r.i/t|0),n.push(i.i/t|0),C(r),C(r.next),r=e=i),r=r.next,r!==e);return q(r)}(q(e),n,t),n,t,r,x,i,2):2===u&&function(e,n,t,r,x,i){var u=e;do{for(var f,o=u.next.next;o!==u.prev;){if(u.i!==o.i&&function(e,n){return e.next.i!==n.i&&e.prev.i!==n.i&&!function(e,n){var t=e;do{if(t.i!==e.i&&t.next.i!==e.i&&t.i!==n.i&&t.next.i!==n.i&&U(t,t.next,e,n))return 1}while(t=t.next,t!==e);return}(e,n)&&(_(e,n)&&_(n,e)&&function(e,n){var t=e,r=!1,x=(e.x+n.x)/2,i=(e.y+n.y)/2;for(;t.y>i!=t.next.y>i&&t.next.y!==t.y&&x<(t.next.x-t.x)*(i-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next,t!==e;);return r}(e,n)&&(E(e.prev,e,n.prev)||E(e,n.prev,n))||N(e,n)&&0<E(e.prev,e,e.next)&&0<E(n.prev,n,n.next))}(u,o))return f=j(u,o),u=q(u,u.next),f=q(f,f.next),O(u,n,t,r,x,i,0),O(f,n,t,r,x,i,0);o=o.next}}while(u=u.next,u!==e)}(e,n,t,r,x,i):O(q(e),n,t,r,x,i,1);break}}}function c(e,n){return e.x-n.x}function k(e,n,t,r,x){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-t)*x|0)|e<<8))|e<<4))|e<<2))|e<<1))|(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-r)*x|0)|n<<8))|n<<4))|n<<2))|n<<1))<<1}function D(e,n,t,r,x,i,u,f){return(e-u)*(i-f)<=(x-u)*(n-f)&&(t-u)*(n-f)<=(e-u)*(r-f)&&(x-u)*(r-f)<=(t-u)*(i-f)}function E(e,n,t){return(n.y-e.y)*(t.x-n.x)-(n.x-e.x)*(t.y-n.y)}function N(e,n){return e.x===n.x&&e.y===n.y}function U(e,n,t,r){var x=v(E(e,n,t)),i=v(E(e,n,r)),u=v(E(t,r,e)),f=v(E(t,r,n));return x!==i&&u!==f||(0===x&&o(e,t,n)||(0===i&&o(e,r,n)||(0===u&&o(t,e,r)||!(0!==f||!o(t,n,r)))))}function o(e,n,t){return n.x<=Math.max(e.x,t.x)&&n.x>=Math.min(e.x,t.x)&&n.y<=Math.max(e.y,t.y)&&n.y>=Math.min(e.y,t.y)}function v(e){return 0<e?1:e<0?-1:0}function _(e,n){return E(e.prev,e,e.next)<0?0<=E(e,n,e.next)&&0<=E(e,e.prev,n):E(e,n,e.prev)<0||E(e,e.next,n)<0}function j(e,n){var t=new u(e.i,e.x,e.y),r=new u(n.i,n.x,n.y),x=e.next,i=n.prev;return(e.next=n).prev=e,(t.next=x).prev=t,(r.next=t).prev=r,(i.next=r).prev=i,r}function f(e,n,t,r){e=new u(e,n,t);return r?(e.next=r.next,(e.prev=r).next.prev=e,r.next=e):(e.prev=e).next=e,e}function C(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function u(e,n,t){this.i=e,this.x=n,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d(e,n,t,r){for(var x=0,i=n,u=t-r;i<t;i+=r)x+=(e[u]-e[i])*(e[i+1]+e[u+1]),u=i;return x}n.exports=r,(n.exports.default=r).deviation=function(e,n,t,r){var x=n&&n.length,i=x?n[0]*t:e.length,u=Math.abs(d(e,0,i,t));if(x)for(var f=0,o=n.length;f<o;f++){var v=n[f]*t,p=f<o-1?n[f+1]*t:e.length;u-=Math.abs(d(e,v,p,t))}for(var y=0,f=0;f<r.length;f+=3){var a=r[f]*t,l=r[f+1]*t,h=r[f+2]*t;y+=Math.abs((e[a]-e[h])*(e[1+l]-e[1+a])-(e[a]-e[l])*(e[1+h]-e[1+a]))}return 0===u&&0===y?0:Math.abs((y-u)/u)},r.flatten=function(e){for(var n=e[0][0].length,t={vertices:[],holes:[],dimensions:n},r=0,x=0;x<e.length;x++){for(var i=0;i<e[x].length;i++)for(var u=0;u<n;u++)t.vertices.push(e[x][i][u]);0<x&&(r+=e[x-1].length,t.holes.push(r))}return t}},{}]},{},[1])(1)});

// Здания с фасадами: формы, высоты и цвета берём из карты, окна и этажи рисует шейдер
const TOWER_MIN = 15; // ниже этой высоты дома остаются простыми
function createTowers(source) {
  const C = 40075016.686;
  const RECT = (z, x, y) => { const n = 2 ** z; return [x / n, y / n, (x + 1) / n, (y + 1) / n]; };
  const mx = lng => (lng + 180) / 360, my = lat => .5 - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) / (2 * Math.PI);
  const chunks = new Map();
  let map, gl, prog, loc, alpha = 1, night = 0, hue = [1, 1, 1, 0], sunny = [-.55, .5, .67, 0];

  const VS = `#version 300 es
  uniform mat4 u_m; uniform float u_grow;
  in vec3 a_pos; in vec3 a_nrm; in vec2 a_uv; in vec4 a_col; in vec2 a_info;
  out vec3 v_n; out vec2 v_uv; out vec4 v_col; out float v_z; flat out vec2 v_info;
  void main() { v_n = a_nrm; v_uv = a_uv; v_col = a_col; v_z = a_pos.z; v_info = a_info; gl_Position = u_m * vec4(a_pos.xy, a_pos.z * u_grow, 1.); }`;
  const FS = `#version 300 es
  precision highp float;
  uniform float u_alpha; uniform float u_night; uniform vec4 u_look; uniform vec4 u_sun;
  in vec3 v_n; in vec2 v_uv; in vec4 v_col; in float v_z; flat in vec2 v_info;
  out vec4 o;
  float rnd(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13); }
  float box(float x, float a, float b, float w) { return smoothstep(a - w, a + w, x) * (1. - smoothstep(b - w, b + w, x)); }
  void main() {
    vec3 n = normalize(v_n), c = v_col.rgb; float style = floor(v_col.a * 255. + .5), seed = v_info.x, top = v_info.y, glow = 0.;
    float sun = max(dot(n, normalize(u_sun.xyz)), 0.);
    vec3 sky = mix(vec3(.62, .75, .88), vec3(.86, .93, .99), clamp(v_z / 160., 0., 1.));
    if (n.z > .5) { c = mix(c, vec3(.88, .87, .85), .55) * (.8 + .3 * sun); }
    else {
      vec2 cell = v_uv, f = fract(cell), id = floor(cell), w = fwidth(cell);
      float near = 1. - smoothstep(.35, .95, max(w.x, w.y)); w = clamp(w, .01, .5);
      float r = rnd(id + seed * 91.7);
      if (style == 1.) { // стекло
        float band = .16 + .22 * fract(seed * 7.3), refl = .16 + .34 * clamp(v_z / max(top, 1.), 0., 1.) + .12 * (n.x * .6 - n.y * .4);
        vec3 glass = mix(c * .82, sky, refl);
        glass *= .9 + .22 * r;
        glass = mix(glass, vec3(1., .9, .68), step(.965, r) * .55);
        float line = 1. - box(f.x, .06, .94, w.x), slab = 1. - box(f.y, band, .97, w.y);
        glow = mix(.09, step(.7, r) * (1. - max(line, slab)) * (.55 + .45 * fract(r * 37.)), near);
        vec3 near3 = mix(glass, fract(seed * 3.1) > .5 ? c * .55 : mix(c, vec3(.9), .5), max(line * .65, slab * .75));
        c = mix(mix(c * .82, sky, refl) * .97, near3, near);
      } else if (style == 0.) { // камень, кирпич, штукатурка
        float half_ = .2 + .13 * fract(seed * 5.7);
        float win = box(f.x, .5 - half_, .5 + half_, w.x) * box(f.y, .26, .8, w.y);
        vec3 pane = mix(vec3(.3, .38, .47), sky, .12 + .45 * r * r);
        pane = mix(pane, vec3(1., .86, .6), step(.95, r) * .6);
        glow = mix(.07, step(.66, r) * win * (.55 + .45 * fract(r * 41.)), near);
        float sill = box(f.y, .2, .26, w.y) * box(f.x, .5 - half_ - .05, .5 + half_ + .05, w.x);
        float cornice = box(f.y, -.1, .05, w.y);
        vec3 wall = c * (1. - .1 * cornice) * (1. + .12 * sill);
        c = mix(mix(c, pane, half_ * 1.0), mix(wall, pane, win), near);
      }
      c *= .84 + .34 * sun + .05 * n.x;
      c *= mix(.8, 1., smoothstep(0., 14., v_z));
    }
    c = mix(c, vec3(dot(c, vec3(.3, .59, .11))), u_look.a) * u_look.rgb;
    c *= mix(vec3(1.), mix(vec3(.86, .84, .96), vec3(1.2, .98, .76), sun), u_sun.w);
    c = mix(c, c * vec3(.2, .25, .34) + vec3(1., .77, .43) * glow * .8, u_night);
    o = vec4(clamp(c, 0., 1.), 1.) * u_alpha;
  }`;

  const hash = s => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
  const GLASS = ['#5f87a8', '#6f9aa8', '#4d6b86', '#8aa5b8', '#56707a', '#7f8fa3', '#3f5870'];
  const STONE = ['#d9cbb4', '#cfc3b3', '#c9b79c', '#dcd6cb', '#b98f78', '#c4b8a8', '#bfc0bc', '#d8c3a5', '#a9a39a'];
  const rgb = hex => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return null; const v = parseInt(m[1], 16); return [v >> 16, v >> 8 & 255, v & 255]; };
  function look(colour, seed, top) {
    let c = rgb(colour), glass;
    if (c) {
      glass = c[2] >= c[0] - 4 && (top > 45 || c[2] > c[0] + 18);
      const g = (c[0] + c[1] + c[2]) / 3;
      const k = Math.max(...c) - Math.min(...c) > 110 ? .5 : .15; // слишком яркие цвета приглушаем
      c = c.map(v => { v = v * (1 - k) + g * k; return Math.round(52 + v * .78); });
    } else {
      glass = top > 62 && seed > .12;
      const list = glass ? GLASS : STONE;
      c = rgb(list[Math.floor(seed * 997) % list.length]);
    }
    return { c, style: glass ? 1 : 0 };
  }

  // Обрезаем по границе плитки, чтобы соседние куски не накладывались
  function clip(ring, r) {
    let pts = ring;
    for (const [ax, lim, sign] of [[0, r[0], 1], [0, r[2], -1], [1, r[1], 1], [1, r[3], -1]]) {
      const out = [], inside = p => (p[ax] - lim) * sign >= 0;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length], ia = inside(a), ib = inside(b);
        if (ia) out.push(a);
        if (ia !== ib) { const t = (lim - a[ax]) / (b[ax] - a[ax]); const q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; q[ax] = lim; out.push(q); }
      }
      pts = out;
      if (pts.length < 3) return null;
    }
    return pts;
  }
  const area = p => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += (p[j][0] - p[i][0]) * (p[j][1] + p[i][1]); return s / 2; };
  const within = (p, ring) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) if ((ring[i][1] > p[1]) !== (ring[j][1] > p[1]) && p[0] < (ring[j][0] - ring[i][0]) * (p[1] - ring[i][1]) / (ring[j][1] - ring[i][1]) + ring[i][0]) c = !c; return c; };

  function build(key, feats) {
    const [z, x, y] = key.split('/').map(Number), R = RECT(z, x, y), ox = R[0], oy = R[1];
    const mpu = C / Math.cosh(Math.PI * (1 - 2 * (oy + R[3]) / 2)); // метров в единице проекции
    const rect = [0, 0, (R[2] - ox) * mpu, (R[3] - oy) * mpu];
    const local = c => [(mx(c[0]) - ox) * mpu, (my(c[1]) - oy) * mpu];
    const polys = f => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : []).map(p => p.map(r => r.slice(0, -1).map(local)));
    const outlines = [];
    for (const f of feats) if (f.properties.hide_3d) for (const p of polys(f)) {
      const xs = p[0].map(q => q[0]), ys = p[0].map(q => q[1]);
      outlines.push({ ring: p[0], box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], colour: f.properties.colour, top: f.properties.render_height || 0 });
    }
    const V = [], I = []; let count = 0;
    const vert = (px, py, pz, nx, ny, nz, u, v, c, style, seed, top) => { V.push(px, py, pz, nx, ny, nz, u, v, c[0], c[1], c[2], style, seed, top); return count++; };
    for (const f of feats) {
      const h = f.properties.render_height || 0, b = f.properties.render_min_height || 0;
      if (f.properties.hide_3d || h < TOWER_MIN || h <= b) continue;
      for (const full of polys(f)) {
        if (full[0].length < 3) continue;
        const mid = full[0].reduce((s, q) => [s[0] + q[0] / full[0].length, s[1] + q[1] / full[0].length], [0, 0]);
        const o = outlines.find(o => mid[0] >= o.box[0] && mid[0] <= o.box[2] && mid[1] >= o.box[1] && mid[1] <= o.box[3] && within(mid, o.ring));
        const seed = hash(o ? o.ring[0].map(Math.round) : full[0][0].map(Math.round)), top = Math.max(h, o ? o.top : 0);
        const L = look(f.properties.colour || (o && o.colour), seed, top);
        const size = Math.sqrt(Math.abs(area(full[0])));
        const style = size < 5 || h - b < 2.5 ? 2 : L.style; // шпили и карнизы без окон
        const cw = style === 1 ? 1.7 + hash(seed) * 1.6 : 2.7 + hash(seed) * 1.1, fh = style === 1 ? 3.9 : 3.3;
        const rings = full.map(r => clip(r, rect)).filter(Boolean);
        if (!rings.length || !clip(full[0], rect)) continue;
        rings.forEach((ring, k) => {
          if ((area(ring) > 0) === (k > 0)) ring.reverse();
          let run = 0;
          for (let i = 0; i < ring.length; i++) {
            const p = ring[i], q = ring[(i + 1) % ring.length], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy);
            if (len < .05) continue;
            const edge = a => (p[a] === rect[a] && q[a] === rect[a]) || (p[a] === rect[a + 2] && q[a] === rect[a + 2]);
            if (edge(0) || edge(1)) continue;
            const nx = dy / len, ny = -dx / len;
            let u0, u1;
            if (len >= cw * 2) { u0 = Math.ceil(run); u1 = u0 + Math.round(len / cw); } else { u0 = run; u1 = run + len / cw; }
            run = u1;
            const a = vert(p[0], p[1], b, nx, ny, 0, u0, b / fh, L.c, style, seed, top), e = vert(q[0], q[1], b, nx, ny, 0, u1, b / fh, L.c, style, seed, top);
            const c = vert(q[0], q[1], h, nx, ny, 0, u1, h / fh, L.c, style, seed, top), d = vert(p[0], p[1], h, nx, ny, 0, u0, h / fh, L.c, style, seed, top);
            I.push(a, c, e, a, d, c);
          }
        });
        const flat = [], holes = []; rings.forEach((r, k) => { if (k) holes.push(flat.length / 2); r.forEach(q => flat.push(q[0], q[1])); });
        const base = count;
        for (let i = 0; i < flat.length; i += 2) vert(flat[i], flat[i + 1], h, 0, 0, 1, 0, 0, L.c, style, seed, top);
        const tri = earcut(flat, holes);
        for (let i = 0; i < tri.length; i += 3) {
          const [A, B, D] = [tri[i], tri[i + 1], tri[i + 2]];
          const s = (flat[B * 2] - flat[A * 2]) * (flat[D * 2 + 1] - flat[A * 2 + 1]) - (flat[B * 2 + 1] - flat[A * 2 + 1]) * (flat[D * 2] - flat[A * 2]);
          if (s < 0) I.push(base + A, base + B, base + D); else I.push(base + A, base + D, base + B);
        }
      }
    }
    if (!I.length) return { n: 0, used: 0 };
    // упаковка: 11 чисел float и 4 байта цвета
    const N = count, buf = new ArrayBuffer(N * 48), F = new Float32Array(buf), B = new Uint8Array(buf);
    for (let i = 0; i < N; i++) {
      const s = i * 14, d = i * 12;
      for (let k = 0; k < 8; k++) F[d + k] = V[s + k];
      for (let k = 0; k < 4; k++) B[d * 4 + 32 + k] = V[s + 8 + k];
      F[d + 9] = V[s + 12]; F[d + 10] = V[s + 13];
    }
    const vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(I), gl.STATIC_DRAW);
    const at = (name, n, type, norm, off) => { const l = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, type, norm, 48, off); };
    at('a_pos', 3, gl.FLOAT, false, 0); at('a_nrm', 3, gl.FLOAT, false, 12); at('a_uv', 2, gl.FLOAT, false, 24); at('a_col', 4, gl.UNSIGNED_BYTE, true, 32); at('a_info', 2, gl.FLOAT, false, 36);
    gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, null);
    return { n: I.length, vao, vb, ib, ox, oy, s: 1 / mpu };
  }
  function drop(c) { if (c.vao) { gl.deleteVertexArray(c.vao); gl.deleteBuffer(c.vb); gl.deleteBuffer(c.ib); } }

  // Какие плитки видны на экране: ближние первыми
  const LIMIT = Math.min(window.innerWidth, window.innerHeight) < 600 ? 20 : 40;
  function visible() {
    const N = 2 ** 14, box = map.getContainer(), W = box.clientWidth, H = box.clientHeight, keys = new Map();
    const mid = map.getCenter(), cx = mx(mid.lng) * N, cy = my(mid.lat) * N;
    for (let a = 0; a <= 6; a++) for (let b = 0; b <= 8; b++) {
      const p = map.unproject([W * a / 6, H * b / 8]), x = Math.floor(mx(p.lng) * N), y = Math.floor(my(p.lat) * N);
      const d = Math.hypot(x + .5 - cx, y + .5 - cy);
      if (d < 6) keys.set('14/' + x + '/' + y, d);
    }
    return keys;
  }
  let queue = [], busy = false;
  function collect() {
    if (!gl || busy || map.getZoom() < 13.9) return;
    const need = visible(), now = Date.now();
    let missing = false;
    for (const k of need.keys()) { const c = chunks.get(k); if (c) c.used = now; else missing = true; }
    if (!missing) return; // всё уже построено, карту лишний раз не трогаем
    const groups = new Map(), coarse = new Set();
    for (const f of map.querySourceFeatures(source, { sourceLayer: 'building' })) {
      const t = f.tile || { x: f._x, y: f._y, z: f._z };
      if (t.z !== 14) { coarse.add(t.z + '/' + t.x + '/' + t.y); continue; }
      const key = '14/' + t.x + '/' + t.y;
      if (chunks.has(key)) continue;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(f);
    }
    if (map.isSourceLoaded(source)) for (const k of need.keys()) {
      if (chunks.has(k) || groups.has(k)) continue;
      const [, x, y] = k.split('/').map(Number);
      if (![13, 12, 11].some(z => coarse.has(z + '/' + (x >> 14 - z) + '/' + (y >> 14 - z)))) chunks.set(k, { n: 0, used: now });
    }
    queue = [...groups].sort((a, b) => (need.get(a[0]) ?? 99) - (need.get(b[0]) ?? 99));
    if (queue.length) { busy = true; step(); }
  }
  // Строим по одной плитке между кадрами
  function step() {
    if (!gl) return;
    const next = queue.shift();
    if (!next) { busy = false; later(); return; }
    const c = build(next[0], next[1]); c.used = Date.now(); chunks.set(next[0], c);
    while (chunks.size > LIMIT + 30) { const old = [...chunks].sort((a, b) => a[1].used - b[1].used)[0]; drop(old[1]); chunks.delete(old[0]); }
    map.triggerRepaint();
    setTimeout(() => requestAnimationFrame(step), 16);
  }
  let timer = 0;
  const later = () => { if (!timer) timer = setTimeout(() => { timer = 0; collect(); }, 250); }; // работает и пока карта едет

  return {
    id: 'towers', type: 'custom', renderingMode: '3d', chunks,
    setAlpha(a) { alpha = a; if (map) map.triggerRepaint(); },
    setLook(on, tint) { night = on ? 1 : 0; hue = tint || [1, 1, 1, 0]; if (map) map.triggerRepaint(); },
    setSun(d, warm) { sunny = [...d, warm]; if (map) map.triggerRepaint(); },
    onAdd(m, g) {
      map = m; gl = g; prog = gl.createProgram();
      for (const [type, text] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
        const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error('towers', gl.getShaderInfoLog(s));
        gl.attachShader(prog, s);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) console.error('towers', gl.getProgramInfoLog(prog));
      loc = { m: gl.getUniformLocation(prog, 'u_m'), grow: gl.getUniformLocation(prog, 'u_grow'), alpha: gl.getUniformLocation(prog, 'u_alpha'), night: gl.getUniformLocation(prog, 'u_night'), look: gl.getUniformLocation(prog, 'u_look'), sun: gl.getUniformLocation(prog, 'u_sun') };
      map.on('sourcedata', later); map.on('moveend', later); map.on('idle', later); later();
    },
    onRemove() { map.off('sourcedata', later); map.off('moveend', later); map.off('idle', later); chunks.forEach(drop); chunks.clear(); gl.deleteProgram(prog); gl = null; },
    render(g, args) {
      const grow = Math.min(1, Math.max(0, map.getZoom() - 14));
      if (!grow || !chunks.size) return;
      const M = args.defaultProjectionData.mainMatrix;
      gl.useProgram(prog); gl.uniform1f(loc.grow, grow); gl.uniform1f(loc.alpha, alpha); gl.uniform1f(loc.night, night); gl.uniform4fv(loc.look, hue); gl.uniform4fv(loc.sun, sunny);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.STENCIL_TEST);
      gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW);
      for (const c of chunks.values()) {
        if (!c.n) continue;
        const m = new Float32Array(16);
        for (let r = 0; r < 4; r++) {
          m[r] = M[r] * c.s; m[4 + r] = M[4 + r] * c.s; m[8 + r] = M[8 + r] * c.s;
          m[12 + r] = M[r] * c.ox + M[4 + r] * c.oy + M[12 + r];
        }
        gl.uniformMatrix4fv(loc.m, false, m);
        gl.bindVertexArray(c.vao); gl.drawElements(gl.TRIANGLES, c.n, gl.UNSIGNED_INT, 0);
      }
      gl.bindVertexArray(null); gl.disable(gl.CULL_FACE);
    }
  };
}
