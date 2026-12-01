// Jindal Steel report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, steel economics, Angul and raw materials, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in JINDALSTEL.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./JINDALSTEL.ctx');
const { F, V, A, SA, SG, EPT, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, ebSep, fwdEvNow, fwdPe, SP, evRows, ST, Q1, shares } = X;
const P2 = require('./JINDALSTEL.part2'), P3 = require('./JINDALSTEL.part3'), P4 = require('./JINDALSTEL.part4'), P5 = require('./JINDALSTEL.part5'), P6 = require('./JINDALSTEL.part6');
const ps = name => SP.find(p => p.name.startsWith(name))?.perShare || 0;
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const stEb = X.medOf(ST.filter(s => s.ebitda?.FY28E).map(s => s.ebitda.FY28E));

const cover = {
  headline: 'Angul is built and filling up; the price already pays for the savings: HOLD',
  lead: `Jindal Steel has 15.6 MTPA of steelmaking capacity after doubling Angul, and sold 8.68 MT last year; EBITDA has been stuck at ₹9,500-10,200 cr since FY23 while ~₹35,000 cr of new plant was built. FY27 guidance is 10.5-11 MT, and Q1FY27 printed ₹${n0(Q1.adjEbitdaPerT)} a tonne despite a shutdown. We forecast ${bld.map(r => n1(r.vol)).join(' / ')} MT and ₹${bld.map(r => n0(r.ept)).join(' / ')} a tonne for FY27-29E: about the FY23-26 average plus part of the promised savings. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (the stock's own forward median of ${n1(OWN.med)}x, with steel peers ${sectorMv >= 0 ? '+' : '−'}${Math.abs(sectorMv).toFixed(1)}% vs their five-year medians), less net debt and minorities, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}, eleven Buys) uses 7-9x on ~${Math.round((stEb / F.ebitda[1] - 1) * 100)}% more FY28E EBITDA. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The volume is in the company\'s hands', p: `The capacity exists: BF-2, BOF-2 and BOF-3, a cold-rolling complex and 1,050 MW of power came on in FY26. Sales should rise ~${Math.round((bld[2].vol / 8.68 - 1) * 100)}% by FY29E on our numbers as BF-2 reaches its rating and DRI-2 adds iron. Iron, not steelmaking, is the bottleneck: ~11.5 MT from own resources, 12.5-13 MT after debottlenecking.` },
    { h: 'The margin has not shown up yet', p: `EBITDA per tonne was ₹11,712 in FY25, ₹10,482 in FY26 and ₹${n0(Q1.adjEbitdaPerT)} in Q1FY27. The slurry pipeline (~₹700/t), captive coal and ore, and a ₹1,000/t cost programme should help; the safeguard duty steps down to Apr-2028. We assume ₹12,500 for FY28-29E; the street ₹13,300-16,900. Each ₹1,000/t is ~₹${n0(1000 * bld[1].vol / 10 * MULT.base / shares)} a share.` },
    { h: 'Governance and management are the discount', p: 'Jindal Power went to the promoter group in 2022 after a fight over the price; group companies remain large suppliers. The CFO left in Jul-2025 and the CEO in Jul-2026; V.R. Sharma is back as MD with a new CFO and COO. Two overseas subsidiaries carry going-concern flags, and the Australian mine was written off.' },
    { h: 'Valuation: full for the base case', p: `At ₹${n0(price)} the stock is ${n1(fwdEvNow)}x FY28E EBITDA (own forward median ${n1(OWN.med)}x) and ${n1(fwdPe)}x FY28E EPS. ${MULT.base}x gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. The bull case (₹13,500/t) only gets to {{scen.bull.tp|inr}}; a slip back to FY26 margins gives {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (exceptional write-downs, overseas going-concern flags)', v: 'AMBER' },
    { k: 'Governance (related parties, management turnover)', v: 'RED' },
    { k: 'Earnings momentum (volume ramp-up)', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (vs own history)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): volumes after the Q1 shutdown (~2.8 MT a quarter needed for 10.5 MT), EBITDA per tonne with HRC at a four-year high against dearer coking coal.',
    'Slurry pipeline commissioning (expected Aug-Sep 2026) and the ~₹700/t saving; BF-2 at 13,000 t/day by Dec-2026; DRI-2 and pellet plant 2.',
    'Trade policy: the safeguard duty steps down to 11% in Apr-2027 and ends in Apr-2028.',
    'Net debt/EBITDA back below 1.5x (management target for Q2FY27).',
    'Any new project under the Jharkhand MoU (conditional on iron ore) or further related-party deals.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QS = SG.quarterly;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Steel sales: flat at ~7.7 MT for four years, then the Angul ramp-up', unit: 'Steel sales (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...yrs.map(f => SA.find(a => a.fy === f).salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'AR FY26 track record; GAM estimates (FY27E = bottom of guidance)' },
      { type: 'column', title: 'EBITDA per tonne: ₹20,400 at the FY22 peak, ₹10,500-13,300 since', unit: 'EBITDA per tonne sold (₹)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹ per tonne', values: [...yrs.map(f => EPT[f]), Q1.adjEbitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener (FY22-24); company adjusted (FY25-Q1FY27); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹1,600-3,000 cr, no trend yet', unit: 'Adjusted EBITDA (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.adjEbitda), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Net debt: ₹7,400 cr at Mar-23, ₹15,300 cr at Mar-26; falling if Angul fills', unit: 'Net debt (₹ crore)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...[4, 3, 2, 1].map(i => A.netDebt[A.labels.length - i]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings incl. leases less cash, bank balances and investments); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Capex: ₹8,500-10,600 cr in FY24-26; ₹8,000-8,500 cr ahead', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Steel operations', 'Net debt (Sep-27E)', 'Minorities'], series: [{ name: '₹/share', values: ['Steel operations', 'Less: net debt', 'Less: minorities'].map(nm => Math.round(ps(nm))), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.steel, P3.angul, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
