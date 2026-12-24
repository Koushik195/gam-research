// Pine Labs initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// PRIMARY METHOD: EV/EBITDA on Sep-28E EBITDA (½ FY28E + ½ FY29E). Of the brokers whose latest note standing on 30-Sep-2026
//   discloses a method, three use an enterprise multiple (MOSL 25x FY28E EV/EBITDA, Morgan Stanley 28x FY28E EV/EBITDA at
//   initiation, Jefferies 24x Sep-28E EV/EBIT) and two a DCF (Emkay, ICICI Securities); five do not disclose. Majority =
//   EV/EBITDA. Brokers use the company's "adjusted EBITDA" (before the ESOP charge); we apply the multiple to reported EBITDA
//   (after it), the basis on which our own history can be measured, and show the street basis alongside (LENSKART precedent).
// WINDOW (recently-listed rule): listed 14-Nov-2025; the own window starts six months later, 14-May-2026, and ends on 30-Sep-2026.
//   That is only ~20 weekly closes, too few for a stable median, so the fallback of the LENSKART / LGEINDIA precedent applies:
//   every daily close in the same window (~97 points); the weekly-only median is shown as a check. The turnaround rule points to
//   the same place (FY26 is the first full year of profit, so it would start the window on 1-Apr-2026; listing rule is later).
// PEER SET (EV/EBITDA and P/E moves, same window): the published POLICYBZR set (NAUKRI, INDIAMART, widened under the thin-peer rule
//   with CDSL, CAMS, KFINTECH). Settled distortion test (21-Dec notes): loss years or P/E above 100x inside the window. PAYTM, the
//   closest payments business, fails it (P/E 110-146x in the window) and is a sensitivity row (with it the move is about −8.9%
//   instead of −10.6%); POLICYBZR fails it too (110-124x) and was also hit by IRDAI's 23-Sep-2026 draft; ETERNAL, NYKAA (P/E in
//   the hundreds), SWIGGY (losses) out; BSE and MCX pass in this window but sit outside the published platform set (sensitivity).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PINELABS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PINELABS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PINELABS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-11-14', WIN = '2026-05-14', ISSUE = 221;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, G = C.guidance;

// 1) Business-line build (DITP + IAP) reproduces model revenue
const BL = AJ.build, LINES = ['ditp', 'iap'];
const build = (() => { const v = { ...BL.base }; return F.years.map((y, i) => { LINES.forEach(k => { v[k] *= 1 + BL.growth[k][i] / 100; }); return { y, ...Object.fromEntries(LINES.map(k => [k, v[k]])), rev: LINES.reduce((s, k) => s + v[k], 0) }; }); })();
build.forEach((x, i) => { if (Math.abs(x.rev / F.sales[i] - 1) > 0.003) throw new Error(`PINELABS build ${x.y}: ${n0(x.rev)} vs model ${n0(F.sales[i])}`); });
// Adjusted EBITDA (street basis) = reported EBITDA + ESOP charge + other add-backs (AJ.adjBridge)
const adjE = F.ebitda.map((e, i) => e + AJ.adjBridge.esop[i] + AJ.adjBridge.other[i]);
const adjM = adjE.map((e, i) => e / F.sales[i] * 100);
// Other-income build: yield x opening net treasury reproduces the engine
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + (AS.otherIncome?.[i] || 0);
  if (Math.abs(built - F.otherIncome[i]) > 0.5) throw new Error(`PINELABS other-income build ${y}: ${built} vs ${F.otherIncome[i]}`); });

