// Cupid Ltd initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Screener STANDALONE fetch (patched).
//
// PEER SET: the house FMCG set (PLAYBOOK 7c): HINDUNILVR, ITC, BRITANNIA, DABUR, MARICO, GODREJCP, COLPAL, TATACONSUM, EMAMILTD,
//   PGHH, GILLETTE (lead's batch hint: "Consumer (Cupid): FMCG/personal-products set"). Cupid is outside the set, so all 11 are used:
//   five-year factor P/E -28.3%, EV/EBITDA -27.9% (recomputed here; the script throws if it drifts). NESTLEIND and JYOTHYLAB are
//   excluded by the playbook. No listed Indian condom maker exists. Cupid's accounts call its one segment "Personal care", but most
//   revenue is institutional condoms and IVD kits, closer to healthcare consumables: the nine-name pharma set (+8.2%, names outside
//   the set) is a sensitivity row only.
// STREET: no institutional coverage on 30-Sep-2026 (BOB Capital Markets 2016-17 notes are stale). P/E is the house method.
// TROUGH TEST: forward EPS FY23 0.24 (prior-three-year peak 0.30), FY24 0.30, FY25 0.30, FY26 0.81, FY27E/FY28E ours: no trough
//   year. TURNAROUND RULE: not met (FY22-23 EPS were low but positive and normal for the company, 14-Dec note).
// REGIME BREAK (1-Dec decision): the 2023 change of control and the FY26 earnings step-up re-rated the stock from ~9x to ~60-170x
//   forward. Published on the rule (since-Apr-2021 median x five-year factor). Flagged sensitivity rows: windows since 1-Oct-2023
//   (after the change of control), since 1-Apr-2025 and the last 12 months, each with the FMCG peers' move over the same window.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CUPID', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CUPID.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CUPID', 'screener.json'), 'utf8'));
if (S.basis !== 'standalone') throw new Error('CUPID: screener.json must be the standalone fetch');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', CoC = '2023-10-01', A25 = '2025-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1, ix = l => A.labels.indexOf(l);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, BS = C.balanceMar26, OI26 = C.otherIncomeFY26, GD = C.guidance, INV = C.investments, PR = C.profile;
if (A.labels[b] !== 'FY26' || Math.abs(shares - PR.shares) > 0.02) throw new Error(`CUPID: model base ${A.labels[b]}, shares ${shares}`);
if (Math.abs(price - PR.price) > 0.01) throw new Error(`CUPID: price ${price} != 30-Sep close ${PR.price}`);

