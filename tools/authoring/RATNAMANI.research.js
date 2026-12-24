// Ratnamani report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// businesses, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in RATNAMANI.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json. As of 30-Sep-2026.
const X = require('./RATNAMANI.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SA, SQ, QL, n0, n1, n2, pc1, price, mv, OWN, OWNB, sector, MULT, ALT, epsSep, rating, latest, medTp, tpAt, subsets, evValueAdj, dcfAdj, sepNow, nci, dr5 } = X;
const P2 = require('./RATNAMANI.part2'), P3 = require('./RATNAMANI.part3'), P4 = require('./RATNAMANI.part4'), P5 = require('./RATNAMANI.part5'), P6 = require('./RATNAMANI.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A quality pipe franchise at an earnings low; the house rule says BUY only because the pipe sector re-rated',
  lead: `Ratnamani makes high-end stainless tubes and pipes and large carbon-steel line pipe, and owns 75% of a bearing-ring forger and 51% of a fast-growing nuclear and process spool maker. Earnings have fallen for three years (EPS ₹88.9 in FY24, ₹68.9 in FY26, ₹11.7 in Q1FY27, when the parent's revenue fell 30%); the spool JV now earns almost as much as the parent and won ~₹2,700 cr of export orders on 24-Aug. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E. The house rule (own forward P/E median since April 2021, ${n1(OWN.med)}x, moved by the ${pc1(sector)} five-year move of the steel-pipe peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} vs ₹${n0(price)}). Rating: **${rating}**. ${ruleText} Flags: the sector move is driven by two line-pipe re-raters; with no move (~₹${n0(tpAt(ALT.noMove))}) or without them (~₹${n0(tpAt(ALT.exLine))}) the answer is HOLD, and the street median is ₹${n0(medTp)}. The stock's own multiple also broke upward in 2023 (regime-break flag).`,
  arguments: [
    { h: 'A real niche franchise', p: 'India\'s largest maker of extruded and alloy stainless tubes and pipes for refineries, LNG, power, nuclear and aerospace, sold on approvals that take years to win; a parent with no debt and ~₹590 cr of net treasury; the only NPCIL-approved spool maker in India (management). Margins held at 16-18% through the downturn.' },
    { h: 'But the parent is shrinking for now', p: 'Standalone revenue fell from ₹4,876 cr (FY25) to ₹3,689 cr (FY26) and 30% in Q1FY27, with the order book stuck near ₹2,000 cr for a year and stainless prices under pressure from new capacity. Management\'s ₹4,800-5,000 cr FY27 budget looks out of reach; we forecast ~₹3,700 cr.' },
    { h: 'Growth is in half-owned subsidiaries', p: `RFSS revenue went from ₹56 cr (FY25) to ₹390 cr (FY26) and ₹120 cr in Q1FY27 at a 54% EBITDA margin, and the ~₹2,700 cr order fills its new plant for 2-3 years. But 49% of its profit belongs to the German partner: we forecast minorities of ₹${n0(nci[0])} / ₹${n0(nci[1])} / ₹${n0(nci[2])} cr, ~15% of group profit.` },
    { h: `Valuation: ${rating} on the rule, HOLD without the sector move`, p: `At ₹${n0(price)} the stock trades at ${n1(sepNow)}x Sep-28E EPS and ~44x trailing. ${MULT.base}x gives {{dcf.tp|inr}}; EV/EBITDA after minorities ₹${n0(evValueAdj)}; the DCF only ~₹${n0(dcfAdj)} (working capital absorbs the cash). Ratnamani's forward P/E was ~20x in FY22-23 and ${n1(OWNB.med)}x since; the peers' +16% move comes from Man Industries (${pc1(dr5.MANINDS)}) and Welspun Corp (${pc1(dr5.WELCORP)}), whose line-pipe cycles have little to do with Ratnamani.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results and the half-year call (due by mid-November 2026): parent order book, whether the FY27 budget is withdrawn, RFSS execution of the new order.',
    'Start of the RFSS Kutch spool plant (1,400 t to 4,000 t) and the RTL hot-forming line, both guided for Dec-2026.',
    'Gulf oil and gas and Indian water orders for the new Kutch HSAW and Odisha capacity.',
    'Stainless pricing as new seamless capacity comes in; the Saudi JV plant (now Mar-2028).',
    'Any change in the dividend (cut to ₹10 for FY26) or use of the ~₹800 cr of free cash.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ₹897 cr (FY24) to ₹758 cr (FY26)', unit: 'EBITDA excl. other income (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Operating EBITDA', values: SA.map(a => a.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Standalone revenue fell 24% in FY26; the subsidiaries grew', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Standalone', values: [4876, 3689], fmt: 'num' }, { name: 'Ravi Technoforge', values: [284, 377], fmt: 'num' }, { name: 'RFSS (spools)', values: [56, 390], fmt: 'num' }], labels: 'all', source: 'Annual Report FY26 (Board\'s report)' },
    ] },
    { pair: [
      { type: 'line', title: 'Operating margin by quarter: 13-19%', unit: 'EBITDA margin excl. other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.screenerEbitda / q.sales * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Q1FY27: the spool JV (₹49 cr) out-earned the parent (₹54 cr) on a sixth of the revenue', unit: 'Q1FY27 profit after tax (₹ crore)', x: ['Standalone', 'RFSS (51%)', 'RTL (75%)'], series: [{ name: 'PAT', values: [54, 49, 4], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (7-Aug-2026)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: down three years running; our forecast recovers to FY24 levels only by FY29E', unit: 'EPS to owners (₹)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(X.epsBy[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: `Forward P/E: ~20x in FY22-23, 30-55x since; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'The share price: ₹2,198 after Q1, ₹2,726 on 30-Sep after the spool order', unit: '₹ per share (weekly close)', x: X.weekly.filter(([d]) => d >= '2025-04-01').map(x => x[0]), series: [{ name: 'Ratnamani', values: X.weekly.filter(([d]) => d >= '2025-04-01').map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', maxTicks: 6, source: 'Screener.in weekly prices to 30-Sep-2026' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest target per broker on 30-Sep)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker.split(' (')[0]} (${sd(s.date)})`), 'GAM (base)', 'GAM, no sector move'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp, tpAt(ALT.noMove)], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `MNCL (10-Aug-2026), Mirae Asset Sharekhan (23-Feb-2026, stale); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
