// Kajaria Ceramics initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// BUILDING MATERIALS PEER SET (set here first; later building-materials reports, e.g. CERA, should match it):
//   Natural set (tiles and bathware with five years of Screener history): CERA, SOMANYCERA. ORIENTBELL (trough EPS FY24-25,
//   P/E up to 725x), PRSMJOHNSN (tiles inside a cement company; FY23 loss), HINDWAREAP (losses FY25-26) are not usable.
//   Two usable names < three, so per the thin-peer rule the set is WIDENED to the building-materials group the brokers use
//   for Kajaria: HDFC Securities' "Building Materials" coverage (Kajaria, Somany, Supreme, Astral, Prince Pipes, Century Ply,
//   Greenpanel, Greenlam, Stylam; Q1FY27 preview 3-Jul-2026) plus Cera (PL Capital covers Cera, Astral, Supreme, Century,
//   Greenpanel and Finolex next to Kajaria). Full set:
//     CERA, SOMANYCERA, ASTRAL, SUPREMEIND, CENTURYPLY, STYLAMIND, PRINCEPIPE, GREENPANEL, GREENLAM
//   Excluded as distorted (house trough test on current EPS): PRINCEPIPE (FY25-26 EPS below half of FY24), GREENPANEL (FY26
//   loss), GREENLAM (FY26 EPS below half of FY24). KAJARIACER is the company itself. Used in the base: CERA, SOMANYCERA,
//   ASTRAL, SUPREMEIND, CENTURYPLY, STYLAMIND (trailing P/E at the 30-Sep close vs each one's five-year median).
//   Sensitivity rows: tiles/bathware sub-set (CERA, SOMANYCERA); pipes (ASTRAL, SUPREMEIND); wood panels (CENTURYPLY,
//   STYLAMIND); without CENTURYPLY (its window holds an FY25 trough); all nine; plus CARYSIL.
//
// OWN MULTIPLE (PLAYBOOK §4/§7c): median one-year-forward P/E from Apr-2021 to 30-Sep-2026 (house forwardSeries, every 5th
//   weekly close), trough years left out (none: FY25 EPS ₹18.48 > half of FY24's ₹26.50; the FY23 gas spike cut EPS only 9%).
//   One-offs (§4, A18 batch practice): FY25 carried the ₹48.3 cr plywood exit (discontinued operations) and FY26 ₹44.0 cr of
//   exceptional items (labour code, Kerovit fraud, JV loan) plus ₹3.1 cr of plywood losses. The base uses EPS before them
//   (FY25 ₹21.51 continuing; FY26 ₹33.13); FY21-FY24 exceptional items were below 3% of profit and are left as reported. The
//   reported-EPS median is a sensitivity row. Base = adjusted median × (1 + sector move), nearest half-turn.
// REGIME BREAK (GAM decision 1-Dec): the stock de-rated from ~50-60x forward in FY22-FY25 to ~25-30x since Oct-2025. Published
//   on the rule as written; the 12-month post-break window × the same peers' 12-month move is a sensitivity row and flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardSeries } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KAJARIACER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KAJARIACER.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KAJARIACER', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM5 = '2021-09-30', W12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), sa = fy => SA.find(r => r.fy === fy);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27, FY26 = C.fy26, OO = C.oneOffs, BB = C.buyback;

