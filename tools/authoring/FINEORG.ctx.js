// Fine Organic Industries initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== SPECIALTY-CHEMICALS PEER SET (B50; BRIEF base list; matches JUBLINGREA.ctx.js) =================
// Candidates: SRF, NAVINFLUOR, PIIND, AARTIIND, DEEPAKNTR, ATUL, VINATIORGA, CLEAN, FLUOROCHEM (five-year P/E history).
// Excluded as trough-distorted (house trough rule): AARTIIND (FY23-25), FLUOROCHEM (FY24-26; negative P/E points), ATUL (FY24
//   marginal; sensitivity row), exactly as the published JUBLINGREA report. FINEORG itself is not in the list.
// Base = SRF, NAVINFLUOR, PIIND, DEEPAKNTR, VINATIORGA, CLEAN: trailing P/E at the 30-Sep-2026 close vs five-year medians
//   (sector-factor.js method; reproduced -30.10%). No closer broker sub-set with >=3 usable names: the only listed Indian
//   oleochemical-based ingredient maker is GALAXYSURF (shown alone as a sensitivity row); "with ATUL" and "all nine" are rows too.
// =====================================================================================================================
// OWN MULTIPLE: house forwardMedian since Apr-2021 (listed Jul-2018, so the full window applies). Trough rule: no year out
//   (FY24 EPS Rs134.3 > half of FY23's Rs201.6). Not a turnaround (EPS never near zero). One-offs (§4): exceptional items are
//   tiny (Rs7 cr insurance in FY26), so reported EPS is used. FY23 was a one-year post-Covid spike (management: 'not a normal
//   year'): prices in FY22 were set against FY23 EPS of Rs201.6, which pulls those forward P/Es down. That is not a one-off
//   under §4, so the base keeps it; the window from 1-Apr-2022 (and its same-window peer move) is a flagged sensitivity.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FINEORG', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FINEORG.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'FINEORG', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2022-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Other-income build: treasury yield on opening net cash + non-treasury items = model other income
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) + (AS.otherTreasury?.base || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => {
  const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i];
  if (Math.abs(built - F.otherIncome[i]) > 1) throw new Error(`FINEORG other-income build ${y}: ${built} vs ${F.otherIncome[i]}`);
});
const qOI = M.quarterly.otherIncome.slice(-4), ttmOI = qOI.reduce((s, x) => s + x, 0);

// 2) Own one-year-forward P/E since Apr-2021: house forwardMedian (Screener EPS history, our FY27-29E EPS)
const FM = forwardMedian('FINEORG', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const TROUGH = FM.troughYears.map(t => 2000 + +t.slice(2));
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), sampled = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null, fyOf(d)])
  .filter(x => x[1] != null && x[0] >= FROM && !TROUGH.includes(x[2])).map(x => [x[0], x[1]]);
const fwd = series(sampled), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNW = stat(fwdW, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`FINEORG own median ${OWN.med} vs house ${FM.median}`);
const OWNP = stat(fwdW, POST), OWN12 = stat(fwdW, L12);
const byFY = fy => stat(series(weekly), `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their own medians (sector-factor.js method)
const SET = D.peers.set, USED = D.peers.used, EXCL = ['AARTIIND', 'FLUOROCHEM', 'ATUL'], ALLC = [...D.peers.candidates, ...D.peers.context];
const PEERS = peersAsOf(['FINEORG', ...ALLC], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const chart = (sym, key, name) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[key]?.[name] || []);
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const medFrom = (sym, from, ev) => { const v = chart(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, ev) => Object.fromEntries([...ALLC, 'FINEORG'].map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? (cur / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), dr12 = mvF(L12), ev5 = mvF(FIVE, true);
const med5 = Object.fromEntries([...ALLC, 'FINEORG'].map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s])), sectorEv = qmed(USED.map(s => ev5[s]));
const sub = (set, dr = dr5) => qmed(set.map(s => dr[s]));
const subsets = { withAtul: sub(D.peers.subsets.withAtul), allNine: sub(D.peers.subsets.allNine), oleo: sub(D.peers.subsets.oleo), usedPost: sub(USED, drP), used12: sub(USED, dr12) };
const k = 1 + sector / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ FINEORG: 'Fine Organic', SRF: 'SRF', NAVINFLUOR: 'Navin Fluorine', PIIND: 'PI Industries', AARTIIND: 'Aarti Industries', DEEPAKNTR: 'Deepak Nitrite', ATUL: 'Atul', VINATIORGA: 'Vinati Organics', CLEAN: 'Clean Science', FLUOROCHEM: 'Gujarat Fluorochemicals', GALAXYSURF: 'Galaxy Surfactants' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  treas0, qOI, ttmOI, FM, fyOf, epsRep, TROUGH, weekly, sampled, fwd, fwdW, stat, OWN, OWNW, OWNP, OWN12, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, USED, EXCL, ALLC, PEERS, P, dr5, drP, dr12, ev5, med5, sector, sectorEv, subsets, k, kEv, shortName };
Object.assign(module.exports, require('./FINEORG.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OI', F.otherIncome.map(n0), 'treas0', treas0, 'ttmOI', n1(ttmOI), 'dep', F.dep.map(n0), 'eps', F.eps);
  console.log('OWN', OWN, 'weekly', OWNW.med, 'house', FM.median, FM.medianAll, FM.troughYears, 'post', OWNP.med, OWNP.n, '12m', OWN12.med);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'ev', sectorEv.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS.med, X.EVS.p25, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
