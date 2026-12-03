// Emami report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, GST tailwind
// test, core brands and seasonality, strategic investments, international, moat, Q1FY27, earnings quality (tax, MAT credit,
// brand amortisation, other income), ownership and the promoter pledge, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in EMAMILTD.ctx.js. Forecast and valuation figures are live tokens ({{...}}) or
// computed from the model. As of 30-Sep-2026.
const X = require('./EMAMILTD.ctx');
const { C, F, V, A, BL, SC, n0, n1, pc1, pc2, SQ, QL, Q1, FY26, price, mv, MULT, HX, sAllWk, epsSep, rating, ST, peFY27, peFY28, peSep28, SET_FACTOR, ownDr, derate, USED, shortName, shortDate, medTp, divYield, SENS, val, valAdj } = X;
const P2 = require('./EMAMILTD.part2'), P3 = require('./EMAMILTD.part3'), P3b = require('./EMAMILTD.part3b'), P4 = require('./EMAMILTD.part4'), P4b = require('./EMAMILTD.part4b'), P4c = require('./EMAMILTD.part4c'), P5 = require('./EMAMILTD.part5'), P5b = require('./EMAMILTD.part5b'), P5c = require('./EMAMILTD.part5c'), P6 = require('./EMAMILTD.part6');
const PEAK = 832.7, fromPeak = (price / PEAK - 1) * 100, PR = C.promoters;
const BG = C.brandGrowthFy26.rows.filter(r => r[0] !== 'Domestic business');

const cover = {
  headline: `Old brands that throw off cash, new ones that burn it, and a tax bill that has just tripled: at ${MULT.base}x Sep-28E EPS Emami is worth {{dcf.tp|inr}}. ${rating}`,
  lead: `Emami owns niche personal-care and Ayurvedic brands (Navratna, BoroPlus, Zandu Balm, Kesh King, Dermicool, Smart And Handsome) with ₹${n0(FY26.revenue)} cr of FY26 revenue, 18% of it abroad, and is controlled (${PR.total}%, ${PR.pledgePctOfPromoter}% of it pledged) by the Agarwal and Goenka families. The old brands earn a ~28% EBITDA margin but have not grown operating profit in five years; FY26 revenue fell 1% after two washed-out summers. Management is buying growth instead: ₹521 cr in 2026 for Axiom (AloFrut) and IncNut (Vedix, SkinKraft), which lifts FY27E revenue {{F.salesGrowth.0|pct}} but earns no EBITDA yet. And the tax holiday has ended: tax rises from ~8% of profit to ~26%, so Q1FY27 revenue grew 15% while profit fell 16%. At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its Sep-2024 peak) the stock trades at ${n1(peFY27)}x FY27E and ${n1(peSep28)}x Sep-28E EPS. The street values Emami on **P/E (20-25x Mar-28E to Jun-28E)**, two of three brokers on reported EPS. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E. Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (Emami's ${n1(HX.med)}x forward median since 2021 × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(4)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The core is seasonal and has stopped growing', p: `Half of domestic sales depend on weather. FY26 domestic sales fell 1% (summer range −16%, talc from ₹400 cr to ₹300 cr) and volume fell in three of four quarters, even with GST cut to 5% on 93% of the portfolio. Q1FY27 was better (core categories +6%, like-for-like volume +8%), and Kesh King is growing again after nine quarters of decline. We model the core at +${BL.growth.coreDom.join("% / +")}%.` },
    { h: 'Growth is being bought, at low margins', p: `Strategic investments (The Man Company, Brillare, Axiom, IncNut) were 18% of Q1FY27 domestic sales and growing 61% like-for-like, but are EBITDA-neutral in aggregate; management targets ₹750-800 cr of sales in FY27 and a high-single-digit margin in three years. The mix costs ~4-5 points of group margin: we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} against 25-27% in FY23-26.` },
    { h: 'Reported EPS falls in FY27 on tax; cash earnings are better', p: `Tax goes from 8.4% of profit (FY26) to ~26%: FY27E EPS of ₹${n1(F.eps[0])} is ${Math.abs(Math.round((F.eps[0] / 17.76 - 1) * 100))}% below FY26 although pre-tax profit rises ~${Math.round((F.pbt[0] / A.pbt.at(-1) - 1) * 100)}%. Against that, ₹618 cr of MAT credit (₹14 a share) cuts cash tax by up to a quarter for about eight years, and ~₹62 cr a year of Dermicool amortisation ends in March 2029. Brokers still modelling 15-21% tax for FY27 look too high.` },
    { h: 'Valuation: fair on the rule; cheaper on cash, dearer on the pledge', p: `Emami's trailing P/E is ${pc1(ownDr)} below its five-year median, in line with the sector (${pc2(SET_FACTOR)}). Our rule gives ${MULT.base}x and {{dcf.tp|inr}}; the same rule on a tax-normalised history gives ${SENS.norm}x (~₹${n0(val(SENS.norm))}), on adjusted (cash) EPS ~₹${n0(valAdj)}, and on the last 12 months ${SENS.w12}x (~₹${n0(val(SENS.w12))}). The DCF, which sees the MAT credit and the amortisation, says ₹${n0(mv('dcf').value)}. Brokers sit at ₹443-530 (median ₹${n0(medTp)}). Dividend yield ~${n1(divYield)}%.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): talc recovery on a base that fell 76%, core domestic growth on the GST-hit base, and whether gross margin recovers from 65.8%.',
    'Winter season (Q3FY27): BoroPlus, balms and Chyavanprash in an El Nino year, against a +11% base.',
    'International: Gulf shipments of India-made balms resuming; management expects strong growth from Q3.',
    'Strategic investments: progress towards ₹750-800 cr of FY27 sales and towards profit; any further acquisition and its price.',
    'Promoter pledge: direction from 16% of the promoter holding; any group-level debt event.',
    'Tax: the effective rate settling at 25-26% and brokers resetting FY27-28 EPS.',
  ],
};

