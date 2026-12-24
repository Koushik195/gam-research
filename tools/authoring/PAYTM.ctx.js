// Paytm (One 97 Communications) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// PRIMARY METHOD: see D.street.methodSummary and the valuation "why" (PAYTM.val.js). Enterprise multiple on Sep-28E reported EBITDA
//   (½ FY28E + ½ FY29E), after the ESOP charge, the basis our own history can be measured on; the street's "EBITDA before ESOP" is
//   shown alongside (PINELABS / LENSKART precedent). DCF is the prominent cross-check.
// WINDOW (turnaround rule, 24-Nov / 14-Dec settled practice): Paytm made losses every year to FY25 (EPS −₹10.33) and its first full
//   profit year was FY26 (EPS ₹8.64), so the own window starts on 1-Apr-2026, the 1 April after the first full recovery year, and
//   ends on 30-Sep-2026: every weekly close (Screener) plus the 30-Sep close. Listed Nov-2021, so the recently-listed rule does not bind.
// PEER SET (same window): the published PINELABS / POLICYBZR set (NAUKRI, INDIAMART, widened under the thin-peer rule with CDSL, CAMS,
//   KFINTECH). Settled distortion test (21-Dec notes): loss years or P/E above 100x inside the window. PINELABS, the closest payments
//   business, fails it (P/E ~150x in the window, profit only from FY26), exactly as PAYTM failed it in the PINELABS report: sensitivity
//   row. POLICYBZR fails it (P/E up to 136x) and was hit by IRDAI's 23-Sep-2026 draft; ETERNAL, NYKAA (P/E in the hundreds), SWIGGY
//   (losses) out; BSE and MCX pass but sit outside the published platform set (sensitivity).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PAYTM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PAYTM.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PAYTM', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', WIN = '2026-04-01', W12 = '2025-10-01', BRK = '2026-08-10', MDR = '2026-09-15', ISSUE = 2150;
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

// 1) Business-line build (payments + financial services + marketing) reproduces model revenue
const BL = AJ.build, LINES = Object.keys(BL.base);
const build = (() => { const v = { ...BL.base }; return F.years.map((y, i) => { LINES.forEach(k => { v[k] *= 1 + BL.growth[k][i] / 100; }); return { y, ...Object.fromEntries(LINES.map(k => [k, v[k]])), rev: LINES.reduce((s, k) => s + v[k], 0) }; }); })();
build.forEach((x, i) => { if (Math.abs(x.rev / F.sales[i] - 1) > 0.003) throw new Error(`PAYTM build ${x.y}: ${n0(x.rev)} vs model ${n0(F.sales[i])}`); });
// EBITDA before ESOP (company/street basis) = reported EBITDA + ESOP charge
const adjE = F.ebitda.map((e, i) => e + AJ.adjBridge.esop[i]);
const adjM = adjE.map((e, i) => e / F.sales[i] * 100);
// Other-income build: yield x opening own treasury reproduces the engine
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + (AS.otherIncome?.[i] || 0);
  if (Math.abs(built - F.otherIncome[i]) > 0.5) throw new Error(`PAYTM other-income build ${y}: ${built} vs ${F.otherIncome[i]}`); });

