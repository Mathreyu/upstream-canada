/** Parts that every reach is built from: numbers, pixel pictures, people, solid shapes, boats. No image files. */
import { THREE, MAT, LITE } from './view.js';
/** Phones get a share k of small repeated things. */
export const few = (n, k = 0.4) => (LITE ? Math.round(n * k) : n);
export const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const mix = (a, b, t) => a + (b - a) * t;
export function rng(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const hash = (x, y) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
/** The four corners of recently used squares. Land asks for the same squares again and again, and hash() is slow on phones. */
const SLOTS = 4096,
  slotI = new Float64Array(SLOTS).fill(NaN),
  slotJ = new Float64Array(SLOTS),
  corner = new Float64Array(SLOTS * 4);
export const noise = (x, y) => {
  const i = Math.floor(x),
    j = Math.floor(y),
    u = smooth(0, 1, x - i),
    v = smooth(0, 1, y - j),
    q = (Math.imul(i, 73856093) ^ Math.imul(j, 19349663)) & (SLOTS - 1),
    k = q * 4;
  if (slotI[q] !== i || slotJ[q] !== j) {
    slotI[q] = i;
    slotJ[q] = j;
    corner[k] = hash(i, j);
    corner[k + 1] = hash(i + 1, j);
    corner[k + 2] = hash(i, j + 1);
    corner[k + 3] = hash(i + 1, j + 1);
  }
  return mix(mix(corner[k], corner[k + 1], u), mix(corner[k + 2], corner[k + 3], u), v);
};
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const wrap = (a, n) => ((a % n) + n) % n;

/* ---------- pixel pictures ---------- */
export function paint(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); // people read their own outline back, which is slow from the graphics chip
  draw((x, y, a, b, col) => {
    g.fillStyle = col;
    g.fillRect(x, y, a, b);
  }, g);
  return c;
}
const LEAF = [
  '......#......',
  '.....###.....',
  '.#...###...#.',
  '.##.#####.##.',
  '###.#####.###',
  '.###########.',
  '..#########..',
  '...#######...',
  '..#########..',
  '....#####....',
  '......#......',
  '......#......',
];
const stamp = (p, rows, x, y, col) =>
  rows.forEach((r, j) =>
    [...r].forEach((ch, i) => {
      if (ch === '#') p(x + i, y + j, 1, 1, col);
    }),
  );
