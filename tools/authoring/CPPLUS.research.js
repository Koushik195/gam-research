// Aditya Infotech (CP PLUS) report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry and STQC, tailwind test, brands and revenue build, capacity and localisation, moat, Q1FY27 and guidance, earnings
// quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in
// CPPLUS.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CPPLUS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc, pc1, sd, price, mv, OWN, OWNB, OWNH1, sector, MULT, ALT, epsSep, rating, latest, medTp, tpAt, LINES, qipPerShare } = X;
const P2 = require('./CPPLUS.part2'), P3 = require('./CPPLUS.part3'), P4 = require('./CPPLUS.part4'), P5 = require('./CPPLUS.part5'), P6 = require('./CPPLUS.part6');

const cover = {
  headline: 'India\'s CCTV leader, made by a rule change; the house rule says the market now pays too much for it',
  lead: `Aditya Infotech owns CP PLUS, India's largest video-surveillance brand: ₹4,221 cr of FY26 revenue, 86% under its own brand, with a 43% market share after the STQC certification rule pushed Chinese brands out. Revenue rose 36% in FY26 and 89.5% in Q1FY27, and the operating margin went from 8% to 14-15%. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E (on 12.26 cr shares after the ₹1,500 cr QIP of 25-Sep-2026). The street values the stock on **P/E on FY28E EPS** (48-50x). Listed in August 2025, it falls under the house rule for recent listings: its own forward P/E median over the 12 months from October 2025 (${n1(OWN.med)}x), adjusted for the ${pc1(sector)} same-window move of the EMS and appliance peers, gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The window spans a re-rating: since April 2026 the same method gives ~₹${n0(tpAt(ALT.postBreak))}, near the street's ₹${n0(medTp)} median. Read this SELL as the rule's verdict on a re-rated stock, flagged as a regime break.`,
  arguments: [
    { h: 'A real brand that won a protected market', p: `CP PLUS has the widest dealer and installer network in Indian CCTV and was ready when the government required every camera to be STQC-certified (from Apr-2025; old stock banned from Apr-2026). Market share went from 20.2% (FY25) to 43.3% (FY26). We model revenue +{{F.salesGrowth.0|pct0}} / +{{F.salesGrowth.1|pct0}} / +{{F.salesGrowth.2|pct0}}, with CP PLUS ₹${n0(LINES.cpplus[0])} cr in FY27E as Dahua distribution fades.` },
    { h: 'Margins tripled; now they must survive memory inflation', p: 'Operating margin: 8.0% in FY25, 13.4% in FY26, 18.1% in Q4FY26 (cheap inventory, a one-off) and 14.5% in Q1FY27. Chips and memory are ~35% of the bill of materials and their prices are rising; CP PLUS passes increases on monthly with a lag. Management calls 14-15% the new normal. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, below MOSL\'s 16.1% for FY28E.' },
    { h: 'Profit is not cash yet; the QIP funds a much bigger build', p: `Operating cash flow was ₹13 cr in FY26 on ₹368 cr of profit, as inventory and dealer credit grew with sales. The IPO repaid debt; the ₹1,500 cr QIP (₹3,467 a share, ~₹${n0(qipPerShare)} a share of cash) funds Kadapa Phase III and a Greater Noida plant to double capacity by FY28. The Khemka family holds ~72% after the QIP; the MD earned ₹31.9 cr in FY26.` },
    { h: 'Valuation: the rule says SELL; the street pays for the re-rating', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwd27)}x our FY27E and ${n1(X.fwdNow)}x FY28E EPS. Its forward P/E was ${n1(OWNH1.med)}x (median) from Oct-2025 to Mar-2026 and ${n1(OWNB.med)}x since. The rule's ${MULT.base}x gives {{dcf.tp|inr}}; EV/EBITDA gives ₹${n0(mv('ev').value)} and the DCF ₹${n0(mv('dcf').value)} (both ~₹${n0(qipPerShare)} higher with the QIP cash). Brokers: ₹3,100-4,200 at 48-50x FY28E. We publish the rule and flag the break.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether price increases keep the margin at 14-15% as memory and SoC costs rise, and whether guidance is raised after the half-year as management hinted.',
    'Any change to the STQC / Chinese-component rules for CCTV.',
    'Housing plant (Q3FY27), cable JV with Orient Cables (by Mar-2027), lens line, and the CP PLUS Pro series (end-Q3 / Q4FY27).',
    'Deployment of the QIP money (Kadapa Phase III, Greater Noida) and any acquisition (an M&A head is being hired).',
    'Working capital at the half-year balance sheet (inventory as chips are bought ahead).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const B = X.C.business;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Market share doubled in a year (Frost & Sullivan)', unit: '% of Indian video-surveillance market', x: ['FY25', 'Q3FY26', 'FY26'], series: [{ name: 'CP PLUS / Aditya share', values: [20.2, 45.4, 43.3], fmt: 'pct' }], labels: 'all', source: 'AR FY26; Q4FY26 and Q1FY27 calls' },
      { type: 'column', title: 'Revenue by quarter: ₹636 cr (Q1FY25) to ₹1,402 cr (Q1FY27)', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'Operating margin: 5-8% before STQC, ~15% after', unit: 'EBITDA margin excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit has not turned into cash', unit: '₹ crore', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in (FY25 profit includes the ₹213 cr AIL Dixon gain)' },
      { type: 'column', title: 'EPS: ₹30.0 (FY26 pro forma) to ₹{{F.eps.2|n1}} (FY29E)', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; FY26 on post-QIP shares; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWNH1.med)}x to Mar-2026, ${n1(OWNB.med)}x since; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Median ${n1(OWN.med)}x → our ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices since listing; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 28-May and 19-Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.capacity, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