// 2) Own one-year-forward EV/EBITDA and P/E on every weekly close (forwardSeries keeps every 5th point: too few here)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}, ebitdaBy = {};
A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2)] = A.eps[i]; ebitdaBy[2000 + +l.slice(2)] = A.ebitda[i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; ebitdaBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= '2021-11-18' && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const evAt = p => p * shares - treas0; // Mar-26 own treasury held constant through the window (no share issue or buyback in it)
const fwdEv = px.filter(([d]) => d >= W12).map(([d, p]) => [d, Math.round(evAt(p) / ebitdaBy[fyOf(d)] * 10) / 10]);
const fwdPe = px.filter(([d]) => d >= W12).map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const EVW = stat(fwdEv, WIN), EV12 = stat(fwdEv, W12), PEW = stat(fwdPe, WIN), PE12 = stat(fwdPe, W12), PEB = stat(fwdPe, BRK), PEM = stat(fwdPe, MDR), PEpre = stat(fwdPe, WIN, '2026-08-09');
const ebitdaSep = sep(F.ebitda), adjSep = sep(adjE), epsSep = sep(F.eps), pickTreas = sep(F.treasury);
const evSepNow = evAt(price) / ebitdaSep, evFy28Now = evAt(price) / F.ebitda[1], peSepNow = price / epsSep, peFy28Now = price / F.eps[1];
const adjEvSepNow = evAt(price) / adjSep;
const pxW = px.filter(([d]) => d >= WIN).map(x => x[1]), hi = Math.max(...pxW), lo = Math.min(...pxW), pxAt = d => px.filter(([x]) => x <= d).at(-1)[1];

// 3) Sector move: peers' trailing multiple at the 30-Sep close vs their own medians over the same window (Screener weekly series)
const PS = D.peers, USED = PS.used, USEDPE = PS.usedPe, EXCL = Object.keys(PS.excluded), SENS = PS.sensitivity;
const ALLS = ['PAYTM', ...new Set([...USED, ...EXCL, ...SENS])].filter(s => fs.existsSync(path.join(ROOT, 'data', 'raw', s, 'screener.json')));
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch, key) => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const maxFrom = (sym, from, ch, key) => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x != null).map(x => x[1]); return v.length ? Math.max(...v) : null; };
const mv = (from, ch, key, cur) => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, ch, key); return [s, cur(s) > 0 && m ? (cur(s) / m - 1) * 100 : null]; }));
const evMv = mv(WIN, 'evEbitda', 'EV Multiple', s => P[s]?.evEbitda), peMv = mv(WIN, 'pe', 'Price to Earning', s => P[s]?.pe);
const evMv12 = mv(W12, 'evEbitda', 'EV Multiple', s => P[s]?.evEbitda);
const peMvB = mv(BRK, 'pe', 'Price to Earning', s => P[s]?.pe), peMv12 = mv(W12, 'pe', 'Price to Earning', s => P[s]?.pe);
const evMed = Object.fromEntries(ALLS.map(s => [s, medFrom(s, WIN, 'evEbitda', 'EV Multiple')])), peMed = Object.fromEntries(ALLS.map(s => [s, medFrom(s, WIN, 'pe', 'Price to Earning')]));
const peMax = Object.fromEntries(ALLS.map(s => [s, maxFrom(s, WIN, 'pe', 'Price to Earning')]));
const md = (set, m = evMv) => medOf(set.filter(s => m[s] != null).map(s => m[s]));
const secEv = md(USED), kEv = 1 + secEv / 100, secPe = md(USEDPE, peMv), kPe = 1 + secPe / 100;
const SUB = { plat: md(PS.platforms), capm: md(PS.capmkt), withPine: md([...USED, 'PINELABS']), withPb: md([...USED, 'PINELABS', 'POLICYBZR']),
  withExch: md([...USED, 'BSE', 'MCX']), m12: md(USED, evMv12) };
const PSUB = { plat: md(PS.platforms, peMv), capm: md(PS.capmkt, peMv), withPine: md([...USEDPE, 'PINELABS'], peMv), withPb: md([...USEDPE, 'PINELABS', 'POLICYBZR'], peMv),
  withExch: md([...USEDPE, 'BSE', 'MCX'], peMv), m12: md(USEDPE, peMv12), brk: md(USEDPE, peMvB) };