/** A letter on a gold tile, for an answer that floats on the water. */
const LETTER = { a: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'], b: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'], c: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'] };
const letter = (k) => () => paint(16, 16, (p) => { p(0, 0, 16, 16, '#ffc23d'); LETTER[k].forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '#') p(3 + i * 2, 1 + j * 2, 2, 2, '#14213d'); })); });
export const ICON = {
  'answer-a': letter('a'), 'answer-b': letter('b'), 'answer-c': letter('c'),
  waves: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#f7e3bd');
      for (const y of [4, 8, 12]) for (let x = 1; x < 15; x++) p(x, y + ((x >> 1) % 2 ? 0 : 1), 1, 2, '#1c7c93');
    }),
  island: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#f7e3bd');
      p(1, 11, 14, 3, '#1c7c93');
      p(3, 9, 10, 3, '#b98544');
      p(5, 7, 6, 2, '#3f8a4b');
      p(7, 3, 2, 5, '#2b6440');
      p(6, 4, 4, 2, '#2b6440');
    }),
  fire: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#f7e3bd');
      p(3, 12, 10, 2, '#5a3524');
      p(5, 6, 6, 6, '#e5502d');
      p(6, 3, 3, 4, '#e5502d');
      p(7, 8, 3, 4, '#ffc23d');
    }),
  house: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#f7e3bd');
      p(2, 7, 12, 6, '#a4693a');
      p(3, 5, 10, 2, '#7a4a29');
      p(5, 4, 6, 1, '#7a4a29');
      p(7, 9, 3, 4, '#33201c');
    }),
  snow: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#2b5c86');
      p(7, 2, 2, 12, '#fff');
      p(2, 7, 12, 2, '#fff');
      for (const [x, y] of [
        [4, 4],
        [11, 4],
        [4, 11],
        [11, 11],
      ])
        p(x, y, 1, 1, '#fff');
    }),
  canoe: () =>
    paint(20, 20, (p) => {
      p(0, 0, 20, 20, '#8fd0ea'); p(0, 13, 20, 7, '#1c7c93'); p(2, 10, 16, 3, '#d02a24'); p(1, 8, 2, 3, '#d02a24'); p(17, 8, 2, 3, '#d02a24'); p(4, 13, 12, 1, '#7d1512'); p(9, 5, 3, 5, '#2f6fa8'); p(9, 2, 3, 3, '#8a5a3c'); p(13, 4, 1, 10, '#c4884a'); p(3, 16, 5, 1, '#5fb3c6'); p(11, 17, 6, 1, '#5fb3c6');
    }),
  town: () =>
    paint(20, 20, (p) => {
      p(0, 0, 20, 20, '#ffb347');
      p(0, 14, 20, 6, '#1c7c93');
      p(3, 8, 14, 7, '#a4693a');
      p(4, 6, 12, 2, '#7a4a29');
      p(6, 5, 8, 1, '#7a4a29');
      p(8, 10, 4, 5, '#33201c');
      p(9, 1, 1, 3, '#fff');
      p(10, 0, 2, 2, '#fff');
    }),
  wheat: () =>
    paint(20, 20, (p) => {
      p(0, 0, 20, 20, '#8fc4e0'); p(0, 16, 20, 4, '#9a7440');
      for (const [x, y] of [[4, 5], [9, 2], [14, 5]]) { p(x + 1, y + 6, 1, 12 - y, '#a8862e'); for (let i = 0; i < 4; i++) { p(x, y + i * 2, 1, 2, '#f0b92e'); p(x + 2, y + i * 2 + 1, 1, 2, '#d99a1c'); p(x + 1, y + i * 2, 1, 2, '#ffd75e'); } p(x + 1, y - 2, 1, 2, '#d99a1c'); }
    }),
  oats: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#f7e3bd'); p(7, 2, 1, 13, '#7f8a3a');
      for (const [x, y] of [[3, 4], [10, 3], [2, 8], [11, 7], [5, 10]]) { p(Math.min(x + 1, 7), y - 1, Math.abs(x - 7), 1, '#7f8a3a'); p(x, y, 2, 3, '#d8b04a'); p(x, y + 2, 1, 1, '#a87f2c'); }
    }),
  buckwheat: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#f7e3bd'); p(7, 6, 2, 9, '#b0483a'); p(2, 9, 5, 3, '#4f9440'); p(9, 8, 5, 3, '#3b7d42'); p(3, 12, 2, 1, '#4f9440');
      for (const [x, y] of [[5, 2], [8, 1], [10, 4], [3, 4], [7, 4]]) { p(x, y, 3, 3, '#ffffff'); p(x + 1, y + 1, 1, 1, '#e58aa0'); }
    }),
  pig: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#f7e3bd'); p(0, 13, 16, 3, '#86a548'); p(3, 6, 9, 5, '#d98f86'); p(11, 5, 3, 4, '#d98f86'); p(14, 7, 1, 2, '#b8695f'); p(11, 4, 1, 1, '#b8695f'); p(12, 6, 1, 1, '#2a1a1c'); p(4, 11, 2, 2, '#b8695f'); p(9, 11, 2, 2, '#b8695f'); p(2, 6, 1, 1, '#b8695f');
    }),
  cow: () =>
    paint(16, 16, (p) => {
      p(0, 0, 16, 16, '#f7e3bd'); p(0, 13, 16, 3, '#86a548'); p(2, 5, 9, 5, '#7a4628'); p(5, 5, 3, 3, '#e8d9c0'); p(11, 3, 3, 4, '#7a4628'); p(13, 6, 2, 1, '#e8d9c0'); p(10, 2, 1, 1, '#e8d9c0'); p(14, 2, 1, 1, '#e8d9c0'); p(12, 4, 1, 1, '#1a1012'); p(3, 10, 1, 3, '#5a3020'); p(9, 10, 1, 3, '#5a3020'); p(1, 5, 1, 4, '#5a3020');
    }),
  cart: () =>
    paint(20, 20, (p) => {
      p(0, 0, 20, 20, '#ffc792'); p(0, 16, 20, 4, '#a89a4c'); p(3, 7, 11, 2, '#a4693a'); p(13, 8, 6, 1, '#7a4a29'); for (const x of [4, 7, 10, 13]) p(x, 3, 1, 4, '#7a4a29'); p(3, 3, 11, 1, '#a4693a');
      for (const [x, y, w, h] of [[5, 7, 5, 1], [5, 16, 5, 1], [3, 9, 1, 6], [11, 9, 1, 6], [4, 8, 1, 1], [10, 8, 1, 1], [4, 15, 1, 1], [10, 15, 1, 1], [7, 8, 1, 8], [4, 11, 7, 1]]) p(x, y, w, h, '#4a2c20'); p(6, 10, 3, 3, '#7a4a29');
    }),
  flag: () =>
    paint(26, 14, (p) => {
      p(0, 0, 26, 14, '#fff');
      p(0, 0, 6, 14, '#d6322c');
      p(20, 0, 6, 14, '#d6322c');
      stamp(p, LEAF, 7, 1, '#d6322c');
    }),
};
export const tex = (c) => {
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
export const dark = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

/** A dark line around everything painted, so people stand out from the grass. */
const outline = (p, g) => {
    const im = g.getImageData(0, 0, 30, 46),
      d = im.data,
      on = (x, y) => x >= 0 && y >= 0 && x < 30 && y < 46 && d[(y * 30 + x) * 4 + 3] > 200,
      edge = [];
    for (let y = 0; y < 46; y++)
      for (let x = 0; x < 30; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) edge.push([x, y]);
    for (const [x, y] of edge) p(x, y, 1, 1, '#241a26');
};

/** One person, 30 by 46 pixels, lit from the upper left. */
export const person = ({ skin: sk = '#a8704a', hair = '#1f1820', top = '#b98544', low = '#7a4a29', hat, long, wrapUp, pose = 0, trim = '#f0d9a8' }) =>
  paint(30, 46, (p, g) => {
    const lo = dark(top, 0.62),
      hi = '#' + new THREE.Color(top).lerp(new THREE.Color('#fff'), 0.22).getHexString();
    if (long || wrapUp) {
      for (let y = 0; y < 26; y++) {
        const w = 11 + (y >> 2) * 0.8;
        p(Math.round(15 - w / 2), 14 + y, Math.round(w), 1, top);
        p(Math.round(15 + w / 2 - 3), 14 + y, 3, 1, lo);
        p(Math.round(15 - w / 2), 14 + y, 2, 1, hi);
      }
      p(8, 38, 14, 1, trim);
      for (let i = 0; i < 7; i++) p(8 + i * 2, 39, 1, 2, trim);
    } else {
      p(10, 14, 11, 15, top);
      p(18, 14, 3, 15, lo);
      p(10, 14, 2, 15, hi);
      p(10, 28, 11, 2, trim);
      p(10, 30, 11, 3, dark(top, 0.8));
    }
    p(11, 31, 4, 11, low);
    p(16, 31, 4, 11, dark(low, 0.75));
    if (long || wrapUp) (p(9, 31, 13, 7, top), p(18, 31, 4, 7, lo));
    p(10, 42, 5, 2, '#3a2420');
    p(16, 42, 5, 2, '#2a1a1c');
    if (wrapUp) {
      p(9, 17, 13, 3, trim);
      p(12, 20, 3, 14, dark(top, 0.8));
    } else {
      p(7, 15, 3, 11, top);
      p(7, 15, 1, 11, hi);
      p(21, 15, 3, 11, lo);
      if (pose === 1) {
        p(21, 12, 3, 4, lo);
        p(22, 8, 3, 5, lo);
        p(22, 6, 3, 3, sk);
        p(7, 26, 3, 3, sk);
      } else {
        p(7, 26, 3, 3, sk);
        p(21, 26, 3, 3, dark(sk, 0.8));
      }
      p(13, 14, 5, 2, trim);
    }
    p(13, 11, 5, 4, dark(sk, 0.75));
    p(11, 4, 9, 9, sk);
    p(18, 5, 2, 8, dark(sk, 0.8));
    p(13, 8, 1, 2, '#2a1a1c');
    p(17, 8, 1, 2, '#2a1a1c');
    p(14, 11, 3, 1, dark(sk, 0.6));
    p(10, 2, 11, 4, hair);
    p(10, 5, 2, 10, hair);
    p(19, 5, 3, 10, hair);
    p(12, 2, 4, 1, '#ffffff22');
    if (hat) {
      p(7, 3, 17, 2, hat);
      p(10, -1, 11, 5, hat);
      p(10, 2, 11, 1, trim);
    }
    outline(p, g);
  });

/** A person in everyday clothes of today. style: short, long, bun, curly or scarf. legs: trousers, shorts or skirt. */
export const citizen = ({ skin: sk = '#a8704a', hair = '#1f1820', top = '#35558a', low = '#33405c', style = 'short', legs = 'trousers', pack, cap, shoes = '#f2efe8', stripe }) =>
  paint(30, 46, (p, g) => {
    const lo = dark(top, 0.68), hi = '#' + new THREE.Color(top).lerp(new THREE.Color('#fff'), 0.25).getHexString(), sh = dark(sk, 0.8);
    if (pack) { p(8, 14, 14, 13, pack); p(8, 14, 14, 1, dark(pack, 0.7)); }
    if (legs === 'skirt') { p(10, 28, 11, 9, low); p(18, 28, 3, 9, dark(low, 0.75)); p(11, 37, 3, 5, sk); p(17, 37, 3, 5, sh); }
    else { const end = legs === 'shorts' ? 36 : 42; p(11, 28, 4, end - 28, low); p(16, 28, 4, end - 28, dark(low, 0.78)); p(11, 28, 9, 3, low); if (end < 42) { p(11, end, 4, 42 - end, sk); p(16, end, 4, 42 - end, sh); } }
    p(10, 42, 5, 2, shoes); p(16, 42, 5, 2, dark(shoes, 0.85));
    p(10, 14, 11, 15, top); p(18, 14, 3, 15, lo); p(10, 14, 2, 15, hi); if (stripe) p(10, 19, 11, 3, stripe);
    p(7, 15, 3, 11, top); p(7, 15, 1, 11, hi); p(21, 15, 3, 11, lo); p(7, 26, 3, 3, sk); p(21, 26, 3, 3, sh);
    if (pack) { p(11, 14, 1, 9, pack); p(19, 14, 1, 9, pack); }
    p(13, 11, 5, 4, sh); p(11, 4, 9, 9, sk); p(18, 5, 2, 8, sh);
    if (style === 'scarf') { p(9, 1, 13, 6, hair); p(9, 5, 3, 11, hair); p(19, 5, 3, 11, dark(hair, 0.8)); p(10, 13, 11, 4, hair); }
    else { p(10, 2, 11, 4, hair); p(10, 5, 1, 4, hair); p(20, 5, 1, 4, hair); if (style === 'long') { p(9, 4, 2, 13, hair); p(20, 4, 2, 13, hair); } if (style === 'bun') p(13, -1, 5, 4, hair); if (style === 'curly') { p(8, 1, 15, 5, hair); p(8, 5, 3, 7, hair); p(20, 5, 3, 7, hair); p(10, 0, 11, 2, hair); } }
    p(13, 8, 1, 2, '#2a1a1c'); p(17, 8, 1, 2, '#2a1a1c'); p(14, 11, 3, 1, dark(sk, 0.62));
    if (cap) { p(10, 1, 11, 4, cap); p(9, 5, 13, 1, dark(cap, 0.7)); }
    outline(p, g);
  });

/* ---------- solid shapes, merged so each place is only a few draws ---------- */
export class Bag {
  p = [];
  n = [];
  c = [];
  seed = 1;
  add(geo, colour, m = new THREE.Matrix4(), boost = 1) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const a = g.attributes.position,
      nn = g.attributes.normal;
    const k = new THREE.Color(colour).multiplyScalar(boost);
    const v = [V(), V(), V()],
      e = V(),
      f = V(),
      nm = new THREE.Matrix3().getNormalMatrix(m);
    const soft = geo.userData.soft && nn;
    for (let i = 0; i < a.count; i += 3) {
      for (let j = 0; j < 3; j++) v[j].fromBufferAttribute(a, i + j).applyMatrix4(m);
      if (!soft) e.subVectors(v[1], v[0]).cross(f.subVectors(v[2], v[0])).normalize();
      for (let j = 0; j < 3; j++) {
        if (soft)
          e.fromBufferAttribute(nn, i + j)
            .applyMatrix3(nm)
            .normalize();
        this.p.push(v[j].x, v[j].y, v[j].z);
        this.n.push(e.x, e.y, e.z);
        this.c.push(k.r, k.g, k.b);
      }
    }
    return this;
  }
  at(geo, colour, x, y, z, { rx = 0, ry = 0, rz = 0, s = 1, boost = 1 } = {}) {
    return this.add(
      geo,
      colour,
      new THREE.Matrix4().compose(
        V(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
        Array.isArray(s) ? V(...s) : V(s, s, s),
      ),
      boost,
    );
  }
  box(w, h, d, colour, x, y, z, o) {
    return this.at(new THREE.BoxGeometry(w, h, d), colour, x, y + h / 2, z, o);
  }
  rod(a, b, r, colour, r2 = r, n = 6) {
    const A = V(...a),
      B = V(...b),
      d = B.clone().sub(A),
      l = d.length();
    const g = new THREE.CylinderGeometry(r2, r, l, n);
    g.userData.soft = true;
    return this.add(
      g,
      colour,
      new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)),
    );
  }
  ball(r, colour, x, y, z, s = [1, 1, 1]) {
    const g = new THREE.SphereGeometry(r, 10, 8);
    g.userData.soft = true;
    return this.at(g, colour, x, y, z, { s });
  }
  quad(a, b, c, d, colour) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, a, c, d].flat(), 3));
    return this.add(g, colour);
  }
  mesh(material = MAT.solid) {
    const g = new THREE.BufferGeometry();
    for (const [k, a] of [
      ['position', this.p],
      ['normal', this.n],
      ['color', this.c],
    ])
      g.setAttribute(k, new THREE.Float32BufferAttribute(a, 3));
    const m = new THREE.Mesh(g, material);
    m.castShadow = m.receiveShadow = material !== MAT.glow;
    return m;
  }
}
export const gable = (w, h, d) => {
  const g = new THREE.BufferGeometry();
  const a = [-w / 2, 0, d / 2],
    b = [w / 2, 0, d / 2],
    c = [0, h, d / 2],
    e = [-w / 2, 0, -d / 2],
    f = [w / 2, 0, -d / 2],
    i = [0, h, -d / 2];
  g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, f, e, i, b, f, i, b, i, c, e, a, c, e, c, i].flat(), 3));
  return g;
};

