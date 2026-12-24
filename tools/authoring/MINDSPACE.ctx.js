// Mindspace Business Parks REIT initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD NOTE (stated plainly) ===============================================================================
// The engine has no REIT layout, so it is used with a custom method (GUIDES 22-Dec-2026, REIT rule; EMBASSY.mult.js):
//  - Model: one operating segment ('port' = revenue and EBITDA as Screener reports them) and one memo segment ('dist') with
//    no revenue or EBITDA whose driver is distributions to unitholders. Distributions = EBITDA x (1 - cash tax % + NDCF
//    working-capital / other adjustments %) - finance cost - minorities' share; each piece is calibrated to the company's
//    own NDCF build-up (FY26 and Q1FY27). The sync below writes dist growth and payout (= distributions / profit) into
//    assumptions.json, so the model pays out in cash what we say the REIT distributes.
//  - Target = Sep-28E distributions (½ FY28E + ½ FY29E) x P/DPU ÷ units: a one-part sum of the parts in the engine. No net
//    debt line: distributions are already after interest.
// Multiple = own ONE-YEAR-FORWARD P/DPU median from 1-Apr-2021 (price ÷ next full fiscal year's DPU; actual FY23-FY26, our
//   FY27E/FY28E for recent dates; every weekly close + the 30-Sep-2026 close) x the office-REIT set's move, nearest half.
//   Base uses DPU before the one-off tax refund in Q4FY25 (Rs0.77 a unit; PLAYBOOK §4 one-offs); reported DPU = sensitivity.
// Set move: EMBASSY and BIRET (the other office REITs with five years of trading; the set of the EMBASSY report): trailing
//   P/DPU at the 30-Sep-2026 close vs own median from 30-Sep-2021, median of the two. KRT (Aug-2025), BAGMANE (May-2026) no
//   history; NXST is a mall REIT listed May-2023. Two names is below the thin-peer threshold of three: GUIDES defines the REIT
//   set as the other listed office REITs, so we keep the two and show each alone and "no move" as sensitivity rows (flagged).
// Trough rule: forward DPU below half the best of the prior three years: none.
// ==================================================================================================================
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MINDSPACE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), DPU = rd('reit-dpu.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MINDSPACE.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', W5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const med = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const price = M.price.last, UNITS = AS.reit.units, sep = a => (a[1] + a[2]) / 2;

// 1) Distribution bridge (Rs crore) from the model's EBITDA and finance cost
const R = AS.reit;
const bridge = F.years.map((y, i) => { const e = F.ebitda[i], tax = e * R.cashTaxPct[i] / 100, wc = e * R.wcAdjPct[i] / 100, dist = e - tax + wc - F.interest[i] - R.minorities[i]; return { y, e, tax, wc, int: F.interest[i], mi: R.minorities[i], dist, dpu: dist / UNITS }; });
const FY26B = { e: 2438, tax: 335.9, wc: 234.8, int: 836, mi: 46, other: 0, dist: 1516.4 }; // Screener EBITDA / interest; company cash tax, WC, minorities (Q4FY26 p18, Rs mn ÷ 10)
FY26B.other = FY26B.dist - (FY26B.e - FY26B.tax + FY26B.wc - FY26B.int - FY26B.mi);
const Q1B = { e: 714, tax: 89.3, wc: 99.6, int: 256, mi: 11, dist: 441.5 }; Q1B.other = Q1B.dist - (Q1B.e - Q1B.tax + Q1B.wc - Q1B.int - Q1B.mi);
const growWant = bridge.map((b, i) => Math.round(((b.dist / (i ? bridge[i - 1].dist : AS.segments[1].base)) - 1) * 1e6) / 1e4);
const payoutWant = bridge.map((b, i) => Math.round(b.dist / F.pat[i] * 1e4) / 100);

// 2) Own one-year-forward P/DPU since 1-Apr-2021
const qEnd = k => { const fy = 2000 + +k.slice(2, 4), q = +k.slice(5); const m = [6, 9, 12, 3][q - 1], y = q === 4 ? fy : fy - 1; return new Date(Date.UTC(y, m, 0)); };
const counts = (k, d) => { const e = qEnd(k); e.setUTCDate(e.getUTCDate() + 45); return e.toISOString().slice(0, 10) <= d; };
const annualDpu = sym => { const by = {}; for (const [k, v] of Object.entries(DPU[sym].q)) { const fy = 2000 + +k.slice(2, 4); by[fy] = (by[fy] || 0) + v; } return by; };
const byRep = annualDpu('MINDSPACE'); delete byRep[2027]; byRep[2027] = bridge[0].dpu; byRep[2028] = bridge[1].dpu; byRep[2029] = bridge[2].dpu;
const byEx = { ...byRep, 2025: byRep[2025] - DPU.MINDSPACE.oneOff.dpu };
const fwdYear = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return (m <= 3 ? y : y + 1) + 1; };
const S = sc('MINDSPACE'), CLOSE = require('./MINDSPACE.patch').CLOSE;
const weekly = S.charts.price.Price.filter(([d, v]) => d >= FROM && d < ASOF && v != null).concat([[ASOF, CLOSE]]);
const trough = (by, fy) => { const pk = Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(Boolean)); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
const ownOf = (by, from = FROM) => { const rows = weekly.filter(([d]) => d >= from).map(([d, p]) => ({ d, fy: fwdYear(d), p, m: p / by[fwdYear(d)], t: trough(by, fwdYear(d)) })); const k = rows.filter(r => !r.t).map(r => r.m); return { rows, med: med(k), p25: pct(k, 0.25), p75: pct(k, 0.75), min: Math.min(...k), max: Math.max(...k), n: k.length, trough: [...new Set(rows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))] }; };
const OWN = ownOf(byEx), OWN_REP = ownOf(byRep), OWN23 = ownOf(byEx, '2023-04-01');
const byFy = [...new Set(OWN.rows.map(r => r.fy))].map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, dpu: byEx[fy], n: OWN.rows.filter(r => r.fy === fy).length, med: med(OWN.rows.filter(r => r.fy === fy).map(r => r.m)), prevPk: Math.max(...[byEx[fy - 1], byEx[fy - 2], byEx[fy - 3]].filter(Boolean)) }));
const nowFwd = CLOSE / byEx[fwdYear(ASOF)];

