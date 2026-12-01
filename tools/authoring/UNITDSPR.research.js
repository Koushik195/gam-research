// United Spirits report, part B: cover, the story in charts, and the merge of part2-6 (business, history, industry, tailwind
// test, P&A, Popular, RCB, the parent, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// risks, glossary, statement notes). Shared inputs in UNITDSPR.ctx.js. As of 30-Sep-2026.
const X = require('./UNITDSPR.ctx');
const { F, V, SC, n0, n1, pc, price, mv, MULT, epsSep, rating, withTp, medTp, shortDate, peSep28, peFY28, SET_FACTOR, derate, SET, shortName, RCB_PS, RCB_NET, dcfPlus, evPlus, SQ, sa, Q1S, und26, coreVal } = X;
const P2 = require('./UNITDSPR.part2'), P3 = require('./UNITDSPR.part3'), P4 = require('./UNITDSPR.part4'), P5 = require('./UNITDSPR.part5'), P5B = require('./UNITDSPR.part5b'), P6 = require('./UNITDSPR.part6');
const HB = X.X.HB, YRS = F.years;

const cover = {
  headline: 'Premium spirits leader with a ₹16,663 cr cheque on the way, but the core is priced for more growth than it delivers: on the street\'s P/E-plus-RCB method, with the FMCG de-rating applied, our target is {{dcf.tp|inr}} ({{dcf.upside|chg}})',
  lead: `United Spirits (Diageo India; Diageo owns 56.7%) is India's largest listed spirits company: ₹${n0(X.FY26.netRevenue)} cr of FY26 net sales, 90% from Prestige & Above brands (McDowell's No.1, Royal Challenge, Signature, Black & White, Johnnie Walker, Smirnoff). It has turned a debt-laden, Mallya-era business into a debt-free premium one, but volumes have barely grown (65 mn cases in FY26 vs 60 mn in FY23) and FY26 was hit by Maharashtra's protectionist liquor policy. Two events reset the story in 2026: the **sale of RCB** for ₹16,663 cr in cash (₹${n0(RCB_PS)} a share after tax; CCI approved, BCCI pending at 30-Sep) and the **India-UK trade agreement** (Scotch duty 150% → 75% from 15-Jul-2026). We forecast core EPS (no RCB, no one-offs) of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, below the street. The street values USL on **P/E on core EPS plus RCB**; so do we: **${MULT.base}x Sep-28E core EPS of ₹${n1(epsSep.base)} (₹${n0(coreVal('base'))}) + ₹${n0(RCB_PS)} for RCB = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** ${MULT.base}x is USL's own ${n1(HB.med)}x forward median since 2021 × the FMCG factor (${SET_FACTOR}%); the two-name alcobev set is too thin to use. Cross-checks: EV/EBITDA ₹${n0(evPlus)}; DCF ₹${n0(dcfPlus)} (both incl. RCB). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A premium franchise that has run out of easy mix gains', p: `P&A is 90% of net sales (86% in FY23). Gross margin rose from 42.1% to 46.4% and EBITDA margin from 13.5% to 18.4% in three years, but P&A volumes grew only 4.4% a year and total volume 2.5%. With popular now <8% of sales (Q1FY27), growth must come from P&A volume, where challenger brands (Royal Stag, Imperial Blue, Officer's Choice) compete hard. We model P&A volume +3% / +5% / +5% and revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'State policy giveth and taketh', p: 'Maharashtra (Aug-2025) created a low-tax "Maharashtra Made Liquor" category that USL cannot make; P&A volume fell 1.3% in Q1FY27 but grew 6.4% outside the state. Karnataka (May-2026) moved to alcohol-in-beverage taxation and cut premium prices 10-15%. The UK FTA cuts the landed cost of Scotch and malt. Net, H2FY27 should be better than H1, but the episode shows how fast a state can redraw a market.' },
    { h: 'RCB: ₹197 a share of cash, not yet in hand', p: `The ₹16,663 cr sale (~129x RCB's FY26 profit of ₹129 cr) crystallises a non-core asset. After ~₹${n0(X.rcbTax)} cr of capital-gains tax it is worth ₹${n0(RCB_NET)} cr, ₹${n0(RCB_PS)} a share (Nirmal Bang ₹196, JM ₹180). Completion was guided for "September, October" pending BCCI approval. We add it at face value; we do not capitalise interest on it.` },
    { h: 'Valuation: the core is expensive once the sector de-rating is applied', p: `At ₹${n0(price)} the core business (price less RCB) trades at ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E core EPS, 11% below its ${n1(HB.med)}x median; the FMCG set trades ${Math.abs(SET_FACTOR)}% below its own medians. The house rule gives ${MULT.base}x and {{dcf.tp|inr}}, below every broker target (median ₹${n0(medTp)}) because our multiple applies the de-rating and our EPS is lower. On the alcobev factor (UBL and Radico only) the value would be ~₹${n0(X.val(X.X.SENS.alco))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'BCCI approval and completion of the RCB sale (guided "September, October" on the 23-Jul-2026 call), and the board\'s decision on the proceeds (special dividend or reinvestment).',
    'Q2FY27 results (due by mid-November 2026): last quarter with Maharashtra fully in the base; the first FTA price cuts on imported Scotch reach shelves around October.',
    'Karnataka volumes after the May-2026 price cuts, and whether other states copy alcohol-in-beverage taxation, or Maharashtra-style protection.',
    'McDowell\'s No.1 relaunch (rolled out to ~85% of key markets before the festive season): the test for lower-prestige share.',
    'Glass, packaging and freight costs as crude moves; the rupee (down 12-13% in 8-9 months), which offsets FTA savings.',
    'Court ruling on the industry challenge to Maharashtra\'s MML category.',
  ],
};

const paQ = SQ.map(q => q.q);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Volume has barely moved: 60 mn cases (FY23) to 65 mn (FY26), all of it P&A', unit: 'Million cases (standalone); FY27-29E = GAM', x: ['FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Prestige & Above', values: [...X.SA.map(r => Math.round(r.paVol / 100) / 10), ...X.LINES.map(r => Math.round(r.paVol * 10) / 10)], fmt: 'n1' }, { name: 'Popular', values: [...X.SA.map(r => Math.round(r.popVol / 100) / 10), ...X.LINES.map(r => Math.round(r.popVol * 10) / 10)], fmt: 'n1' }], minLabel: 1, source: 'Company releases; GAM estimates' },
      { type: 'column', title: `P&A net sales growth: double digit except when policy bites (Q1FY27 +10.1%)`, unit: 'P&A net sales, YoY (%), standalone', x: paQ.slice(4), series: [{ name: 'P&A NSV growth', values: SQ.slice(4).map((q, i) => Math.round((q.paNsv / SQ[i].paNsv - 1) * 1000) / 10), fmt: 'pct' }, { name: 'P&A volume growth', values: SQ.slice(4).map((q, i) => Math.round((q.paVol / SQ[i].paVol - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Company releases (Q2 derived from nine months)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 13% (FY23) to 18% (FY26); we hold 18.5-19.5%', unit: 'EBITDA margin on net revenue (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 22, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `Core EPS before one-offs: ₹${n1(X.X.core[2023])} (FY23) to ₹${n1(X.core26)} (FY26); ₹${n1(F.eps[2])} in FY29E`, unit: 'EPS before exceptional items, without RCB (₹); FY27-29E = GAM', x: ['FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Core EPS', values: [2023, 2024, 2025, 2026].map(y => Math.round(X.X.core[y] * 10) / 10).concat(F.eps.map(e => Math.round(e * 10) / 10)), fmt: 'n1' }], labels: 'all', source: 'AR FY24, FY26; GAM (UNITDSPR.mult.js)' },
    ] },
    { pair: [
      { type: 'line', title: `Core forward P/E: median ${n1(HB.med)}x since Apr-2021; ${n1(peFY28)}x on FY28E now`, unit: 'Price (less RCB after the sale deal) ÷ next full-year core EPS (x), weekly', x: X.X.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.X.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; AR EPS before exceptional items; GAM FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_FACTOR)}% below its five-year P/E (median)`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...[...SET].sort((a, c) => derate[c] - derate[a]).map(shortName), 'Radico Khaitan', 'United Breweries', 'United Spirits'], series: [{ name: 'vs median', values: [...[...SET].sort((a, c) => derate[c] - derate[a]).map(s => derate[s]), derate.RADICO, derate.UBL, derate.UNITDSPR], fmt: 'pct' }], labels: 'all', highlight: 'United Spirits', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press summaries (May-Jul 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios (all incl. RCB ₹197)', unit: '₹ per share', x: ['DCF + RCB', 'Bear case', 'GAM target', 'EV/EBITDA + RCB', 'CMP', 'Bull case'], series: [{ name: 'Value', values: [Math.round(dcfPlus), SC.bear.tp, V.tp, Math.round(evPlus), price, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.pa, P3.popular, P3.rcb, P3.parent, P4.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
