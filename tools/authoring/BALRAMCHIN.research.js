// Balrampur report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry & policy,
// tailwind test, sugar, distillery, PLA, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// risks, glossary, statement notes). Shared inputs in BALRAMCHIN.ctx.js / ctx2.js. Forecast and valuation figures are live
// tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./BALRAMCHIN.ctx2');
const { F, V, SC, n0, n1, n2, price, mv, MULT, HB, sEv, ebSepBase, rating, withTp, standing, evFY28, SET_EV, derate, EVSET, shortName, shortDate, SEGF, YRS, SA, C, D, fy26, fy25, SUG, PLA, BS, netDebtSep28, plaSep, sectorEvCycle, SENS, val, perKg26, epsBase } = X;
const P2 = require('./BALRAMCHIN.part2'), P3 = require('./BALRAMCHIN.part3'), P3B = require('./BALRAMCHIN.part3b'), P4 = require('./BALRAMCHIN.part4'), P4B = require('./BALRAMCHIN.part4b'), P5 = require('./BALRAMCHIN.part5'), P5B = require('./BALRAMCHIN.part5b'), P6 = require('./BALRAMCHIN.part6');

const cover = {
  headline: 'India\'s best-run UP sugar mill at the top of a sugar upturn, with a ₹3,080 cr bioplastics plant starting in December; the house rule gives {{dcf.upside|chg}} because sugar stocks have re-rated, but much of that re-rating is the cycle',
  lead: `Balrampur Chini Mills crushes ~10 million tonnes of Uttar Pradesh cane a year in ten mills, sells ~1 million tonnes of sugar, runs 1,050 KLPD of distilleries and 176 MW of co-generation, and is weeks away from starting India's first 80,000-tonne PLA (bioplastic) plant. EBITDA has been stuck near ₹700 cr for six years (FY26: ₹747 cr, EPS ₹18.74) as cane prices rose and ethanol prices froze. That changed in July-August 2026: a short 2025-26 crop pushed sugar prices up ~15%, and the company expects sugar-route ethanol to be barred next season, which means more sugar to sell at higher prices. We forecast EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (on 21.13 cr shares after the June-2026 issue): a sugar peak in FY27-28E, then PLA carrying more of the load. The street values sugar companies on EV/EBITDA (Elara, JM and HDFC Securities), so do we: **${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSepBase)} cr** (Balrampur's ${n1(HB.med)}x forward median since 2021 × the sugar set's ${X.pc1(SET_EV)} re-rating) less ₹${n0(netDebtSep28)} cr of net debt gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, as the rule requires, but sized small. Cross-checks: P/E ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The sugar windfall is real, and capped', p: `Stock costed at ₹37/kg is selling at ₹45-49; we model EBITDA per kilo of ₹${SUG.map(s => n1(s.perKg)).join(' / ')} for FY27-29E against ₹${n1(perKg26)} in FY26. But the Centre has already imposed stock limits and allowed duty-free imports, and UP will raise the cane price before its 2027 election.` },
    { h: 'Ethanol: from growth engine to steady earner', p: 'Distillery profit per litre fell from ₹29 (FY19) to ₹7.7 (FY26) as sugar-route ethanol prices froze for three years. With B-heavy and juice likely barred in 2026-27, litres fall to ~21.5 cr and the mix moves to C-heavy and grain: ~₹240-270 cr of EBITDA a year.' },
    { h: 'PLA: a big option, not yet a business', p: `₹3,080 cr, three-quarters of net worth, for India's first PLA plant; ~40% utilisation targeted for Jan-Mar 2027. We model ${n0(PLA[2].util)}% utilisation and a ${n0(PLA[2].e / PLA[2].rev * 100)}% margin by FY29E (management: 35% at scale), ₹${n0(plaSep)} cr of Sep-28E EBITDA. Subsidies are upside.` },
    { h: 'Valuation: the rule says BUY; the cycle says careful', p: `The stock trades at ${n1(evFY28)}x FY28E EBITDA, at its own median. The +33% sugar re-rating lifts that to ${MULT.base}x; on peers' peak EBITDA the factor is only ${X.pc1(sectorEvCycle)} (${SENS.cycle}x, ~₹${n0(val(SENS.cycle))}), and the DCF is ₹${n0(mv('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'AMBER' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): how much of the higher sugar price came through on low-cost stock.',
    'UP state advised price for the 2026-27 season (usually announced between November and January); every ₹10/qtl is ~₹100 cr of EBITDA.',
    'Ethanol policy for ESY 2026-27: whether B-heavy and juice diversion is barred, and whether sugar-route prices finally rise.',
    'PLA: lactic acid due October 2026, PLA December 2026; first sales January-March 2027 at ~40% utilisation.',
    'Sugar prices after the duty-free import window (to 31-Oct-2026), the early crushing start and festive demand; export policy for 2026-27.',
    'Capital subsidy and SGST refunds under the UP bioplastic policy once commercial production starts.',
  ],
};

const segEb = key => [fy25, fy26].map(a => Math.round(a[{ sugar: 'sugarEbitdaM', dist: 'distEbitda', pla: 'plaEbitda' }[key]])).concat(SEGF[key].adjEbitda.map(Math.round));
const EPSX = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Segment EBITDA: sugar jumps in FY27E, PLA grows into a third of the total by FY29E', unit: 'Segment EBITDA (₹ crore, before ₹130-157 cr of corporate cost); FY25-26 actual, FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Sugar (incl. co-gen)', values: segEb('sugar'), fmt: 'num' }, { name: 'Distillery', values: segEb('dist'), fmt: 'num' }, { name: 'PLA', values: segEb('pla'), fmt: 'num' }], labels: 'none', source: 'AR FY26 note 38(12); GAM' },
      { type: 'column', title: 'Sugar: realisation vs EBITDA per kilo', unit: '₹ per kg; FY25-26 actual, FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Realisation', values: [fy25.sugarReal, fy26.sugarReal, ...BS.realisation], fmt: 'n1' }, { name: 'EBITDA per kg', values: [fy25.sugarEbitdaM / fy25.sugarSales, perKg26, ...SUG.map(s => s.perKg)].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹23.6 (FY20) to ₹18.7 (FY26), then ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`, unit: 'EPS before exceptional items (₹); FY27-29E = GAM on post-issue shares', x: [...EPSX, ...YRS], series: [{ name: 'EPS', values: [...EPSX.map(fy => epsBase[2000 + +fy.slice(2)]), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM' },
      { type: 'column', title: 'Net debt at March: PLA takes it to ~₹3,300 cr in FY27E, then it falls', unit: '₹ crore (borrowings − cash − investments); FY27-29E after the ₹450 cr issue', x: [...C.debt.rows.map(r => r.at), 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Net debt', values: [...C.debt.rows.map(r => r.netDebt), ...F.treasury.map(t => Math.round(-t))], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(sEv.at(-1)[1])}x now vs a ${n1(HB.med)}x median since Apr-2021`, unit: 'EV ÷ next full-year EBITDA (x), weekly', x: sEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: sEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; GAM FY27-28E' },
      { type: 'hbar', title: `Sugar peers trade ${X.pc1(SET_EV)} above their five-year EV/EBITDA medians (median of three)`, unit: 'Trailing EV/EBITDA at the 30-Sep-2026 close vs five-year median (%)', x: [...EVSET.map(shortName), 'Cycle-adjusted median'], series: [{ name: 'vs median', values: [...EVSET.map(s => derate[s].ev), sectorEvCycle], fmt: 'pct' }], labels: 'all', highlight: 'Cycle-adjusted median', source: 'Screener.in EV/EBITDA series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest notes we could date)', unit: `₹ per share; CMP ₹${price}`, x: [...withTp.map(s => `${s.broker.replace(' (retail)', '')} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Nov-2025 to Sep-2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['Bear case', 'DCF', 'Cycle-adjusted factor', 'CMP', 'P/E cross-check', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [SC.bear.tp, Math.round(mv('dcf').value), val(SENS.cycle), price, Math.round(mv('pe').value), V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.sugar, P3.distillery, P3B.pla, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
