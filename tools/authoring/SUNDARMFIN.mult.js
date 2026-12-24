// Sundaram Finance: own one-year-forward P/B history (as traded and CORE lender) and the lender set's P/B move, for the
// multiple derivation. As of 30-Sep-2026. Standalone basis (the street values the standalone lender plus subsidiaries).
// Forward P/B = price ÷ standalone book per share at the next-but-one March (realised FY22-FY26 book; our FY27E/FY28E
// for dates from Apr-2025), on every close in Screener's price series (exact book from the model, not Screener's rounded
// P/B chart). No share issues since 2015 (11.11 cr shares throughout), so no issue-neutral adjustment is needed.
// CORE lender (HDFCBANK.ctx.js §5 / ICICIBANK.mult.js convention: the own median should be on the core business so the
// subsidiaries are not counted twice): all subsidiaries are unlisted, so, as ICICIBANK did for its unlisted subsidiaries,
// they are held at their 30-Sep-2026 share of the price (the street's per-share value after its 20% holding discount ÷
// the 30-Sep close), constant through the window. Core book = standalone book (investment in subsidiaries at cost could
// not be sourced: annual report unreachable; see deep.json gaps), used on both sides of the multiple.
// Lender set (HDBFS/TATACAP ten-lender set; MANAPPURAM/MUTHOOTFIN method): trailing P/B at the 30-Sep close (Screener P/B
// × exact close ÷ weekly close) vs each name's median since 30-Sep-2021.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const rj = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', FROM5 = '2021-09-30';
const closes = rj(`data/market/closes/${ASOF}.json`).closes;
const med = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y), m = s.length / 2; return !s.length ? null : s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };

function ownSeries(M, subsPsNet) {
  const S = rj('data/raw/SUNDARMFIN/screener.json'), fin = M.fin, bv = {};
  fin.labels.forEach((l, i) => { bv[2000 + +l.slice(2, 4)] = fin.bvps[i]; });
  const price = closes.SUNDARMFIN;
  const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
  if (px.at(-1)[0] < ASOF) px.push([ASOF, price]); else px[px.length - 1] = [ASOF, price];
  const f = subsPsNet / price;
  const fwd = px.map(([d, p]) => { const b = bv[fyOf(d)]; return b > 0 ? [d, p / b] : null; }).filter(Boolean);
  const core = fwd.map(([d, x]) => [d, x * (1 - f)]);
  return { fwd, core, f, price };
}

const SET = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const VEH = ['CHOLAFIN', 'SHRIRAMFIN', 'M&MFIN'];
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
function peer(sym) {
  const S = rj(`data/raw/${sym}/screener.json`);
  const wk = at(S.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const series = (ch, nm) => (S.charts[ch]?.[nm] || []);
  const m5 = (s, from = FROM5) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length > 20 ? med(v) : null; };
  const pbS = series('pb', 'Price to book value'), peS = series('pe', 'Price to Earning');
  const pb = at(pbS, ASOF), pe = at(peS, ASOF);
  const o = { symbol: sym, basis: S.basis, price: c, pb: pb ? pb * k : null, pbMed: m5(pbS), pe: pe ? pe * k : null, peMed: m5(peS), pbMax: Math.max(...pbS.filter(([d]) => d >= FROM5 && d <= ASOF).map(x => x[1])), peMax: Math.max(...peS.filter(([d]) => d >= FROM5 && d <= ASOF).map(x => x[1])) };
  o.pbVs = o.pb && o.pbMed ? (o.pb / o.pbMed - 1) * 100 : null; o.peVs = o.pe && o.peMed ? (o.pe / o.peMed - 1) * 100 : null;
  return o;
}
function setMove() {
  const P = Object.fromEntries([...SET, 'HDBFS', 'BAJAJHFL', 'SUNDARMFIN'].map(s => [s, peer(s)]));
  return { P, pb: med(SET.map(s => P[s].pbVs)), pe: med(SET.map(s => P[s].peVs)), pbVeh: med(VEH.map(s => P[s].pbVs)), peVeh: med(VEH.map(s => P[s].peVs)) };
}

module.exports = { ASOF, FROM, FROM5, med, stat, ownSeries, setMove, SET, VEH };

if (require.main === module) {
  const M = rj('data/models/SUNDARMFIN.json');
  const subs = Number(process.argv[2] || 922);
  const O = ownSeries(M, subs), SM = setMove();
  const r = x => JSON.stringify(Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typeof v === 'number' ? Math.round(v * 1000) / 1000 : v])));
  console.log('f', O.f.toFixed(4), 'n', O.fwd.length, O.fwd.slice(-3));
  console.log('as traded 21', r(stat(O.fwd, FROM))); console.log('core 21', r(stat(O.core, FROM))); console.log('core 5y', r(stat(O.core, FROM5))); console.log('core 16', r(stat(O.core, '2016-04-01')));
  console.log('set move pb', SM.pb.toFixed(2), 'pe', SM.pe.toFixed(2), 'veh pb', SM.pbVeh.toFixed(2), 'veh pe', SM.peVeh.toFixed(2));
  Object.values(SM.P).forEach(p => console.log(p.symbol.padEnd(11), p.basis, [p.pb, p.pbMed, p.pbVs, p.pe, p.peMed, p.peVs, p.pbMax, p.peMax].map(v => v == null ? '-' : v.toFixed(2)).join(' ')));
}