/** A boat hull from its lines: length, half-width, depth, and how much the ends lift. */
export function hull(b, { len, w, h, lift, n = 22, colour, inside, stripe, full = 2.6, planks = 0, x0 = 0 }) {
  const row = (i, k = 1, up = 0) => {
    const t = (i / n) * 2 - 1,
      a = Math.abs(t),
      hw = Math.max(0.025, w * (1 - a ** full) ** 0.75) * k,
      low = lift * 0.55 * a ** 4,
      top = h + lift * a ** 3;
    return Array.from({ length: 13 }, (_, j) => {
      const q = (j / 12) * 2 - 1,
        r = Math.abs(q);
      return [
        x0 + Math.sign(q) * hw * Math.sin((r * Math.PI) / 2) ** 0.62,
        low + up + (top - low - up) * r ** 2.3,
        ((t * len) / 2 - Math.sign(t) * a ** 7 * (1 - r ** 1.6) * h * 0.95) * (k < 1 ? 0.985 : 1),
      ];
    });
  };
  for (let i = 0; i < n; i++) {
    const A = row(i),
      B = row(i + 1),
      C = row(i, 0.9, 0.05),
      D = row(i + 1, 0.9, 0.05);
    for (let j = 0; j < 12; j++) {
      const r = Math.abs(j - 5.5);
      const c = stripe && r > 4.6 ? stripe : planks && j % 2 ? dark(colour, 0.86) : colour;
      b.quad(A[j], A[j + 1], B[j + 1], B[j], planks && i % 4 === 0 ? dark(c, 0.8) : c);
      b.quad(C[j], D[j], D[j + 1], C[j + 1], i % 2 ? inside : dark(inside, 0.82));
    }
  }
  return { row, edge: (i, side) => row(i)[side > 0 ? 12 : 0] };
}

