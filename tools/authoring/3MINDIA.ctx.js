// 3M India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). The symbol starts with a digit, so
// it is always quoted when used as an object key.
// PEER SET: 3M India is "Diversified" (BSE/Screener), so no settled sector set fits. The natural set is the listed companies that
// share its products, customers or ownership: GRINDWELL (abrasives, Saint-Gobain), PIDILITIND (adhesives and tapes), HONAUT (75%
// owned by a US diversified group), SCHAEFFLER (foreign-owned supplier to the same carmakers and factories) and CARBORUNIV
// (abrasives). CARBORUNIV is left out under the trough rule (trailing EPS Rs7.7 < half of its Rs24.2 three-year high, so its 95x
// P/E is on depressed profit). Four usable names (at least three needed), so the thin-peer widening does not apply. SCHAEFFLER's
// five-year median uses the standalone series saved by TIMKEN (its consolidated P/E starts Feb-2023), as TIMKEN.ctx.js does.
// Other groups (with CARBORUNIV, capital-goods six per BHEL.ctx.js, MNC manufacturers, FMCG set) are sensitivity rows: the choice
// moves the rating, which the report flags.
// OWN MULTIPLE (PLAYBOOK §4): one-year-forward P/E since 1-Apr-2021 on the house grid (every 5th weekly close). One-offs are large
// (FY25 Vivad se Vishwas tax Rs98.9 cr; FY26 transfer-pricing settlement Rs171.0 cr, labour-code charge), so the base uses EPS before
// them (KANSAINER / CARBORUNIV practice) and FY23 on the consolidated basis (3MINDIA.patch.js). The house forwardMedian on Screener's
// reported standalone EPS is a sensitivity row. No trough years in the window. No regime break (median by year: see byFY).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ME = '3MINDIA', ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', ME, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${ME}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', ME, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2024-04-01', R12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, ix = l => A.labels.indexOf(l); // b = FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, F26 = C.fy26, ONE = C.oneOffs;

// 1) Earnings before one-offs (₹ cr, after tax); see company.json oneOffs._why
const TAX = 0.25168;
const cleanPat = {
  FY25: A.pat[ix('FY25')] + ONE.vsvFY25,
  FY26: F26.pat + ONE.apaTotal - ONE.vsvReversalFY26 + ONE.labourNet * (1 - TAX),
  Q1FY27: Q1.pbtPreExc * (1 - 0.255), Q1FY26: Q1.patPrior,
};
const cleanEps = Object.fromEntries(Object.entries(cleanPat).map(([y, v]) => [y, v / shares]));
const trailClean = (cleanPat.FY26 - cleanPat.Q1FY26 + cleanPat.Q1FY27) / shares, trailCleanPe = price / trailClean;
const trailRep = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailRepPe = price / trailRep;

