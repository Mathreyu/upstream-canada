/**
 * Builds one stretch of river from its settings: land, water, trees, small plants, light and air.
 * s is the distance paddled, so z = -s. The reach adds its own houses, people and boats in build().
 */
import { THREE, MAT, makeSky, makeWater, sunDir, LITE, FOG, quality } from './view.js';
import { Bag, V, citizen, few, mix, noise, paint, person, rng, smooth, tex, wrap } from './kit.js';

export function makeReach(R) {
  const r = { ...R, sun3: R.sun, sunD: sunDir(R.sun) };
  const wedge = R.wedge ?? (() => 0);
  r.wedge = wedge;
  r.dist = (x, s) => {
    const a = Math.abs(x - r.c(s)),
      i = wedge(s);
    return Math.max(a - R.w(s) - i, i > 0 ? i - a : -99);
  };
  r.height = (x, s) => {
    const d0 = r.dist(x, s),
      d = d0 + (noise(x * 0.4, s * 0.4) - 0.5) * 0.7 * smooth(-1.5, 0.5, d0);
    if (d <= 0) return Math.max(-2.6, d * 0.6 - 0.04);
    const side = Math.sign(x - r.c(s));
    const k = R.open || d < 45 ? r.clear(x, s, side) : 0; // open: the land stays clear as far as you can see
    let h =
      Math.min(d, 1) * 0.36 +
      Math.min(d, 5) * 0.16 +
      (1 - k) *
        (smooth(4, 58, d) * (3 + (noise(x * 0.035 + 9, s * 0.035) * 0.75 + noise(x * 0.09, s * 0.09 + 5) * 0.25) * R.hill) +
          (noise(x * 0.14, s * 0.14) * 1.1 + noise(x * 0.4, s * 0.4) * 0.3) * smooth(1.5, 8, d));
    if (R.raise) h += R.raise(x - r.c(s), s, d);
    return h;
  };
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(R.fog, ...FOG);
  r.scene = scene;
  r.updates = [];
  r.people = [];
  r.chunks = [];
  const rand = rng(R.seed);
  scene.add(makeSky(R));
  const hemi = new THREE.HemisphereLight(...R.fill);
  const sun = new THREE.DirectionalLight(R.light[0], R.light[1]);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(LITE ? 1024 : 2048);
  Object.assign(
    sun.shadow.camera,
    LITE ? { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 } : { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 120 },
  );
  sun.shadow.bias = -0.0012;
  sun.shadow.normalBias = 0.07;
  scene.add(hemi, sun, sun.target);
  r.sun = sun;
  r.sunAt = V(...R.light[2]);

  /* land and water: columns follow the river, fine by the banks and coarse far away */
  const S0 = -50,
    S1 = R.len + 90,
    step = 1.7,
    cols = [];
  for (let u = 0; u < 34; u += 1.25) cols.push(u);
  for (let u = 34; u < 128; u *= 1.11) cols.push(u);
  const U = [
      ...cols
        .slice(1)
        .reverse()
        .map((u) => -u),
      ...cols,
    ],
    nu = U.length,
    ns = Math.ceil((S1 - S0) / step) + 1;
  const pos = new Float32Array(nu * ns * 3),
    nor = new Float32Array(nu * ns * 3),
    colr = new Float32Array(nu * ns * 3),
    dep = new Float32Array(nu * ns),
    wpos = new Float32Array(nu * ns * 3),
    parts = new Map(); // the land in pieces of 24 rows, or 48 on the far sides
  /** strip: 0 the water, 1 to 3 the land on the far left, by the river and on the far right. */
  const piece = (strip, j, a, b, c, f) => {
    const key = Math.floor(j / (strip % 2 ? 48 : 24)) * 4 + strip;
    let ix = parts.get(key);
    if (!ix) parts.set(key, (ix = []));
    ix.push(a, b, f, a, f, c);
  };
  const pal = R.ground.map((k) => new THREE.Color(k)),
    k = new THREE.Color(),
    nv = V();
  const bank = new Float64Array(nu * ns); // how far each point is from the water
  for (let j = 0; j < ns; j++) {
    const s = S0 + j * step,
      cc = r.c(s);
    for (let i = 0; i < nu; i++) bank[j * nu + i] = r.dist(cc + U[i], s);
  }
  for (let j = 0; j < ns; j++) {
    const s = S0 + j * step,
      cc = r.c(s);
    for (let i = 0; i < nu; i++) {
      const x = cc + U[i],
        y = r.height(x, s),
        d = bank[j * nu + i],
        q = (j * nu + i) * 3;
      pos.set([x, y, -s], q);
      wpos.set([x, 0, -s], q);
      dep[j * nu + i] = -d - (noise(x * 0.4, s * 0.4) - 0.5) * 0.7 * smooth(-1.5, 0.5, d);
      const e = 0.7;
      nv.set(r.height(x - e, s) - r.height(x + e, s), 2 * e, -(r.height(x, s - e) - r.height(x, s + e))).normalize();
      nor.set([nv.x, nv.y, nv.z], q);
      const n1 = noise(x * 0.16, s * 0.16),
        n3 = noise(x * 0.7 + 3, s * 0.7);
      k.copy(pal[0])
        .lerp(pal[1], smooth(0.5, 1.7, d + n3 * 0.9))
        .lerp(pal[2], smooth(1.4, 3, d) * smooth(0.35, 0.75, n1) * 0.85)
        .lerp(pal[3], Math.max(smooth(6, 22, y) * 0.7, smooth(0.86, 0.66, nv.y) * (R.snow ? 0.75 : 0.8) * smooth(0.5, 1.5, d)))
        .multiplyScalar(0.86 + n3 * 0.26 - (d < 0.35 ? 0.24 : 0));
      colr.set([k.r, k.g, k.b], q);
      if (i < nu - 1 && j < ns - 1) {
        const a = j * nu + i,
          b = a + 1,
          c = a + nu,
          f = c + 1;
        piece(U[i] < -34 ? 1 : U[i] >= 34 ? 3 : 2, j, a, b, c, f);
        if (Math.min(d, bank[b], bank[c], bank[f]) < 1.4) piece(0, j, a, b, c, f);
      }
    }
  }
  /** The pieces share one set of points. Each knows how much room it takes, so what is out of view is not drawn. */
  const cut = (water, at, attrs) =>
    [...parts]
      .filter(([key]) => (key % 4 === 0) === water)
      .map(([, ix]) => {
        const g = new THREE.BufferGeometry(),
          box = new THREE.Box3();
        for (const [name, a] of Object.entries(attrs)) g.setAttribute(name, a);
        g.setIndex(ix);
        for (const q of ix) box.expandByPoint(nv.fromArray(at, q * 3));
        g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
        return g;
      });
  const at3 = (a) => new THREE.BufferAttribute(a, 3);
  for (const g of cut(false, pos, { position: at3(pos), normal: at3(nor), color: at3(colr) })) {
    const ground = new THREE.Mesh(g, MAT.land);
    ground.receiveShadow = true;
    scene.add(ground);
  }
  const river = makeWater(cut(true, wpos, { position: at3(wpos), aD: new THREE.BufferAttribute(dep, 1) }), R);
  r.waterMesh = river.group;
  r.water = river.uniforms;
  scene.add(r.waterMesh);

  /* repeated things, split into stretches so only the near ones are drawn */
  const inst = (geo, mat, list, fn, { shadow = true, reach = 150, small = false } = {}) => {
    const by = new Map(),
      o = new THREE.Object3D(),
      c = new THREE.Color();
    list.forEach((e, i) => {
      o.position.set(0, 0, 0);
      o.rotation.set(0, i * 1.7, 0);
      o.scale.setScalar(1);
      c.set('#fff');
      fn(o, e, c, i);
      o.updateMatrix();
      const key = Math.floor(-o.position.z / 40);
      if (!by.has(key)) by.set(key, []);
      by.get(key).push([o.matrix.clone(), c.clone()]);
    });
    for (const [key, a] of by) {
      const m = new THREE.InstancedMesh(geo, mat, a.length);
      a.forEach(([q, h], i) => {
        m.setMatrixAt(i, q);
        m.setColorAt(i, h);
      });
      m.castShadow = shadow;
      m.receiveShadow = true;
      m.computeBoundingSphere();
      scene.add(m);
      if (small && !shadow) m.layers.set(1);
      r.chunks.push({ m, s: key * 40 + 20, reach: LITE ? Math.min(reach, 116) : reach, small, n: a.length });
    }
  };
  r.inst = inst;
  const X = (s, off) => r.c(s) + Math.sign(off) * (R.w(s) + Math.abs(off)),
    Y = (x, s) => r.height(x, s);
  const free = (x, s, lim = 0.35) => !(r.clear(x, s, Math.sign(x - r.c(s))) > lim && (R.open || r.dist(x, s) < 45));
  const trunk = [],
    clump = [],
    far = [],
    tier = [];
  let count = 0;
  const T = few(R.trees, 0.62);
  for (let i = 0; i < T * 6 && count < T; i++) {
    const s = mix(S0 + 6, S1 - 4, rand()),
      side = rand() < 0.5 ? -1 : 1,
      x = r.c(s) + side * (R.w(s) + wedge(s) + 1.9 + rand() ** (R.woods ?? 1.7) * 64) * (wedge(s) > 5 && rand() < 0.25 ? 0.25 : 1),
      d = r.dist(x, s);
    if (d < 1.8 || !free(x, s)) continue;
    count++;
    const y = Y(x, s),
      q = 0.85 + rand() * 0.8;
    if (rand() < R.ever) {
      const n = LITE ? 5 : 6;
      trunk.push([x, y, -s, q * 0.8, 1]);
      for (let j = 0; j < n; j++) {
        const t = j / (n - 1);
        tier.push([x, y + (0.95 + t * 4.4) * q, -s, (1.85 * (1 - t) ** 0.85 + 0.3) * q, (1.75 - t * 0.5) * q, j]);
      }
    } else {
      const leafy = Math.floor(rand() * R.leaf.length);
      trunk.push([x, y, -s, q, rand() < 0.3 ? 2 : 0]);
      const near = d < (LITE ? 12 : 24);
      const n = R.snow ? 4 : near ? (LITE ? 7 : 9) : LITE ? 3 : 4;
      for (let j = 0; j < n; j++) {
        const a = j * 2.4 + rand(),
          t = (j + 0.5) / n,
          w = Math.sin(Math.acos(1 - 1.7 * t)) * 1.25 * q;
        (near ? clump : far).push([
          x + Math.cos(a) * w,
          y + (2.75 + t * 2.5) * q,
          -s + Math.sin(a) * w,
          ((near ? 0.78 : 1.15) + rand() * 0.4) * q,
          leafy,
          rand(),
        ]);
      }
    }
  }
  const blob = new THREE.IcosahedronGeometry(1, 1),
    pts = blob.attributes.position;
  for (let i = 0; i < pts.count; i++) {
    nv.fromBufferAttribute(pts, i);
    const f = 0.86 + noise(nv.x * 2.2 + 4, nv.y * 2.2 + nv.z * 3) * 0.32;
    pts.setXYZ(i, nv.x * f, nv.y * f * 0.86, nv.z * f);
  }
  for (let i = 0; i < pts.count; i++) {
    nv.fromBufferAttribute(pts, i).normalize();
    blob.attributes.normal.setXYZ(i, nv.x, nv.y, nv.z);
  }
  const leafFn = (o, [x, y, z, a, q, v], c) => {
    o.position.set(x, y, z);
    o.scale.setScalar(a);
    c.set(R.leaf[q]).offsetHSL((v - 0.5) * 0.035, 0, (v - 0.5) * 0.09);
  };
  inst(blob, MAT.leaf, clump, leafFn, { reach: 130 });
  inst(blob, MAT.leaf, far, leafFn, { reach: 165 });
  const cone = new THREE.BufferGeometry();
  {
    const p = [],
      nn = [],
      m = 16;
    for (let i = 0; i < m; i++) {
      const f = (j) => {
        const a = (j / m) * Math.PI * 2,
          w = j % 2 ? 0.7 : 1;
        return [Math.cos(a) * w, j % 2 ? 0.08 : -0.1, Math.sin(a) * w];
      };
      const A = f(i),
        B = f((i + 1) % m);
      p.push(0, 1, 0, ...B, ...A, 0, 0.12, 0, ...A, ...B);
      for (const e of [[0, 1, 0], B, A]) {
        nv.set(e[0], 0.55, e[2]).normalize();
        nn.push(nv.x, nv.y, nv.z);
      }
      for (let q = 0; q < 3; q++) nn.push(0, -1, 0);
    }
    cone.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    cone.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3));
  }
  inst(
    cone,
    MAT.needle,
    tier,
    (o, [x, y, z, a, b, j], c, i) => {
      o.position.set(x, y, z);
      o.scale.set(a, b, a);
      o.rotation.y = j * 0.5 + x;
      c.set(R.spruce).offsetHSL(0, 0, ((i * 0.618) % 1) * 0.05 - 0.025);
      if (R.snow) c.lerp(new THREE.Color('#fff'), 0.3 + j * 0.09);
    },
    { reach: 165 },
  );
  const bole = new THREE.CylinderGeometry(0.11, 0.24, 3.6, 7);
  inst(bole, MAT.wood, trunk, (o, [x, y, z, q, t], c) => {
    o.position.set(x, y + 1.6 * q, z);
    o.scale.set(q * (t === 2 ? 0.75 : 1), q, q * (t === 2 ? 0.75 : 1));
    o.rotation.z = Math.sin(x * 3) * 0.05;
    c.set(t === 2 ? '#e8e0d4' : t ? '#4a3026' : '#6b442e');
  });
  const rocks = Array.from({ length: R.rocks ?? 170 }, () => {
    const s = mix(-20, S1, rand()),
      side = rand() < 0.5 ? -1 : 1;
    return [r.c(s) + side * (R.w(s) + wedge(s) + rand() ** 2 * 2.4 - 0.7), s, 0.22 + rand() ** 2 * 1.1];
  });
  inst(new THREE.IcosahedronGeometry(1, 1), MAT.rock, rocks, (o, [x, s, q], c, i) => {
    o.position.set(x, Math.max(0, Y(x, s)) + 0.05, -s);
    o.scale.set(q * 1.35, q * 0.75, q);
    o.rotation.set(i, i * 2, 0);
    c.set(R.snow ? (i % 3 ? '#dfe9f5' : '#7f8ba0') : ['#8f8d94', '#a39a8e', '#77788a'][i % 3]);
  });
  const tuft = new THREE.BufferGeometry();
  {
    const p = [],
      nn = [];
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05,
        l = 0.55 + (i % 3) * 0.25,
        w = 0.09,
        dx = Math.cos(a),
        dz = Math.sin(a);
      p.push(dx * 0.05 - dz * w, 0, dz * 0.05 + dx * w, dx * 0.05 + dz * w, 0, dz * 0.05 - dx * w, dx * 0.34, l, dz * 0.34);
      for (let q = 0; q < 3; q++) nn.push(0, 1, 0);
    }
    tuft.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    tuft.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3));
  }
  const blades = [];
  for (let i = 0; i < few(R.snow ? 1100 : 7600); i++) {
    const s = mix(-14, S1 - 30, rand()),
      side = rand() < 0.5 ? -1 : 1,
      x = r.c(s) + side * (R.w(s) + wedge(s) * (rand() < 0.4 ? 0.3 : 1) + 0.5 + rand() ** 1.5 * 17),
      d = r.dist(x, s);
    if (d < 0.7 || noise(x * 0.3, s * 0.3) < 0.36) continue;
    blades.push([x, Y(x, s) - 0.04, -s, 0.45 + rand() * 0.6]);
  }
  inst(
    tuft,
    MAT.grass,
    blades,
    (o, [x, y, z, q], c, i) => {
      o.position.set(x, y, z);
      o.scale.set(q * 1.2, q, q * 1.2);
      c.set(R.grass[i % R.grass.length]);
    },
    { shadow: false, reach: LITE ? 48 : 62, small: true },
  );
  const reeds = [];
  for (let i = 0; i < few(520, 0.55); i++) {
    const s = mix(-10, S1 - 30, rand()),
      side = rand() < 0.5 ? -1 : 1;
    if (noise(s * 0.13, side * 9) < 0.55) continue;
    const x = r.c(s) + side * (R.w(s) + wedge(s) - 0.5 + rand() * 1.3);
    reeds.push([x, -0.1, -s, 1.5 + rand() * 0.9]);
  }
  inst(
    tuft,
    MAT.grass,
    reeds,
    (o, [x, y, z, q], c, i) => {
      o.position.set(x, y, z);
      o.scale.set(q * 0.6, q * 1.3, q * 0.6);
      c.set(R.snow ? '#a89f8c' : R.grass[(i + 1) % R.grass.length]).multiplyScalar(0.9);
    },
    { shadow: false, reach: 90, small: true },
  );
  const bush = [];
  for (let i = 0; i < few(420, 0.5); i++) {
    const s = mix(-14, S1 - 20, rand()),
      side = rand() < 0.5 ? -1 : 1,
      x = r.c(s) + side * (R.w(s) + wedge(s) + 1.3 + rand() * 20);
    if (r.dist(x, s) < 1.2 || !free(x, s, 0.2)) continue;
    for (let j = 0; j < 3; j++)
      bush.push([x + rand() * 0.9, Y(x, s) + 0.22, -s + rand() * 0.9, 0.35 + rand() * 0.4, Math.floor(rand() * R.leaf.length), rand()]);
  }
  inst(blob, MAT.leaf, bush, leafFn, { reach: 90, small: true, shadow: !LITE });

  /* things in the air */
  const drift = (n, { colours, size, vel, sway = 1.4, box = [60, 26, 60], glow = 1, blink }) => {
    const p = new Float32Array(n * 3),
      c = new Float32Array(n * 3),
      seed = Array.from({ length: n }, () => [rand() * box[0], rand() * box[1], rand() * box[2], rand()]);
    const h = new THREE.Color();
    seed.forEach((e, i) => {
      h.set(colours[i % colours.length]).multiplyScalar(glow);
      c.set([h.r, h.g, h.b], i * 3);
    });
    const base = c.slice();
    const gg = new THREE.BufferGeometry();
    gg.setAttribute('position', new THREE.BufferAttribute(p, 3));
    gg.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const m = new THREE.Points(gg, new THREE.PointsMaterial({ size, vertexColors: true }));
    m.frustumCulled = false;
    m.layers.set(1);
    scene.add(m);
    r.updates.push((t, cam) => {
      seed.forEach(([a, b, q, d], i) => {
        const y = cam.y - 9 + wrap(b + t * vel[1] * (0.7 + d * 0.8) - cam.y, box[1]);
        p[i * 3] = cam.x - box[0] / 2 + wrap(a + Math.sin(t * 0.8 + d * 40) * sway + t * vel[0] - cam.x, box[0]);
        p[i * 3 + 1] = y < 0.05 || (blink && Math.sin(t * 1.6 + d * 60) < 0.25) ? -5 : y;
        p[i * 3 + 2] = cam.z - box[2] + 4 + wrap(q + t * vel[2] - cam.z, box[2]);
        if (Math.hypot(p[i * 3] - cam.x, y - cam.y, p[i * 3 + 2] - cam.z) < 4.5) p[i * 3 + 1] = -5; // so close it would be a big flat square
        if (blink) {
          const f = Math.max(0, Math.sin(t * 1.6 + d * 60));
          c.set([base[i * 3] * f, base[i * 3 + 1] * f, base[i * 3 + 2] * f], i * 3);
        }
      });
      gg.attributes.position.needsUpdate = true;
      if (blink) gg.attributes.color.needsUpdate = true;
    });
  };
  const B = new Bag(),
    G = new Bag();
  const folk = (s, off, look, size = 1.85) => {
    const x = X(s, off);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(size * 0.652, size),
      new THREE.MeshLambertMaterial({ map: tex(look.today ? citizen(look) : person(look)), alphaTest: 0.5, side: THREE.DoubleSide }),
    );
    const nn = m.geometry.attributes.normal;
    for (let i = 0; i < 4; i++) nn.setXYZ(i, 0, 0.5, 0.86);
    m.position.set(x, Y(x, s) + size / 2 - 0.05, -s);
    m.castShadow = true;
    m.userData.y = m.position.y;
    scene.add(m);
    r.people.push(m);
    return m;
  };
  const puffs = [],
    pm = tex(
      paint(16, 16, (p) => {
        for (let y = 0; y < 16; y++)
          for (let x = 0; x < 16; x++) {
            const d = Math.hypot(x - 7.5, y - 7.5) + noise(x * 0.7, y * 0.7) * 3;
            if (d < 8) p(x, y, 1, 1, `rgba(255,255,255,${d < 5 ? 1 : 0.55})`);
          }
      }),
    );
  const smoke = (x, y, z, n = 8, c = '#efe6de', size = 1) => {
    for (let i = 0; i < n; i++) {
      const m = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: pm, color: new THREE.Color(c).lerp(new THREE.Color(R.sky[1]), 0.25), transparent: true, depthWrite: false }),
      );
      m.userData = { x, y, z, f: i / n, size };
      puffs.push(m);
      scene.add(m);
    }
  };
  r.updates.push((t, cam) => {
    for (const m of puffs) {
      const u = m.userData,
        f = (t * 0.1 + u.f) % 1;
      m.visible = Math.abs(u.z - cam.z + 30) < 120;
      m.position.set(u.x + f * f * 2.6 + Math.sin(f * 8 + u.f * 6) * 0.15, u.y + f * 5.4 * u.size, u.z);
      m.scale.setScalar((0.7 + f * 2.9) * u.size);
      m.material.opacity = 0.42 * Math.min(1, f * 8) * (1 - f);
      m.material.rotation = f * 2 + u.f * 6;
    }
  });
  const fire = (s, off, light) => {
    const x = X(s, off),
      y = Y(x, s);
    const fl = [
      ['#ff6a1f', 0.46, 1.25, 2.4],
      ['#ffb02e', 0.3, 0.95, 3],
      ['#fff0a0', 0.16, 0.55, 3.4],
    ].map(([c, a, h, b]) => {
      const m = new THREE.Group();
      for (let i = 0; i < 4; i++) {
        const q = new THREE.Mesh(
          new THREE.ConeGeometry(a * (0.5 + (i % 2) * 0.3), h * (0.7 + (i % 3) * 0.2), 5),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(b) }),
        );
        q.position.set(Math.cos(i * 1.7) * a * 0.55, h * 0.4, Math.sin(i * 1.7) * a * 0.55);
        m.add(q);
      }
      m.position.set(x, y + 0.1, -s);
      scene.add(m);
      return m;
    });
    for (let i = 0; i < 9; i++)
      B.ball(0.2, i % 2 ? '#6e6b74' : '#57545e', x + Math.sin(i * 0.7) * 0.85, y + 0.08, -s + Math.cos(i * 0.7) * 0.85, [1.2, 0.8, 1]);
    for (let i = 0; i < 4; i++)
      B.rod([x + Math.cos(i * 1.6) * 0.62, y + 0.05, -s + Math.sin(i * 1.6) * 0.62], [x, y + 0.5, -s], 0.08, '#3f2720', 0.05);
    smoke(x, y + 1.3, -s, 7, '#d8cfd0', 0.9);
    let l;
    if (light) {
      l = new THREE.PointLight('#ff8a3c', 70, 22, 1.7);
      l.position.set(x, y + 1.7, -s);
      scene.add(l);
    }
    r.updates.push((t) => {
      fl.forEach((m, i) => {
        m.scale.set(1, 1 + Math.sin(t * (11 + i * 4) + s) * 0.2, 1);
        m.rotation.y = t * (1.5 + i);
      });
      if (l) l.intensity = 70 * (1 + Math.sin(t * 13 + s) * 0.13 + Math.sin(t * 23) * 0.09);
    });
  };
  r.updates.push((t, cam) => {
    const s = -cam.z;
    for (const q of r.chunks) {
      q.m.visible = q.s - s < q.reach && q.s - s > -45;
      if (q.small) q.m.count = Math.ceil(q.n * quality.plants);
    }
  });
  R.build({ r, R, scene, rand, B, G, X, Y, folk, smoke, fire, inst, drift });
  scene.add(B.mesh());
  if (G.p.length) scene.add(G.mesh(MAT.glow));
  /** Gives the graphics memory back. The shared materials stay: the next reach uses them again. */
  r.free = (keep = () => false) => {
    const shared = new Set(Object.values(MAT));
    scene.traverse((o) => {
      o.geometry?.dispose();
      if (o.isInstancedMesh) o.dispose();
      if (o.isLight) o.dispose?.();
      for (const m of [o.material].flat()) {
        if (!m || shared.has(m)) continue;
        m.map?.dispose();
        if (!keep(m)) m.dispose();
      }
    });
    scene.clear();
  };
  return r;
}
