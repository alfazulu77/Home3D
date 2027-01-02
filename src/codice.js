/* Un piano come testo: si copia, si conserva, si incolla in un'altra casa / a floor as text: copy it, keep it, paste it into another house */
const MAX = 400000, NOMI = ['name', 'short', 'floor'], vieta = k => k[0] === '_' || ['constructor', 'prototype', 'toString', 'valueOf'].includes(k);
const num = (v, n) => Array.isArray(v) && v.length >= n && v.slice(0, n).every(x => typeof x === 'number' && isFinite(x) && Math.abs(x) <= 500);
/* lascia passare solo numeri, testi semplici e sì/no / lets through plain numbers, text and booleans only */
function pulito(x, k = '', d = 0) {
  if (d > 9) return undefined; if (x == null || typeof x === 'boolean') return x ?? undefined; if (typeof x === 'number') return isFinite(x) && Math.abs(x) <= 1e5 ? x : undefined;
  if (typeof x === 'string') { const t = x.slice(0, 200); return NOMI.includes(k) ? t.replace(/[<>]/g, '') : /^[\p{L}\p{N} _#.,:;()%/+\-–'’&!?°@|]*$/u.test(t) ? t : undefined; }
  if (Array.isArray(x)) return x.slice(0, 800).map(v => pulito(v, k, d + 1)).filter(v => v !== undefined);
  const o = {}; for (const q of Object.keys(x)) if (!vieta(q)) { const v = pulito(x[q], q, d + 1); if (v !== undefined) o[q] = v; } return o;
}
/* in YAML 1.1 la «n» senza virgolette diventa «false»: e' il lato nord / an unquoted n becomes false in YAML 1.1: it means north */
export const lati = f => { for (const r of f.rooms || []) for (const o of r.openings || []) if (o.side === false) o.side = 'n'; return f; };
const oggetti = L => (Array.isArray(L) ? L : []).filter(o => o && typeof o.type === 'string' && num(o.at, 2) && (!o.size || num(o.size, 2)) && (o.type !== 'custom' || Array.isArray(o.parts) && o.parts.length <= 80 && o.parts.every(p => p && num(p.s, 3) && num(p.at, 2))));
export const scrivi = f => JSON.stringify({ home3d: 1, floor: f });
/* errore = codice breve, tradotto da chi chiama / error = short code, translated by the caller */
export function leggiPiano(t) {
  t = String(t || '').trim().replace(/^```\w*\s*|\s*```$/g, ''); if (!t) throw new Error('vuoto'); if (t.length > MAX) throw new Error('lungo'); let j; try { j = JSON.parse(t); } catch (e) { throw new Error('rotto'); }
  const f = pulito(j?.floor || null); if (!f || !Array.isArray(f.rooms) || !f.rooms.length || f.rooms.length > 80 || !f.rooms.every(r => num(r?.rect, 4) && r.rect[2] > r.rect[0] && r.rect[3] > r.rect[1])) throw new Error('piano');
  lati(f); f.name = (typeof f.name === 'string' && f.name.trim().slice(0, 40)) || '?'; f.short = (typeof f.short === 'string' && f.short.trim().slice(0, 40)) || f.name; f.height = f.height >= 1.5 && f.height <= 8 ? f.height : 2.7;
  f.items = oggetti(f.items); f.lights = (Array.isArray(f.lights) ? f.lights : []).filter(l => l && (num(l.at, 2) || Array.isArray(l.at) && l.at.length && l.at.every(a => num(a, 2)))); if (Array.isArray(f.walls) && !f.auto) f.walls = f.walls.filter(w => num(w?.rect, 4)); else { delete f.walls; f.auto = true; }
  /* `also`: oggetti da aggiungere ai piani che ci sono gia' / items to add to floors already there */
  const also = (Array.isArray(j.also) ? j.also : []).map(a => ({ floor: String(a?.floor || ''), items: oggetti(pulito(a?.items)) })).filter(a => a.floor && a.items.length); return { f, also };
}
