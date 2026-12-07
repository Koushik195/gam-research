// Tejas report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in TEJASNET.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./TEJASNET.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, SQ, QL, n0, n1, n2, pc1, price, mv, EVS, EVB, sector, MULT, ALT, rating, tpAt, salesSep, DCFALT, Q1 } = X;
const P2 = require('./TEJASNET.part2'), P3 = require('./TEJASNET.part3'), P4 = require('./TEJASNET.part4'), P5 = require('./TEJASNET.part5'), P6 = require('./TEJASNET.part6');

const cover = {
  headline: 'A BSNL vendor between orders: priced for recovery, valued at its own long-run multiple',
  lead: `Tejas Networks, controlled by Tata Sons since 2021, designs optical, broadband and 4G/5G radio equipment. BSNL's 4G build (via TCS) took revenue from ₹920 cr in FY23 to ₹8,923 cr in FY25; when the supplies ended, revenue fell 88% to ₹1,103 cr and the loss was ₹909 cr. Q1FY27 revenue doubled to ₹402 cr (half international 5G radios) but the loss was still ₹202 cr, and net debt reached ₹4,277 cr. On 27-Aug-2026 TCS issued a ₹1,537 cr letter of intent for 18,685 more BSNL sites (purchase order still awaited on 30-Sep). We forecast revenue of ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr for FY27-29E, EBITDA turning positive in FY28E and losses at the net level throughout. Loss-making, so we value on EV/Sales: the stock's own one-year-forward median since April 2021 (${n2(EVS.med)}x) moved by the telecom-equipment and cable peers' ${pc1(sector)} five-year move gives **${MULT.base}x** Sep-28E revenue of ₹${n0(salesSep.base)} cr, less net debt: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} Flags: the multiple history mixes a boom and a bust (regime break), the DCF is negative, and there is no broker target standing on 30-Sep.`,
  arguments: [
    { h: 'One customer made FY25; the same customer is the FY27 swing', p: 'TCS (for BSNL) was ₹7,329 cr of FY25\'s ₹8,923 cr revenue and ₹28 cr of FY26\'s. The add-on LoI (₹1,537 cr) is again BSNL and its APO had already slipped a year (Oct-2025 call). The inventory is bought, so the add-on lifts cash more than profit; BSNL AMC (8 years) starts "in the next few quarters", size undisclosed.' },
    { h: 'Outside BSNL the business is growing, from a small base', p: 'Non-BSNL revenue roughly ₹1,100 cr in FY26, ₹402 cr in Q1FY27 (+99%): 5G massive-MIMO radios with NEC for a European customer, a first end-to-end 5G network in South America, 100G/400G optical and data-centre interconnect for Indian telcos, BharatNet III routers. The order book outside BSNL is ₹1,529 cr. We forecast ₹1,790 / 2,240 / 2,800 cr for FY27-29E.' },
    { h: 'A cost base built for twice the revenue', p: `Fixed costs are ~₹1,100 cr a year (R&D ₹609 cr gross in FY26, ₹330 cr of it capitalised). Breakeven at EBIT needs ~₹3,500 cr of revenue. We have EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and losses per share of ₹${n0(-F.eps[0])} / ₹${n0(-F.eps[1])} / ₹${n0(-F.eps[2])} (pre-tax; reported losses may be ~25% smaller after deferred-tax credits). Net worth falls to ₹{{F.netWorth.2|num}} cr by FY29E without new equity.` },
    { h: `Valuation: ${rating} on the rule; the DCF says much less`, p: `At ₹${n0(price)} the market pays ~${n1(X.evSep)}x Sep-28E revenue (EV incl. our net debt), close to our ${MULT.base}x. Since April 2025 the stock has traded at a median ${n1(EVB.med)}x (the post-break window, ~₹${n0(tpAt(ALT.postBreak))} with the peers' same-window move). The DCF is negative (₹${n0(mv('dcf').value)}; ₹${n0(DCFALT.owc40)} even with light working capital) and the peer cables' EV/Sales gives ₹${n0(mv('peer').value)}: the target leans entirely on the market's willingness to keep paying for Tejas's technology and Tata's backing.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['Net worth (₹ cr)', 'netWorth', 'num']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Balance sheet', v: 'RED' },
  ],
  catalysts: [
    'TCS purchase order for the BSNL add-on (LoI 27-Aug-2026, ₹1,537 cr, 18,685 sites) and the pace of deliveries from inventory.',
    'Q2FY27 results (due by mid-November 2026): revenue run-rate outside BSNL, working capital and net debt after Q1\'s rise to ₹4,277 cr.',
    'BSNL acceptance milestones and collection of the ~₹1,464 cr net TCS receivable; start of the 8-year BSNL AMC.',
    'Follow-on international 5G orders (NEC partnership, South America, Europe) and a joint R&D project with a global Tier-1 telco.',
    'Funding: any equity raise or Tata support (none proposed by 30-Sep-2026); the D2M broadcast tender (Prasar Bharati).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const evX = X.evAll.map(x => x[0]), evV = X.evAll.map(x => x[1]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹920 cr → ₹8,923 cr → ₹1,103 cr in three years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'stacked', title: 'Who bought: India private (TCS for BSNL) was 94% in FY25', unit: '% of revenue from sales and services', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'India government', values: [36, 3, 22], fmt: 'pct0' }, { name: 'India private (incl. TCS)', values: [54, 94, 62], fmt: 'pct0' }, { name: 'International', values: [10, 3, 16], fmt: 'pct0' }], source: 'AR FY26, MD&A 6.5' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹202 cr (Q1FY26) to ₹402 cr (Q1FY27)', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Still losing ~₹200 cr a quarter', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book outside BSNL: ₹1,019 cr → ₹1,529 cr; the add-on LoI (₹1,537 cr) is not yet in it', unit: '₹ crore', x: SQ.filter(q => q.orderBook).map(q => q.q), series: [{ name: 'Order book', values: SQ.filter(q => q.orderBook).map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls' },
      { type: 'column', title: `Net worth falls to ₹{{F.netWorth.2|num}} cr by FY29E without new equity`, unit: '₹ crore', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net worth', ref: 'fin.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/Sales: ~5x, ~3x, 1.4x, ~20x, then ~4-5x; median ${n2(EVS.med)}x`, unit: 'EV ÷ next full-year revenue (x)', x: evX, series: [{ name: 'Forward EV/Sales', values: evV, fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: EVS.med, text: `Median ${n2(EVS.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; EV from 31-March balance sheets (Tata deal pro forma); GAM estimates FY27-28E revenue' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share', x: ['EV/Sales (target)', 'Post-break window', 'EV/Sales at peer median', 'DCF (engine)', 'Share price'], series: [{ name: 'Value', values: [V.tp, tpAt(ALT.postBreak), Math.round(mv('peer').value), Math.round(mv('dcf').value), Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/Sales (target)', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.lines, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