/* ---------- the canoe, the traveller and the suitcase ---------- */
function paddler(g, { coat, vest, hat, hair = '#1f1820', skin: sk = '#8a5a3c', z = 0.2, toque, pack }) {
  const b = new Bag();
  b.ball(0.34, coat, 0, 0.62, z, [1, 1.15, 0.78]).ball(0.3, coat, 0, 0.9, z, [1.12, 0.7, 0.8]);
  if (vest)
    b.ball(0.36, vest, 0, 0.68, z, [0.98, 0.98, 0.84]).box(0.05, 0.5, 0.62, dark(vest, 0.6), 0, 0.45, z).box(0.7, 0.05, 0.6, '#f7e3bd', 0, 0.62, z);
  b.rod([0, 0.95, z], [0, 1.12, z], 0.1, sk).ball(0.23, sk, 0, 1.24, z, [0.92, 1.05, 0.95]);
  b.ball(0.12, dark(coat, 0.7), -0.2, 0.36, z - 0.35, [1, 0.8, 2.2]).ball(0.12, dark(coat, 0.7), 0.2, 0.36, z - 0.35, [1, 0.8, 2.2]);
  if (toque) {
    b.ball(0.255, toque, 0, 1.33, z + 0.01, [1, 0.92, 1])
      .at(new THREE.TorusGeometry(0.235, 0.05, 6, 14), '#f7e3bd', 0, 1.28, z, { rx: Math.PI / 2 })
      .ball(0.085, '#fff', 0, 1.6, z)
      .at(new THREE.TorusGeometry(0.17, 0.065, 6, 12), '#d6322c', 0, 1.04, z, { rx: Math.PI / 2 })
      .box(0.12, 0.42, 0.06, '#d6322c', 0.1, 0.66, z + 0.29);
  } else b.ball(0.25, hair, 0, 1.29, z + 0.05, [1, 0.95, 0.95]).box(0.3, 0.42, 0.12, hair, 0, 0.86, z + 0.24);
  g.add(b.mesh(MAT.moving));
  const arm = new THREE.Group(),
    a = new Bag();
  a.rod([0.02, 0.62, 0], [-0.06, -1.05, 0], 0.035, '#8a5a34')
    .ball(0.06, '#8a5a34', 0.02, 0.64, 0, [1.7, 0.8, 0.8])
    .at(new THREE.BoxGeometry(0.21, 0.6, 0.035), '#c4884a', -0.075, -1.28, 0)
    .at(new THREE.BoxGeometry(0.03, 0.6, 0.05), '#8a5a34', -0.075, -1.28, 0);
  a.rod([-0.86, 0.12, 0.32], [-0.42, 0.24, 0.02], 0.095, coat, 0.08)
    .rod([-0.42, 0.24, 0.02], [0, 0.56, 0], 0.08, coat, 0.065)
    .ball(0.075, sk, 0, 0.56, 0)
    .rod([-0.26, 0.1, 0.36], [-0.12, -0.12, 0.12], 0.095, coat, 0.08)
    .rod([-0.12, -0.12, 0.12], [-0.02, -0.2, 0], 0.08, coat, 0.065)
    .ball(0.075, sk, -0.02, -0.2, 0);
  arm.add(a.mesh(MAT.moving));
  arm.position.set(0.55, 0.72, z - 0.3);
  g.add(arm);
  return arm;
}
export function makeCanoe(kind = 'red', crew = true, coat = '#ffc23d') {
  const g = new THREE.Group(),
    b = new Bag(),
    you = kind === 'red';
  const c = you ? '#d02a24' : kind;
  const H = hull(b, {
    len: 5,
    w: 0.68,
    h: 0.44,
    lift: you ? 0.42 : 0.52,
    colour: c,
    inside: you ? '#c08a4c' : dark(c, 0.8),
    stripe: you ? '#e0423a' : undefined,
    planks: you ? 0 : 1,
  });
  for (const q of [-1, 1]) for (let i = 0; i < 22; i++) b.rod(H.edge(i, q), H.edge(i + 1, q), 0.045, you ? '#f0d9a8' : '#7a4a29', 0.045, 5);
  if (!you)
    for (let i = 2; i < 21; i += 3)
      for (const q of [-1, 1]) {
        const e = H.row(i, 1.02);
        for (let j = 0; j < 12; j++) b.rod(e[j], e[j + 1], 0.018, '#3a2420', 0.018, 4);
      }
  for (const z of [-1.5, -0.55, 0.85, 1.72]) b.box(1.18 - Math.abs(z) * 0.24, 0.06, 0.13, '#9a6536', 0, 0.36, z);
  b.box(0.98, 0.05, 0.3, '#c4a06a', 0, 0.34, 0.28);
  if (you) {
    b.rod([0, 0.7, -2.3], [0, 1.15, -2.38], 0.025, '#33201c')
      .box(0.2, 0.05, 0.2, '#33201c', 0, 1.1, -2.38)
      .box(0.2, 0.05, 0.2, '#33201c', 0, 1.42, -2.38);
    const l = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.25, 0.15),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc766').multiplyScalar(2.6) }),
    );
    l.position.set(0, 1.28, -2.38);
    g.add(l);
    const p = new THREE.PointLight('#ffb45c', 0, 13, 1.7);
    p.position.set(0, 1.5, -2.4);
    g.add(p);
    g.userData.lamp = p;
  }
  g.add(b.mesh(MAT.moving));
  g.userData.stickers = {};
  g.userData.arms = [];
  if (crew) {
    g.userData.arm = paddler(g, you ? { coat: '#f2b134', vest: '#2f6fa8', toque: '#2b5c86', skin: '#8a5a3c' } : { coat, z: 0.7 });
    g.userData.arms.push(g.userData.arm);
    if (!you) {
      const a = paddler(g, { coat: ['#c2965c', '#7a4a63', '#4f6f8f', '#b0523a'][coat.charCodeAt(2) % 4], z: -1.05 });
      a.position.x = -0.55;
      a.scale.x = -1;
      g.userData.arms.push(a);
    }
  }
  if (you) {
    const s = new Bag();
    s.box(0.88, 0.56, 0.36, '#94572b', 0, 0.38, 1.3);
    for (const x of [-0.27, 0.27]) s.box(0.09, 0.58, 0.39, '#5a3524', x, 0.375, 1.3).box(0.11, 0.07, 0.41, '#e0b04a', x, 0.72, 1.3);
    for (const x of [-0.41, 0.41]) for (const y of [0.38, 0.83]) s.box(0.1, 0.12, 0.4, '#4a2c20', x, y, 1.3);
    s.box(0.9, 0.025, 0.38, '#4a2c20', 0, 0.79, 1.3)
      .rod([-0.13, 0.95, 1.3], [-0.1, 1.05, 1.3], 0.025, '#33201c')
      .rod([-0.1, 1.05, 1.3], [0.1, 1.05, 1.3], 0.03, '#33201c')
      .rod([0.1, 1.05, 1.3], [0.13, 0.95, 1.3], 0.025, '#33201c');
    g.add(s.mesh(MAT.moving));
    [
      ['town', -0.13, 0.2, 0.2],
      ['canoe', 0.1, 0.2, 0.2],
      ['wheat', -0.12, 0.17, 0.17, 0.47],
      ['cart', 0.1, 0.17, 0.17, 0.47],
    ].forEach(([k, x, w, h, y = 0.66], i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(ICON[k]()) }));
      m.position.set(x, y, 1.502 + i * 0.002);
      m.visible = false;
      g.add(m);
      g.userData.stickers[k] = m;
    });
  }
  return g;
}