// 2) Own one-year-forward EV/EBITDA and P/E on every daily close (forwardSeries keeps every 5th point: too few here)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}, ebitdaBy = {};
A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2)] = A.eps[i]; ebitdaBy[2000 + +l.slice(2)] = A.ebitda[i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; ebitdaBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const evAt = p => p * shares - treas0; // IPO cash was in from Nov-2025; Mar-26 net treasury held constant
const fwdEv = px.map(([d, p]) => [d, Math.round(evAt(p) / ebitdaBy[fyOf(d)] * 10) / 10]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const isFri = d => new Date(d + 'T00:00:00Z').getUTCDay() === 5;
const stat = (s, from, to = '9999', f = () => true) => { const v = s.filter(x => x[0] >= from && x[0] <= to && f(x[0])).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const EVW = stat(fwdEv, WIN), EVWk = stat(fwdEv, WIN, '9999', isFri), EVL = stat(fwdEv, LISTED), EVIPO = stat(fwdEv, LISTED, '2026-05-13');
const PEW = stat(fwdPe, WIN), PEWk = stat(fwdPe, WIN, '9999', isFri), PEL = stat(fwdPe, LISTED);
const ebitdaSep = sep(F.ebitda), adjSep = sep(adjE), epsSep = sep(F.eps), pickTreas = sep(F.treasury);
const evSepNow = evAt(price) / ebitdaSep, evFy28Now = evAt(price) / F.ebitda[1], peSepNow = price / epsSep, peFy28Now = price / F.eps[1];
const adjEvSepNow = evAt(price) / adjSep;
const pxAll = px.map(x => x[1]), hi = Math.max(...pxAll), lo = Math.min(...pxAll), pxAt = d => px.filter(([x]) => x <= d).at(-1)[1];

// 3) Sector move: peers' trailing multiple at the 30-Sep close vs their own medians over the same window (Screener weekly series)
const PS = D.peers, USED = PS.used, USEDPE = PS.usedPe, EXCL = Object.keys(PS.excluded), SENS = PS.sensitivity;
const ALLS = ['PINELABS', ...new Set([...USED, ...EXCL, ...SENS])].filter(s => fs.existsSync(path.join(ROOT, 'data', 'raw', s, 'screener.json')));
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch, key) => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const maxFrom = (sym, from, ch, key) => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x != null).map(x => x[1]); return v.length ? Math.max(...v) : null; };
const mv = (from, ch, key, cur) => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, ch, key); return [s, cur(s) > 0 && m ? (cur(s) / m - 1) * 100 : null]; }));
const evMv = mv(WIN, 'evEbitda', 'EV Multiple', s => P[s]?.evEbitda), peMv = mv(WIN, 'pe', 'Price to Earning', s => P[s]?.pe);
const evMvL = mv(LISTED, 'evEbitda', 'EV Multiple', s => P[s]?.evEbitda);
const evMed = Object.fromEntries(ALLS.map(s => [s, medFrom(s, WIN, 'evEbitda', 'EV Multiple')])), peMed = Object.fromEntries(ALLS.map(s => [s, medFrom(s, WIN, 'pe', 'Price to Earning')]));
const evMax = Object.fromEntries(ALLS.map(s => [s, maxFrom(s, WIN, 'evEbitda', 'EV Multiple')])), peMax = Object.fromEntries(ALLS.map(s => [s, maxFrom(s, WIN, 'pe', 'Price to Earning')]));
const md = (set, m = evMv) => medOf(set.filter(s => m[s] != null).map(s => m[s]));
const secEv = md(USED), kEv = 1 + secEv / 100, secPe = md(USEDPE, peMv), kPe = 1 + secPe / 100;
const SUB = { plat: md(PS.platforms), capm: md(PS.capmkt), withPaytm: md([...USED, 'PAYTM']), withPb: md([...USED, 'PAYTM', 'POLICYBZR']), platPay: md([...PS.platforms, 'PAYTM']),
  withExch: md([...USED, 'BSE', 'MCX']), listed: md(USED, evMvL) };
