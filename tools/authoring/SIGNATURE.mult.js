// SIGNATURE: the multiple. Own EV / forward embedded EBITDA on every weekly close since 1-Jan-2024, the realty peers' P/B
// move over the same window (exact book), and the P/B test that shows why forward P/B is not usable. See SIGNATURE.ctx.js.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'SIGNATURE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const D = rd('deep.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SIGNATURE.json'), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = sc('SIGNATURE'), closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const A = M.annual, F = M.forecast.F, SH = F.shares, price = M.price.last;
const ASOF = '2026-09-30', WIN = '2024-01-01', W12 = '2025-10-01', W5 = '2021-09-30', LISTED = '2023-09-27';
const med = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const medI = med, q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)];
const rHalf = v => Math.round(v * 2) / 2, r05 = v => Math.round(v * 20) / 20, rnd5 = v => Math.round(v / 5) * 5;
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 1 : +d.slice(0, 4));

// ---- Pre-sales and the EBITDA embedded in them. Past years: the company's own figure. Forecast years: ours x 35%.
const PS = ASJ.preSales, H = D.evHistory;
const psOf = c => (c && c !== 'base' ? PS[c] : PS), ee = (y, c) => psOf(c)[y] * psOf(c).embeddedMarginPct / 100;
const eeSep28 = c => (ee('FY28E', c) + ee('FY29E', c)) / 2, psSep28 = c => (psOf(c).FY28E + psOf(c).FY29E) / 2;
const EE = { 2024: H.embeddedEbitda.FY24, 2025: H.embeddedEbitda.FY25, 2026: H.embeddedEbitda.FY26, 2027: ee('FY27E') };
const ND = H.netDebt, ndAt = d => { let v = null; for (const [x, n] of ND) if (x < d) v = n; return v; }, ndNow = ND[ND.length - 1][1];

// ---- Own series: (price x shares + latest reported net debt) / embedded EBITDA of the year ending next March.
const weekly = from => S.charts.price.Price.filter(([d, v]) => d >= from && d < ASOF && v != null).map(([d, v]) => [d, +v]).concat([[ASOF, price]]);
const serOf = (from, eeMap = EE) => weekly(from).map(([d, v]) => [d, (v * SH + ndAt(d)) / eeMap[fyOf(d)], v]);
const stats = v => ({ n: v.length, med: med(v), p25: q(v, 0.25), p75: q(v, 0.75), min: Math.min(...v), max: Math.max(...v), now: v[v.length - 1] });
const SER = serOf(WIN), OWN = stats(SER.map(x => x[1])), OWN12 = stats(serOf(W12).map(x => x[1])), OWNALL = stats(serOf('2023-10-01').map(x => x[1]));
const byFy = [2024, 2025, 2026, 2027].map(y => { const v = SER.filter(x => fyOf(x[0]) === y); return { y, n: v.length, med: med(v.map(x => x[1])), px: med(v.map(x => x[2])), ee: EE[y] }; });

// ---- Realty peers: P/B at the 30-Sep-2026 close against own median over a window, on exact book values (EMBDL method).
const SET = D.peers.realtySet;
const peerRow = (s, from) => { const X = sc(s), BV = X.charts.pb['Book value'], P = X.charts.price.Price;
  const bvAt = d => { let v = null; for (const [x, b] of BV) { if (x > d) break; if (b != null) v = +b; } return v; };
  const ser = P.filter(([d, v]) => d >= from && d <= ASOF && v != null).map(([d, v]) => +v / bvAt(d)).filter(x => isFinite(x) && x > 0);
  const c = closes[s] / bvAt(ASOF), m = med(ser); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), pb: c, med: m, move: (c / m - 1) * 100, n: ser.length }; };
const peersWin = SET.map(s => peerRow(s, WIN)), peers12 = SET.map(s => peerRow(s, W12)), peers5 = SET.map(s => peerRow(s, W5));
const fac = (rows, drop = []) => med(rows.filter(r => !drop.includes(r.s)).map(r => r.move));
const PBF = { f: fac(peersWin), exIss: fac(peersWin, ['GODREJPROP', 'BRIGADE']), exPhx: fac(peersWin, ['PHOENIXLTD']), f12: fac(peers12), f5: fac(peers5) };