/** Adds the stickers of later chapters to the suitcase. New ones go partly over old ones, as on a real suitcase. */
export function stickOn(canoe, names) {
  const at = [[-0.3, 0.6, -0.12], [0.3, 0.62, 0.1], [0, 0.55, 0.06], [-0.2, 0.5, 0.14], [0.24, 0.5, -0.08], [0.01, 0.7, -0.1]];
  names.filter((k) => !canoe.userData.stickers[k]).forEach((k, i) => {
    const [x, y, turn] = at[i % at.length], m = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), new THREE.MeshBasicMaterial({ map: tex(ICON[k]()) }));
    m.position.set(x, y, 1.51 + i * 0.002); m.rotation.z = turn; m.visible = false; canoe.add(m); canoe.userData.stickers[k] = m;
  });
  return canoe;
}

/* ---------- what each reach is ---------- */
export const bend = (a, b, c) => {
  const p = a * Math.sin(c), q = b * Math.sin(c * 2); let was = NaN, at = 0; // the land asks for the same s many times in a row
  return (s) => { if (s !== was) { was = s; at = a * Math.sin(s * 0.024 + c) + b * Math.sin(s * 0.051 + c * 2) - p - q; } return at; };
};

/**
 * A longhouse: a bent-pole frame under overlapping bark sheets, poles outside to hold them down, smoke holes along the top.
 * W: half the width. H: the height. every: how far apart the smoke holes are.
 */