// 1) Business-line build: tiles (volume × realisation) + bathware + adhesives = model revenue; other income built
const BL = AJ.build, LINES = { vol: [], real: [], tiles: [], bath: [], adh: [], total: [] };
{ let v = BL.base.tileVolume, r = BL.base.tileRealisation, bt = BL.base.bath, ad = BL.base.adhesives;
  F.years.forEach((y, i) => {
    v *= 1 + BL.tileVolumeGrowth[i] / 100; r *= 1 + BL.tileRealisationGrowth[i] / 100; bt *= 1 + BL.bathGrowth[i] / 100; ad *= 1 + BL.adhesivesGrowth[i] / 100;
    const t = v * r / 10; LINES.vol.push(v); LINES.real.push(r); LINES.tiles.push(t); LINES.bath.push(bt); LINES.adh.push(ad); LINES.total.push(t + bt + ad);
    if (Math.abs(t + bt + ad - F.sales[i]) > 3) throw new Error(`KAJARIACER business-line build ${y}: ${Math.round(t + bt + ad)} vs model ${F.sales[i]}: run node tools/authoring/KAJARIACER.val.js`);
  }); }
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`KAJARIACER other income ${y}`); });
const ttmOI = C.otherIncomeFy26.ttmScreenerNormal;
const distFy27 = BB.amount + C.kbplBuyout.amount;

// 2) Own one-year-forward P/E since Apr-2021: house series (reported EPS) and the same points on EPS before one-offs
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const EPS_REP = { 2025: OO.fy25EpsReported, 2026: FY26.epsReported };
const EPS_ADJ = { 2025: OO.fy25EpsContinuing, 2026: Math.round((FY26.patAttributable + OO.fy26Exceptional.total - (OO.fy26Exceptional.labourCodeGratuity + OO.fy26Exceptional.labourCodeLeave) * 0.2517 + OO.fy26Discontinued) / FY26.weightedShares * 100) / 100 };
const FM = forwardMedian('KAJARIACER', M);
const house = forwardSeries('KAJARIACER', M, 'eps').filter(([d]) => d >= '2021-04-01');
const fwdAdj = house.map(([d, x]) => [d, EPS_ADJ[fyOf(d)] ? Math.round(x * EPS_REP[fyOf(d)] / EPS_ADJ[fyOf(d)] * 10) / 10 : x]);
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const HA = stat(fwdAdj), HR = stat(house);
const byFy = {}; fwdAdj.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([k2, v]) => [`FY${String(k2).slice(2)}`, medOf(v)]));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their five-year medians
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const EXTRA = ['ORIENTBELL', 'CARYSIL'];
const PEERS = peersAsOf(['KAJARIACER', ...PEER_SYMS, ...EXTRA], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const ALLS = ['KAJARIACER', ...PEER_SYMS, ...EXTRA];
const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5)]));
const dr5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const EVMED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5, 'evEbitda', 'EV Multiple')]));
const ev5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const mv5 = set => medOf(set.map(s => dr5[s]));
const sector = mv5(USED), sectorEv = medOf(USED.map(s => ev5[s]));
const SUB = { tiles: mv5(['CERA', 'SOMANYCERA']), pipes: mv5(['ASTRAL', 'SUPREMEIND']), panels: mv5(['CENTURYPLY', 'STYLAMIND']), exCentury: mv5(USED.filter(s => s !== 'CENTURYPLY')), all9: mv5(PEER_SYMS), withCarysil: mv5([...USED, 'CARYSIL']) };
const k = 1 + sector / 100;
const POST = stat(fwdAdj.filter(x => x[0] >= W12));
const dr12 = Object.fromEntries(USED.map(s => { const m12 = medFrom(s, W12); return [s, P[s]?.pe && m12 ? (P[s].pe / m12 - 1) * 100 : null]; }));
const sector12 = medOf(USED.map(s => dr12[s]));
const own5 = dr5.KAJARIACER, ownMed5 = MED5.KAJARIACER;
const shortName = s => ({ KAJARIACER: 'Kajaria Ceramics', CERA: 'Cera Sanitaryware', SOMANYCERA: 'Somany Ceramics', ASTRAL: 'Astral', SUPREMEIND: 'Supreme Industries', CENTURYPLY: 'Century Plyboards', STYLAMIND: 'Stylam Industries', PRINCEPIPE: 'Prince Pipes', GREENPANEL: 'Greenpanel', GREENLAM: 'Greenlam', ORIENTBELL: 'Orient Bell', CARYSIL: 'Carysil' }[s] || s);