// ---- Derived multiple (nearest half-turn) and target = (multiple x Sep-28E embedded EBITDA - net debt) / shares.
const mOf = (m, f = PBF.f) => rHalf(m * (1 + f / 100));
const RAW = OWN.med * (1 + PBF.f / 100), MULT = { base: mOf(OWN.med), bull: mOf(OWN.p75), bear: mOf(OWN.p25) };
const tpOf = (m, e = eeSep28(), nd = ndNow) => (m * e - nd) / SH;
const up = v => (v / price - 1) * 100, multFor = t => (t * SH + ndNow) / eeSep28();

// ---- P/B test (rule as written): price / next March's book on the same weekly closes.
const bv = {}; A.labels.forEach((l, i) => (bv[2000 + +l.slice(2, 4)] = A.bvps[i])); F.years.forEach((y, i) => (bv[2000 + +y.slice(2, 4)] = F.bvps[i]));
const GAIN_PS = (1267.22 - 173.6) / SH; // RMZ gain after deferred tax, per share
const pbSer = weekly(WIN).map(([d, v]) => [d, v / bv[fyOf(d)], v / (bv[fyOf(d)] + (fyOf(d) < 2026 ? GAIN_PS : 0))]);
const PB = stats(pbSer.map(x => x[1])), PBN = stats(pbSer.map(x => x[2]));
const PBM = { base: r05(PB.med * (1 + PBF.f / 100)), bull: r05(PB.p75 * (1 + PBF.f / 100)), bear: r05(PB.p25 * (1 + PBF.f / 100)) }, PBNM = r05(PBN.med * (1 + PBF.f / 100));
const pbByFy = [2024, 2025, 2026, 2027].map(y => ({ y, bv: bv[y], med: med(pbSer.filter(x => fyOf(x[0]) === y).map(x => x[1])) }));

module.exports = { fs, path, ROOT, RD, D, ASJ, M, S, sc, closes, A, F, SH, price, ASOF, WIN, W12, W5, LISTED, med, medI, q, rHalf, r05, rnd5, fyOf, PS, H, psOf, ee, eeSep28, psSep28, EE, ND, ndAt, ndNow,
  weekly, serOf, stats, SER, OWN, OWN12, OWNALL, byFy, SET, peersWin, peers12, peers5, fac, PBF, mOf, RAW, MULT, tpOf, up, multFor, bv, GAIN_PS, pbSer, PB, PBN, PBM, PBNM, pbByFy };
if (require.main === module) {
  const n2 = v => v.toFixed(2);
  console.log('own', OWN.n, 'med', n2(OWN.med), 'p25', n2(OWN.p25), 'p75', n2(OWN.p75), 'min', n2(OWN.min), 'max', n2(OWN.max), 'now', n2(OWN.now), '| 12m', n2(OWN12.med), '| since Oct-23', n2(OWNALL.med));
  byFy.forEach(r => console.log(' FY' + r.y, r.n, n2(r.med), 'px', Math.round(r.px), 'ee', Math.round(r.ee)));
  peersWin.forEach((r, i) => console.log(r.s.padEnd(11), n2(r.pb), n2(r.med), r.move.toFixed(1), '| 12m', peers12[i].move.toFixed(1), '| 5y', peers5[i].move.toFixed(1)));
  console.log('fac', PBF, 'raw', n2(RAW), 'MULT', MULT, 'ee28', eeSep28(), eeSep28('bull'), eeSep28('bear'));
  console.log('TP', ['base', 'bull', 'bear'].map(c => rnd5(tpOf(MULT[c], eeSep28(c === 'base' ? null : c)))), 'up', up(rnd5(tpOf(MULT.base))).toFixed(1));
  console.log('PB', n2(PB.med), n2(PB.min), n2(PB.max), PBM, 'gain-neutral', n2(PBN.med), PBNM, pbByFy.map(r => `${r.y}:${n2(r.bv)}/${n2(r.med)}`).join(' '));
}
