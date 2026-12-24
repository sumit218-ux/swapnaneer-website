/* Swapnaneer concept model. Units are metres. One source for the live 3D view, the stills and the videos. */
window.SapnaScene = (() => {
  const T = THREE;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rr = (a, b) => a + rnd() * (b - a);

  function noiseTex(base, spread, size, rep, lines) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'); g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, size, size);
    for (let i = 0; i < size * size / 5; i++) {
      const d = (rnd() - .5) * spread; g.fillStyle = `rgba(${base.map(v => Math.max(0, Math.min(255, v + d | 0)))},.7)`;
      g.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 3, 1 + rnd() * 3);
    }
    if (lines) { g.strokeStyle = lines[1]; g.lineWidth = lines[2] || 2; for (let i = 0; i <= lines[0]; i++) { const p = i * size / lines[0]; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, size); if (!lines[3]) { g.moveTo(0, p); g.lineTo(size, p); } g.stroke(); } }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  }
  function skyTex(dusk) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
    const l = g.createLinearGradient(0, 0, 0, 512);
    (dusk ? [[0, '#27406f'], [.3, '#5b6da0'], [.42, '#c98f97'], [.482, '#efb183'], [.52, '#efb183'], [.56, '#8d7f7a'], [1, '#4a4a4c']]
          : [[0, '#2a6bb0'], [.25, '#4f94cf'], [.42, '#a3cbe8'], [.485, '#d5e2e4'], [.52, '#d5e2e4'], [.56, '#a9ad98'], [1, '#8b8c78']]).forEach(s => l.addColorStop(...s));
    g.fillStyle = l; g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 26; i++) { // soft cloud banks
      const x = rnd() * 1024, y = rr(120, 225), w = rr(40, 130);
      for (let k = 0; k < 14; k++) { const r = rr(8, 24), py = y + rr(-7, 7), p0 = x + rr(-w, w); for (const px of [p0 - 1024, p0, p0 + 1024]) { const q = g.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, dusk ? 'rgba(255,205,180,.16)' : 'rgba(255,255,255,.22)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.save(); g.translate(px, py); g.scale(3.2, .42); g.translate(-px, -py); g.fillStyle = q; g.fillRect(px - r, py - r, 2 * r, 2 * r); g.restore(); } }
    }
    const t = new T.CanvasTexture(c); t.mapping = T.EquirectangularReflectionMapping; t.encoding = T.sRGBEncoding; return t;
  }

  function kit(scene, dusk) {
    const std = (color, rough = .85, metal = 0, x = {}) => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...x });
    const M = {
      wall: std('#7a6656'), wall2: std('#5d5148'), terra: std('#33292a'), slab: std('#e6e0d3'), cream: std('#d9d0bd'), pot: std('#9a4a2e'), tile: std('#7b4a35'), dark: std('#3a3f42', .6), grey: std('#8f918d'),
      glass: std('#33525c', .08, .75), lit: std('#c98b4a', .4, 0, { emissive: '#ff9d42', emissiveIntensity: dusk ? 1.5 : 0 }),
      rail: std('#a9ccd0', .1, .3, { transparent: true, opacity: .42 }), metal: std('#c9ccce', .35, .8), wood: std('#94663f', .6), wood2: std('#c39a6c', .55),
      white: std('#fbfaf7', .6), sofa: std('#2f6b6b', .95), cloth: std('#e9e2d4', 1), marig: std('#e9a21d', .9), stone: std('#cfc8ba', .5), black: std('#1d2022', .35),
      hedge: std('#3f6d2f', 1), h1: std('#d8c39b'), h2: std('#c7d3cf'), h3: std('#d9a98c'), h4: std('#ece6d8'), kerb: std('#d8d5cb'), blue: std('#2f7fb0', .7), red: std('#cc4a35', .7),
      water: std('#0f6f80', .08, .3), tyre: std('#17181a', .9), c1: std('#e8e9ea', .25, .3), c2: std('#8e1f22', .25, .4), c3: std('#29414f', .25, .5), c4: std('#a7abad', .25, .6)
    };
    if (!dusk) M.lit = M.glass;
    const bag = new Map(), geo = new T.BoxGeometry(1, 1, 1), cyl = new T.CylinderGeometry(.5, .5, 1, 18);
    const st = { cur: new T.Matrix4() }, m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
    const push = (g, mat, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) => {
      const key = mat + (g === geo ? 'b' : 'c'); if (!bag.has(key)) bag.set(key, { g, mat, list: [] });
      m.compose(new T.Vector3(x, y + h / 2, z), q.setFromEuler(e.set(rx, ry, rz)), new T.Vector3(w, h, d));
      bag.get(key).list.push(new T.Matrix4().multiplyMatrices(st.cur, m));
    };
    return {
      M, st, box: (...a) => push(geo, ...a), cyl: (...a) => push(cyl, ...a),
      flush() { for (const { g, mat, list } of bag.values()) { const im = new T.InstancedMesh(g, M[mat], list.length); list.forEach((x, i) => im.setMatrixAt(i, x)); im.castShadow = mat !== 'rail' && mat !== 'water'; im.receiveShadow = true; im.frustumCulled = false; scene.add(im); } bag.clear(); }
    };
  }

  /* one tower: ground floor of stilt parking and lobby, then n flat levels. Front faces +z */
  function tower(k, x, z, ry, n) {
    const { box, cyl, st } = k; st.cur = new T.Matrix4().makeRotationY(ry).setPosition(x, 0, z);
    const W = 26, D = 17, g = 3.7, h = 3.1, top = g + n * h;
    for (let i = -3; i <= 3; i++) for (const zz of [-7.6, 0, 7.6]) if (i || zz) box('wall2', i * 4.1, 0, zz, .6, g, .6);
    box('glass', 0, 0, 5.2, 6.4, g - .3, 5); box('terra', -3.6, 0, 6, .7, g, 5.4); box('terra', 3.6, 0, 6, .7, g, 5.4);
    box('slab', 0, 3, 9.8, 8.4, .28, 3.4); box('stone', 0, 0, 9.6, 7.4, .16, 3.6); box('wall2', 0, 0, -3, 7, g, 8);
    for (const c of [-10.2, -6.2, 6.2, 10.2]) car(k, c, 3.6, Math.PI / 2 * 0, 'c' + (1 + (rnd() * 4 | 0)));
    box('wall', 0, g, 0, W, n * h, D);
    for (let f = 0; f < n; f++) {
      const y = g + f * h; box('slab', 0, y - .12, 0, W + .3, .24, D + .3);
      for (const s of [1, -1]) {
        const zf = s * D / 2, on = () => rnd() < .55 ? 'lit' : 'glass';
        for (const bx of [-9.4, 9.4]) {
          box('slab', bx, y - .15, zf + s * .85, 6, .3, 1.75); box('rail', bx, y + .15, zf + s * 1.66, 5.7, .95, .05); box('metal', bx, y + 1.1, zf + s * 1.66, 5.8, .07, .09);
          box('terra', bx + (bx > 0 ? 3 : -3), y, zf + s * .85, .28, h, 1.75);
          box('dark', bx - Math.sign(bx) * .4, y + .15, zf, 3.5, 2.4, .16); box(on(), bx - Math.sign(bx) * .4 - .85, y + .22, zf, 1.6, 2.26, .24); box('glass', bx - Math.sign(bx) * .4 + .85, y + .22, zf, 1.6, 2.26, .22);
          if (rnd() < .5) { box('pot', bx + 2, y + .15, zf + s * 1.2, .4, .4, .4); box('hedge', bx + 2, y + .5, zf + s * 1.2, .6, .7, .6, rnd()); }
        }
        for (const wx of [-4.4, 4.4]) { box('slab', wx, y + .82, zf, 2.3, 1.74, .3); box(on(), wx - .47, y + .94, zf + s * .02, .86, 1.5, .34); box('glass', wx + .47, y + .94, zf + s * .02, .86, 1.5, .34); box('slab', wx, y + 2.56, zf + s * .35, 2.7, .12, .8); }
        box('glass', 0, y + .3, zf + s * .02, 1.9, 2.5, .3);
        for (const zz of [-4.6, 4.6]) { const xs = s * W / 2; box('slab', xs, y + .82, zz, .3, 1.74, 2.5); box(on(), xs + s * .02, y + .94, zz - .5, .34, 1.5, .94); box('glass', xs + s * .02, y + .94, zz + .5, .34, 1.5, .94); box('slab', xs + s * .35, y + 2.56, zz, .8, .12, 2.9); }
        box('glass', s * W / 2, y + 1.3, 0, .3, .8, 1.1);
      }
    }
    for (const s of [1, -1]) { for (const fx of [-2.2, -1.25, 1.25, 2.2]) box('terra', fx, g, s * (D / 2 + .3), .34, n * h + 1.6, .7); box('terra', 0, top + 1.3, s * (D / 2 + .3), 4.75, .4, .7); box('wall2', s * W / 2, g, 0, .24, n * h, 3); }
    for (const zz of [-D / 2, D / 2]) box('terra', W / 2 + .1, 0, zz, 1, top + 4.2, 1); box('terra', W / 2 + .1, top + 3.5, 0, 1, .9, D + 1); // tall end frame, as on the billboard
    box('slab', 0, top - .1, 0, W + .7, .3, D + .7);
    for (const s of [1, -1]) { box('wall', 0, top, s * D / 2, W, 1.15, .22); box('wall', s * W / 2, top, 0, .22, 1.15, D); }
    box('wall2', 0, top, 0, 7, 3, 7); box('terra', 0, top + 3, 0, 7.8, .28, 7.8); cyl('white', -1.8, top + 3.28, 0, 2.2, 1.9, 2.2); cyl('white', 1.8, top + 3.28, 0, 2.2, 1.9, 2.2);
    for (let i = 0; i < 4; i++) box('blue', 6 + i * 1.7, top + .7, -3, 1.5, .08, 3.4, 0, .35);
    for (let i = 0; i < 9; i++) box('wood', -10.8 + i * .75, top + 2.5, 2.5, .12, .16, 6); for (const a of [-10.8, -4.8]) for (const b of [0, 5]) box('wood', a, top, b, .2, 2.5, .2);
    st.cur = new T.Matrix4();
  }

  let carParts;
  function car(k, x, z, ry, col) { (k.cars ||= []).push({ m: new T.Matrix4().multiplyMatrices(k.st.cur, new T.Matrix4().makeRotationY(ry).setPosition(x, 0.02, z)), col }); }
  function flushCars(k, scene) {
    const ext = (pts, w) => { const s = new T.Shape(); pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); const g = new T.ExtrudeGeometry(s, { depth: w, bevelEnabled: true, bevelSize: .07, bevelThickness: .1, bevelSegments: 2 }); g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2); return g; };
    const body = ext([[-1.95, .35], [1.95, .35], [2.0, .75], [1.75, .95], [.95, 1.02], [-1.7, 1.06], [-2, .9]], 1.5), cab = ext([[-1.6, 1.0], [.95, 1.0], [.3, 1.5], [-1.2, 1.52]], 1.25), wheel = new T.CylinderGeometry(.33, .33, 1.76, 16); wheel.rotateZ(Math.PI / 2);
    const cols = {}; for (const c of k.cars || []) (cols[c.col] ||= []).push(c.m);
    const inst = (g, mat, ms) => { const im = new T.InstancedMesh(g, mat, ms.length); ms.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im); };
    for (const c in cols) inst(body, k.M[c], cols[c]);
    const all = (k.cars || []).map(c => c.m); if (!all.length) return; inst(cab, k.M.glass, all);
    inst(wheel, k.M.tyre, all.flatMap(m => [1.22, -1.22].map(z => m.clone().multiply(new T.Matrix4().makeTranslation(0, .33, z)))));
  }

  /* trees are clouds of small leaves with outward normals, so they shade softly */
  function leafGeo(clusters, n, size) {
    const P = [], N = [], C = [], c = new T.Color(), v = new T.Vector3(), u = new T.Vector3(), w = new T.Vector3();
    for (let i = 0; i < n; i++) {
      const k = clusters[i % clusters.length]; v.set(rnd() - .5, rnd() - .5, rnd() - .5).normalize(); const r = Math.pow(rnd(), .3);
      const p = new T.Vector3(k[0] + v.x * k[3] * r, k[1] + v.y * k[4] * r, k[2] + v.z * k[3] * r);
      u.set(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(size * rr(.6, 1.2)); w.set(rnd() - .5, rnd() - .5, rnd() - .5).cross(u).normalize().multiplyScalar(size * .55);
      const q = [[-1, 0], [0, -1], [1, 0], [-1, 0], [1, 0], [0, 1]]; c.setHSL(rr(.22, .29), rr(.38, .5), rr(.17, .3) * (.72 + .5 * (v.y * .5 + .5)));
      const nn = v.clone(); nn.y += .55; nn.normalize();
      for (const [a, b] of q) { P.push(p.x + u.x * a + w.x * b, p.y + u.y * a + w.y * b, p.z + u.z * a + w.z * b); N.push(nn.x, nn.y, nn.z); C.push(c.r, c.g, c.b); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return g;
  }
  function palmGeo() {
    const P = [], N = [], C = [], c = new T.Color();
    for (let f = 0; f < 17; f++) {
      const a = f / 17 * 6.283 * 1.0 + rr(-.1, .1), lift = rr(.05, .75), L = rr(3, 3.8), dir = [Math.cos(a), Math.sin(a)]; c.setHSL(.25, .42, rr(.2, .3));
      const at = t => [dir[0] * L * t, Math.sin(lift) * L * t - 2.3 * t * t * (1.25 - lift * .6), dir[1] * L * t];
      for (let i = 1; i < 22; i++) for (const s of [1, -1]) { const t = i / 22, p = at(t), p2 = at(t + .05), l = .85 * Math.sin(Math.PI * Math.min(1, t * .85 + .12)); const tip = [p2[0] - dir[1] * s * l + dir[0] * .3, p2[1] - .35 * l, p2[2] + dir[0] * s * l + dir[1] * .3]; for (const v of [p, p2, tip]) { P.push(...v); N.push(0, 1, 0); C.push(c.r, c.g, c.b); } }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return g;
  }
  // leaves are flat cards: shade both sides with the same outward normal
  const leafMat = x => { const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: T.DoubleSide, envMapIntensity: .5, ...x }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; return m; };
  function plants(k, scene, leaves) {
    const lm = leafMat();
    const kinds = [leafGeo([[0, 5.2, 0, 2.2, 1.7], [1.3, 4.4, .6, 1.5, 1.2], [-1.3, 4.5, -.5, 1.6, 1.2], [.2, 4.3, -1.4, 1.4, 1.1], [-.4, 4.2, 1.4, 1.4, 1.1]], leaves, .27), leafGeo([[0, 4.6, 0, 1.4, 2.4], [.3, 3.4, .3, 1.3, 1.4]], leaves * .7 | 0, .25), palmGeo()];
    const at = [[], [], []]; const put = (kind, x, z, s = 1) => at[kind].push([x, z, s * rr(.85, 1.15), rnd() * 6.28]);
    for (const z of [50, 40, 30]) for (const x of [-7.4, 7.4]) put(2, x, z, 1.1);
    for (let i = -3; i <= 3; i++) { put(i & 1 ? 0 : 1, i * 9.2, -24.5); put(0, -31.5, i * 7.4); put(0, 31.5, i * 7.4); }
    for (const [x, z] of [[-20, 23], [-13, 24], [13, 24], [21, 23], [-25, 12], [25, 12], [-22, -14], [22, -14]]) put(rnd() < .4 ? 1 : 0, x, z, .85);
    for (let i = -9; i <= 9; i++) { put(i % 3 ? 0 : 2, i * 8.6, -58.5, .95); if (Math.abs(i) > 1) put(i % 2 ? 1 : 0, i * 8.4, 57, .8); }
    for (let i = -6; i <= 6; i++) { put(1, -77.5, i * 8.5, .9); put(1, 77.5, i * 8.5, .9); }
    for (let i = 0; i < 130; i++) { const a = rnd() * 6.283, d = rr(105, 260), x = Math.cos(a) * d * 1.15, z = Math.sin(a) * d; if (z > 55 && z < 84) continue; put(rnd() < .35 ? 2 : 0, x, z, rr(1, 1.5)); }
    kinds.forEach((g, i) => { const im = new T.InstancedMesh(g, lm, at[i].length), d = new T.Object3D(); at[i].forEach(([x, z, s, r], j) => { d.position.set(x, i === 2 ? 6.6 * s : 0, z); d.scale.setScalar(s); d.rotation.y = r; d.updateMatrix(); im.setMatrixAt(j, d.matrix); if (i === 2) { k.cyl('wood2', x, 0, z, .32 * s, 6.7 * s, .32 * s); } else k.cyl('wood', x, 0, z, .3 * s, 4 * s, .3 * s); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im); });
    const fl = leafGeo([[0, .35, 0, .8, .35]], 90, .13), beds = []; for (let i = 0; i < 34; i++) { beds.push([-5.4, 52 - i * .7], [5.4, 52 - i * .7]); }
    const im = new T.InstancedMesh(fl, lm, beds.length), d = new T.Object3D(); beds.forEach(([x, z], j) => { d.position.set(x, 0, z); d.rotation.y = rnd() * 6; d.updateMatrix(); im.setMatrixAt(j, d.matrix); im.setColorAt(j, new T.Color(j % 5 < 2 ? '#ffb52e' : '#dfffd0').multiplyScalar(j % 5 < 2 ? 3.2 : 1)); }); im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
  }

  function sign(text, w, h, fg, bg) { const c = document.createElement('canvas'); c.width = 1024; c.height = 1024 * h / w | 0; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.font = `700 ${c.height * .92 | 0}px Philosopher, Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 512, c.height * .54, 960); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: .5 })); }

  const TOWERS = [[-50, 39, 0, 7], [50, 39, 0, 7], [-56, -2, Math.PI / 2, 8], [56, -2, -Math.PI / 2, 8], [-45, -43, 0, 8], [0, -44, 0, 8], [45, -43, 0, 8]];

  function society(renderer, { dusk = false, leaves = 1100, skip = -1, shadow = 2048 } = {}) {
    seed = 7; const scene = new T.Scene(), sky = skyTex(dusk); scene.background = sky; scene.backgroundIntensity = dusk ? 1.15 : 1.6; scene.fog = new T.Fog(new T.Color(dusk ? '#efb183' : '#d5e2e4').multiplyScalar(dusk ? 1.15 : 1.6), 150, 490);
    const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(sky).texture; pm.dispose();
    const k = kit(scene, dusk), { box, cyl } = k;
    const ground = (map, x, z, w, d, y, rough = .95) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshStandardMaterial({ map, roughness: rough })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; scene.add(m); return m; };
    ground(noiseTex([126, 132, 92], 50, 256, [60, 60]), 0, 0, 1000, 1000, -.06);
    const asphalt = (a, b) => noiseTex([92, 94, 97], 34, 256, [a, b]), pave = (a, b) => noiseTex([206, 192, 170], 26, 256, [a, b], [4, 'rgba(120,100,80,.4)', 2]), lawn = (a, b) => noiseTex([70, 104, 46], 50, 256, [a, b]);
    ground(pave(40, 30), 0, 0, 160, 120, 0); ground(asphalt(60, 3), 0, 71, 700, 13, -.01);
    for (let i = -40; i < 40; i++) box('white', i * 7, -.01, 71, 3, .03, .16);
    ground(asphalt(3, 8), 0, 46.5, 7.6, 37, .02); // entry drive, then a ring road round the garden
    ground(asphalt(20, 2), 0, 29.5, 82, 6.4, .025); ground(asphalt(20, 2), 0, -29, 82, 6.4, .025); ground(asphalt(2, 14), -38, 0, 6.4, 53, .03); ground(asphalt(2, 14), 38, 0, 6.4, 53, .03);
    ground(lawn(14, 11), 0, 0, 67, 50, .06);
    for (const s of [1, -1]) { box('kerb', 0, 0, s * 25, 67.6, .16, .3); box('kerb', s * 33.6, 0, 0, .3, .16, 50); ground(lawn(8, 4), s * 38, 53.5, 60, 6, .05); }
    ground(lawn(34, 2), 0, -56.5, 158, 6, .05);
    ground(pave(3, 12), 0, 13.5, 6, 23, .1); ground(pave(14, 2), 0, -13, 64, 3, .1); ground(pave(2, 6), -17, 6, 3, 38, .1); ground(pave(2, 6), 17, 6, 3, 38, .1);
    // water court
    box('stone', 0, 0, -3, 25, .32, 13); box('water', 0, .05, -3, 23, .29, 11); for (let i = 0; i < 5; i++) cyl('stone', -8 + i * 4, .2, -3, 1.4, .28, 1.4);
    for (const x of [-10, -5, 5, 10]) { box('wood', x, .4, 5.2, 2.2, .09, .55); box('dark', x - .9, 0, 5.2, .08, .42, .5); box('dark', x + .9, 0, 5.2, .08, .42, .5); box('wood', x, .75, 5.48, 2.2, .35, .06, 0, .15); }
    // pavilion
    for (const x of [-5, -1.7, 1.7, 5]) for (const z of [-21, -16.5]) box('slab', x, 0, z, .35, 3.2, .35); box('tile', 0, 3.2, -18.75, 12.4, .3, 6.6); box('stone', 0, 0, -18.75, 12, .22, 6.4); box('wood2', 0, 3.05, -18.75, 11.6, .15, 6);
    // play corner
    ground(noiseTex([214, 140, 84], 24, 128, [6, 6]), 25.5, 4, 11, 13, .11); box('blue', 24, 0, 1, .16, 2.6, .16); box('blue', 26, 0, 1, .16, 2.6, .16); box('blue', 24, 0, 3, .16, 2.6, .16); box('blue', 26, 0, 3, .16, 2.6, .16); box('marig', 25, 1.4, 2, 2.2, .12, 2.2); box('red', 25, 2.6, 2, 2.5, .14, 2.5); box('marig', 25, -.05, 4.7, .8, .1, 3.6, 0, .42 ); box('red', 28.5, 2.3, 7, .12, .12, 4); for (const z of [5, 9]) { box('red', 28.1, 0, z, .12, 2.4, .12, 0, 0, -.15); box('red', 28.9, 0, z, .12, 2.4, .12, 0, 0, .15); } for (const z of [6.2, 7.8]) { box('dark', 28.5, .6, z, .04, 1.7, .04); box('blue', 28.5, .55, z, .3, .07, .6); }
    // lamps and hedges
    for (const [x, z] of [[-4.6, 47], [4.6, 47], [-4.6, 36], [4.6, 36], [-12, 25.6], [12, 25.6], [-28, 25.6], [28, 25.6], [-13.5, -10.5], [13.5, -10.5], [-13.5, 4.5], [13.5, 4.5], [-34, -10], [34, -10], [-34, 12], [34, 12]]) { box('dark', x, 0, z, .11, 4, .11); box(dusk ? 'lit' : 'white', x, 4, z, .42, .34, .42); }
    for (const s of [1, -1]) { box('hedge', s * 18.6, 0, 24, 27, .75, .7); box('hedge', s * 32.8, 0, 0, .7, .75, 47); }
    // boundary and gate
    for (const s of [1, -1]) { box('cream', s * 79.6, 0, 0, .3, 2.1, 121); for (let i = -10; i <= 10; i++) box('terra', s * 79.6, 0, i * 6, .6, 2.4, .6); box('cream', s * 45.5, 0, 60.4, 68.5, 2.1, .3); for (let i = 0; i < 12; i++) box('terra', s * (14 + i * 6), 0, 60.4, .6, 2.4, .6); }
    box('cream', 0, 0, -60.4, 160, 2.1, .3);
    for (const s of [1, -1]) { box('terra', s * 6.6, 0, 60.4, 2, 7, 2); box('slab', s * 9.8, 0, 60.4, 3.6, 3.4, 2.6); box('glass', s * 9.8, 1, 61.72, 2.4, 1.5, .1); box('glass', s * 9.8, 1, 59.08, 2.4, 1.5, .1); box('slab', s * 9.8, 3.4, 60.4, 4.4, .22, 3.6); box('dark', s * 4.9, 0, 57.2, .1, 1.7, 4.6); for (let i = 0; i < 9; i++) box('metal', s * 4.9, .2, 55.2 + i * .5, .14, 1.4, .06); }
    box('slab', 0, 6.2, 60.4, 17.4, 1.7, 2.4); box('terra', 0, 7.9, 60.4, 18.2, .25, 3); box('wood', 0, 6.05, 60.4, 11, .15, 2.2);
    for (const s of [1, -1]) { const p = sign('SWAPNANEER', 10, 1.35, '#0d3b3e', '#f8f5ee'); p.position.set(0, 7.03, 60.4 + s * 1.22); if (s < 0) p.rotation.y = Math.PI; scene.add(p); }
    TOWERS.forEach((t, i) => i !== skip && tower(k, ...t));
    for (const [x, z, r, c] of [[-24, 30.6, 1.57, 'c2'], [20, 28.4, -1.57, 'c1'], [-38.9, -8, 0, 'c4'], [38.9, 10, 0, 'c3'], [-32, 73.5, 1.57, 'c4'], [30, 68.6, -1.57, 'c2'], [64, 73.5, 1.57, 'c1']]) car(k, x, z, r, c);
    // neighbourhood: low houses, purely illustrative
    for (let i = 0; i < 210; i++) { const a = rnd() * 6.283, d = rr(112, 330), x = Math.cos(a) * d * 1.2, z = Math.sin(a) * d; if (Math.abs(z - 71) < 17 || (Math.abs(x) < 92 && Math.abs(z) < 74)) continue; if (z > 60 && Math.abs(x) < 60 && z < 135) continue; const f = 1 + (rnd() * 3 | 0), w = rr(8, 13), dd = rr(8, 12), r = rr(-.15, .15), m = 'h' + (1 + (rnd() * 4 | 0)), H = f * 3.1; box(m, x, 0, z, w, H, dd, r); box('slab', x, H, z, w + .6, .2, dd + .6, r); box('wall2', x + 1, H, z, 3, 2.3, 3, r); for (let q = 0; q < f; q++) for (const u of [-.28, .28]) { box('dark', x + w * u, q * 3.1 + 1, z, 1.4, 1.3, dd + .1, r); box('dark', x, q * 3.1 + 1, z + dd * u, w + .1, 1.3, 1.4, r); } }
    plants(k, scene, leaves); k.flush(); flushCars(k, scene);
    // lights
    const sun = new T.DirectionalLight(dusk ? '#ffb27a' : '#ffe9c8', dusk ? 1.1 : 3.1); sun.position.set(...(dusk ? [-150, 42, 90] : [-95, 105, 110])); sun.castShadow = true; sun.shadow.mapSize.set(shadow, shadow); const s = sun.shadow.camera; s.left = -120; s.right = 120; s.top = 105; s.bottom = -95; s.near = 10; s.far = 420; sun.shadow.bias = -.0004; sun.shadow.normalBias = .12; scene.add(sun);
    return { scene, sun, kit: k };
  }

  /* sample 3 BHK. Same wall data draws the plan on the page. x across, z towards the balcony */
  const FLAT = {
    w: [[.6, 0, 12, 0, [[6.6, 7.7, 'd']]], [.6, 9, 12, 9, [[1.4, 3.2, 'w'], [4.8, 7.8, 's'], [9.4, 11.3, 'w']]], [.6, 0, .6, 9, [[.8, 1.9, 'w'], [3.3, 3.9, 'v'], [6, 7.6, 'w']]], [12, 0, 12, 9, [[1, 2.6, 'w'], [4.2, 4.8, 'v'], [6.4, 7.9, 'w']]],
      [4, 0, 4, 9, [[.55, 2.05, 'o'], [3.2, 4, 'd'], [4.95, 5.85, 'd']]], [8.6, 0, 8.6, 9, [[2.5, 3.4, 'd'], [5.6, 6.6, 'd']]], [.6, 2.6, 4, 2.6, []], [.6, 4.7, 4, 4.7, []], [8.6, 3.6, 12, 3.6, []], [8.6, 5.4, 12, 5.4, [[10.8, 11.6, 'd']]]]
  };
  const FP = [0, 3.7 + 3.1 * 5, -44]; // sixth level of the middle rear tower, facing the garden
  function flat(renderer, opt = {}) {
    const S = society(renderer, { skip: 5, leaves: 500, ...opt }), { scene } = S, k = S.kit = kit(scene, false), { box, cyl, st } = k, H = 2.95;
    const O = new T.Vector3(FP[0] - 6.3, FP[1], FP[2] - .5); st.cur = new T.Matrix4().setPosition(O);
    const add = m => { m.position.add(O); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
    const floor = (tex, x0, z0, x1, z1, rough, y = .012) => { const m = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), new T.MeshStandardMaterial({ map: tex, roughness: rough, metalness: .02, envMapIntensity: .8 })); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); add(m); m.castShadow = false; };
    k.M.iw = new T.MeshStandardMaterial({ color: '#f4efe4', roughness: .95 }); k.M.accent = new T.MeshStandardMaterial({ color: '#a9bfb5', roughness: .95 }); k.M.curtain = new T.MeshStandardMaterial({ color: '#efe3cb', roughness: 1, side: T.DoubleSide }); k.M.bulb = new T.MeshStandardMaterial({ color: '#fff', emissive: '#ffdca8', emissiveIntensity: 2 }); k.M.ig = new T.MeshBasicMaterial({ color: '#dff0f2', transparent: true, opacity: .07 });
    box('slab', 6.3, -.3, 5.2, 12.2, .3, 10.6); box('white', 6.3, H, 4.5, 12.2, .25, 9.4); box('slab', 6.3, H + .25, 5.2, 13, .2, 10.8);
    for (const [x0, z0, x1, z1, ops] of FLAT.w) {
      const v = x0 === x1, a0 = v ? z0 : x0, a1 = v ? z1 : x1, c = v ? x0 : z0, th = .16; const seg = (a, b, y, h, m = 'iw', t = th) => b > a && h > 0 && (v ? box(m, c, y, (a + b) / 2, t, h, b - a) : box(m, (a + b) / 2, y, c, b - a, h, t));
      let p = a0 - .08; for (const [a, b, t] of ops) { seg(p, a, 0, H); const s = { w: .9, v: 1.7 }[t] || 0, e = t === 'd' ? 2.15 : t === 's' ? 2.45 : 2.3; seg(a, b, 0, s); seg(a, b, e, H - e); p = b;
        if (t === 'd') { seg(a - .06, a, 0, e + .06, 'wood', .22); seg(b, b + .06, 0, e + .06, 'wood', .22); seg(a - .06, b + .06, e, .07, 'wood', .22); }
        if (t === 'w' || t === 's' || t === 'v') { const n = t === 's' ? 3 : 2; for (let i = 0; i <= n; i++) { const q = a + (b - a) * i / n; seg(q - .025, q + .025, s, e - s, 'dark', .1); } seg(a, b, s, .05, 'dark', .1); seg(a, b, e - .05, .05, 'dark', .1); seg(a, b, s, e - s, 'ig', .02); } }
      seg(p, a1 + .08, 0, H);
    }
    const tile = noiseTex([228, 220, 205], 9, 512, [7, 10], [1, 'rgba(150,135,115,.55)', 3]), wood = noiseTex([172, 126, 84], 26, 512, [2, 3], [4, 'rgba(90,55,30,.55)', 3, 1]);
    floor(tile, 4, 0, 8.6, 9, .22); floor(wood, 8.6, 5.4, 12, 9, .5); floor(wood, 8.6, 0, 12, 3.6, .5); floor(wood, .6, 4.7, 4, 9, .5); floor(tile, .6, 0, 4, 4.7, .3); floor(tile, 8.6, 3.6, 12, 5.4, .3); floor(noiseTex([176, 164, 146], 20, 256, [8, 3], [2, 'rgba(90,80,70,.5)', 3]), 4, 9, 8.6, 10.6, .7);
    // balcony
    box('rail', 6.3, .1, 10.55, 4.6, 1, .04); box('metal', 6.3, 1.1, 10.55, 4.7, .06, .08); box('terra', 4, 0, 9.9, .16, H, 1.4); box('terra', 8.6, 0, 9.9, .16, H, 1.4);
    // skirting-level furniture. rounded boxes for soft things
    const soft = (mat, x, y, z, w, h, d, r = .09, ry = 0) => { r = Math.min(r, h / 2.05, w / 2.05, d / 2.05); const s = new T.Shape(), a = w / 2 - r, b = d / 2 - r; s.moveTo(-a, -b - 0); s.absarc(a, -b, .001, -1.57, 0); s.absarc(a, b, .001, 0, 1.57); s.absarc(-a, b, .001, 1.57, 3.14); s.absarc(-a, -b, .001, 3.14, 4.71); const g = new T.ExtrudeGeometry(s, { depth: Math.max(.001, h - 2 * r), bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 5 }); g.rotateX(-Math.PI / 2); g.translate(0, r, 0); const m = new T.Mesh(g, k.M[mat]); m.position.set(x, y, z); m.rotation.y = ry; return add(m); };
    box('wood', 7.15, 0, .02, 1.14, 2.2, .05); box('metal', 7.55, 1, .07, .04, .3, .05);
    // living: sofa on the left wall, tv on the right wall
    soft('sofa', 4.62, .14, 7.2, .95, .34, 2.5); soft('sofa', 4.27, .3, 7.2, .3, .62, 2.5, .12); for (const z of [5.98, 8.42]) soft('sofa', 4.62, .14, z, .95, .52, .22); for (const z of [6.65, 7.75]) soft('sofa', 4.72, .44, z, .78, .18, 1.05, .08); soft('marig', 4.52, .62, 6.35, .16, .42, .42, .08, .2); soft('cloth', 4.52, .62, 8.05, .16, .42, .42, .08, -.2);
    soft('cloth', 6.0, .014, 7.2, 2.0, .025, 2.6, .012); soft('wood2', 6.0, .34, 7.2, .65, .06, 1.15, .03); for (const a of [-.24, .24]) for (const b of [-.48, .48]) box('dark', 6 + a, .02, 7.2 + b, .04, .33, .04); soft('white', 6, .4, 7, .2, .09, .2, .04); 
    box('wood', 8.33, .22, 7.75, .36, .38, 1.9); box('black', 8.44, .95, 7.75, .04, .82, 1.45); for (let i = 0; i < 17; i++) box('wood2', 8.5, .02, 6.78 + i * .125, .05, 2.8, .055);
    // dining
    soft('wood', 6.2, .7, 3.9, 1.0, .06, 1.7, .03); for (const a of [-.4, .4]) for (const b of [-.7, .7]) box('wood', 6.2 + a, 0, 3.9 + b, .07, .71, .07); for (const s of [-1, 1]) for (const b of [-.45, .45]) { soft('cloth', 6.2 + s * .72, .42, 3.9 + b, .44, .08, .46, .04); soft('cloth', 6.2 + s * .95, .5, 3.9 + b, .06, .5, .46, .03); for (const u of [-.17, .17]) for (const v of [-.18, .18]) box('wood', 6.2 + s * .72 + u, 0, 3.9 + b + v, .035, .43, .035); }
    for (const b of [-.5, 0, .5]) { box('dark', 6.2, 2.0, 3.9 + b, .012, .95, .012); cyl('marig', 6.2, 1.78, 3.9 + b, .26, .2, .26); cyl('bulb', 6.2, 1.75, 3.9 + b, .16, .05, .16); } cyl('pot', 6.2, .76, 3.9, .16, .22, .16);
    // kitchen
    box('sofa', 2.3, .1, .4, 3.2, .76, .6); box('stone', 2.3, .86, .4, 3.3, .05, .64); box('sofa', .98, .1, 1.5, .6, .76, 1.7); box('stone', .98, .86, 1.5, .64, .05, 1.8); box('white', 2.6, 1.55, .27, 2.6, .75, .35); box('black', 2.3, .91, .42, .6, .03, .42); box('metal', 3.55, 0, 2.15, .65, 1.8, .7);
    // master bedroom: bed head on the bathroom wall
    box('accent', 10.3, .02, 5.5, 3.2, 2.9, .03); const bx = 10.35; soft('wood', bx, .1, 6.6, 1.8, .22, 2.1, .04); soft('white', bx, .3, 6.62, 1.7, .26, 2.0, .1); soft('wood2', bx, .1, 5.58, 1.95, 1.15, .1, .04); soft('sofa', bx, .45, 7.15, 1.76, .14, 1.05, .06); for (const s of [-.42, .42]) { soft('cloth', bx + s, .55, 5.9, .66, .17, .42, .08); soft('marig', bx + s * .6, .6, 6.17, .36, .15, .26, .07); }
    for (const s of [-1.2, 1.2]) { box('wood', bx + s, .1, 5.75, .42, .42, .4); cyl('bulb', bx + s, .78, 5.75, .2, .22, .2); cyl('dark', bx + s, .52, 5.75, .04, .27, .04); } soft('cloth', bx, .014, 7.6, 2.6, .02, 1.5, .01);
    box('wood2', 8.95, 0, 8.05, .55, 2.35, 1.7); for (const z of [7.62, 8.48]) box('dark', 9.235, 1, z + (z < 8 ? .3 : -.3), .02, .35, .03);
    // other bedrooms
    for (const [x, z, a] of [[10.6, 1.25, 1], [2.2, 6.9, 1]]) { soft('wood', x, .1, z, 1.7, .22, 2, .04); soft('white', x, .3, z, 1.6, .24, 1.9, .1); }
    // curtains, art, plants
    const cur = (x0, x1, z, h = 2.6) => { const n = 60, g = new T.PlaneGeometry(x1 - x0, h, n, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + 9) * 38) * .045); g.computeVertexNormals(); const m = new T.Mesh(g, k.M.curtain); m.position.set((x0 + x1) / 2, h / 2 + .06, z); add(m); };
    cur(4.25, 4.95, 8.8); cur(7.75, 8.35, 8.8); cur(9.27, 9.7, 8.8); cur(11.2, 11.75, 8.8); box('dark', 6.3, 2.68, 8.8, 4.3, .03, .03); box('dark', 10.5, 2.68, 8.8, 2.5, .03, .03);
    const art = (x, y, z, w, h, cs) => { box('wood', x, y, z, .04, h + .08, w + .08); cs.forEach((c, i) => box(c, x + .015, y + .04 + h * i / cs.length, z, .04, h / cs.length, w)); }; art(4.1, 1.45, 6.75, .6, .8, ['sofa', 'cloth', 'marig']); art(4.1, 1.45, 7.65, .6, .8, ['pot', 'white', 'accent']);
    const lm = leafMat(), pg = leafGeo([[0, .95, 0, .32, .45]], 170, .12); for (const [x, z, s] of [[8.27, 4.6, .9], [4.4, 10.1, 1], [8.2, 10.1, .8], [4.35, 4.6, 1.1]]) { cyl('pot', x, 0, z, .34 * s, .42 * s, .34 * s); const m = new T.Mesh(pg, lm); m.scale.setScalar(s); m.position.set(x, 0, z); add(m); }
    soft('wood2', 7.55, .4, 9.8, .5, .06, .5, .02); for (const a of [-.2, .2]) for (const b of [-.2, .2]) box('dark', 7.55 + a, 0, 9.8 + b, .03, .4, .03);
    // cove lights
    for (const [x, z] of [[5.3, 1.4], [7.3, 1.4], [5, 5.3], [7.6, 5.3], [5, 8.2], [7.6, 8.2], [9.4, 6.2], [11.3, 6.2], [9.6, 8.2], [11.3, 8.2]]) cyl('bulb', x, H - .02, z, .13, .03, .13);
    for (const [x, y, z, i] of [[6.3, 2.4, 7.2, .5], [6.3, 2.4, 2.6, .55], [10.3, 2.4, 7.1, .5], [2.2, 2.3, 1.5, .4]]) { const l = new T.PointLight('#ffe2bd', i, 9, 1.4); l.position.set(x, y, z).add(O); scene.add(l); }
    k.flush(); S.sun.position.set(-60, 75, 120); const c = S.sun.shadow.camera; c.left = -60; c.right = 60; c.top = 60; c.bottom = -60; c.far = 420; return { ...S, O };
  }

  const V = a => new T.Vector3(...a), curve = p => new T.CatmullRomCurve3(p.map(V), false, 'centripetal');
  /* camera paths: [time 0..1, position, target] */
  const PATHS = {
    society: [[0, [-16, 2.6, 84], [4, 6, 55]], [.1, [-4, 2.4, 76], [0, 5.4, 50]], [.2, [0, 2.3, 63], [0, 4, 20]], [.32, [0, 2.5, 45], [0, 5, -10]], [.43, [0, 2.6, 30], [-3, 5, -20]], [.54, [-6, 2.7, 17], [6, 6, -30]], [.64, [-14.5, 4.5, 6], [18, 9, -28]], [.74, [-22, 17, 26], [16, 10, -20]], [.85, [-30, 38, 72], [4, 9, -6]], [1, [38, 52, 118], [0, 7, -4]]],
    flat: [[0, [7.15, 1.55, .55], [6.4, 1.3, 6]], [.12, [7.35, 1.55, 2], [6, 1.2, 6]], [.24, [7.5, 1.55, 3.7], [4.9, 1.1, 6.4]], [.36, [7.45, 1.52, 5.1], [4.9, .95, 7.6]], [.46, [7.7, 1.52, 5.9], [9.6, 1.1, 6.5]], [.56, [8.7, 1.5, 6.1], [10.9, .95, 7]], [.66, [8.75, 1.5, 6.15], [10.6, 1, 6.9]], [.76, [7.4, 1.5, 6.1], [6.6, 1.2, 9]], [.88, [6.32, 1.55, 8.2], [6.3, .9, 16]], [1, [6.3, 1.6, 9.7], [6.3, -3.2, 26]]]
  };
  function pose(cam, name, t, O) {
    const K = PATHS[name]; t = Math.max(0, Math.min(1, t)); let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const f = (t - K[i][0]) / (K[i + 1][0] - K[i][0]);
    const g = n => { const [a, b, c, d] = [K[Math.max(0, i - 1)], K[i], K[i + 1], K[Math.min(K.length - 1, i + 2)]], h = b[0], u = c[0] - h, out = []; for (let j = 0; j < 3; j++) { const m0 = i ? (c[n][j] - a[n][j]) / (c[0] - a[0]) * u : 0, m1 = i < K.length - 2 ? (d[n][j] - b[n][j]) / (d[0] - b[0]) * u : 0, f2 = f * f, f3 = f2 * f; out.push((2 * f3 - 3 * f2 + 1) * b[n][j] + (f3 - 2 * f2 + f) * m0 + (-2 * f3 + 3 * f2) * c[n][j] + (f3 - f2) * m1); } return V(out); };
    const p = g(1), q = g(2); if (O) { p.add(O); q.add(O); } cam.position.copy(p); cam.lookAt(q);
  }
  return { society, flat, pose, FLAT, TOWERS };
})();