// 3) Set move: trailing P/DPU at 30-Sep-2026 vs own five-year median
const trailing = (sym, d) => { const ks = Object.keys(DPU[sym].q).filter(k => counts(k, d)).sort((a, b) => qEnd(a) - qEnd(b)).slice(-4); return ks.length ? ks.reduce((s, k) => s + DPU[sym].q[k], 0) * 4 / ks.length : null; };
const CLOSES = D.peers.close30Sep;
const trail = sym => { const ser = (sym === 'MINDSPACE' ? S : sc(sym)).charts.price.Price.filter(([d, v]) => d >= W5 && d < ASOF && v != null).concat([[ASOF, CLOSES[sym]]]);
  const pts = ser.map(([d, p]) => { const t = trailing(sym, d); return t ? p / t : null; }).filter(Boolean), m = med(pts), cur = CLOSES[sym] / trailing(sym, ASOF);
  return { sym, now: cur, med: m, move: (cur / m - 1) * 100, yNow: 100 / cur, yMed: 100 / m, n: pts.length }; };
const SET = D.peers.set, PEERS = SET.map(trail), SELF = trail('MINDSPACE');
const sectorMv = med(PEERS.map(p => p.move)), k = 1 + sectorMv / 100;
const shortName = s => ({ MINDSPACE: 'Mindspace', EMBASSY: 'Embassy Office Parks', BIRET: 'Brookfield India REIT', NXST: 'Nexus Select', KRT: 'Knowledge Realty', BAGMANE: 'Bagmane Prime' }[s] || s);