// 1) Product build reproduces model revenue
const BL = AJ.businessLines, LINES = ['male', 'female', 'ivd', 'fmcg', 'other'], LBL = { male: 'Male condoms', female: 'Female condoms', ivd: 'IVD kits and lubricants', fmcg: 'FMCG (personal care, wellness)', other: 'Other operating revenue' };
const build = F.years.map((y, i) => { const r = { y }; for (const l of LINES) r[l] = BL.base[l] * BL.growth[l].slice(0, i + 1).reduce((p, g) => p * (1 + g / 100), 1); r.rev = LINES.reduce((s, l) => s + r[l], 0); return r; });
build.forEach((r, i) => { if (Math.abs(r.rev / F.sales[i] - 1) > 0.002) throw new Error(`CUPID build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });
const fmcgShare = build.map(r => r.fmcg / r.rev * 100);
// 2) Other income = treasury yield x opening engine treasury (cash + investments - borrowings)
const tr26 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
const openTr = F.years.map((_, i) => (i ? F.treasury[i - 1] : tr26)), oiTr = F.years.map((_, i) => AS.treasuryYield[i] / 100 * Math.max(openTr[i], 0));
F.years.forEach((y, i) => { if (Math.abs(oiTr[i] + (AS.otherIncome[i] || 0) - F.otherIncome[i]) > 0.5) throw new Error(`CUPID other income ${y}`); });
const gainsFY26 = OI26.fvtplGain + OI26.fxOnInvestments + OI26.profitOnSale;

// 3) Own one-year-forward P/E since Apr-2021: house function (every 5th weekly close) = base; every weekly close = check
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF); if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const fwdAll = weekly.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = fwdAll.filter(x => x[0] >= FROM);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const FM = forwardMedian('CUPID', M, { from: FROM }), HB = stat(FM.series, FROM);
if (FM.troughYears.length) throw new Error(`CUPID trough years ${FM.troughYears}: revisit the derivation`);
const OWN = stat(fwd, FROM), OWNC = stat(fwd, CoC), OWN25 = stat(fwd, A25), OWN12 = stat(fwd, L12), byFY = fy => stat(fwdAll, `${fy - 2}-04-01`, `${fy - 1}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Sector move: peers' multiple at the 30-Sep close vs their own medians (five-year base; same-window rows for sensitivities)
const SET = D.peers.set, USED = D.peers.used, PH = D.peers.pharma;
const ALLS = ['CUPID', ...SET, ...PH];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[k[0]]?.[k[1]] || [];
const KPE = ['pe', 'Price to Earning'], KEV = ['evEbitda', 'EV Multiple'];
const medFrom = (sym, from, k = KPE) => { const v = ser(sym, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvFrom = (from, k = KPE, f = 'pe') => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, k); return [s, P[s]?.[f] > 0 && m ? (P[s][f] / m - 1) * 100 : null]; }));
const dr5 = mvFrom(FIVE), drC = mvFrom(CoC), dr25 = mvFrom(A25), dr12 = mvFrom(L12), drEv = mvFrom(FIVE, KEV, 'evEbitda');
const med5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s])), k = 1 + sector / 100, sectorEv = qmed(USED.map(s => drEv[s])), kEv = 1 + sectorEv / 100;
if (Math.abs(sector + 28.3) > 0.06 || Math.abs(sectorEv + 27.9) > 0.06) throw new Error(`CUPID sector factor ${sector.toFixed(2)} / ${sectorEv.toFixed(2)} != playbook -28.3 / -27.9`);
const subsets = { coc: qmed(USED.map(s => drC[s])), a25: qmed(USED.map(s => dr25[s])), last12: qmed(USED.map(s => dr12[s])), pharma: qmed(PH.map(s => dr5[s])) };
const own = dr5.CUPID; // Cupid's own trailing P/E vs its five-year median (Screener standalone series)
const shortName = s => ({ CUPID: 'Cupid', HINDUNILVR: 'Hindustan Unilever', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India' }[s] || s);

// 5) Multiples (nearest half-turn): base = house median x five-year factor; bull = no move; bear = 25th percentile x factor
const MULT = { base: half(FM.median * k), bull: half(FM.median), bear: half(HB.p25 * k) };
const ALT = { weekly: half(OWN.med * k), coc: half(OWNC.med * (1 + subsets.coc / 100)), a25: half(OWN25.med * (1 + subsets.a25 / 100)), last12: half(OWN12.med * (1 + subsets.last12 / 100)), pharma: half(FM.median * (1 + subsets.pharma / 100)), noMove: half(FM.median) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base);
const guideEps = { fy27: 217.5 / shares, fy28May: 275 / shares, fy29May: 390 / shares };
// EV/EBITDA cross-check: EV = price x shares + net debt at the last reported year-end (Screener cash + investments - borrowings)
// / next fiscal year's EBITDA (ours for FY27-28E).
const ndBy = {}; A.labels.forEach((l, i) => { ndBy[2000 + +l.slice(2)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
const ebBy = {}; A.labels.forEach((l, i) => { ebBy[2000 + +l.slice(2)] = A.ebitda[i]; }); F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEv = weekly.filter(([d]) => d >= FROM).filter((_, i) => i % 5 === 0).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shares + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const EVS = stat(fwdEv, FROM), evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers;
const pxYr = weekly.filter(([d]) => d >= '2025-09-30').map(x => x[1]), hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);
const px21 = weekly.find(([d]) => d >= FROM)[1], mult5y = price / px21;
// Price at which the stock would sit on each sensitivity multiple (for the cover)
const impliedPeSep = sepNow, impliedPeGuide = price / ((guideEps.fy28May + guideEps.fy29May) / 2);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, CoC, A25, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, ix, price, shares, mcap, sep,
  Q1, FY26, FY25, BS, OI26, GD, INV, PR, BL, LINES, LBL, build, fmcgShare, tr26, openTr, oiTr, gainsFY26, fyOf, epsRep, weekly, fwd, fwdAll, FM, HB, OWN, OWNC, OWN25, OWN12, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, USED, PH, PEERS, P, dr5, drC, dr25, dr12, drEv, med5, sector, k, sectorEv, kEv, subsets, own, shortName, MULT, ALT, epsSep, tpAt, guideEps, ndBy, fwdEv, EVS, evMULT,
  BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, hi52, lo52, px21, mult5y, impliedPeSep, impliedPeGuide };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.rev)} fmcg ${n1(r.fmcg)}`).join(' | '), 'tr26', n1(tr26), 'oi', oiTr.map(n1).join('/'));
  console.log('house', FM.median, FM.medianAll, FM.troughYears, HB, '| weekly', OWN, '| CoC', OWNC, '| A25', OWN25, '| 12m', OWN12);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `fwdFY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps), 'scrPE', P.CUPID && P.CUPID.pe);
  console.log('sector', sector.toFixed(2), 'ev', sectorEv.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, +v.toFixed(1)]))), 'own', own && own.toFixed(1));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52, 'px21', px21, n1(mult5y), 'guidePE', n1(impliedPeGuide));
}
