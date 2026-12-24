// Bagmane Prime Office REIT initiation: shared context for the Part B files. Loads research JSONs, the built model and the
// REIT method (BAGMANE.val.js), checks the segment build, and computes sensitivities and cross-checks. As of 30-Sep-2026.
// PEER SET (documented here as the first office-REIT report of the batch): the four listed office REITs named as industry peers
// in Bagmane's own offer document (FOD p.416): Embassy Office Parks (EMBASSY), Mindspace Business Parks (MINDSPACE), Brookfield
// India Real Estate Trust (BIRET), Knowledge Realty Trust (KRT; listed Aug-2025, trades through our whole window). Exclude self.
// Nexus Select Trust (NXST) is a retail-mall REIT: sensitivity row only. No published report in the library covers REITs.
// METHOD: GUIDES 22-Dec-2026 REIT analogue of the house rule (own forward distribution-yield median x REIT-set move, applied to
// Sep-28E DPU). Engine gap: no REIT layout; the value sits in a manual SOTP line written by BAGMANE.val.js.
const fs = require('fs');
const path = require('path');
const VAL = require('./BAGMANE.val');
const { ratingFor, buyBelow, sellAbove, ruleText } = require('../../src/ratings');
const SYM = 'BAGMANE', ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), PX = rd('prices.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const NAMES = D.peers.names, shortName = s => ({ EMBASSY: 'Embassy', MINDSPACE: 'Mindspace', BIRET: 'Brookfield', KRT: 'Knowledge Realty', NXST: 'Nexus Select', BAGMANE: 'Bagmane' }[s] || s);

// 1) Segment build equals the model
const SEG = F.seg;
F.years.forEach((y, i) => {
  const rev = SEG.office.revenue[i] + SEG.solar.revenue[i], eb = SEG.office.adjEbitda[i] + SEG.solar.adjEbitda[i];
  if (Math.abs(rev / F.sales[i] - 1) > 0.001 || Math.abs(eb / F.ebitda[i] - 1) > 0.001) throw new Error(`${SYM} segment build ${y}`);
});

// 2) Price, units, DPU, model check
const price = M.price.last, units = F.shares;
if (M.price.lastDate !== VAL.ASOF || Math.abs(price - 108.48) > 0.005) throw new Error(`${SYM}: as-of close ${M.price.lastDate} ${price}`);
if (Math.abs(units - 340) > 0.01) throw new Error(`${SYM}: units ${units}`);
const dpu = VAL.dpu, ndcf = VAL.ndcf;
F.dps.forEach((d, i) => { if (Math.abs(d - dpu[i]) > 0.01) throw new Error(`${SYM}: model DPS ${d} vs DPU ${dpu[i]}; rerun BAGMANE.val.js and rebuild`); });
const sepDpu = VAL.sep28(dpu), PJ = C.projections, projDpu = PJ.dpu;

// 3) The house valuation (same numbers as assumptions.json)
const base = VAL.valueCase(dpu, 0.5);
const tp = V.tp, upside = (tp / price - 1) * 100, rating = ratingFor(upside);
if (Math.round(base.value) !== tp) throw new Error(`${SYM}: val ${base.value} vs tp ${tp}`);
const own = VAL.yld(dpu[1], VAL.WIN), ownList = VAL.yld(dpu[1], VAL.LISTED);
const ys = own.map(x => x.y), yStat = { med: VAL.median(ys), p25: VAL.pctl(ys, 0.25), p75: VAL.pctl(ys, 0.75), min: Math.min(...ys), max: Math.max(...ys), n: ys.length };
const yNow = dpu[1] / price * 100, yNowSep = sepDpu / price * 100, pdpuNow = price / dpu[1];
const MV = VAL.setMove(VAL.WIN), MVlist = VAL.setMove(VAL.LISTED), MVall = VAL.setMove(VAL.WIN, [...VAL.SET, 'NXST']);
const priceMed = VAL.median(own.map(x => x.p));

// 4) Sensitivities (value per unit, rounded to Rs1, rating)
const row = (name, value, note) => ({ name, value, tp: Math.round(value), up: (Math.round(value) / price - 1) * 100, rating: ratingFor((Math.round(value) / price - 1) * 100), note });
const vc = (...a) => VAL.valueCase(...a).value;
const SENS = [
  row('House rule (base)', base.value, `${n2(base.target)}% on Sep-28E DPU ₹${n2(sepDpu)}`),
  row('Own window since listing (14-May)', vc(dpu, 0.5, VAL.LISTED), 'listing month kept'),
  row('No REIT-set move', vc(dpu, 0.5, VAL.WIN, VAL.SET, 0), 'own median yield only'),
  row('Set incl. Nexus Select (retail REIT)', vc(dpu, 0.5, VAL.WIN, [...VAL.SET, 'NXST']), `move ${pc2(MVall.med)}`),
  row('Manager\'s projected DPU (no GAM haircut)', VAL.valueCase(projDpu, 0.5).value, `Sep-28E DPU ₹${n2(VAL.sep28(projDpu))}`),
  row('Target yield +25 bp', sepDpu / ((base.target + 0.25) / 100), `${n2(base.target + 0.25)}%`),
  row('Target yield −25 bp', sepDpu / ((base.target - 0.25) / 100), `${n2(base.target - 0.25)}%`),
  row('BOB Cap. 15.4x P/DPU (its BIRET multiple)', 15.4 * dpu[1], 'the one broker P/DPU multiple we could read; FY28E DPU'),
];

// 5) Cross-checks: P/NAV vs the office-REIT set; DCF (engine); dividend discount
const NAVU = C.nav.navPerUnitDec25, pNav = price / NAVU;
const navRows = C.peerNavInFod.rows.map(r => { const last = PX.series[r.sym].at(-1)[1]; return { ...r, last, pnav: last / r.nav }; });
const peerPnav = VAL.median(navRows.map(r => r.pnav));
const navValue = peerPnav * NAVU;
const KE = 11.5, G = 5, dpu30 = projDpu[3] * dpu[2] / projDpu[2];
const ddm = (() => { const k = KE / 100, g = G / 100; const pv = dpu[1] / Math.pow(1 + k, 0.5) + dpu[2] / Math.pow(1 + k, 1.5) + dpu30 / Math.pow(1 + k, 2.5); return pv + dpu30 * (1 + g) / (k - g) / Math.pow(1 + k, 2.5); })();
const dcfM = V.blend.methods.find(m => m.key === 'dcf');
const CROSS = [
  { name: 'Forward distribution yield (target)', value: tp },
  { name: `P/NAV at the office REITs' median ${n2(peerPnav)}x`, value: Math.round(navValue) },
  { name: `Dividend discount (Ke ${KE}%, g ${G}%)`, value: Math.round(ddm) },
  { name: 'DCF of free cash flow (engine, WACC 11.0%)', value: Math.round(dcfM.value) },
];

// 6) Model-side facts used in text
const netDebtJun26 = 1600, grossDebtJun26 = C.q1fy27.grossDebtCr, gav = C.parks.gavCr;
const ltvEnd = -F.treasury[2] / (gav * 1.1) * 100; // our rough FY29E LTV on GAV +10% (escalations); text only
const SC_ = { bull: SC.bull, bear: SC.bear };
const dpuBull = dpu.map((x, i) => x + SC.bull.eps[i] - F.eps[i]), dpuBear = dpu.map((x, i) => x + SC.bear.eps[i] - F.eps[i]);
const yieldNowFY27 = dpu[0] / price * 100;
const Q1 = C.q1fy27, PR = C.profile, PK = C.parks.rows;
const buyAt = buyBelow(tp), sellAt = sellAbove(tp);

module.exports = { SYM, RD, C, D, SG, PX, M, F, V, A, AS, SC: SC_, ASOF_TXT, n0, n1, n2, pc, pc1, pc2, shortDate, shortName, NAMES, VAL, price, units, dpu, ndcf, sepDpu, PJ, projDpu,
  base, tp, upside, rating, own, ownList, yStat, yNow, yNowSep, pdpuNow, MV, MVlist, MVall, priceMed, SENS, NAVU, pNav, navRows, peerPnav, navValue, KE, G, dpu30, ddm, dcfM, CROSS,
  netDebtJun26, grossDebtJun26, gav, ltvEnd, dpuBull, dpuBear, yieldNowFY27, Q1, PR, PK, buyAt, sellAt, ruleText };
if (require.main === module) {
  const X = module.exports;
  console.log({ tp, upside: n1(upside), rating, yStat, yNow, MV: MV.med, MVlist: MVlist.med, priceMed, pNav, peerPnav, navValue, ddm, dcf: dcfM.value, bull: SC.bull.tp, bear: SC.bear.tp, dpuBull, dpuBear, ltvEnd });
  console.table(X.SENS.map(s => ({ name: s.name, tp: s.tp, up: n1(s.up), r: s.rating })));
  console.table(navRows.map(r => ({ s: r.sym, nav: r.nav, last: r.last, pnav: n2(r.pnav) })));
}
