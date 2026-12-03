// AWL report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test, edible
// oils & hedging, Food & FMCG, industry essentials, Wilmar's control and related parties, moat, Q1FY27, earnings quality,
// ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in AWL.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./AWL.ctx2');
const { F, V, SC, n0, n1, n2, pc1, price, mv, MULT, HB, sEv, ebSepBase, rating, withTp, evFY28, evSep28, SET_EV, derate, SET, shortName, shortDate, SEGF, YRS, SA, Q1, epsBase, ownDr, k, C, D, fy26, nd26, netDebtSep28, epsCagrFwd, ebCagrFwd, segShare, segEbitdaShare, VB, AS, PEM } = X;
const P2 = require('./AWL.part2'), P3 = require('./AWL.part3'), P3B = require('./AWL.part3b'), P4 = require('./AWL.part4'), P4B = require('./AWL.part4b'), P5 = require('./AWL.part5'), P5B = require('./AWL.part5b'), P6 = require('./AWL.part6');
const A5 = SA.filter(a => a.fy >= 'FY22'), V7 = SA.filter(a => a.fy >= 'FY20');
const perT = a => Math.round(a.opEbitda / a.totVol) * 10; // ₹ a tonne, rounded to ₹10

const cover = {
  headline: 'India\'s largest edible-oil brand, now a Wilmar subsidiary and de-rated harder than the staples sector; the street\'s enterprise-value method gives {{dcf.upside|chg}} upside, but the cash flows and a fresh duty cut argue for a modest position',
  lead: `AWL Agri Business (Adani Wilmar until 2025; Wilmar ${D.ownership.promoters}% after Adani's exit at ~₹275 a share) sold ${fy26.totVol} million tonnes in FY26 for ₹${n0(fy26.totRev)} cr: Fortune and other edible oils (80% of revenue, an 18% branded share), packaged staples (₹${n0(fy26.foodRev)} cr; atta, rice, besan, sugar, Tops sauces) and oleochemicals and castor. It earns ₹3-4 of EBITDA a kilo: operational EBITDA was ₹${n0(fy26.opEbitda)} cr in FY26 and net profit ₹1,045 cr (EPS ₹8.04), after ₹707 cr of finance cost, mostly on ₹${n0(nd26.tradeCredits)} cr of bank trade credit that we count as debt (net debt ~₹${n0(nd26.netDebt)} cr). Q1FY27 was strong (EBITDA +34%, profit +48%), but the 24-Sep-2026 import-duty cut will test stock values and hedges in the second half. We forecast EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E. At ₹${price} the stock trades at ${n1(evFY28)}x FY28E EBITDA against a ${n1(HB.med)}x forward median since April 2023 (the listing-rally months are left out); the FMCG set trades ${Math.abs(SET_EV)}% below its own medians over the same period. The two brokers that state a method use a sum of the parts, built on enterprise-value multiples where the parts are disclosed, so we value on **EV/EBITDA**: **${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSepBase)} cr** (the ${n1(HB.med)}x median × ${k.toFixed(3)}) less ₹${n0(netDebtSep28)} cr of net debt gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: P/E ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Scale is the edge; the unit margin is not in its hands', p: `A quarter of India's refining capacity, port-based plants at 60-65% utilisation, Wilmar's sourcing and 26 lakh outlets make AWL the low-cost leader. But edible-oil EBITDA has ranged from ₹2,937 to ₹5,888 a tonne in five years with prices, duties and hedges. We model ₹${VB.eo.ebitdaPerT.map(n0).join(' / ')}, inside the guided ₹4,000-4,500.` },
    { h: 'Food is growing, not yet earning', p: `Food & FMCG revenue is up 3.4x in five years to ₹${n0(fy26.foodRev)} cr, but EBITDA was ₹${n0(fy26.foodEbitda)} cr (${n1(fy26.foodMarginPct)}%) and the return on its ₹2,841 cr of capital 7%. Management guides 3-4% margins while it buys growth; we model ${AS.segments[1].marginPct.join('% / ')}% and food at ~${Math.round(segEbitdaShare('food', 2))}% of segment EBITDA by FY29E.` },
    { h: 'Wilmar in control: overhang gone, a new question', p: `Adani sold its 43.94% in 2025 at ~₹275; Wilmar took 13% and owns ${D.ownership.promoters}%, the float is 43%. Wilmar also supplied ₹${n0(C.related.wilmarTradingFy26)} cr of oil in FY26 (~22% of purchases) and licenses AWL the Madhur brand, so related-party pricing is the governance issue to watch.` },
    { h: 'Valuation: cheap on its history, not on cash flows', p: `${n1(evFY28)}x FY28E EBITDA is ${Math.abs(Math.round(ownDr))}% below the stock's forward median, more than the sector's ${Math.abs(SET_EV)}%. The rule gives ${MULT.base}x and {{dcf.tp|inr}}, below the street's ₹${n0(Math.min(...withTp.map(s => s.tp)))}-${n0(Math.max(...withTp.map(s => s.tp)))}; the P/E check (${PEM.base}x) gives ₹${n0(mv('pe').value)}, the DCF only ₹${n0(mv('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'AMBER' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first read on the 24-Sep duty cut (stock values, hedge result), edible-oil volume against the 5-6% guidance, and whether food holds a 5%+ margin.',
    'Vegetable-oil prices, the rupee and any further duty change; Indonesia\'s B50 biodiesel plan, which management expects to firm palm prices.',
    'Half-year balance sheet: working capital and trade credits after the June-2026 build-up.',
    'Food & FMCG: Madhur sugar ramp-up (15,000 to 20,000 tonnes a month targeted by year-end), rice and atta share.',
    'Industry essentials: new oleochemical capacity at Krishnapatnam (due by Q4FY27); castor and oleo spreads.',
    'Wilmar-era governance: a permanent finance chief, related-party approvals, any change in Wilmar\'s 56.94%.',
    'Staples sector flows: the FMCG set trades ~31% below its EV/EBITDA medians since April 2023.',
  ],
};