// 2) Own one-year-forward P/E on clean EPS (base) and reported EPS (sensitivity)
const FM = forwardMedian(ME, M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsC = {}; A.labels.forEach((l, i) => { epsC[2000 + +l.slice(2)] = cleanEps[l] || A.eps[i]; });
F.years.forEach((y, i) => { epsC[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]];
const fe = ([d, p]) => [d, Math.round(p / epsC[fyOf(d)] * 10) / 10];
const ok = x => x[0] >= FROM && Number.isFinite(x[1]);
const fwd = weekly.map(fe).filter(ok), house = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0).map(fe).filter(ok);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: qmed(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(house, FROM), OWNW = stat(fwd, FROM), OWNP = stat(fwd, POST), OWN12 = stat(fwd, R12);
const byFY = fy => stat(fwd, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians since 2021-09-30
const SET = D.peers.set, CUMI = 'CARBORUNIV', SIX = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhel = JSON.parse((fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8').match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhel.join() !== SIX.join()) throw new Error(`3MINDIA: capital-goods set differs from BHEL.ctx.js: ${bhel}`);
const MNC = ['HONAUT', 'GRINDWELL', 'SCHAEFFLER', 'CUMMINSIND', 'BOSCHLTD', 'INGERRAND', 'KSB', 'VESUVIUS'];
const FMCG = ['HINDUNILVR', 'ITC', 'BRITANNIA', 'DABUR', 'MARICO', 'GODREJCP', 'COLPAL', 'TATACONSUM', 'EMAMILTD', 'PGHH', 'GILLETTE'];
const ALL = [...new Set([ME, ...SET, CUMI, ...SIX, ...MNC, ...FMCG])];
const P = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
{ // asof-peers reads March years only; Schaeffler closes in December, so fill its latest year (Dec-2025) from the same Screener file
  const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SCHAEFFLER', 'screener.json'), 'utf8')).tables, pl = T['profit-loss'], bs = T['balance-sheet'], i = pl.periods.indexOf('Dec 2025'), j = bs.periods.indexOf('Dec 2025');
  const nw = q => bs.rows['Equity Capital'][q] + bs.rows.Reserves[q];
  Object.assign(P.SCHAEFFLER, { revenue: pl.rows.Sales[i], ebitdaMargin: +(pl.rows['Operating Profit'][i] / pl.rows.Sales[i] * 100).toFixed(1), roe: +(pl.rows['Net Profit'][i] / nw(j) * 100).toFixed(1) });
}
const PEERS = [ME, ...SET, CUMI].map(s => P[s]);
const scr = sym => JSON.parse(fs.readFileSync(sym === 'SCHAEFFLER' ? path.join(ROOT, 'data', 'raw', 'TIMKEN', 'research', 'peer-SCHAEFFLER-standalone.json') : path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const CH = Object.fromEntries(ALL.map(s => [s, scr(s).charts]));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (CH[sym]?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), ev5 = mvF(FIVE, 'ev'), med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const mq = (set, dr = dr5) => qmed(set.map(s => dr[s]));
const sector5 = mq(SET), sectorP = mq(SET, drP), sectorEv = mq(SET, ev5);
const alt5 = { cumi: mq([...SET, CUMI]), six: mq(SIX), wide: mq([...SET, ...SIX]), mnc: mq(MNC), fmcg: mq(FMCG) };
const k = 1 + sector5 / 100;
const NAMES = { '3MINDIA': '3M India', HONAUT: 'Honeywell Automation', PIDILITIND: 'Pidilite', GRINDWELL: 'Grindwell Norton', SCHAEFFLER: 'Schaeffler India', CARBORUNIV: 'Carborundum Universal', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', BOSCHLTD: 'Bosch', INGERRAND: 'Ingersoll Rand', KSB: 'KSB', VESUVIUS: 'Vesuvius India' };
const shortName = s => NAMES[s] || s;

module.exports = { ME, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, R12, n0, n1, n2, pc, pc1, half, qmed, SA, SQ, QL, yr, b, ix, price, shares, mcap, sep, Q1, F26, ONE,
  cleanPat, cleanEps, trailClean, trailCleanPe, trailRep, trailRepPe, FM, fyOf, epsC, weekly, fwd, house, stat, OWN, OWNW, OWNP, OWN12, byFY, fwd27, fwdNow, sepNow,
  SET, CUMI, SIX, MNC, FMCG, ALL, P, PEERS, dr5, drP, ev5, med5, sector5, sectorP, sectorEv, alt5, k, shortName };
Object.assign(module.exports, require('./3MINDIA.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports, r = o => JSON.stringify(o, (kk, v) => (typeof v === 'number' ? +v.toFixed(2) : v));
  console.log('OWN', r(OWN), 'weekly', OWNW.med, 'post', r(OWNP), '12m', OWN12.med, 'house reported', FM.median, FM.troughYears);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${n1(byFY(y).med)}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail clean', n1(trailCleanPe), 'rep', n1(trailRepPe));
  console.log('clean', r(cleanPat), r(cleanEps), 'trail', n1(trailClean));
  console.log('dr5', r(Object.fromEntries([...SET, CUMI, ME].map(s => [s, dr5[s]]))), 'sector5', r(sector5), 'P', r(sectorP), 'ev', r(sectorEv), r(alt5));
  console.log('MULT', r(X.MULT), 'ALT', r(X.ALT), 'altTp', r(X.altTp), 'EV', r(X.EVS), r(X.evMULT), 'epsSep', r(X.epsSep), 'tp', V.tp, 'up', n1(V.upside), X.rating, 'buy', X.buyBelow, 'sell', X.sellAbove);
}
