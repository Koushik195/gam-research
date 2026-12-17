// JSW Dulux report, part B: cover, story in charts, and the merger of part2-4 (business, history & the deal, industry, tailwind
// test, competition, decorative, industrial, moat, Q1FY27 & guidance, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in JSWDULUX.ctx.js. Forecast and valuation figures are live tokens
// ({{...}}) that follow assumptions.json. As of 30-Sep-2026; per-share data on the pre-split 4.554 cr shares.
const X = require('./JSWDULUX.ctx');
const { C, F, V, A, n0, n1, SQ, QL, price, mv, epsSep28, peMult, FM, H, SENS, fwd5, rating, lines, BL, UE, sectorDr, peFY27, peFY28, b } = X;
const P2 = require('./JSWDULUX.part2'), P3 = require('./JSWDULUX.part3'), P4 = require('./JSWDULUX.part4');
const CC = C.change_of_control;

const cover = {
  headline: 'A famous brand under a hungry new owner, priced as if the turnaround is already done',
  lead: `JSW Dulux is the old Akzo Nobel India: the Dulux brand in decorative paints (~60% of revenue) and AkzoNobel-licensed industrial coatings, India's No.4 paint maker with ~5% of decorative paints. JSW Paints took control in Dec-2025 (61.2%, open offer at ₹3,418) after the company sold powder coatings to AkzoNobel and bought the Dulux trademarks for ₹1,152 cr. The new owner is spending for growth: volume rose 23% in Q4FY26 and 25% in Q1FY27, but the EBITDA margin fell to 11.9% and guidance is 13-15% (14-16% before the deal). No broker target was standing on 30-Sep-2026; listed paint companies are valued on **P/E** and we use it. We forecast EPS of ₹${n1(F.eps[0])} (FY27E), ₹${n1(F.eps[1])} (FY28E) and ₹${n1(F.eps[2])} (FY29E), against ₹94.3 in FY25 and ₹${n1(UE.FY26)} before one-offs in FY26. Applying **${peMult}x to Sep-28E EPS of ₹${n1(epsSep28)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth is back, profit is not', p: `Like-for-like revenue rose 18.8% in Q1FY27 on 25% volume growth, after −1.5% and −1.0% in Q2-Q3FY26. But that came off a base hurt by the change of ownership, and EBITDA margin fell to 11.9% as JSW hired ~160 people and spent on painters and dealers. Our FY27E EPS of ₹${n1(F.eps[0])} is only 2% above FY26's ₹${n1(UE.FY26)} before one-offs.` },
    { h: 'The royalty saving is being reinvested', p: 'Buying the Dulux brand ended a decorative royalty worth ₹60-65 cr a year. Management is putting that money into share gains, not margin: guidance moved from 14-16% (Nov-2025) to 13-15% for FY27 (Aug-2026). The ₹1,152 cr brand now sits in equity, so ROE falls from ~32% (FY24-25) to {{F.roe.0|pct}}-{{F.roe.2|pct}} (FY27-29E).' },
    { h: 'A No.4 in a price war', p: 'Decorative share is ~5% (No.4) with ~22,000 retailers, against 64,000+ dealers at Berger and a much bigger network at Asian Paints; Birla Opus sold ₹1,661 cr of paint in Q1FY27, 1.7x JSW Dulux\'s whole revenue. JSW\'s money and its own paint business help, but cross-manufacturing and synergies (₹2.4 cr in Q1FY27) are only starting.' },
    { h: 'Valuation assumes success', p: `At ₹${n0(price)} the stock trades at ${n1(peFY27)}x our FY27E and ${n1(peFY28)}x FY28E EPS, 10% below the ₹3,418 open-offer price. Its ${n1(FM.median)}x median forward P/E since 2021, cut by the ${Math.round(-sectorDr)}% de-rating of paint and adhesive peers, gives ${peMult}x and {{dcf.tp|inr}}. On the higher multiples paid since the change of control (sensitivity: ${SENS.brk.m}x, ₹${n0(SENS.brk.tp)}) it would be a HOLD; we do not base the target on 15 months of deal-driven trading.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit, reported (₹ cr)', 'pat', 'num'], ['EPS, reported (₹)', 'eps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether volume stays "in a similar band" to Q1 (25%) and the EBITDA margin gets back toward the 13-15% guided for FY27.',
    'The 1:10 share split approved by the board on 11-Aug-2026 (per-share figures here are before the split).',
    'Integration with JSW Paints: cross-manufacturing, the integrated SAP system (guided around Diwali / end-2026), the capex plan (amount not yet given) and any proposal to combine the two companies.',
    'Competitive pricing after Diwali: input costs, dealer schemes from Birla Opus and the incumbents.',
    'Industrial coatings: order wins in auto refinish, marine & protective and the JSW Group\'s own projects.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SQ2 = SQ.filter(q => q.volumePct != null);
const EPSX = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years];
const EPSV = [A.eps[6], A.eps[7], A.eps[8], A.eps[9], UE.FY26, ...F.eps].map(v => Math.round(v * 10) / 10);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Volume took off under JSW; value followed in Q1FY27', unit: 'Growth, year on year (%; value = like-for-like revenue)', x: SQ2.map(q => q.q), series: [{ name: 'Volume', values: SQ2.map(q => q.volumePct), fmt: 'pct' }, { name: 'Value (like-for-like)', values: SQ2.map(q => q.l2lValuePct), fmt: 'pct' }], labels: 'all', source: 'Company presentations and calls (like-for-like excludes the business sold to AkzoNobel)' },
      { type: 'line', title: 'EBITDA margin: from 15% to 12% as JSW spends for growth', unit: 'Like-for-like EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.l2lEbitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 8, max: 18, source: 'Company presentations (prior-year quarters restated by the company)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Birla Opus already sells 1.7x JSW Dulux\'s revenue', unit: 'Revenue, Jun-2026 quarter (₹ crore)', x: ['Asian Paints (standalone)', 'Berger (standalone)', 'Kansai Nerolac (consolidated)', 'Birla Opus (Grasim paints)', 'JSW Dulux (consolidated)', 'Indigo Paints'], series: [{ name: 'Revenue', values: [9156, 3227, 2374, 1661, 965, 370], fmt: 'num' }], labels: 'all', highlight: 'JSW Dulux (consolidated)', source: 'Company results (Asian Paints standalone net sales per press summaries; Berger Q1FY27 deck; Kansai and Indigo per Screener.in); Grasim Q1FY27 release' },
      { type: 'hbar', title: 'The FY26 deal arithmetic: the sale paid for the brand and a special dividend', unit: '₹ crore, FY26', x: ['Powder unit sold (after tax)', 'Dulux trademarks bought', 'Special dividend (₹156 a share)'], series: [{ name: '₹ crore', values: [1913, 1152, 710], fmt: 'num' }], labels: 'all', source: 'Annual report FY26 (cash-flow statement, Board\'s report); GAM' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: we stay inside the 13-15% guidance', unit: 'Consolidated EBITDA margin (%); dashed lines = FY27 guidance 13-15%', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 18, lines: [{ v: 13, text: '' }, { v: 15, text: '' }], source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'stacked', title: 'Our build: industrial grows a little faster than decorative', unit: "Like-for-like revenue by business line (₹ '000 crore)", x: ['FY26', ...F.years], series: [{ name: 'Decorative', values: [BL.base.decorative, ...lines.deco].map(v => Math.round(v / 100) / 10), fmt: 'n1' }, { name: 'Industrial', values: [BL.base.industrial, ...lines.ind].map(v => Math.round(v / 100) / 10), fmt: 'n1' }], minLabel: 1, source: 'Q1FY27 call (decorative ~60%); GAM split and estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: FY29E only gets back to FY25', unit: 'EPS (₹, pre-split; FY26 before one-offs)', x: EPSX, series: [{ name: 'EPS', values: EPSV, fmt: 'n1' }], labels: 'all', source: 'Screener.in; FY26 GAM calculation from the annual report (reported ₹433.4); GAM estimates FY27-29E' },
      { type: 'line', title: `Forward P/E: ${n1(fwd5[fwd5.length - 1][1])}x now vs a ${n1(FM.median)}x median since 2021`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fwd5.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd5.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: peMult, text: `Our ${peMult}x` }], source: 'Screener.in weekly prices (pre-split); actual EPS, GAM estimates for FY27-28E' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.competition, P2.deco, P2.industrial, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
