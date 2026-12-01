// Aegis Vopak Terminals initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks
// the volume build (liquid capacity x Rs/cbm; LPG throughput x Rs/t + ammonia) against model segment revenue and the
// tax-plus-minorities line, and derives the EV/EBITDA (primary) and P/E (cross-check) multiples once (PLAYBOOK §4, §7c).
// Recently listed (2-Jun-2025, 16 months before the as-of date): own window = listing to 30-Sep-2026 on every weekly close
// plus the 30-Sep close; sector move over the same window (HYUNDAI / TENNIND precedent). IPO-premium check: listing-day close
// Rs241.95 vs the Rs235 issue (+3%), day-30 Rs243.80 and day-90 Rs246.95, so there were no IPO-premium months to skip.
// Peer set: Aegis Logistics' terminals/gas-infrastructure set (deep.json peers), AEGISLOG excluded as windfall-distorted.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AEGISVOPAK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AEGISVOPAK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AEGISVOPAK', 'screener.json'), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-06-02', ISSUE = 235, LATE = '2025-09-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), Q1 = C.q1fy27;

// 1) Volume build vs model segment revenue; tax line = tax rate + minorities
const BL = AS.build;
const liqBld = F.years.map((_, i) => BL.liqCapAvg[i] * BL.liqRate[i] / 1e4), gasBld = F.years.map((_, i) => BL.throughput[i] * BL.gasRate[i] / 1e4 + BL.ammonia[i]);
F.years.forEach((y, i) => {
  if (Math.abs(F.seg.liq.revenue[i] - liqBld[i]) > 1) throw new Error(`AEGISVOPAK liquid build ${y}: model ${n0(F.seg.liq.revenue[i])} vs ${n0(liqBld[i])}`);
  if (Math.abs(F.seg.gas.revenue[i] - gasBld[i]) > 1) throw new Error(`AEGISVOPAK gas build ${y}: model ${n0(F.seg.gas.revenue[i])} vs ${n0(gasBld[i])}`);
  const t = F.pbt[i] * AS.minorities.taxOnPbt[i] / 100 + AS.minorities.amount[i]; if (Math.abs(t - F.tax[i]) > 2) throw new Error(`AEGISVOPAK tax+MI ${y}: ${n0(F.tax[i])} vs ${n0(t)}`);
});
const MI = AS.minorities.amount, taxOnly = F.years.map((_, i) => F.pbt[i] * AS.minorities.taxOnPbt[i] / 100);
const thG = BL.throughput.map((t, i) => (t / (i ? BL.throughput[i - 1] : yr('FY26').throughput) - 1) * 100);
const ndBase = -((A.cash[b] || 0) + AS.otherTreasury.base - A.borrowings[b]); // engine definition at Mar-26 (capital advances as earmarked funds)
const intRate = F.years.map((_, i) => F.interest[i] / (-(i ? (F.treasury[i - 1] + F.treasury[i]) / 2 : (F.treasury[0] - ndBase) / 2)) * 100);

