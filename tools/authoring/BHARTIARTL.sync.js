// Bharti Airtel: write the derived valuation inputs into assumptions.json, then rebuild with node src/model.js BHARTIARTL.
//  1) Eliminations held at their FY26 share (13.13%) of India gross segment revenue (growth synced each year).
//  2) India multiple from BHARTIARTL.val.js on Mobile, Homes, DTV and Airtel Business; Hexacom's EBITDA (7.2% of Mobile India)
//     taken out at the same multiple because Hexacom is valued as a listed stake.
//  3) Listed stakes (Airtel Africa, Indus Towers, Bharti Hexacom) at the 30-Sep-2026 market value less 20%.
//  4) India net debt (ex Indus, ex Hexacom; incl. leases, spectrum and AGR dues) at Sep-27E: Jun-26 actual less 15 months of
//     free cash flow (bridge below). Why not the engine's net cash: it is consolidated (Africa, Indus) and moves 'other
//     liabilities' (minority interest, AGR provisions, payables) with sales, releasing cash that does not exist.
// Run until 'unchanged'. Usage: node tools/authoring/BHARTIARTL.sync.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'BHARTIARTL', 'research', 'assumptions.json');
const MFILE = path.join(ROOT, 'data', 'models', 'BHARTIARTL.json');
const ELIM_PCT = 0.1313;
// Bridge inputs (Rs crore a year unless noted), each sourced in the report's balance-sheet chapter:
const BR = {
  aLRatio: 72500 / 82194, // India ex-passive EBITDAaL / EBITDA, FY26 (Q4FY26 call: EBITDAaL ~Rs72,500 cr; KPI workbook EBITDA Rs82,194 cr)
  capexHexa: 1500, // Hexacom capex (Q1FY27 OpFCF Rs830 cr = EBITDAaL Rs1,210 cr - capex ~Rs380 cr)
  capexIndiaX: [33500, 35000], // India ex-passive capex FY27E, FY28E (assumptions _capexWhy)
  netInterest: [6800, 6500], // non-lease interest less treasury income, India ex subs (Q1FY27 group Rs5,956 cr less Africa ~Rs2,180 cr, Indus ~Rs400 cr, lease interest)
  cashTax: [1200, 2500], // India ex subs current tax (deferred tax assets of Rs20,579 cr at Jun-26 shelter profits)
  divIn: [5000, 5300], // Bharti's share of Indus (~Rs1,900 cr), Hexacom (~Rs1,100 cr) and Airtel Africa (~Rs2,000 cr) dividends
  divPaidAug26: 24 * 624.1, // FY26 final dividend Rs24 on 624.1 cr shares, paid Aug-2026
};
function bridge(M, as, V) {
  const F = M.forecast.F, s = k => F.seg[k].adjEbitda;
  const exSubs = i => s('mob')[i] * (1 - V.HEXA_SHARE) + s('home')[i] + s('dth')[i] + s('ab')[i];
  const fcf = i => exSubs(i) * BR.aLRatio - (BR.capexIndiaX[i] - BR.capexHexa) - BR.netInterest[i] - BR.cashTax[i] + BR.divIn[i];
  const divPaidAug27 = F.dps[0] * 624.1;
  const out = V.ND.exSubsJun26 - 0.75 * fcf(0) - 0.5 * fcf(1) + BR.divPaidAug26 + divPaidAug27;
  return { jun26: V.ND.exSubsJun26, fcf27: fcf(0), fcf28: fcf(1), divPaidAug26: BR.divPaidAug26, divPaidAug27, sep27: out, exSubsEbitda: [0, 1, 2].map(exSubs) };
}

function syncAll() {
  delete require.cache[require.resolve('./BHARTIARTL.val')];
  const V = require('./BHARTIARTL.val');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), before = JSON.stringify(as);
  // 1) eliminations
  const S = k => as.segments.find(s => s.key === k), india = ['mob', 'home', 'dth', 'ab', 'pas'];
  const tot = [0, 1, 2].map(i => india.reduce((t, k) => { const s = S(k); return t + s.base * s.growth.slice(0, i + 1).reduce((p, g) => p * (1 + g / 100), 1); }, 0));
  const el = tot.map(x => -ELIM_PCT * x);
  S('elim').growth = el.map((x, i) => Math.round(((x / (i ? el[i - 1] : S('elim').base)) - 1) * 10000) / 100);
  // 2) India multiple and Hexacom deduction
  const P = as.valuation.parts, part = re => P.find(p => re.test(p.name));
  for (const re of [/^India mobile/, /^Homes/, /^Digital TV/, /^Airtel Business/]) part(re).multiple = { ...V.MULT };
  part(/Hexacom's EBITDA/).multiple = Object.fromEntries(Object.entries(V.MULT).map(([k, m]) => [k, -Math.round(m * V.HEXA_SHARE * 10000) / 10000]));
  // 3) listed stakes
  const st = (re, s) => { const v = Math.round(s.net); part(re).adj = { base: v, bull: v, bear: v }; };
  st(/^Airtel Africa/, V.STAKES.afr); st(/^Indus Towers/, V.STAKES.indus); st(/^Bharti Hexacom:/, V.STAKES.hexa);
  part(/^Airtel Africa/).metricLabel = `79.11% x Rs${Math.round(V.STAKES.afr.mcap).toLocaleString('en-IN')} cr x 0.8`; part(/^Airtel Africa/).note = V.AAF.note;
  part(/^Indus Towers/).metricLabel = `51.26% x Rs${V.P.INDUSTOWER.mcapCr.toLocaleString('en-IN')} cr (NSE close Rs${V.P.INDUSTOWER.price}) x 0.8`;
  part(/^Bharti Hexacom:/).metricLabel = `70% x Rs${V.P.BHARTIHEXA.mcapCr.toLocaleString('en-IN')} cr (NSE close Rs${V.P.BHARTIHEXA.price}) x 0.8`;
  // 4) net debt
  const M = fs.existsSync(MFILE) ? JSON.parse(fs.readFileSync(MFILE, 'utf8')) : null;
  const B = M ? bridge(M, as, V) : { sep27: V.ND.exSubsJun26 }, nd = -Math.round(B.sep27 / 10) * 10;
  const ndp = part(/^Less: India net debt/);
  ndp.adj = { base: nd, bull: nd, bear: nd };
  ndp.metricLabel = 'Jun-26 India SA net debt incl. leases (Rs1,03,477 cr) less Indus and Hexacom (Mar-26), less 15 months of free cash flow after dividends';
  ndp.note = 'Spectrum and AGR deferred payment liabilities (Rs88,713 cr) and leases are inside; the Rs34,704 cr AGR provision for merged Telenor/Tata Tele (sub judice, in payables) is not (sensitivity).';
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`BHARTIARTL.sync: ${changed ? 'updated - rebuild: node src/model.js BHARTIARTL' : 'unchanged'}. India ${V.MULT.base}x (bull ${V.MULT.bull}, bear ${V.MULT.bear}); elim growth ${S('elim').growth}; net debt Sep-27E ${-nd}; bridge ${JSON.stringify(Object.fromEntries(Object.entries(B).map(([k, v]) => [k, Array.isArray(v) ? v.map(Math.round) : Math.round(v)])))}`);
  return { changed, B };
}

module.exports = { syncAll, bridge, BR, ELIM_PCT };
if (require.main === module) syncAll();
