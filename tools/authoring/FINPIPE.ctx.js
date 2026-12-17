// Finolex Industries initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (building materials, set at the top of KAJARIACER.ctx.js; applied the way SUPREMEIND.ctx.js and ASTRAL.ctx.js did):
//   KAJARIACER's full set is CERA, SOMANYCERA, ASTRAL, SUPREMEIND, CENTURYPLY, STYLAMIND, PRINCEPIPE, GREENPANEL, GREENLAM, with
//   PRINCEPIPE, GREENPANEL and GREENLAM excluded as distorted (house trough test on current EPS). Finolex is not in the set, so we
//   add Kajaria (the company that set it): base = KAJARIACER, CERA, SOMANYCERA, ASTRAL, SUPREMEIND, CENTURYPLY, STYLAMIND.
//   Pipes sub-set the brokers use for Finolex: ASTRAL and SUPREMEIND usable; PRINCEPIPE (FY25-26 EPS below half of FY24) and
//   APOLLOPIPE (FY26 EPS ₹1.70 vs ₹10.84 in FY24; P/E 298x) excluded. Two usable names < three: the pipes pair is a sensitivity row.
//
// PRIMARY METHOD = the street's P/E on FY28E, in sum-of-the-parts form (PL's structure; our FINCABLES report did the mirror image):
//   core EPS (EPS less the Finolex Cables dividend) × core multiple + the 14.51% Finolex Cables stake at the 30-Sep-2026 market
//   value less 20% (PLAYBOOK §7c). Carried into the engine as an implied P/E of Sep-28E EPS by FINPIPE.val.js.
// CORE MULTIPLE (PLAYBOOK §4/§7c): own one-year-forward P/E since Apr-2021 on the house grid (every fifth weekly close), restated to
//   the core business: (price − FCL stake per share at that week's FINCABLES close less 20%) ÷ (EPS before one-offs − FCL dividend
//   per share). One-offs (§4, A18 practice): the land gains of FY22 (₹376.06 cr pre-tax, ₹315.12 cr after tax) and FY25 (₹416.99 cr,
//   ₹333.03 cr after tax) come out of EPS. Trough rule on that EPS: FY23 (₹4.04 vs a three-year high of ₹11.89) is a trough; FY24
//   (₹7.63) and FY25 (₹7.52) are not. The house forwardMedian on reported EPS (troughs FY23-FY24) is a sensitivity row.
//   Base = core median × (1 + sector move), nearest half-turn; bull = no move; bear = 25th percentile × move.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FINPIPE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FINPIPE.json'), 'utf8'));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const S = scr('FINPIPE'), SF = scr('FINCABLES');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].filter(x => x != null).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), sa = fy => SA.find(r => r.fy === fy);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = M.meta.marketCap; // ₹9,412 cr as on the cover sidebar (62.13 cr shares; ×62.07 = ₹9,403 cr)
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27, FY26 = C.fy26, FCL = AJ.sotpParts.fcl, CS = C.fclStake;

// 1) Build checks: revenue = volume × revenue per kg; other income = yield × opening treasury + non-treasury
const { openingTreasury, NONCASH_TOTAL, CASH_YIELD } = require('./FINPIPE.val');
F.years.forEach((y, i) => { if (Math.abs(F.volume[i] * F.revPerUnit[i] / 1e7 - F.sales[i]) > 1) throw new Error(`FINPIPE volume build ${y}`); });
const OPEN = openingTreasury(M);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(OPEN[i], 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`FINPIPE other income ${y}`); });
const TREAS_INC = F.years.map((_, i) => AS.treasuryYield[i] / 100 * OPEN[i]), CASH_PART = OPEN.map(t => t - NONCASH_TOTAL);
const treas0 = OPEN[0], cash0 = CASH_PART[0];
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 2) The Finolex Cables stake
const stakeMkt = FCL.sharesHeld * FCL.close30Sep / 1e7, DISC = FCL.discount;
const stakeVal = stakeMkt * (1 - DISC / 100), stakePs = stakeVal / shares, stakeMktPs = stakeMkt / shares;
const fclPx = SF.charts.price.Price.filter(([d]) => d <= ASOF);
const fclAt = d => { let v = null; for (const [dd, p] of fclPx) { if (dd <= d) v = p; else break; } return v; };
const divBy = {}; Object.entries(CS.dividends).forEach(([fy, v]) => (divBy[2000 + +fy.slice(2)] = v));
F.years.forEach((y, i) => (divBy[2000 + +y.slice(2, 4)] = AJ.nonTreasury.fclDividend[i]));
const divPs = fy => (divBy[fy] || 0) / shares;

