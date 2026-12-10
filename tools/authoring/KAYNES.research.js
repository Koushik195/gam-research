// Kaynes Technology report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, business lines, OSAT/PCB and metering, moat, Q1FY27 and guidance, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in KAYNES.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./KAYNES.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc1, price, mv, OWN, OWN12, sector, MULT, ALT, epsSep, rating, latest, medTp, tpAt, LINES } = X;
const P2 = require('./KAYNES.part2'), P3 = require('./KAYNES.part3'), P4 = require('./KAYNES.part4'), P5 = require('./KAYNES.part5'), P6 = require('./KAYNES.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A good EMS franchise behind a bad year: the price already discounts the metering mess and the guidance misses',
  lead: `Kaynes Technology builds high-reliability electronics for industrial, automotive, railway, aerospace and medical customers, and since 2024 also makes and installs smart meters. FY26 revenue was ₹3,626 cr at a 15.8% EBITDA margin, but it missed its own revenue guidance by ~20%, burned ₹600 cr of operating cash (smart-meter receivables) and faced questions over its disclosures; the stock fell by about half from its October-2025 level. Q1FY27 core EMS grew strongly while profit fell 24%. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, well below the street. The street values the stock on **P/E on FY28E EPS** (40-50x). Kaynes listed in November 2022, so the house rule uses its own forward P/E median since listing (${n1(OWN.med)}x from Dec-2022), adjusted for the ${pc1(sector)} same-window move of the EMS and appliance peers: **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The stock closed at ₹${n0(price)} on 30-Sep-2026; the median of 14 post-Q1 broker targets is ₹${n0(medTp)}.`,
  arguments: [
    { h: 'The core EMS business is fine', p: `Standalone EMS grew ~53% in Q1FY27 on management's numbers, and receivables in EMS stayed flat at ~₹600 cr; the order book is ₹8,904 cr (+20%). Industrial, railway (Kavach), aerospace and EV programmes, plus August Electronics in North America, carry a 15-16% margin that most Indian EMS peers never reach. We model core EMS +35% / +28% / +25%.` },
    { h: 'Smart metering is the problem, and it is shrinking', p: 'The Iskraemeco (now Gridcrest) business makes and installs meters for discoms and is paid as they go live: ₹971 cr of FY26 revenue came with ₹1,365 cr of receivables. Management has stopped taking install-and-operate orders, cut supplies in Q1FY27 (−12%) and may sell the service arm (clarity by Feb-2027). We model metering down 12% and 10% in FY27-28E.' },
    { h: 'OSAT and PCB: real assets, unproven earnings', p: `About ₹1,200 cr is invested in a semiconductor packaging plant at Sanand (70% capital subsidy) and a bare-PCB plant at Chennai. First commercial revenue is due from Q3FY27, but first-year targets have been cut from ~₹1,500 cr to ₹450-500 cr. We assume ₹${n0(LINES.osatPcb[0])} / ₹${n0(LINES.osatPcb[1])} / ₹${n0(LINES.osatPcb[2])} cr, with start-up losses in FY27E.` },
    { h: 'Valuation: the rule says BUY, the cash flow says be careful', p: `At ₹${n0(price)} the stock trades at ${n1(X.fwd27)}x our FY27E and ${n1(X.fwdNow)}x FY28E EPS, against a since-listing forward median of ${n1(OWN.med)}x. ${MULT.base}x gives {{dcf.tp|inr}}. The street's own 40-45x on our lower EPS gives only ₹${n0(tpAt(40))}-${n0(tpAt(45))}, and the DCF (₹${n0(mv('dcf').value)}) shows how little free cash the business makes while working capital stays at ~160 days. This is a BUY on the rule, with a RED governance flag.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): margin after component inflation, metering collections, and whether operating cash flow is still negative.',
    'First commercial revenue from OSAT Unit 2 and the Chennai PCB plant (management: from Q3FY27), and a signed contract with the global EV maker for PCBs.',
    'The metering strategy promised by February 2027: sale or partnership for the installation and service business, and collection of the ₹1,311 cr of receivables.',
    'First audit by Walker Chandiok & Co (appointed at the 17-Sep-2026 AGM): the FY27 half-year review and the FY27 annual accounts.',
    'Subsidy receipts for the OSAT plant (₹170 cr received by Jul-2026 on 70% of ₹2,615 cr of eligible capex) and any new equity raise.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Smart metering went from zero to 27% of revenue in two years', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Core EMS (India + overseas)', values: SA.map(a => a.ems), fmt: 'num', color: '#1f5fa8' }, { name: 'Smart metering', values: SA.map(a => a.metering), fmt: 'num', color: '#cf8f1f' }], labels: 'all', source: 'Company results and calls; FY25 metering = Iskraemeco H2FY25 (8-Dec-2025 call)' },
      { type: 'stacked', title: 'By quarter: EMS growing, metering cut back in Q1FY27', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Core EMS', values: SQ.map(q => q.ems), fmt: 'num', color: '#1f5fa8' }, { name: 'Smart metering', values: SQ.map(q => q.metering), fmt: 'num', color: '#cf8f1f' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls (MD); metering = reported revenue less EMS' },
    ] },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'EPS: ₹54.3 in FY26, down in FY27E, ₹{{F.eps.2|n1}} in FY29E', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Operating cash flow: −₹600 cr in FY26 as metering receivables piled up', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Receivables at Jun-2026: metering ₹1,311 cr vs all of EMS ₹613 cr', unit: '₹ crore', x: ['EMS (Mar-26)', 'Metering (Mar-26)', 'EMS (Jun-26)', 'Metering (Jun-26)'], series: [{ name: 'Receivables', values: [399, 1365, 613, 1311], fmt: 'num' }], labels: 'all', source: 'Q4FY26 call (14-May-2026); Q1FY27 call (8-Aug-2026). Mar-26 EMS figure is the standalone EMS business' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since Dec-2022; ${n1(X.fwdNow)}x at the as-of close`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every weekly close); realised EPS, then GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (post-Q1 targets)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 8-11 Aug-2026 and the Business Today round-up of 10-Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.capacity, P3.metering, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