const shortName = s => ({ PAYTM: 'Paytm', PINELABS: 'Pine Labs', POLICYBZR: 'PB Fintech', NAUKRI: 'Info Edge', INDIAMART: 'IndiaMART', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin Technologies', ETERNAL: 'Eternal', NYKAA: 'Nykaa', SWIGGY: 'Swiggy', BSE: 'BSE', MCX: 'MCX' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median over the window x same-window move; bull = no move; bear = 25th pct x move
const evMULT = { base: half(EVW.med * kEv), bull: half(EVW.med), bear: half(EVW.p25 * kEv) };
const peMULT = { base: half(PEW.med * kPe), bull: half(PEW.med), bear: half(PEW.p25 * kPe) };
const tpEv = m => Math.round((m * ebitdaSep + pickTreas) / shares / 5) * 5;
const ALT = { m12: half(EV12.med * (1 + SUB.m12 / 100)), plat: half(EVW.med * (1 + SUB.plat / 100)), capm: half(EVW.med * (1 + SUB.capm / 100)),
  withPine: half(EVW.med * (1 + SUB.withPine / 100)), withPb: half(EVW.med * (1 + SUB.withPb / 100)), withExch: half(EVW.med * (1 + SUB.withExch / 100)),
  own: half(EVW.med * (1 + (evMv.PAYTM ?? 0) / 100)), now: half(evSepNow) };
const tpPe = m => Math.round(m * epsSep / 5) * 5;
const PALT = { m12: half(PE12.med * (1 + PSUB.m12 / 100)), brk: half(PEB.med * (1 + PSUB.brk / 100)), mdr: half(PEM.med), pre: half(PEpre.med * kPe), plat: half(PEW.med * (1 + PSUB.plat / 100)), capm: half(PEW.med * (1 + PSUB.capm / 100)),
  withPine: half(PEW.med * (1 + PSUB.withPine / 100)), withPb: half(PEW.med * (1 + PSUB.withPb / 100)), withExch: half(PEW.med * (1 + PSUB.withExch / 100)),
  own: half(PEW.med * (1 + (peMv.PAYTM ?? 0) / 100)), now: half(peSepNow), macq: 45 };
const adjMultAt = tp => (tp * shares - pickTreas) / adjSep;
const streetAtOurs = m => (m * adjSep + pickTreas) / shares;

const BM = V.blend.methods, mvM = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, latest = ST.filter(s => s.latest && s.tp), medTp = medOf(latest.map(s => s.tp));

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, WIN, W12, ISSUE, n0, n1, n2, pc, pc1, half, medOf, SA, SQ, sa, sq, b, price, shares, mcap, sep,
  Q1, FY26, BS, G, BL, LINES, build, adjE, adjM, treas0, fyOf, epsBy, ebitdaBy, px, fwdEv, fwdPe, EVW, EV12, PEW, PE12, ebitdaSep, adjSep, epsSep, pickTreas,
  evSepNow, evFy28Now, peSepNow, peFy28Now, adjEvSepNow, hi, lo, pxAt, PS, USED, USEDPE, EXCL, SENS, ALLS, PEERS, P, evMv, peMv, evMv12, evMed, peMed, peMax, peMvB, peMv12, PEB, PEM, PEpre, PSUB, PALT, tpPe, BRK, MDR, secEv, kEv, secPe, kPe, SUB,
  shortName, evMULT, peMULT, tpEv, ALT, adjMultAt, streetAtOurs, BM, mvM, rating, buyBelow, sellAbove, ST, latest, medTp };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${LINES.map(k => n0(r[k])).join('+')}=${n0(r.rev)}`).join(' | '), 'adjM', adjM.map(n1), 'treas0', n0(treas0), 'OI', F.otherIncome.map(n0));
  console.log('EVW', EVW, 'EV12', EV12.med, EV12.n, 'PEW', PEW, 'PE12', PE12.med, 'now', n1(evSepNow), n1(evFy28Now), n1(adjEvSepNow), n1(peSepNow), 'hi/lo', hi, lo);
  console.log('evMv', JSON.stringify(Object.fromEntries(Object.entries(evMv).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'peMv', JSON.stringify(Object.fromEntries(Object.entries(peMv).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('peMax', JSON.stringify(peMax));
  console.log('secEv', secEv.toFixed(2), 'secPe', secPe.toFixed(2), 'SUB', JSON.stringify(Object.fromEntries(Object.entries(SUB).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('PEB', PEB, 'PEM', PEM, 'PEpre', PEpre, 'PSUB', JSON.stringify(PSUB), 'PALT', JSON.stringify(PALT), 'tpPALT', JSON.stringify(Object.fromEntries(Object.entries(PALT).map(([k, m]) => [k, tpPe(m)]))));
  console.log('evMULT', evMULT, 'peMULT', peMULT, 'ALT', ALT, 'tpALT', Object.fromEntries(Object.entries(ALT).map(([k, m]) => [k, tpEv(m)])), 'sepE', n0(ebitdaSep), 'adjSep', n0(adjSep), 'epsSep', n2(epsSep), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'adjMultAtTp', n1(adjMultAt(V.tp)), 'scen', SC.bull.tp, SC.bear.tp);
}