// 3) EPS by year: reported, before one-offs, core (before one-offs, less FCL dividend)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ONEOFF = { 2022: 315.12, 2025: 333.03 }; // after-tax land gains (company.json fy26.exceptional)
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => (epsRep[2000 + +y.slice(2, 4)] = F.eps[i]));
const epsAdj = Object.fromEntries(Object.entries(epsRep).map(([y, e]) => [y, e - (ONEOFF[y] || 0) / shares]));
const coreEps = fy => epsAdj[fy] - divPs(fy);
const troughOf = fn => fy => { const prev = [fn(fy - 1), fn(fy - 2), fn(fy - 3)].filter(v => v != null && !Number.isNaN(v)); const pk = prev.length ? Math.max(...prev) : null; return !(fn(fy) > 0) || (pk > 0 && fn(fy) < 0.5 * pk); };
const isTroughCore = troughOf(coreEps), isTroughAdj = troughOf(fy => epsAdj[fy]);

// 4) Own forward series on the house grid since Apr-2021
const grid = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM);
const r1 = x => Math.round(x * 10) / 10;
const coreAt = disc => grid.map(([d, p]) => { const st = fclAt(d) * FCL.sharesHeld / 1e7 * (1 - disc / 100) / shares; return [d, r1((p - st) / coreEps(fyOf(d))), Math.round(st)]; });
const keep = (s, tr) => s.filter(([d]) => !tr(fyOf(d)));
const core = keep(coreAt(DISC), isTroughCore), core50 = keep(coreAt(50), isTroughCore), core0 = keep(coreAt(0), isTroughCore);
const adjPlain = keep(grid.map(([d, p]) => [d, r1(p / epsAdj[fyOf(d)])]), isTroughAdj);
const coreAll = coreAt(DISC);
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const FM = forwardMedian('FINPIPE', M);
const CO = stat(core), CO50 = stat(core50), CO0 = stat(core0), ADJ = stat(adjPlain), HA = stat(FM.series);
const BREAK = '2023-04-01', COP = stat(core.filter(x => x[0] >= BREAK)); // window starting after the FY23 trough (sensitivity)
const medByFy = s => { const by = {}; s.forEach(([d, x]) => (by[fyOf(d)] ||= []).push(x)); return Object.fromEntries(Object.entries(by).map(([k2, v]) => [`FY${String(k2).slice(2)}`, medOf(v)])); };
const coreByFy = medByFy(core), plainByFy = medByFy(FM.series);
const troughCore = [...new Set(grid.filter(([d]) => isTroughCore(fyOf(d))).map(([d]) => `FY${String(fyOf(d)).slice(2)}`))];
const divSep = (divPs(2028) + divPs(2029)) / 2, coreSep = sep(F.eps) - divSep;
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps), coreSepNow = (price - stakePs) / coreSep;
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const cashPs = Q1.netFreeCash / shares; // company's net free cash at Jun-2026
const exCashPe = (price - stakePs - cashPs) / (trailEps - TREAS_INC[0] * (1 - AS.taxRate[0] / 100) / shares - divPs(2027));

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, SF, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM5, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, sa, b, price, shares, mcap, sep, Q1, FY26, FCL, CS, scr,
  OPEN, TREAS_INC, CASH_PART, treas0, cash0, ttmOI, NONCASH_TOTAL, CASH_YIELD, stakeMkt, DISC, stakeVal, stakePs, stakeMktPs, fclAt, divBy, divPs, fyOf, ONEOFF, epsRep, epsAdj, coreEps,
  grid, core, core50, core0, coreAll, adjPlain, CO, CO50, CO0, ADJ, HA, FM, BREAK, COP, coreByFy, plainByFy, troughCore, divSep, coreSep, fwdNow, fwd27, sepNow, coreSepNow, trailEps, trailPe, cashPs, exCashPe };
Object.assign(module.exports, require('./FINPIPE.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('treas0', n0(treas0), 'cash0', n0(cash0), 'OI', F.otherIncome.map(n0), 'treasInc', TREAS_INC.map(n0), 'ttmOI', ttmOI, 'stake', n0(stakeMkt), n0(stakeVal), n1(stakePs));
  console.log('epsAdj', Object.entries(epsAdj).filter(([y]) => y >= 2019).map(([y, e]) => `${y}:${n2(e)}`).join(' '), 'core troughs', troughCore, 'house troughs', FM.troughYears);
  console.log('core', CO, coreByFy, '\ncore50', CO50.med, 'core0', CO0.med, 'adj', ADJ, 'house', FM.median, HA, plainByFy, 'post', COP);
  console.log('coreSep', n2(coreSep), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'coreSepNow', n1(coreSepNow), 'trail', n1(trailPe), 'exCash', n1(exCashPe), 'last core', core.slice(-3));
  console.log('dr5', Object.entries(X.dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), 'sector', X.sector.toFixed(2), 'ev', X.sectorEv.toFixed(2), 'SUB', JSON.stringify(X.SUB));
  console.log('MULT', X.MULT, 'SOTP', JSON.stringify(X.SOTP), '\nALT', JSON.stringify(X.ALT), '\naltTp', JSON.stringify(X.altTp), '\nev', X.evMed, X.evP25, X.evMULT, X.evTroughs);
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, X.medTpQ1, 'F.eps', F.eps.map(n2), 'methods', X.BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
}