const shortName = s => ({ PINELABS: 'Pine Labs', PAYTM: 'Paytm (One97)', POLICYBZR: 'PB Fintech', NAUKRI: 'Info Edge', INDIAMART: 'IndiaMART', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin Technologies', ETERNAL: 'Eternal', NYKAA: 'Nykaa', SWIGGY: 'Swiggy', BSE: 'BSE', MCX: 'MCX' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median over the window x same-window move; bull = no move; bear = 25th pct x move
const evMULT = { base: half(EVW.med * kEv), bull: half(EVW.med), bear: half(EVW.p25 * kEv) };
const peMULT = { base: half(PEW.med * kPe), bull: half(PEW.med), bear: half(PEW.p25 * kPe) };
const tpEv = m => Math.round((m * ebitdaSep + pickTreas) / shares / 5) * 5;
const ALT = { weekly: half(EVWk.med * kEv), listed: half(EVL.med * (1 + SUB.listed / 100)), plat: half(EVW.med * (1 + SUB.plat / 100)), capm: half(EVW.med * (1 + SUB.capm / 100)),
  withPaytm: half(EVW.med * (1 + SUB.withPaytm / 100)), platPay: half(EVW.med * (1 + SUB.platPay / 100)), withPb: half(EVW.med * (1 + SUB.withPb / 100)), withExch: half(EVW.med * (1 + SUB.withExch / 100)),
  own: half(EVW.med * (1 + (evMv.PINELABS ?? 0) / 100)), now: half(evSepNow) };
// Street basis: what our target and the brokers' multiples mean on adjusted (pre-ESOP) EBITDA
const adjMultAt = tp => (tp * shares - pickTreas) / adjSep;
const streetAtOurs = m => (m * adjSep + pickTreas) / shares;

const BM = V.blend.methods, mvM = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, latest = ST.filter(s => s.latest && s.tp), medTp = medOf(latest.map(s => s.tp));
const sb = n => ST.filter(s => s.broker.startsWith(n)).at(-1);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, WIN, ISSUE, n0, n1, n2, pc, pc1, half, medOf, SA, SQ, sa, sq, b, price, shares, mcap, sep,
  Q1, FY26, BS, G, BL, LINES, build, adjE, adjM, treas0, fyOf, epsBy, ebitdaBy, px, fwdEv, fwdPe, EVW, EVWk, EVL, EVIPO, PEW, PEWk, PEL, ebitdaSep, adjSep, epsSep, pickTreas,
  evSepNow, evFy28Now, peSepNow, peFy28Now, adjEvSepNow, hi, lo, pxAt, PS, USED, USEDPE, EXCL, SENS, ALLS, PEERS, P, evMv, peMv, evMvL, evMed, peMed, evMax, peMax, secEv, kEv, secPe, kPe, SUB,
  shortName, evMULT, peMULT, tpEv, ALT, adjMultAt, streetAtOurs, BM, mvM, rating, buyBelow, sellAbove, ST, latest, medTp, sb };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.ditp)}+${n0(r.iap)}=${n0(r.rev)}`).join(' | '), 'adjM', adjM.map(n1), 'treas0', n0(treas0), 'OI', F.otherIncome.map(n0));
  console.log('EVW', EVW, 'EVWk', EVWk.med, EVWk.n, 'EVL', EVL.med, 'EVIPO', EVIPO.med, 'PEW', PEW, 'PEWk', PEWk.med, 'now', n1(evSepNow), n1(evFy28Now), n1(adjEvSepNow), n1(peSepNow), 'hi/lo', hi, lo);
  console.log('evMv', JSON.stringify(Object.fromEntries(Object.entries(evMv).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'peMv', JSON.stringify(Object.fromEntries(Object.entries(peMv).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('evMax', JSON.stringify(evMax), 'peMax', JSON.stringify(peMax));
  console.log('secEv', secEv.toFixed(2), 'secPe', secPe.toFixed(2), 'SUB', JSON.stringify(Object.fromEntries(Object.entries(SUB).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('evMULT', evMULT, 'peMULT', peMULT, 'ALT', ALT, 'tpALT', Object.fromEntries(Object.entries(ALT).map(([k, m]) => [k, tpEv(m)])), 'sepE', n0(ebitdaSep), 'adjSep', n0(adjSep), 'epsSep', n2(epsSep), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'adjMultAtTp', n1(adjMultAt(V.tp)), 'scen', SC.bull.tp, SC.bear.tp);
}