const sortedPeers = [...SET].sort((a, c) => derate[c].ev - derate[a].ev);
const segEb = key => [...A5.map(a => Math.round(a[`${key}Ebitda`])), ...SEGF[key].adjEbitda.map(Math.round)];
const EPSX = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue by segment: edible oils are four-fifths; food has grown from ₹2.6k cr to ₹6.5k cr', unit: 'Segment revenue (₹ crore); FY22-26 actual, FY27-29E GAM', x: [...A5.map(a => a.fy), ...YRS], series: [['eo', 'Edible oils'], ['food', 'Food & FMCG'], ['ie', 'Industry essentials']].map(([kk, nm]) => ({ name: nm, values: [...A5.map(a => Math.round(a[`${kk}Rev`])), ...SEGF[kk].revenue.map(Math.round)], fmt: 'num' })), minLabel: 1e9, source: `AR FY26 ten-year table; GAM. FY29E: edible oils ₹${n0(SEGF.eo.revenue[2])} cr, food ₹${n0(SEGF.food.revenue[2])} cr, industry essentials ₹${n0(SEGF.ie.revenue[2])} cr` },
      { type: 'column', title: 'Segment EBITDA: edible oils swing with prices and duties; food is still small', unit: 'Segment EBITDA (₹ crore); FY22-24 standalone, FY25-26 consolidated, FY27-29E GAM', x: [...A5.map(a => a.fy), ...YRS], series: [{ name: 'Edible oils', values: segEb('eo'), fmt: 'num' }, { name: 'Food & FMCG', values: segEb('food'), fmt: 'num' }, { name: 'Industry essentials', values: segEb('ie'), fmt: 'num' }], labels: 'none', source: 'Q4FY26 presentation; AR FY26 note 43; GAM' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: ₹1,900-3,800, no upward trend', unit: 'Group operational EBITDA ÷ volume (₹ a tonne)', x: V7.map(a => a.fy), series: [{ name: 'EBITDA per tonne', values: V7.map(perT), fmt: 'num' }], labels: 'all', source: 'AR FY26 ten-year table' },
      { type: 'column', title: `EPS: ₹6.4 (FY21), ₹1.1 (FY24), ₹8.0 (FY26); ~${Math.round(epsCagrFwd)}% a year next`, unit: 'EPS (₹); FY27-29E = GAM', x: [...EPSX, ...YRS], series: [{ name: 'EPS', values: [...EPSX.map(fy => epsBase[2000 + +fy.slice(2)]), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in (before exceptional items); GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(evFY28)}x on FY28E vs a ${n1(HB.med)}x median since Apr-2023`, unit: 'EV (incl. trade credits) ÷ next full-year operational EBITDA (x), weekly', x: sEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: sEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; AR FY24 and FY26; GAM estimates FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_EV)}% below its EV/EBITDA since Apr-2023 (median); AWL ${Math.abs(Math.round(ownDr))}% below its own`, unit: 'Trailing EV/EBITDA at the 30-Sep-2026 close vs median since 1-Apr-2023 (%); AWL on forward EV/EBITDA', x: [...sortedPeers.map(shortName), 'AWL (forward, our basis)'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s].ev), Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'AWL (forward, our basis)', source: 'Screener.in EV/EBITDA series; asof-peers.js; sector-factor.js --from 2023-04-01' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Feb-May 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['Bear case', 'DCF', 'CMP', 'P/E cross-check', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [SC.bear.tp, Math.round(mv('dcf').value), price, Math.round(mv('pe').value), V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.edibleOils, P3.food, P3B.essentials, P3B.wilmar, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