// 4) Multiples (nearest half-turn): base = adjusted own median × sector move; bull = no move; bear = 25th percentile × move
const MULT = { base: half(HA.med * k), bull: half(HA.med), bear: half(HA.p25 * k) };
const ALT = { post12: half(POST.med * (1 + sector12 / 100)), reported: half(HR.med * k), house: half(FM.median * k), ownMove: half(HA.med * (1 + own5 / 100)),
  tiles: half(HA.med * (1 + SUB.tiles / 100)), pipes: half(HA.med * (1 + SUB.pipes / 100)), panels: half(HA.med * (1 + SUB.panels / 100)), exCentury: half(HA.med * (1 + SUB.exCentury / 100)), all9: half(HA.med * (1 + SUB.all9 / 100)), withCarysil: half(HA.med * (1 + SUB.withCarysil / 100)) };
const peM = bl => bl.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check, built like the P/E: one-year-forward EV/EBITDA since Apr-2021 (EV = price × shares less net cash at the
// last March, Screener basis; EBITDA of the next full year, our estimates for FY27-28E), same weekly sampling, × the peers'
// five-year EV/EBITDA move (the EV/EBITDA analogue of the P/E factor).
const ebitdaFy = {}, treasFy = {}, sharesFy = {}; A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebitdaFy[y] = A.ebitda[i]; treasFy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); sharesFy[y] = A.shares[i]; });
F.years.forEach((y, i) => (ebitdaFy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const lastMar = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() : dt.getFullYear() - 1; };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const evSeries = weekly.filter(([d]) => d >= '2021-04-01').map(([d, p]) => [d, Math.round((p * (d >= '2026-07-16' ? shares : 15.92) - treasFy[lastMar(d)]) / ebitdaFy[fyOf(d)] * 10) / 10]).filter(x => x[1] > 0);
const evHist = evSeries.map(x => x[1]), evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ke = 1 + sectorEv / 100;
const evMULT = { base: half(evMed * ke), bull: half(evMed), bear: half(evP25 * ke) };
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda);

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;

// Street as it stood on 30-Sep-2026 (latest note per broker after the FY26 results)
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp), postQ1 = latest.filter(s => s.date >= '2026-07-31');
const medTp = medOf(latest.map(s => s.tp)), medTpQ1 = medOf(postQ1.map(s => s.tp));
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W12, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, sa, b, price, shares, mcap, sep, Q1, FY26, OO, BB,
  BL, LINES, treas0, ttmOI, distFy27, fyOf, EPS_REP, EPS_ADJ, FM, house, fwdAdj, HA, HR, medByFy, fwdNow, sepNow, trailEps, trailPe,
  PEER_SYMS, EXCL, USED, PEERS, P, MED5, dr5, EVMED5, ev5, sector, sectorEv, SUB, k, POST, dr12, sector12, own5, ownMed5, shortName,
  MULT, ALT, epsSep, evSeries, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, BM, mv, rating, buyBelow, sellAbove, ST, latest, postQ1, medTp, medTpQ1, hi52, lo52 };

if (require.main === module) {
  console.log('lines', ['vol', 'real', 'tiles', 'bath', 'adh', 'total'].map(x => x + ' ' + LINES[x].map(n1).join('/')).join(' | '), 'F.sales', F.sales, 'treas0', n0(treas0), 'OI', F.otherIncome);
  console.log('EPS_ADJ', EPS_ADJ, 'HA', HA, 'HR', HR, 'FM', FM.median, FM.troughYears, 'byFy', medByFy, 'now', n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MED5[s] && MED5[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'ev', sectorEv.toFixed(2), 'SUB', SUB, 'sector12', sector12.toFixed(2), 'POST', POST);
  console.log('MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, evMULT, 'ebitdaSep28', n0(ebitdaSep28), 'epsSep', epsSep);
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), rating, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'medTp', medTp, medTpQ1, 'buy<', buyBelow, 'sell>', sellAbove, 'hi/lo', hi52, lo52, 'F.eps', F.eps);
}