export const longhouse = ({ X, Y, rand, scene, smoke }, s, off, len, ry, { W = 1.75, H = 3.3, every = 3.5, puffs = 6 } = {}) => {
  const x = X(s, off),
    y = Y(x, s) - 0.12,
    b = new Bag(),
    n = 14;
  const arch = (i, k = 1) => {
    const a = (i / n) * Math.PI;
    return [-Math.cos(a) * W * k * (1 + 0.08 * Math.sin(a * 2) ** 2), Math.max(0, Math.sin(a)) ** 0.72 * H * k];
  };
  for (let q = 0; q < len; q++)
    for (let i = 0; i < n; i++) {
      const o = rand() * 0.05,
        [ax, ay] = arch(i, 1 + o),
        [bx, by] = arch(i + 1.12, 1 + o * 0.5),
        z0 = -len / 2 + q - 0.06,
        z1 = z0 + 1.1,
        c = ['#a4693a', '#8c5a34', '#7d5030', '#b57a46', '#94603a'][Math.floor(rand() * 5)];
      b.quad([ax, ay, z1], [bx, by, z1], [bx, by, z0], [ax, ay, z0], c);
    }
  for (const i of [1, 3, 5, 9, 11, 13]) {
    const [px, py] = arch(i, 1.035);
    b.rod([px, py, -len / 2 - 0.25], [px, py, len / 2 + 0.25], 0.045, '#5f3d28', 0.045, 5);
  }
  for (let q = 0; q <= len; q += 2)
    for (let i = 0; i < n; i++) {
      const a = arch(i, 1.03),
        c = arch(i + 1, 1.03);
      b.rod([...a, -len / 2 + q], [...c, -len / 2 + q], 0.05, '#6b4630', 0.05, 5);
    }
  for (const e of [-1, 1])
    for (let i = 1; i < 12; i++) {
      const px = -W + (i / 12) * W * 2,
        h = Math.sqrt(Math.max(0, 1 - (px / W) ** 2)) ** 0.72 * H * 0.97;
      b.box(0.31, h, 0.07, i % 2 ? '#8c5a34' : '#7a4d2e', px, 0, (e * len) / 2);
    }
  b.box(1.0, 1.75, 0.12, '#1e1216', 0, 0, len / 2 + 0.02)
    .box(0.5, 1.7, 0.08, '#c2965c', -0.45, 0.05, len / 2 + 0.1)
    .rod([-0.62, 1.82, len / 2 + 0.12], [0.62, 1.82, len / 2 + 0.12], 0.06, '#5f3d28');
  for (let q = 2; q < len; q += every)
    b.box(0.62, 0.1, 0.75, '#2a1a1c', 0, H - 0.06, -len / 2 + q).box(0.8, 0.07, 0.4, '#94603a', 0.1, H + 0.02, -len / 2 + q + 0.55, { rx: 0.25 });
  for (let i = 0; i < 10; i++)
    b.rod(
      [W + 0.2 + (i % 2) * 0.16, 0.1 + (i >> 1) * 0.15, len / 2 - 2.3],
      [W + 0.2 + (i % 2) * 0.16, 0.1 + (i >> 1) * 0.15, len / 2 - 0.9],
      0.075,
      i % 3 ? '#7a4a29' : '#a4774a',
    );
  const m = b.mesh(MAT.moving);
  m.position.set(x, y, -s);
  m.rotation.y = ry;
  scene.add(m);
  for (let q = 2; q < len; q += every) smoke(x + Math.sin(ry) * (q - len / 2), y + H + 0.1, -s + Math.cos(ry) * (q - len / 2), puffs);
};

