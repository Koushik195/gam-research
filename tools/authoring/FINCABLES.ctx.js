// Finolex Cables initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// MODEL BASIS: STANDALONE (the street's basis). Finolex Industries (FIL, NSE: FINPIPE; pipes) is an associate that the
// consolidated accounts equity-account; brokers value the cable business on standalone P/E and add the FIL stake separately
// (Geojit 21-Aug-2026: 24x FY28E core EPS + FIL stake at a 40% holding discount). data/raw/FINCABLES/screener.json is the
// standalone fetch; the consolidated copy is in research/screener-consolidated.json (ASHOKLEY / OIL precedent).
// PRIMARY METHOD = SOTP: core cables on P/E + the FIL stake at the 30-Sep-2026 market value less 20% (PLAYBOOK §7c: a listed
// stake inside an OPERATING company's SOTP; the holdco-discount rule is for holding companies). Carried into the engine as an
// implied multiple of standalone Sep-28E EPS by FINCABLES.sotp.js (KIRLOSENG / TVSMOTOR precedent).
// CORE MULTIPLE: the stock's own one-year-forward P/E since Apr-2021 on the house grid (every fifth weekly close), restated
// to the core business: (price - FIL stake per share at that week's FINPIPE close less 20%) / (EPS - FIL dividend per share).
// Without this the history would count the stake twice (it is inside the price). The plain forward P/E (house forwardMedian)
// is shown as a sensitivity. No trough years (FY21 EPS 18.5 vs a three-year high of 26.3). Exceptional items small.
// ===================== PEER SET (cables & electricals; matches KEI.ctx.js / RRKABEL.ctx.js) ===============================
// BASE = POLYCAB, KEI, APARINDS, HAVELLS, BLUESTARCO, WHIRLPOOL. Excluded: FINCABLES (self), RRKABEL (listed Sep-2023, no
// five-year history), VOLTAS (trough: FY26 EPS below half of FY25), CROMPTON (FY26 loss), LGEINDIA (listed Oct-2025).
// Sensitivity rows: cables only (POLYCAB, KEI, APARINDS); cables + R R Kabel; appliances alone. Five-year move, trailing P/E.
// ===========================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FINCABLES', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FINCABLES.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30', RRK = '2024-01-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].filter(x => x != null).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27;
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));

// 1) Build checks: business lines sum to model revenue; other income = yield x treasury + FIL dividend + other
const BL = AS.businessLines, BLK = ['ec', 'cc', 'rod', 'oth'];
const blSum = y => BLK.reduce((s, k) => s + BL[y][k], 0);
F.years.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`FINCABLES businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error(`FINCABLES FY26 business lines ${blSum('FY26')} vs ${A.sales[b]}`);
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`FINCABLES other income ${y}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
if (Math.abs(shares - 15.29) > 0.02) throw new Error(`FINCABLES shares ${shares}`); // 15.29 cr shares of Rs2 (paid-up Rs30.59 cr)

// 2) The Finolex Industries stake: FINPIPE weekly closes, shares held, dividends received (by FCL fiscal year)
const FIL = AS.sotpParts.fil;
const filPx = scr('FINPIPE').charts.price.Price.filter(([d]) => d <= ASOF);
const filClose = FIL.close30Sep; // NSE close on 30-Sep-2026 (data/market/closes)
const filAt = d => { let v = null; for (const [dd, p] of filPx) { if (dd <= d) v = p; else break; } return v; };
const stakeMkt = FIL.sharesHeldCr * filClose; // Rs crore at the 30-Sep close
const DISC = FIL.discount; // 20% (§7c)
const stakeVal = stakeMkt * (1 - DISC / 100), stakePs = stakeVal / shares;
const divBy = {}; Object.entries(FIL.dividendReceived).forEach(([fy, v]) => { divBy[2000 + +fy.slice(2, 4)] = v; });
const divPs = fy => (divBy[fy] || 0) * (1 - FIL.divTax / 100) / shares; // after tax, per FCL share

// 3) Own forward P/E: plain (house) and core (ex-stake), on the house grid since Apr-2021
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('FINCABLES', M);
const epsBy = {}; const pl = scr('FINCABLES').tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const coreEps = fy => epsBy[fy] - divPs(fy);
const house = FM.series.filter(([d]) => d >= FROM);
const PX = Object.fromEntries(scr('FINCABLES').charts.price.Price.map(([d, p]) => [d, p]));
const coreAt = disc => house.map(([d]) => { const p = PX[d], st = filAt(d) * FIL.sharesHeldCr * (1 - disc / 100) / shares; return [d, Math.round((p - st) / coreEps(fyOf(d)) * 10) / 10, Math.round(st)]; });
const core = coreAt(DISC), core40 = coreAt(40), core0 = coreAt(0);
const BREAK = '2023-04-01'; // re-rating test: forward P/E ~9-15x for dates in FY22-FY23, 20-40x in FY24-FY26
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const HA = stat(house), CO = stat(core), CO40 = stat(core40), CO0 = stat(core0), COP = stat(core.filter(x => x[0] >= BREAK));
const medByFy = s => { const by = {}; s.forEach(([d, x]) => (by[fyOf(d)] ||= []).push(x)); return Object.fromEntries(Object.entries(by).map(([k, v]) => [`FY${String(k).slice(2)}`, medOf(v)])); };
const coreByFy = medByFy(core), plainByFy = medByFy(house);
const coreSep = sep(F.eps) - (divPs(2028) + divPs(2029)) / 2; // Sep-28E core EPS
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps), coreSepNow = (price - stakePs) / coreSep;
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM5, RRK, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1, scr,
  BL, BLK, blSum, treas0, ttmOI, FIL, filClose, filAt, stakeMkt, DISC, stakeVal, stakePs, divBy, divPs, fyOf, FM, epsBy, coreEps, house, core, HA, CO, CO40, CO0, COP, BREAK, coreByFy, plainByFy, coreSep,
  fwdNow, fwd27, sepNow, coreSepNow, trailEps, trailPe };
Object.assign(module.exports, require('./FINCABLES.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('treas0', treas0, 'OI', F.otherIncome.map(n0), 'ttmOI', ttmOI, 'stake mkt', n0(stakeMkt), 'val', n0(stakeVal), 'ps', n1(stakePs));
  console.log('plain', FM.median, FM.troughYears, HA, plainByFy);
  console.log('core', CO, coreByFy, 'last', core.slice(-3), 'coreSep', n2(coreSep), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'coreSepNow', n1(coreSepNow), 'trail', n1(trailPe));
  console.log('dr5', Object.entries(X.dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), 'sector', X.sector.toFixed(2), 'SUB', JSON.stringify(X.SUB));
  console.log('MULT', X.MULT, 'SOTP', JSON.stringify(X.SOTP), 'ALT', JSON.stringify(X.ALT), 'altTp', JSON.stringify(X.altTp), 'ev', X.evMed, X.evMULT);
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'F.eps', F.eps.map(n2));
}
