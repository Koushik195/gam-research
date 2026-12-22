// CIE Automotive India report, part B: cover, the story in charts, and the merger of part2-6 (business, history, two
// regions, India, Europe, moat, H1 CY26, earnings quality, ownership and the parent, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in CIEINDIA.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026 (Q2CY26 = Apr-Jun 2026 is the latest quarter).
const X = require('./CIEINDIA.ctx');
const { F, V, A, C, SA, SQ, QL, n0, n1, price, mv, OWN, MULT, epsSep, rating, medTp, ST, bld, BL, sepNow, k, sectorDr, H1 } = X;
const P2 = require('./CIEINDIA.part2'), P3 = require('./CIEINDIA.part3'), P4 = require('./CIEINDIA.part4'), P5 = require('./CIEINDIA.part5'), P6 = require('./CIEINDIA.part6');
const r1 = v => Math.round(v * 10) / 10;

const cover = {
  headline: 'Steady India, a Europe that has stopped shrinking its margins, and a price below its own history: a narrow BUY',
  lead: `CIE Automotive India makes forgings, stampings, castings, gears and composites for Indian vehicle makers (65% of sales; Mahindra & Mahindra alone ~32% of India) and runs the Spanish parent's forging plants in Spain, Italy, Lithuania and Mexico (35%). CIE Automotive S.A. owns 65.7%. Profit before one-offs was flat at ~₹820 cr in CY23-CY25 as Europe shrank; H1 CY26 net profit rose 18% to ₹485 cr. At ₹${n0(price)} the stock trades at ${n1(sepNow)}x our Sep-28E EPS of ₹${n1(epsSep.base)}, against a ${n1(OWN.med)}x one-year-forward median since 2021. We value it at ${MULT.base}x (the median less the auto-component sector's ${Math.abs(sectorDr).toFixed(1)}% de-rating): {{dcf.tp|inr}}, {{dcf.upside|chg}}. **${rating}**, only just above our +15% line; the DCF ({{dcf.blend.methods.2.value|inr}}) and EV/EBITDA ({{dcf.blend.methods.1.value|inr}}) cross-checks both sit higher.`,
  arguments: [
    { h: 'India: steady 11-12% growth, not the 15-20% of the best peers', p: `India sales grew 13% in Q2CY26 against a market up ~16.5% (CIE's own weighting): it has left low-margin two-wheeler aluminium parts, exports are flat and Hyundai (5-6% of India) is weak. New capacity (forging presses, an iron-casting line for a US customer, gears, composites, stampings) and ~₹500 cr a year of new orders support management's 12-15% aim. We model India +${BL.indiaGrowth[0]}% / +${BL.indiaGrowth[1]}% / +${BL.indiaGrowth[2]}% at a 15.6-16.0% margin (before other income).` },
    { h: 'Europe: no growth, but the restructuring is done', p: 'Europe (forgings for European car and truck makers, ~35% of sales) fell 6% in euros in CY25 and 3% in H1 CY26, and the market is expected to fall 2-3% a year. But the company EBITDA margin was 15.9% in Q2CY26 against 12.5% a year earlier after Metalcastello (Italy) and Legazpi (Spain) were restructured. We assume euro sales -4% in H2 CY26, -2% in CY27 and +1% in CY28, at a 14.2-14.8% margin.' },
    { h: 'Cash-rich, but some of the cash goes to the parent', p: 'Net cash ~₹1,290 cr at Dec-25 on our basis, free cash flow ₹500-900 cr a year and a 32% payout. The flag: ₹865 cr (Jun-26) is lent into CIE Automotive S.A.\'s group cash pool at ~4%, within a shareholder-approved limit of €50m outstanding. It is legal and disclosed, but minority shareholders carry the parent\'s credit risk and earn less on that money than the business does.' },
    { h: `Valuation: ${n1(sepNow)}x Sep-28E vs a ${n1(OWN.med)}x median`, p: `The street values CIE on P/E (Motilal Oswal ~18x Mar-28E, ICICI Direct 21x CY27E; median target of five houses ₹${n0(medTp)}). Our ${MULT.base}x Sep-28E is below all of them because auto-component stocks trade ${Math.abs(sectorDr).toFixed(1)}% below their own five-year medians and we apply that discount. Bull ${MULT.bull}x / bear ${MULT.bear}x (75th / 25th percentile, same de-rating) give {{scen.bull.tp|inr}} / {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q3CY26 results (due late October 2026): does India growth catch up with the market as the US iron-casting export line starts billing, and does the West Asia cost hit (~80bp in Q2) reverse?',
    'Europe: euro sales trend and margin at 15%+ without further restructuring; Mexico after GKN\'s re-sourcing.',
    'Capex step-up in H2 CY26 (new presses at Chakan and Bengaluru, gears, composites, greenfields) and new-order wins (~₹500 cr a year).',
    'Cash-pool balance with CIE Automotive S.A. and the CY26 dividend (₹7 a share for CY24 and CY25).',
    'NCLT approval of the CACIL (aluminium castings) merger into CIE India.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrs = ['CY21', 'CY22', 'CY23', 'CY24', 'CY25'], cyE = ['CY26E', 'CY27E', 'CY28E'], ai = y => A.labels.indexOf(y);
const repEps = [...yrs.map(y => A.eps[ai(y)]), ...F.eps].map(r1);
const clnEps = [...C.annualKpis.filter(x => yrs.includes(x.fy)).map(x => x.cleanEps), ...F.eps].map(r1);
const qm = (e, s) => SQ.map(q => r1(q[e] / q[s] * 100));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EPS before one-offs: flat at ~₹21-22 for three years, ₹25-31 on our numbers', unit: 'EPS (₹)', x: [...yrs, ...cyE], series: [{ name: 'Reported', values: repEps, fmt: 'n1' }, { name: 'Before one-offs', values: clnEps, fmt: 'n1' }], labels: 'all', source: 'Screener.in; company recurring PAT (continuing, before exceptional items); GAM estimates' },
      { type: 'line', title: 'Europe\'s margin caught up with India\'s after the restructuring', unit: 'Company EBITDA margin (%, incl. other income)', x: QL, series: [{ name: 'India', values: qm('indiaEbitda', 'indiaSales'), fmt: 'pct' }, { name: 'Europe incl. Mexico', values: qm('europeEbitda', 'europeSales'), fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Investor presentations Q4CY25, Q2CY26 (Q1CY25 = CY25 less Q2-Q4)' },
    ] },
    { pair: [
      { type: 'column', title: 'India grows, Europe does not', unit: 'Segment revenue (₹ crore)', x: ['CY22', 'CY23', 'CY24', 'CY25'], series: [{ name: 'India', values: SA.filter(a => ['CY22', 'CY23', 'CY24', 'CY25'].includes(a.fy)).map(a => Math.round(a.indiaRev)), fmt: 'num' }, { name: 'Europe (continuing)', values: SA.filter(a => ['CY22', 'CY23', 'CY24', 'CY25'].includes(a.fy)).map(a => Math.round(a.europeRev)), fmt: 'num' }], labels: 'all', source: 'Segment notes, AR CY22-CY25 (CY24-25: Mexico in Europe; CY22-23 Europe excludes the German forgings)' },
      { type: 'column', title: 'Our revenue build: India carries the growth', unit: 'Revenue (₹ crore)', x: ['CY25', ...cyE], series: [{ name: 'India', values: [BL.base.india, ...bld.map(r => r.ind)].map(Math.round), fmt: 'num' }, { name: 'Europe incl. Mexico', values: [BL.base.europe, ...bld.map(r => r.eur)].map(Math.round), fmt: 'num' }], labels: 'none', source: 'Segment notes; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Company EBITDA margin by region, CY20-CY25', unit: 'EBITDA margin (%), company basis (incl. other income)', x: SA.map(a => a.fy), series: [{ name: 'India', values: SA.map(a => a.indiaEbitdaPct), fmt: 'pct' }, { name: 'Europe', values: SA.map(a => a.europeEbitdaPct), fmt: 'pct' }], labels: 'all', min: 5, max: 20, source: 'Q4CY25 investor presentation; CY20-23 Europe continuing' },
      { type: 'column', title: 'Free cash flow every year; borrowings down to ₹426 cr', unit: '₹ crore', x: 'A.labels', from: 'CY19', series: [{ name: 'Free cash flow', ref: 'A.fcf', fmt: 'num' }, { name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E on EPS before one-offs: ${n1(sepNow)}x Sep-28E now vs a ${n1(OWN.med)}x median`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: OWN.kept.map(x => x[0]), series: [{ name: 'Forward P/E', values: OWN.kept.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x (median ${n1(OWN.med)}x × ${k.toFixed(3)})`, color: '#cf8f1f' }], source: 'Screener.in prices; company recurring PAT; GAM estimates for CY26-27E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${s.date.slice(5, 7)}-${s.date.slice(2, 4)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes standing on 30-Sep-2026 (see Street view); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.regions, P3.india, P3.europe, P3.moat, p.financials, P4.h1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