/** One corn plant as a few flat leaves and a stem. */
export const cornStalk = () => {
  const stalk = new THREE.BufferGeometry();
  {
    const p = [],
      n = [];
    for (let i = 0; i < 7; i++) {
      const a = i * 2.3,
        y = 0.25 + i * 0.22,
        l = 0.62 - i * 0.04,
        c = Math.cos(a),
        q = Math.sin(a);
      p.push(-q * 0.06, y, c * 0.06, q * 0.06, y, -c * 0.06, c * l, y + 0.28 - (i % 2) * 0.3, q * l);
      n.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
    }
    p.push(-0.04, 0, 0, 0.04, 0, 0, 0, 2.1, 0, 0, 0, -0.04, 0, 0, 0.04, 0, 2.1, 0);
    for (let i = 0; i < 6; i++) n.push(0, 1, 0);
    stalk.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    stalk.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  }
  return stalk;
};

/** The three answers of a question, side by side across the river at s. lanes: how far each is from the middle. */
export const answerTiles = (r, s, lanes) => floatingTiles(r, lanes.map((lat, i) => ({ icon: `answer-${'abc'[i]}`, s, lat }))).map((g) => { g.scale.setScalar(1.35); g.position.y = 1.9; return g; });
/** Tiles with a picture that float over the water. The trip collects them. */
export const floatingTiles = (r, items) =>
  items.map(({ icon: k, s, lat }) => {
    const g = new THREE.Group();
    const m = new THREE.Group();
    const f = new Bag().box(1.62, 1.62, 0.14, '#b98544', 0, -0.81, 0);
    m.add(f.mesh(MAT.moving));
    for (const q of [-1, 1]) {
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 1.42), new THREE.MeshBasicMaterial({ map: tex(ICON[k]()) }));
      face.position.z = q * 0.075;
      if (q < 0) face.rotation.y = Math.PI;
      m.add(face);
    }
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.055, 5, 26),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe9a8').multiplyScalar(1.9) }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.27;
    g.add(m, ring);
    g.position.set(r.c(s) + lat, 1.4, -s);
    r.scene.add(g);
    r.updates.push((t) => {
      m.position.y = Math.sin(t * 2 + s) * 0.14;
      m.rotation.y = Math.sin(t * 1.3 + s) * 0.45;
      ring.scale.setScalar(1 + Math.sin(t * 3) * 0.07);
    });
    return g;
  });
