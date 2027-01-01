/* Mobili su misura, costruiti a pezzi: ogni pezzo ha tipo, misure, posizione e colore / custom furniture built from pieces
   parts: [{ k: tipo, s: [larghezza, profondita', altezza], at: [x, z], up: altezza da terra, rot, color }] in metri / in metres */
export const PEZZI = [['box', 'Pannello', 'square-outline', [.6, .4, .03]], ['block', 'Blocco', 'cube-outline', [.6, .4, .4]], ['leg', 'Gamba', 'table-chair', [.05, .05, .7]], ['drawer', 'Cassetto', 'dresser', [.5, .03, .2]], ['door', 'Anta', 'door-closed', [.45, .03, .7]], ['glass', 'Vetro', 'window-closed-variant', [.6, .02, .6]], ['soft', 'Cuscino', 'sofa-single', [.6, .55, .15]], ['cyl', 'Cilindro', 'cylinder', [.3, .3, .5]], ['ball', 'Sfera', 'circle-outline', [.25, .25, .25]], ['led', 'Striscia luminosa', 'led-strip-variant', [.6, .02, .02]]];
const COL = { box: '#c89a66', block: '#c89a66', leg: '#4a3a2c', drawer: '#e9e4d8', door: '#e9e4d8', glass: '#bcdcea', soft: '#7d8a99', cyl: '#8f9aa5', ball: '#d8b25e', led: '#ffd9a0' }, r3 = v => Math.round(v * 1000) / 1000;
export const nuovo = (k, su = 0) => ({ k, s: [...PEZZI.find(p => p[0] === k)[3]], at: [0, 0], up: r3(su), rot: 0, color: COL[k] });
const p = (k, s, x, z, up, color) => ({ k, s, at: [x, z], up, rot: 0, color: color || COL[k] });
/* punti di partenza, tutti modificabili / starting points, all editable */
export const MODELLI = [
  ['custom', 'Mobile vuoto', 'hammer-screwdriver', null, null, () => [p('block', [.8, .4, .8], 0, 0, 0)]],
  ['custom', 'Scaffale a ripiani', 'bookshelf', null, null, () => [p('box', [.03, .3, 1.6], -.485, 0, 0), p('box', [.03, .3, 1.6], .485, 0, 0), ...[.05, .42, .8, 1.18, 1.57].map(u => p('box', [.94, .3, .03], 0, 0, u))]],
  ['custom', 'Tavolo su misura', 'table-furniture', null, null, () => [p('box', [1.6, .8, .04], 0, 0, .71), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => p('leg', [.06, .06, .71], a * .74, b * .34, 0))]],
  ['custom', 'Mobile con ante', 'cupboard', null, null, () => [p('block', [1.2, .42, .78], 0, 0, .08), p('door', [.57, .02, .72], -.295, .22, .11), p('door', [.57, .02, .72], .295, .22, .11), p('box', [1.24, .46, .03], 0, 0, .86, '#8a6240')]]
];
/* ingombro del mobile intero / overall size */
export function misura(L) { let x = .05, z = .05, h = .05; for (const q of L || []) { const a = (q.rot || 0) * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); x = Math.max(x, Math.abs(q.at[0]) + (q.s[0] * c + q.s[1] * s) / 2); z = Math.max(z, Math.abs(q.at[1]) + (q.s[0] * s + q.s[1] * c) / 2); h = Math.max(h, (q.up || 0) + q.s[2]); } return [r3(x * 2), r3(z * 2), r3(h)]; }
export function costruisci({ THREE, Tondo, G, o, st, mat }) {
  st.pz = []; const led = []; (o.parts || []).forEach((q, i) => {
    const g = new THREE.Group(), [w, d, h] = q.s, col = q.color || COL[q.k] || '#c8c2b6', M = (geo, m, x = 0, y = h / 2, z = 0) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k._pi = i; g.add(k); return k; }, B = (a, b, c, m, x, y, z) => M(new THREE.BoxGeometry(a, b, c), m, x, y, z); g.position.set(q.at[0], q.up || 0, q.at[1]); g.rotation.y = (q.rot || 0) * Math.PI / 180;
    const m = q.k === 'glass' ? mat({ color: col, transparent: true, opacity: .38, roughness: .08 }) : q.k === 'led' ? mat({ color: col, emissive: col, emissiveIntensity: 0 }) : mat({ color: col, roughness: q.k === 'soft' ? .95 : .7 }), met = () => mat({ color: '#8d9298', metalness: .6, roughness: .35 });
    if (q.k === 'soft') M(new Tondo(w, h, d, 3, Math.min(.07, w / 2.2, d / 2.2, h / 2.2)), m);
    else if (q.k === 'cyl' || q.k === 'ball') { const k = M(q.k === 'cyl' ? new THREE.CylinderGeometry(.5, .5, 1, 28) : new THREE.SphereGeometry(.5, 26, 18), m); k.scale.set(w, h, d); }
    else { B(w, h, d, m); if (q.k === 'drawer') B(Math.min(.16, w * .4), .014, .025, met(), 0, h * .62, d / 2 + .012); if (q.k === 'door') B(.014, Math.min(.16, h * .35), .025, met(), (q.at[0] > 0 ? -1 : 1) * (w / 2 - .045), h * .55, d / 2 + .012); if (q.k === 'led') led.push(m); }
    G.add(g); st.pz.push(g);
  });
  if (led.length) { const i = o.parts.findIndex(q => q.k === 'led'), l = new THREE.PointLight(o.parts[i].color || COL.led, 0, 4.5, 1.6); l.position.set(o.parts[i].at[0], (o.parts[i].up || 0) + .05, o.parts[i].at[1] + .12); G.add(l); st.set = v => { for (const m of led) m.emissiveIntensity = v * 2; l.intensity = v * 2.5; }; }
}
/* visto da sopra, dal pezzo piu' basso al piu' alto / seen from above, lowest piece first */
export const sopra = L => [...(L || [])].sort((a, b) => a.up + a.s[2] - b.up - b.s[2]).map(q => `<g transform="translate(${r3(q.at[0])} ${r3(q.at[1])}) rotate(${-(q.rot || 0)})">${q.k === 'cyl' || q.k === 'ball' ? `<ellipse rx="${r3(q.s[0] / 2)}" ry="${r3(q.s[1] / 2)}" class="m"/>` : `<rect x="${r3(-q.s[0] / 2)}" y="${r3(-q.s[1] / 2)}" width="${q.s[0]}" height="${q.s[1]}" rx=".015" class="m"/>`}</g>`).join('');
