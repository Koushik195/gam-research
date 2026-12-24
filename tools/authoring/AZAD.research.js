// Azad Engineering report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in AZAD.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./AZAD.ctx');
const { F, V, A, C, n0, n1, pc, pc1, price, mv, OWN, MULT, altTp, epsSep, rating, medTp, tpMin, tpMax, latest, nBuy, b, fwdNow, sepNow, trailPe, epsCagr, sector, BL, isec, DCFALT } = X;
const P2 = require('./AZAD.part2'), P3 = require('./AZAD.part3'), P4 = require('./AZAD.part4'), P5 = require('./AZAD.part5'), P6 = require('./AZAD.part6');

const cover = {
  headline: `The blade-maker to the gas-turbine boom, at ~${Math.round(sepNow)}x earnings two years out: a fine business that the price has run ahead of`,
  lead: `Azad Engineering machines turbine blades, vanes and other critical rotating parts in Hyderabad for GE Vernova, Siemens Energy, Mitsubishi Heavy, Baker Hughes and, in aerospace, Rolls-Royce, Honeywell and DRDO's GTRE. Revenue rose 32% to ₹${n0(A.sales[b])} cr in FY26 at a ~37% EBITDA margin; 93% is exported; the order book is ~₹${n0(C.orderBook.total)} cr. The stock doubled in the six months to 30-Sep-2026 as gas-turbine OEMs raised capacity plans. The street values Azad on **P/E** (ICICI Securities 55x FY29E; ICICI Direct 85x and Choice 50x FY28E); ${nBuy} of ${latest.length} current notes are Buys, targets ₹${n0(tpMin)}-${n0(tpMax)}. Our EPS is below every broker's (new-plant depreciation and interest, little other income, a normal tax rate): **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}** (the stock's own forward median since Apr-2024, ${n1(OWN.med)}x, moved by the capital-goods set's ${pc1(sector)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real qualification moat', p: `Hot-section and rotating airfoils need years of OEM qualification; Azad has dedicated plants for four OEMs (GE Vernova steam and gas, Siemens Energy, Mitsubishi Heavy, Baker Hughes), multi-year contracts and a single-source award from Mitsubishi Heavy. Energy revenue was ₹${n0(BL.FY26.energy)} cr in FY26 (+${Math.round((BL.FY26.energy / BL.FY25.energy - 1) * 100)}%); the energy order book alone covers about five years of our forecast.` },
    { h: 'The new plants cost before they earn', p: `₹392 cr was capitalised in FY26 and more plants opened in FY27. In Q1FY27 revenue grew 26% but profit 19.5%, and only because tax was 9.8%. We forecast revenue of ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr and EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} (FY27-29E), ~${Math.round(epsCagr)}% a year: I-Sec's FY29E EPS is ₹${n1(isec.eps.FY29E)}.` },
    { h: 'Cash is the weak spot', p: `Working capital was 244 days at Mar-2026 (202 a year earlier) and operating cash flow was −₹${n0(-A.cfo[b])} cr while profit was ₹${n0(A.pat[b])} cr. FY26 profit leaned on ₹${n0(A.otherIncome[b])} cr of other income (forex and QIP-deposit interest) that has mostly gone. The DCF, even with working capital halved on new revenue, is worth ~₹${n0(DCFALT.owc50)} a share.` },
    { h: 'The price assumes the street\'s numbers and more', p: `At ₹${n0(price)} Azad trades at ${n1(trailPe)}x trailing, ${n1(fwdNow)}x our FY28E and ${n1(sepNow)}x our Sep-28E EPS. Its forward P/E has held in a ${n1(OWN.p25)}-${n1(OWN.p75)}x band since Apr-2024; the house multiple on our EPS gives {{dcf.tp|inr}}, with no sector move ~₹${n0(altTp.noMove)}. The street's median target (₹${n0(medTp)}) implies ${pc((medTp / price - 1) * 100)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): new-plant revenue, margin, tax rate and working capital.',
    'Ramp-up of the two GE Vernova Gas Power plants (opened Sep-2026) and the Baker Hughes plant; management expects "more substantive revenue contributions" from H2FY27.',
    'Rolls-Royce civil aero-engine qualification batch (due Q2FY27) and any serial aero-engine contracts.',
    'Orders for the GTRE turbojet or other defence engines with disclosed volumes and values.',
    'Working capital: bill discounting and the ~₹100 cr GST refund expected by H1FY28.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const segX = ['Energy & Oil & Gas', 'Aerospace & Defence', 'Other'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue has grown ~30% a year since FY22, and we forecast the same', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Energy is four-fifths of revenue', unit: 'Revenue by vertical (₹ crore)', x: segX, series: [{ name: 'FY25', values: [BL.FY25.energy, BL.FY25.aero, BL.FY25.other], fmt: 'num' }, { name: 'FY26', values: [BL.FY26.energy, BL.FY26.aero, BL.FY26.other], fmt: 'num' }], labels: 'all', source: 'Company presentation Q4FY26 (standalone verticals)' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: steady, not explosive', unit: 'Revenue (₹ crore)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'Margins hold in the mid-30s', unit: 'EBITDA margin, excl. other income (%)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', min: 20, max: 45, source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit has not turned into cash', unit: '₹ crore', x: A.labels.slice(2), series: [{ name: 'Net profit', values: A.pat.slice(2), fmt: 'num' }, { name: 'Operating cash flow', values: A.cfo.slice(2), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: `EPS: ₹${n1(A.eps[b])} in FY26; we forecast ~₹{{F.eps.2|num}} by FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in weekly closes; actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes Aug-Sep 2026 (see the street section); median ₹${n0(medTp)}, ${nBuy} of ${latest.length} Buy` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.energy, P3.aero, P3.moat, p.financials, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