// 2) Own one-year-forward EV/EBITDA and P/E on every weekly close since listing (+ the 30-Sep close). Next full fiscal year:
//    FY27E for Jun-25 to Mar-26, FY28E from Apr-26 (our estimates). EV = market value + Mar-26 net debt (incl. port leases,
//    less cash and capital advances; the engine's definition): the IPO, Mangalore, HALPG and FY26 projects that produce
//    FY27E EBITDA are all in that balance sheet, so it is the pro-forma net debt for the pre-Mar-26 weeks too.
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ebBy = {}, epsBy = {}; F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px[px.length - 1][0] < ASOF) px.push([ASOF, price]);
const evSeries = px.map(([d, p]) => [d, Math.round((p * shares + ndBase) / ebBy[fyOf(d)] * 10) / 10]);
const peSeries = px.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from = LISTED) => { const v = s.filter(x => x[0] >= from).map(x => x[1]); return { med: medOf(v), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const EVL = stat(evSeries), PEL = stat(peSeries), EVX = stat(evSeries, LATE), PEX = stat(peSeries, LATE);
const first13 = evSeries.slice(0, 13).map(x => x[1]), firstMed = medOf(first13); // first three months after listing
const evNow = (mcap - sep(F.treasury)) / sep(F.ebitda), evFwdNow = (mcap + ndBase) / F.ebitda[1], peFwdNow = price / F.eps[1], sepPe = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' EV/EBITDA (and P/E) at the 30-Sep close vs their medians over the same window (since listing), and
//    vs five-year medians (shown); AVTL and AEGISLOG excluded (PLAYBOOK §7c, deep.json peers)
const PR = D.peers, USED = PR.set, PORTS = PR.ports;
const TAB = [...USED, 'AEGISLOG', ...PORTS, 'AEGISVOPAK'];
const PEERS = peersAsOf(TAB, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, chart, key) => scr(sym).charts?.[chart]?.[key] || [];
const medFrom = (sym, chart, key, from) => medOf(ser(sym, chart, key).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const MEDL = {}, MED5 = {}, MV = {};
for (const s of TAB.filter(x => x !== 'AEGISVOPAK')) {
  MEDL[s] = { pe: medFrom(s, 'pe', 'Price to Earning', LISTED), ev: medFrom(s, 'evEbitda', 'EV Multiple', LISTED) };
  MED5[s] = { pe: medFrom(s, 'pe', 'Price to Earning', '2021-09-30'), ev: medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30') };
  MV[s] = { pe: (P[s].pe / MEDL[s].pe - 1) * 100, ev: (P[s].evEbitda / MEDL[s].ev - 1) * 100, pe5: (P[s].pe / MED5[s].pe - 1) * 100, ev5: (P[s].evEbitda / MED5[s].ev - 1) * 100 };
}
const moveOf = (set, k) => medOf(set.map(s => MV[s][k]));
const evMove = moveOf(USED, 'ev'), peMove = moveOf(USED, 'pe'), kEv = 1 + evMove / 100, kPe = 1 + peMove / 100;
const sens = { withAeg: moveOf([...USED, 'AEGISLOG'], 'ev'), ports: moveOf(PORTS, 'ev'), all: moveOf([...USED, 'AEGISLOG', ...PORTS], 'ev'), natural: moveOf(PR.subsets.natural, 'ev'), gas: moveOf(PR.subsets.gas, 'ev'), five: moveOf(USED, 'ev5') };
const shortName = s => ({ AEGISVOPAK: 'Aegis Vopak Terminals', AEGISLOG: 'Aegis Logistics', PETRONET: 'Petronet LNG', GAIL: 'GAIL', CONCOR: 'Container Corp', IGL: 'Indraprastha Gas', MGL: 'Mahanagar Gas', ATGL: 'Adani Total Gas', ADANIPORTS: 'Adani Ports', JSWINFRA: 'JSW Infrastructure', GPPL: 'Gujarat Pipavav Port' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median since listing x same-window sector move; bull = no move; bear = own
//    25th percentile x move. Sensitivities shown, never blended.
const MULT = { base: half(EVL.med * kEv), bull: half(EVL.med), bear: half(EVL.p25 * kEv) };
const peMULT = { base: half(PEL.med * kPe), bull: half(PEL.med), bear: half(PEL.p25 * kPe) };
const SENS = { withAeg: half(EVL.med * (1 + sens.withAeg / 100)), ports: half(EVL.med * (1 + sens.ports / 100)), all: half(EVL.med * (1 + sens.all / 100)), five: half(EVL.med * (1 + sens.five / 100)), late: half(EVX.med * kEv), jef: 22, now: half(evNow) };
const evM = bl => bl.methods.find(m => m.key === 'ev').metric;
const ebitdaSep = { base: sep(F.ebitda), bull: evM(SC.bull.blend), bear: evM(SC.bear.blend) }, ndSep = -sep(F.treasury), epsSep = sep(F.eps);
const atEv = x => Math.round((x * ebitdaSep.base - ndSep) / shares / 5) * 5, atPe = x => Math.round(x * epsSep / 5) * 5;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, cur = ST.filter(s => s.standing !== 'Superseded'), medTp = medOf(cur.map(s => s.tp));
const roce = S.tables.ratios.rows['ROCE %'];

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, ISSUE, LATE, n0, n1, n2, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, SA, SQ, yr, Q1,
  BL, liqBld, gasBld, MI, taxOnly, thG, ndBase, intRate, fyOf, evSeries, peSeries, EVL, PEL, EVX, PEX, first13, firstMed, evNow, evFwdNow, peFwdNow, sepPe, trailEps, trailPe,
  PR, USED, PORTS, PEERS, P, MEDL, MED5, MV, evMove, peMove, kEv, kPe, sens, shortName, MULT, peMULT, SENS, ebitdaSep, ndSep, epsSep, atEv, atPe, BM, mv, rating, buyBelow, sellAbove, ST, cur, medTp, roce };

if (require.main === module) {
  console.log('build liq', liqBld.map(n0), 'gas', gasBld.map(n0), 'thG', thG.map(n1), 'MI', MI, 'tax', taxOnly.map(n0), 'ndBase', n0(ndBase), 'intRate', intRate.map(n1));
  console.log('EVL', EVL, 'EVX', EVX, 'first13 med', firstMed, 'PEL', PEL, 'PEX', PEX, 'evNow(Sep28)', n1(evNow), 'evFwdNow', n1(evFwdNow), 'peFwd', n1(peFwdNow), 'sepPe', n1(sepPe), 'trail', n1(trailPe));
  console.log('moves', Object.keys(MV).map(s => `${s} ev ${MV[s].ev.toFixed(1)} (medL ${MEDL[s].ev.toFixed(1)}) pe ${MV[s].pe.toFixed(1)} ev5 ${MV[s].ev5.toFixed(1)}`).join(' | '));
  console.log('evMove', evMove.toFixed(2), 'peMove', peMove.toFixed(2), 'sens', JSON.stringify(sens));
  console.log('MULT', MULT, 'pe', peMULT, 'SENS', SENS, 'ebitdaSep', ebitdaSep, 'ndSep', n0(ndSep), 'epsSep', n2(epsSep), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, BM.map(m => [m.key, Math.round(m.value)]), 'buy/sell', buyBelow, sellAbove, 'medTp', medTp);
}
