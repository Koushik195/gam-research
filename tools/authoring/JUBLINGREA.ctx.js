// Jubilant Ingrevia initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== SPECIALTY-CHEMICALS PEER SET (B50; BRIEF base list) ==========================================
// Candidates: SRF, NAVINFLUOR, PIIND, AARTIIND, DEEPAKNTR, ATUL, VINATIORGA, CLEAN, FLUOROCHEM (five-year P/E history).
// Excluded as trough-distorted (house trough rule: EPS below half the prior three-year peak inside the window):
//   AARTIIND FY23-25 (Rs15.0/11.5/9.1 vs Rs32.7), FLUOROCHEM FY24-26 (Rs39.6/49.7/52.6 vs Rs121; negative P/E points),
//   ATUL FY24 (Rs109.7 vs half of Rs221.6 = Rs110.8; marginal, shown as a sensitivity row). JUBLINGREA itself excluded.
// Base = SRF, NAVINFLUOR, PIIND, DEEPAKNTR, VINATIORGA, CLEAN: trailing P/E at the 30-Sep-2026 close vs five-year medians
// (sector-factor.js method). No closer broker sub-set with >=3 usable names (no listed pyridine/B3 pure play); the CDMO/agro
// names (PIIND, NAVINFLUOR, SRF), "with ATUL" and "all nine" are sensitivity rows.
// =====================================================================================================================
// OWN MULTIPLE: house forwardMedian since Apr-2021 (listed 19-Mar-2021 after the demerger; no IPO premium: the first weeks
// traded at 17-25x and the stock rose, so nothing is skipped). Trough rule removes FY24 (EPS Rs11.5 vs Rs29.9). Not a
// turnaround (EPS never near zero) and no clear regime break (forward P/E ~25-35x in every year except the late-2024 spike);
// the Pinnacle-era window (since 1-Apr-2024, same-window peer move) is shown as a sensitivity (1-Dec decision).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JUBLINGREA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JUBLINGREA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JUBLINGREA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', PIN = '2024-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Segment build checks (three segments less unallocated = model EBITDA) and other income (all non-treasury)
const SEG = F.seg, KEYS = ['sc', 'nhs', 'ci'], segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
F.years.forEach((y, i) => {
  const r = KEYS.reduce((s, k) => s + SEG[k].revenue[i], 0), e = KEYS.reduce((s, k) => s + SEG[k].adjEbitda[i], 0);
  if (Math.abs(r - F.sales[i]) > 1) throw new Error(`JUBLINGREA segment revenue ${y}`);
  if (Math.abs(e - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`JUBLINGREA EBITDA build ${y}`);
  if (Math.abs(F.otherIncome[i] - AS.otherIncome[i]) > 0.6) throw new Error(`JUBLINGREA other income ${y}`);
});
const fy26Seg = SA.find(r => r.fy === 'FY26'); if (Math.abs(fy26Seg.scRev + fy26Seg.nhsRev + fy26Seg.ciRev - A.sales[b]) > 2) throw new Error('JUBLINGREA FY26 segment sum');
const ttmOI = 40.5 - 11 + 10; // FY26 other income (company basis, before the exceptional) less Q1FY26 plus Q1FY27

// 2) Own one-year-forward P/E since Apr-2021: house forwardMedian (Screener EPS history, our FY27-29E EPS), FY24 trough out
const FM = forwardMedian('JUBLINGREA', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const TROUGH = FM.troughYears.map(t => 2000 + +t.slice(2));
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), sampled = weekly.filter((_, i) => i % 5 === 0);
const series = (pts, keepTrough = false) => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null, fyOf(d)])
  .filter(x => x[1] != null && x[0] >= FROM && (keepTrough || !TROUGH.includes(x[2]))).map(x => [x[0], x[1]]);
const fwd = series(sampled), fwdW = series(weekly), fwdAll = series(sampled, true);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNW = stat(fwdW, FROM), OWNALL = stat(fwdAll, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`JUBLINGREA own median ${OWN.med} vs house ${FM.median}`);
const OWNP = stat(fwdW, PIN), OWN12 = stat(fwdW, L12);
const byFY = fy => stat(series(weekly, true), `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their own medians (sector-factor.js method)
const SET = D.peers.set, USED = D.peers.used, EXCL = ['AARTIIND', 'FLUOROCHEM', 'ATUL'], ALLC = D.peers.candidates;
const PEERS = peersAsOf(['JUBLINGREA', ...ALLC], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const chart = (sym, key, name) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[key]?.[name] || []);
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const medFrom = (sym, from, ev) => { const v = chart(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, ev) => Object.fromEntries(ALLC.map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? (cur / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(PIN), dr12 = mvF(L12), ev5 = mvF(FIVE, true);
const med5 = Object.fromEntries(ALLC.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s])), sectorEv = qmed(USED.map(s => ev5[s]));
const sub = (set, dr = dr5) => qmed(set.map(s => dr[s]));
const subsets = { withAtul: sub(D.peers.subsets.withAtul), allNine: sub(D.peers.subsets.allNine), cdmoAgro: sub(D.peers.subsets.cdmoAgro), usedPin: sub(USED, drP), used12: sub(USED, dr12) };
const k = 1 + sector / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ JUBLINGREA: 'Jubilant Ingrevia', SRF: 'SRF', NAVINFLUOR: 'Navin Fluorine', PIIND: 'PI Industries', AARTIIND: 'Aarti Industries', DEEPAKNTR: 'Deepak Nitrite', ATUL: 'Atul', VINATIORGA: 'Vinati Organics', CLEAN: 'Clean Science', FLUOROCHEM: 'Gujarat Fluorochemicals' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, PIN, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  SEG, KEYS, segM, ttmOI, FM, fyOf, epsRep, TROUGH, weekly, sampled, fwd, fwdW, fwdAll, stat, OWN, OWNW, OWNALL, OWNP, OWN12, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, USED, EXCL, ALLC, PEERS, P, dr5, drP, dr12, ev5, med5, sector, sectorEv, subsets, k, kEv, shortName };
Object.assign(module.exports, require('./JUBLINGREA.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('seg margins', KEYS.map(s => `${s} ${segM(s).map(n1).join('/')}`).join(' | '), 'OI', F.otherIncome.map(n0), 'dep', F.dep.map(n0), 'ttmOI', n1(ttmOI));
  console.log('OWN', OWN, 'weekly', OWNW.med, 'all', OWNALL.med, 'house', FM.median, FM.medianAll, FM.troughYears, 'pinnacle', OWNP, '12m', OWN12.med);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'ev', sectorEv.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS.med, X.EVS.p25, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'dcfAlt', X.DCFALT, 'sotp', X.SOTP);
}
