/* Feste: addobbi e date / parties: decorations and dates */
import * as THREE from 'three';
export const PARTY = [['', 'Nessuna', 'close-circle-outline'], ['natale', 'Natale', 'pine-tree'], ['halloween', 'Halloween', 'halloween'], ['carnevale', 'Carnevale', 'drama-masks'], ['compleanno', 'Compleanno', 'cake-variant']];
const XMAS = ['tree', 'nativity', 'lights', 'garland'];
/* festa di un oggetto: `party`, altrimenti Natale per albero, presepe e luci / an item's party */
export const partyOf = o => o.party ?? (XMAS.includes(o.type) ? 'natale' : '');
export const DCAT = {
  natale: [['tree', 'Albero di Natale', 'pine-tree', [1.05, 1.05, 2], '#1f4d2b'], ['nativity', 'Presepe', 'home-heart', [1.1, .7, .95], '#7a4f2c'], ['garland', 'Ghirlanda luminosa', 'string-lights', [1.5, .1, .1], '#ffc766'], ['lights', 'Cascata di luci', 'string-lights', [3, .1, 1], '#ffc766'], ['gifts', 'Regali', 'gift', [.8, .55, .4], '#b3262e', { color2: '#f0c53f' }]],
  halloween: [['pumpkin', 'Zucca luminosa', 'halloween', [.45, .45, .36], '#e07a1f'], ['pumpkin', 'Zucca piccola', 'halloween', [.27, .27, .22], '#e8902f'], ['ghost', 'Fantasmino', 'ghost', [.42, .36, .8], '#f7f6f2'], ['web', 'Ragnatela', 'spider-web', [.95, .02, .95], '#e8e8ec'], ['bats', 'Pipistrelli', 'bat', [1.4, .3, .7], '#17161a']],
  carnevale: [['bunting', 'Festone', 'flag-triangle', [2.4, .05, .3], null], ['confetti', 'Coriandoli', 'blur', [1.8, 1.8, 0], null], ['mask', 'Maschera', 'drama-masks', [.42, .06, .3], '#6b3fa0', { color2: '#f0c53f' }], ['balloons', 'Palloncini', 'balloon', [.7, .7, 1.8], null]],
  compleanno: [['balloons', 'Palloncini', 'balloon', [.7, .7, 1.8], null], ['bunting', 'Festone', 'flag-triangle', [2.4, .05, .3], null], ['cake', 'Torta con candeline', 'cake-variant', [.34, .34, .26], '#f7e3e6'], ['gifts', 'Regali', 'gift', [.8, .55, .4], '#3f8fd6', { color2: '#f6f1e6' }], ['confetti', 'Coriandoli', 'blur', [1.8, 1.8, 0], null]],
};
export const DLIFT = { web: .45, bats: 1, bunting: 1.35, mask: 1, ghost: .12, cake: .76 };
/* Pasqua: serve per il martedi' grasso / Easter, used for Shrove Tuesday */
const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1); };
export function partyOn(d, days = []) {
  const k = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (days.includes(k)) return 'compleanno'; if (k >= '12-08' || k <= '01-06') return 'natale'; if (k >= '10-20' && k <= '11-01') return 'halloween';
  const n = Math.round((easter(d.getFullYear()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return n >= 47 && n <= 61 ? 'carnevale' : '';
}
const PAL = ['#d8323c', '#f0b429', '#2f86cf', '#3f9b57', '#8a4fb5', '#ef7d2d'], hid = () => new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
export const DECO = {
  pumpkin({ S, C, G, w, h, col, st, mat }) {
    const m = C(col, '#e07a1f'), R = w / 2; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, k = S(new THREE.SphereGeometry(R * .56, 16, 14), m, Math.sin(a) * R * .46, h * .5, Math.cos(a) * R * .46); k.scale.y = h / 2 / (R * .56); } S(new THREE.CylinderGeometry(R * .09, R * .15, h * .28, 7), C('#5c6b2c'), 0, h * 1.04, 0).rotation.z = .2;
    const gl = mat({ color: '#2a1204', emissive: '#ffb02e', emissiveIntensity: 0 }), cut = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x * R, y * h)); s.closePath(); const k = S(new THREE.ExtrudeGeometry(s, { depth: R * .1, bevelEnabled: false }), gl, 0, h * .5, R * .93); k._ns = true; };
    cut([[-.5, .06], [-.16, .06], [-.3, .24]]); cut([[.16, .06], [.5, .06], [.3, .24]]); cut([[-.08, -.05], [.08, -.05], [0, .04]]); cut([[-.52, -.1], [-.3, -.15], [-.2, -.1], [-.08, -.17], [.08, -.1], [.2, -.17], [.32, -.12], [.52, -.1], [.3, -.29], [0, -.33], [-.3, -.29]]);
    const pl = new THREE.PointLight('#ff9a2e', 0, 2.6, 1.6); pl.position.set(0, h * .6, R + .2); G.add(pl); st.set = v => { gl.emissiveIntensity = v * 2.6; pl.intensity = v * 1.8; };
  },
  ghost({ S, C, G, w, h, col, st, mat }) {
    const m = mat({ color: col || '#f7f6f2', emissive: '#bcd4ff', emissiveIntensity: .12, side: THREE.DoubleSide }), R = w / 2, p = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI / 2; p.push(new THREE.Vector2(Math.max(.001, Math.sin(a) * R * .8), h - R * .8 + Math.cos(a) * R * .8)); } p.push(new THREE.Vector2(R * .84, h * .35), new THREE.Vector2(R, 0));
    const g = new THREE.LatheGeometry(p, 40), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), t = Math.max(0, 1 - y / (h * .5)), a = Math.atan2(q.getZ(i), q.getX(i)), k = 1 + Math.sin(a * 7) * .13 * t; q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k); if (y < .01) q.setY(i, (Math.sin(a * 7) + 1) * .03); } g.computeVertexNormals(); S(g, m, 0, 0, 0);
    const b = C('#17161a'); for (const x of [-1, 1]) S(new THREE.SphereGeometry(R * .14, 12, 10), b, x * R * .3, h * .76, R * .7).scale.set(1, 1.5, .5); S(new THREE.SphereGeometry(R * .13, 12, 10), b, 0, h * .6, R * .78).scale.set(1, 1.4, .5); for (const x of [-1, 1]) S(new THREE.SphereGeometry(R * .22, 12, 10), m, x * R * .92, h * .5, R * .2).scale.set(1, 1.5, 1);
    st.set = v => { m.emissiveIntensity = .12 + v * .9; };
  },
  web({ G, S, w, h, col }) {
    const P = [], n = 6, X = (i, r) => [-w / 2 + Math.sin(i / n * Math.PI / 2) * w * r, h - Math.cos(i / n * Math.PI / 2) * h * r, 0]; for (let i = 0; i <= n; i++) P.push(...X(i, 0), ...X(i, 1)); for (let r = 1; r <= 6; r++) for (let i = 0; i < n; i++) { const a = X(i, r / 6.4), b = X(i + 1, r / 6.4), m = [(a[0] + b[0]) / 2 - .02 * r / 6 * w, (a[1] + b[1]) / 2 + .02 * r / 6 * h, 0]; P.push(...a, ...m, ...m, ...b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: col || '#e8e8ec' }))); const b = new THREE.MeshStandardMaterial({ color: '#17161a', roughness: .6 }), sx = w * .02, sy = h * .42; S(new THREE.SphereGeometry(.045, 14, 12), b, sx, sy, .03); S(new THREE.SphereGeometry(.026, 12, 10), b, sx, sy + .055, .03); for (let i = 0; i < 8; i++) { const a = (i < 4 ? 0 : Math.PI) + ((i % 4) - 1.5) * .42, k = S(new THREE.CylinderGeometry(.005, .005, .13, 5), b, sx + Math.cos(a) * .07, sy + Math.sin(a) * .07 + .01, .03); k.rotation.z = a - Math.PI / 2; } S(new THREE.BoxGeometry(w, h, .02), hid(), 0, h / 2, 0)._ns = true;
  },
  bats({ S, w, h, col }) {
    const m = new THREE.MeshStandardMaterial({ color: col || '#17161a', side: THREE.DoubleSide, roughness: .8 }), s = new THREE.Shape(); [[0, .16], [.1, .26], [.14, .16], [.45, .34], [1, .2], [.82, .02], [.6, .06], [.48, -.12], [.3, -.02], [0, -.28], [-.3, -.02], [-.48, -.12], [-.6, .06], [-.82, .02], [-1, .2], [-.45, .34], [-.14, .16], [-.1, .26]].forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); s.closePath();
    [[-.4, .75, .2, .16], [-.12, .3, -.1, .12], [.1, .9, .1, .1], [.28, .5, 0, .17], [.46, .1, -.2, .11]].forEach(([x, y, r, k]) => { const q = S(new THREE.ExtrudeGeometry(s, { depth: .04, bevelEnabled: false }), m, x * w, y * h, Math.sin(x * 9) * .1); q.scale.setScalar(k); q.rotation.set(-.35, r, r); });
  },
  bunting({ S, C, w, h }) {
    const n = Math.max(2, Math.round(w / 1.2)), P = [], y = u => -.55 * u * (1 - u); for (let i = 0; i <= n * 10; i++) P.push(new THREE.Vector3(-w / 2 + i * w / n / 10, y(i / 10 % 1), 0)); S(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, false, 'catmullrom', .1), n * 20, .006, 5), C('#f1efe8'), 0, 0, 0);
    const M = PAL.map(c => new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: .8 })), k = Math.max(3, Math.round(w / .2)), f = w / k * .43; for (let i = 0; i < k; i++) { const t = (i + .5) / k, s = new THREE.Shape(); s.moveTo(-f, 0); s.lineTo(f, 0); s.lineTo(0, -h * .75); s.closePath(); S(new THREE.ShapeGeometry(s), M[i % 6], -w / 2 + t * w, y(t * n % 1), 0); }
  },
  confetti({ S, G, w, d }) {
    const n = Math.round(clampN(w * d * 90, 60, 700)), im = new THREE.InstancedMesh(new THREE.CircleGeometry(.022, 7), new THREE.MeshStandardMaterial({ roughness: .9, side: THREE.DoubleSide }), n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), E = new THREE.Euler(), o = new THREE.Vector3(1, 1, 1); let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const a = r() * 6.283, k = Math.sqrt(r()); q.setFromEuler(E.set(-Math.PI / 2 + (r() - .5) * .5, (r() - .5) * .5, 0)); im.setMatrixAt(i, M.compose(new THREE.Vector3(Math.cos(a) * k * w / 2, .022 + r() * .008, Math.sin(a) * k * d / 2), q, o)); im.setColorAt(i, new THREE.Color(PAL[i % 6])); } im._ns = true; G.add(im);
    S(new THREE.CylinderGeometry(w / 2, w / 2, .03, 24), hid(), 0, .02, 0)._ns = true;
  },
  mask({ S, C, w, h, col, c2 }) {
    const s = new THREE.Shape(), a = w / 2, b = h * .42; s.moveTo(-a, b * .5); s.bezierCurveTo(-a * .7, b * 1.15, -a * .25, b * .95, 0, b * .6); s.bezierCurveTo(a * .25, b * .95, a * .7, b * 1.15, a, b * .5); s.bezierCurveTo(a, -b * .7, a * .35, -b * 1.1, 0, -b * .35); s.bezierCurveTo(-a * .35, -b * 1.1, -a, -b * .7, -a, b * .5); for (const k of [-1, 1]) { const e = new THREE.Path(); e.absellipse(k * a * .48, b * .1, a * .24, b * .26, 0, Math.PI * 2, true, k * .2); s.holes.push(e); }
    S(new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 2 }), C(col, '#6b3fa0'), 0, h * .45, .02); S(new THREE.SphereGeometry(.022, 14, 12), C(c2, '#f0c53f'), 0, h * .45 + b * .62, .045); [-.5, -.25, 0, .25, .5].forEach((t, i) => { const k = S(new THREE.SphereGeometry(.03, 10, 10), C(PAL[i]), t * a * .8, h * .45 + b * 1.05 + (.5 - Math.abs(t)) * h * .35, .015); k.scale.set(.6, 3 - Math.abs(t) * 2, .25); k.rotation.z = -t * .9; });
  },
  balloons({ S, C, w, h }) {
    const Q = [[0, 1, 0], [-.55, .86, .15], [.52, .88, -.1], [.1, .8, .5], [-.2, .84, -.5], [.5, .72, .42], [-.5, .7, -.2]], r = .15; S(new THREE.CylinderGeometry(.05, .07, .07, 16), C('#f0c53f'), 0, .035, 0); Q.forEach(([x, y, z], i) => { const X = x * w / 2, Y = y * h - r * 1.2, Z = z * w / 2, k = S(new THREE.SphereGeometry(r, 22, 18), new THREE.MeshStandardMaterial({ color: PAL[i % 6], roughness: .25, transparent: true, opacity: .94 }), X, Y, Z); k.scale.y = 1.2; S(new THREE.ConeGeometry(.022, .035, 8), C(PAL[i % 6]), X, Y - r * 1.2 - .012, Z); const a = new THREE.Vector3(0, .07, 0), b = new THREE.Vector3(X, Y - r * 1.2 - .02, Z), t = S(new THREE.CylinderGeometry(.0035, .0035, a.distanceTo(b), 4), C('#d9d9dd'), 0, 0, 0); t.position.copy(a).lerp(b, .5); t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize()); t._ns = true; });
  },
  cake({ S, C, G, w, h, col, st, mat }) {
    const m = C(col, '#f7e3e6'), R = w / 2, c = C('#fffaf2'), fl = mat({ color: '#ffd9a0', emissive: '#ffae3b', emissiveIntensity: 1.6 }); S(new THREE.CylinderGeometry(R * 1.12, R * 1.12, .012, 36), C('#d8dbe0'), 0, .006, 0); S(new THREE.CylinderGeometry(R, R, h * .4, 36), m, 0, .012 + h * .2, 0); S(new THREE.CylinderGeometry(R * .68, R * .68, h * .28, 32), c, 0, .012 + h * .54, 0); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; S(new THREE.SphereGeometry(R * .11, 10, 8), c, Math.cos(a) * R * .9, .012 + h * .42, Math.sin(a) * R * .9); }
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = Math.cos(a) * R * .45, z = Math.sin(a) * R * .45, y = .012 + h * .68; S(new THREE.CylinderGeometry(.007, .007, h * .24, 8), C(PAL[i]), x, y + h * .12, z); S(new THREE.SphereGeometry(.011, 10, 8), fl, x, y + h * .29, z).scale.y = 1.7; } const pl = new THREE.PointLight('#ffb45a', .35, 1.8, 1.6); pl.position.set(0, h + .12, 0); G.add(pl); st.set = v => { fl.emissiveIntensity = 1.6 + v * 2; pl.intensity = .35 + v; };
  },
  gifts({ B, S, C, w, d, h, col, c2 }) {
    const R = (x, z, a, b, k, m, n) => { B(x - a / 2, x + a / 2, 0, k, z - b / 2, z + b / 2, m); B(x - .02, x + .02, 0, k + .004, z - b / 2 - .003, z + b / 2 + .003, n); B(x - a / 2 - .003, x + a / 2 + .003, 0, k + .004, z - .02, z + .02, n); for (const e of [-1, 1]) { const q = S(new THREE.TorusGeometry(.036, .011, 8, 18), n, x + e * .034, k + .03, z); q.rotation.z = e * .5; } }; const a = C(col, '#b3262e'), b = C(c2, '#f0c53f'), c = C('#f3f0e8');
    R(-w * .2, -d * .12, w * .5, d * .6, h, a, b); R(w * .27, 0, w * .36, d * .5, h * .6, c, a); R(-w * .02, d * .34, w * .3, d * .3, h * .38, b, a);
  },
};
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
