// Brookfield India REIT initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (REITs; GUIDES 22-Dec-2026 "REIT method"; no REIT layout in the engine):
// - Primary = distribution yield, written as its inverse, price / DPU (P/DPU), on Sep-28E DPU (half FY28E + half FY29E).
//   This is how the street prices BIRET (BOBCAPS: 15.4x forward DPU, Rs402, 12-Aug-2026) and the house REIT analogue of
//   the P/E rule. Multiple = own one-year-forward P/DPU median since Apr-2021 x (1 + the REIT set's move), rounded to the
//   nearest half-turn (BIRET.mult.js). The engine carries the result as one SOTP line (assumptions.valuation.parts[0].adj);
//   this file recomputes it and warns if the two differ.
// - PEER SET (REITs, first written here; EMBASSY.mult.js was in progress with the office pair only): office REITs EMBASSY and
//   MINDSPACE are the natural set but only two names, so under the thin-peer rule (BRIEF) the base widens to every listed
//   REIT with a usable history: + NXST (malls, listed May-2023, own window from 15-Nov-2024). Excluded: KRT (listed
//   Aug-2025), BAGMANE (listed 2026), BIRET itself. Office pair only (+4.35%) and a common 15-Nov-2024 window (+1.8%) are
//   sensitivity rows. Trailing P/DPU on the last four quarters, a quarter counting 45 days after its end (as EMBASSY).
// - Cross-checks (not weights): P/NAV at the own median since Apr-2021 on the post-QIP pro-forma NAV (Rs380), and a
//   dividend-discount model of DPU (cost of equity 6.5% + 0.9 x 6% = 11.9%; growth 6% FY30E, 5% FY31E, 4% after).
// - Bull / bear: own 75th / 25th percentile P/DPU (rounded to half-turns) on street / our-less-5% DPU.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { reitMultiples, D: RD0, med } = require('./BIRET.mult');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'BIRET', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BIRET.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const price = M.price.last, units = F.shares ?? A.shares[A.shares.length - 1], mcap = price * units;
const r05 = v => Math.round(v * 2) / 2, r5 = v => Math.round(v / 5) * 5, up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

// DPU path (assumptions.dpu) and the Sep-28E basis
const DPU = AS.dpu, sep = (a, b) => (a + b) / 2, sep28 = sep(DPU[1], DPU[2]);
const R = reitMultiples({ 2027: DPU[0], 2028: DPU[1] });
const ownSer = R.own.series.filter((_, i) => i % 5 === 0).map(x => x[1]).sort((a, b) => a - b);
const pct = p => ownSer[Math.floor((ownSer.length - 1) * p)];
const raw = R.own.median * (1 + R.move / 100);
const mult = { base: r05(raw), bull: r05(pct(0.75)), bear: r05(pct(0.25)) };
const bullDpu = sep(25.4, 27.2), bearDpu = sep(23.6, 24.9);
const val = { base: mult.base * sep28, bull: mult.bull * bullDpu, bear: mult.bear * bearDpu };
const adj = AS.valuation.parts[0].adj;
for (const k of ['base', 'bull', 'bear']) if (Math.abs(adj[k] / units - val[k]) > 0.05) console.warn(`BIRET: ${k} value in assumptions ${n2(adj[k] / units)} differs from derived ${n2(val[k])}`);
for (let i = 0; i < 3; i++) if (Math.abs(F.dps[i] - DPU[i]) > 0.01) console.warn(`BIRET: engine DPS ${n2(F.dps[i])} differs from DPU ${DPU[i]} in ${F.years[i]}`);
const tpAt = (m = mult.base, d = sep28) => r5(m * d);
const yld = m => 100 / m;
const sens = (name, m, d, why) => { const t = tpAt(m, d); return { name, m, t, up: up(t), rating: ratingFor(up(t)), why }; };

// Cross-check 1: P/NAV. Price / latest published NAV (a half-year counts 45 days after its date), weekly since Apr-2021.
const NAV = RD0.BIRET.nav.filter(n => n.nav), navPF = C.nav.proformaPostQip;
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BIRET', 'screener.json'), 'utf8'));
const pxW = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d < ASOF).concat([[ASOF, price]]);
const navAt = d => { let b = null; for (const n of NAV) { const e = new Date(n.date); e.setUTCDate(e.getUTCDate() + 45); if (e.toISOString().slice(0, 10) <= d) b = n; } return b; };
const pnav = pxW.map(([d, p]) => { const n = navAt(d); return n ? [d, p / n.nav] : null; }).filter(Boolean);
const pnavMed = med(pnav.map(x => x[1])), pnavNow = price / C.nav.mar26Rounded, navVal = pnavMed * navPF;

// Cross-check 2: dividend-discount model, value at 30-Sep-2027 (12 months out), half-year steps.
const ke = 6.5 + 0.9 * 6, gT = 4, g30 = 6, g31 = 5;
function ddm(k = ke, g = gT, d = DPU) {
  const f30 = d[2] * (1 + g30 / 100), f31 = f30 * (1 + g31 / 100);
  const flows = [[d[1] / 2, 0.25], [d[2], 1.0], [f30, 2.0], [f31, 3.0]];
  const pv = flows.reduce((s, [c, t]) => s + c / Math.pow(1 + k / 100, t), 0);
  const tv = f31 * (1 + g / 100) / ((k - g) / 100) / Math.pow(1 + k / 100, 3.0);
  return { value: pv + tv, pv, tv };
}
const DDM = ddm(), ddmGrid = [10.9, 11.9, 12.9].map(k => [3, 4, 5].map(g => ddm(k, g).value));

// Yields and rating
const fwdYield = DPU[1] / price * 100, trailDpu = 5.25 + 5.40 + 5.50 + 5.60, trailYield = trailDpu / price * 100; // trailing = Q2FY26..Q1FY27 (= R.self.currentYield)
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const beMult = price * 0.95 / sep28, buyMult = price * 1.15 / sep28; // multiples at which the rule flips (on today's price)
const street = D.street, stMed = street.median;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, price, units, mcap, r05, r5, up, chg, DPU, sep28, R, mult, raw, bullDpu, bearDpu, val, tpAt, yld, sens, pct,
  NAV, navPF, pnav, pnavMed, pnavNow, navVal, ke, gT, g30, g31, ddm, DDM, ddmGrid, fwdYield, trailDpu, trailYield, rating, buyBelow, sellAbove, beMult, buyMult, ruleText, ratingFor, street, stMed, med, qlab, RD0 };
if (require.main === module) {
  console.log('own median', n2(R.own.median), 'weekly', n2(R.own.weekly.median), 'move', R.move, 'raw', n2(raw), 'mult', mult, 'p25/p75', n2(pct(0.25)), n2(pct(0.75)), 'current fwd', n2(R.own.current));
  console.log('sep28', sep28, 'val', val, 'tp', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'beMult', n2(beMult), 'buyMult', n2(buyMult));
  console.log('P/NAV med', n2(pnavMed), 'now', n2(pnavNow), 'navVal', n0(navVal), 'DDM', n0(DDM.value), 'pv', n1(DDM.pv), 'tv', n1(DDM.tv), 'ke', ke, 'grid', ddmGrid.map(r => r.map(n0).join('/')).join(' | '));
  console.log('fwd yield', n2(fwdYield), 'trailing', n2(trailYield), 'office', R.moveOffice, 'same', R.moveSameWin, 'post23', n2(R.post23.median));
}