const sortedPeers = [...USED].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +15% in Q1FY27 after a flat-to-down FY26, with two acquisitions', unit: 'Consolidated revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.revenue), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Domestic volume: down in three of four FY26 quarters; +16% in Q1FY27 (+8% like-for-like)', unit: 'Domestic volume growth YoY (%)', x: QL, series: [{ name: 'Volume', values: SQ.map(q => q.domVolPct), fmt: 'pct0' }], labels: 'all', highlight: 'Q1FY27', source: 'Company updates; Motilal Oswal (4-Aug-2026)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 by brand: the summer range fell 15%, start-ups grew 20%', unit: 'Revenue growth, FY26 (%)', x: BG.map(r => r[0]), series: [{ name: 'FY26 growth', values: BG.map(r => r[2]), fmt: 'pct0' }], labels: 'all', highlight: 'Navratna and Dermicool range', source: 'Q4FY26 performance update (21-May-2026)' },
      { type: 'column', title: `EPS: ₹17.8 (FY26) to ₹${n1(F.eps[0])} (FY27E) as tax goes from 8% to ~26%`, unit: 'Reported EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x now (on FY28E) vs a ${n1(HX.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS FY23-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: `FMCG de-rated ${Math.abs(SET_FACTOR)}%; Emami ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Emami'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), ownDr], fmt: 'pct' }], labels: 'all', highlight: 'Emami', source: 'Screener.in P/E series; asof-peers.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.filter(s => s.tp).map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.filter(s => s.tp).map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Jul-Aug 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks, sensitivities and scenarios', unit: '₹ per share', x: ['Bear case', 'CMP', `Last 12 months window (${SENS.w12}x)`, 'Adjusted (cash) EPS basis', 'EV/EBITDA', 'GAM target', `Tax-normalised history (${SENS.norm}x)`, 'DCF', 'Bull case'], series: [{ name: 'Value', values: [SC.bear.tp, price, val(SENS.w12), valAdj, Math.round(mv('ev').value), V.tp, val(SENS.norm), Math.round(mv('dcf').value), SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.core, P3.strategic, P3b.international, P3b.moat, p.financials, p.margins, P4.quarter, p.capital, { ...P4.quality, blocks: [...P4.quality.blocks, ...P4b.otherIncomeBlocks] }, p.balance, P4c.ownership(p.ownershipBase), P4c.governance, P4b.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5c.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _unused: { Q1, peFY28 },
};