// 4) Multiple and target arithmetic
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
const distSep = sep(bridge.map(b => b.dist)), dpuSep = distSep / UNITS;
const tpAt = m => Math.round(m * distSep / F.shares / 5) * 5, up = tp => (tp / price - 1) * 100;
const sensRow = (name, mv, own = OWN.med) => { const m = half(own * (1 + mv / 100)), tp = tpAt(m); return { name, mv, m, tp, up: up(tp), rating: ratingFor(up(tp)) }; };
const SENS = [sensRow('Base: Embassy and Brookfield, DPU before the FY25 one-off', sectorMv), sensRow('Reported DPU (one-off left in)', sectorMv, OWN_REP.med), sensRow('Embassy alone', PEERS[0].move), sensRow('Brookfield alone', PEERS[1].move), sensRow('No sector move (own median)', 0), sensRow('Own median since 1-Apr-2023 only', sectorMv, OWN23.med),
  { name: 'BOB Capital Markets\' multiple (17.9x, not derived)', mv: null, m: 17.9, tp: tpAt(17.9), up: up(tpAt(17.9)), rating: ratingFor(up(tpAt(17.9))) }];
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = med(ST.map(s => s.tp)), NAV = C.nav.mar26, pNav = price / NAV;
const dcfM = V.blend.methods.find(m => m.key === 'dcf');
const yieldNow = byEx[2027] / price * 100, yieldTp = 100 / MULT.base;

module.exports = { fs, path, ROOT, RD, C, D, SG, DPU, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, W5, n0, n1, n2, pc1, half, med, pct, price, UNITS, sep, R, bridge, FY26B, Q1B, growWant, payoutWant,
  byRep, byEx, OWN, OWN_REP, OWN23, byFy, nowFwd, PEERS, SELF, SET, sectorMv, k, shortName, MULT, distSep, dpuSep, tpAt, up, SENS, rating, buyBelow, sellAbove, ST, medTp, NAV, pNav, dcfM, yieldNow, yieldTp, ratingFor, CLOSE };

if (require.main === module) {
  bridge.forEach(b => console.log(b.y, 'EBITDA', n0(b.e), 'tax', n0(b.tax), 'wc', n0(b.wc), 'int', n0(b.int), 'mi', b.mi, 'dist', n0(b.dist), 'DPU', n2(b.dpu)));
  console.log('FY26 other', n1(FY26B.other), 'Q1 other', n1(Q1B.other), 'growWant', growWant, 'payoutWant', payoutWant);
  console.log('own fwd P/DPU ex', n2(OWN.med), 'p25', n2(OWN.p25), 'p75', n2(OWN.p75), 'range', n1(OWN.min), n1(OWN.max), 'n', OWN.n, 'trough', OWN.trough, '| reported', n2(OWN_REP.med), '| since Apr-23', n2(OWN23.med), '| now fwd', n2(nowFwd));
  byFy.forEach(r => console.log(' ', r.fy, 'DPU', n2(r.dpu), 'prev pk', n2(r.prevPk), 'n', r.n, 'med', n2(r.med)));
  [...PEERS, SELF].forEach(p => console.log(' ', p.sym.padEnd(10), 'now', n2(p.now), 'med', n2(p.med), 'move', n1(p.move), 'yield', n2(p.yNow), n2(p.yMed), 'n', p.n));
  console.log('move', n2(sectorMv), 'MULT', MULT, 'distSep', n0(distSep), 'dpuSep', n2(dpuSep), 'tp', tpAt(MULT.base), '| model TP', V.tp, n1(V.upside), rating, '| DCF', dcfM && n0(dcfM.value), '| street med', medTp, 'P/NAV', n2(pNav));
  SENS.forEach(r => console.log(' ', r.name.padEnd(58), r.mv == null ? '  -  ' : n1(r.mv), r.m, r.tp, n1(r.up), r.rating));
}
