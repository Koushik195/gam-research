// Dixon Technologies report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, segments, incentives and joint ventures, moat, Q1FY27 and guidance, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in DIXON.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./DIXON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SQ, QL, Q1, n0, n1, n2, pc, price, mv, OWN, OWN12, sector, MULT, ALT, epsSep, rating, latest, medTp, epsAdj } = X;
const P2 = require('./DIXON.part2'), P3 = require('./DIXON.part3'), P4 = require('./DIXON.part4'), P5 = require('./DIXON.part5'), P6 = require('./DIXON.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const tp12 = Math.round(ALT.last12 * epsSep.base / 5) * 5;

const cover = {
  headline: 'India\'s phone factory: the volume is real, the margin is rented from policy',
  lead: `Dixon Technologies is India's largest contract electronics maker: ₹48,873 cr of FY26 revenue, 91% of it phones, telecom and IT hardware built for Motorola, Xiaomi, Transsion, Samsung and others, at an operating margin of 3.8%. Q1FY27 showed both sides: revenue +21% (memory prices passed through) but adjusted profit −3% as the mobile PLI scheme ended. The Vivo joint venture (51%, approved 8-Jul-2026, expected to close by about October) and a new incentive scheme should lift FY28. We forecast adjusted EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, inside the street's range. The street values the stock on **P/E on FY28E EPS** (45-55x). The house rule (its own forward P/E median since April 2021, ${n1(OWN.med)}x on EPS before one-off gains, adjusted for the ${X.pc1(sector)} five-year move of EMS and appliance peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The window includes the 2021 and 2024-25 peaks; on the last 12 months alone the same method gives ~₹${n0(tp12)}, near the street's ₹${n0(medTp)} median, so read this BUY as a call on the rule, not on certainty.`,
  arguments: [
    { h: 'Scale nobody else in Indian Android manufacturing has', p: `Dixon made ~32-33 mn smartphones in FY26 and held volumes in Q1FY27 (7.5 mn) while the market fell 10-12%. It makes two-thirds of India's feature phones, ₹2,100 cr a quarter of telecom gear and, since FY26, laptops at scale. The Vivo JV (20-22 mn phones a year at full scale), exports for two anchor customers (management: +15-20 mn phones within two years) and camera and display modules give FY28E the visibility FY27 lacks. We model Mobile & EMS revenue +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}}.` },
    { h: 'The margin is thin and partly bought with incentives', p: `Mobile & EMS earned 3.5% in FY25 and FY26 with PLI and 2.6% in Q1FY27 without it. 'Other incentives' were ₹314 cr in FY26, ~23% of adjusted pre-tax profit, and the auditor has drawn attention to ₹1,110 cr of PLI accrued but not yet paid. PLI 2.0 should restore some margin from FY28, but how much Dixon keeps rather than passes to brands is unknown. We model Mobile & EMS at {{as.segments.0.marginPct.0|pct}} / {{as.segments.0.marginPct.1|pct}} / {{as.segments.0.marginPct.2|pct}}.` },
    { h: 'Owners get about 60% of pre-tax profit', p: `Growth comes through partnerships: Ismartu (50.1%), Q-Tech (51%), telecom (51%), Inventec (60%), Longcheer (74%) and now Vivo (51%). Minorities took ₹205 cr of FY26 profit; after tax and minorities owners kept 61% of adjusted pre-tax profit, and we assume ~59% from FY28E. Reported FY26 EPS of ₹236.6 also includes ₹594 cr of one-off gains; adjusted EPS was ₹${n1(epsAdj[2026])}.` },
    { h: 'Valuation: the rule says BUY; the recent past says less', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x our FY28E EPS and ${n1(X.sepNow)}x Sep-28E, far below its ${n1(OWN.med)}x five-year forward median (on adjusted EPS) but close to the ${n1(OWN12.med)}x of the last 12 months, after PLI 1.0 ended and memory prices squeezed phone demand. Our ${MULT.base}x gives {{dcf.tp|inr}}, above every broker (₹14,000-17,800; median ₹${n0(medTp)}). EV/EBITDA gives ₹${n0(mv('ev').value)}; the DCF only ₹${n0(mv('dcf').value)}. We flag the regime-break risk and show the post-break window as a sensitivity.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Closing of the Vivo JV (management: within about two months of 31-Jul-2026) and its first quarter in the numbers (Q3FY27).',
    'Q2FY27 results (due by mid-November 2026): the 9-9.2 mn phone order book and whether the Mobile & EMS margin holds above 2.6%.',
    'Final guidelines of the mobile PLI 2.0 / manufacturing scheme: rates, base year and how much accrues to the manufacturer.',
    'Display-module plant (HKC): trial runs from Q3FY27, mass production end-Q3/Q4FY27; Q-Tech camera capacity to 180-190 mn units.',
    'Disbursement of the ₹1,110 cr PLI over-performance claim (auditor\'s emphasis of matter).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Phones, telecom and IT are 91% of revenue', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Mobile & Other EMS', values: SQ.map(q => q.mobRev), fmt: 'num' }, { name: 'Consumer Electronics & Appliances', values: SQ.map(q => q.ceaRev), fmt: 'num' }, { name: 'Home Appliances', values: SQ.map(q => q.haRev), fmt: 'num' }, { name: 'Lighting', values: SQ.map(q => q.ligRev), fmt: 'num', color: '#8a8f98' }], minLabel: 3000, source: 'Company presentations; lighting moved to the Signify JV on 1-Aug-2025' },
      { type: 'line', title: 'Mobile & EMS margin fell to 2.6% when PLI 1.0 ended', unit: 'Segment operating profit, % of revenue', x: QL, series: [{ name: 'Mobile & Other EMS', values: SQ.map(q => q.mobMargin), fmt: 'pct' }, { name: 'Group EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'last', min: 2, max: 5, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: we forecast a dip in FY27 and a partial recovery', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 2, max: 6, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Adjusted EPS: ₹61 (FY24), ₹139 (FY26), ₹{{F.eps.2|num}} (FY29E)', unit: 'EPS to owners, before one-off gains (₹)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [A.eps[b - 4], A.eps[b - 3], A.eps[b - 2], epsAdj[2025], epsAdj[2026], ...F.eps].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company adjusted profit for FY25-26; GAM estimates' },
      { type: 'hbar', title: 'Owners keep ~60% of pre-tax profit', unit: '% of FY26 adjusted profit before tax (₹1,378 cr)', x: ['Tax', 'Minorities', 'Owners'], series: [{ name: 'Share', values: [23.8, 14.9, 61.3], fmt: 'pct' }], labels: 'all', highlight: 'Owners', source: 'Q4FY26 presentation (adjusted P&L)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since Apr-2021, ${n1(X.fwdNow)}x now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: X.fwdAdj.filter(x => x[0] >= X.FROM).map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.filter(x => x[0] >= X.FROM).map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth point, as the house forwardMedian); adjusted EPS FY25-26; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and summaries, 1-Aug to 8-Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.incentives, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
