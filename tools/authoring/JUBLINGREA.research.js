// Jubilant Ingrevia report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, segments, CDMO and capex, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in JUBLINGREA.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./JUBLINGREA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SA, SQ, QL, n0, n1, n2, pc1, price, mv, OWN, sector, MULT, epsSep, rating, latest, medTp, SOTP, DCFALT } = X;
const P2 = require('./JUBLINGREA.part2'), P3 = require('./JUBLINGREA.part3'), P4 = require('./JUBLINGREA.part4'), P5 = require('./JUBLINGREA.part5'), P6 = require('./JUBLINGREA.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A better chemicals business at a price that already counts on it',
  lead: `Jubilant Ingrevia, demerged from Jubilant Pharmova in 2021, is the world's largest seller of pyridine and picolines, a top-two maker of vitamin B3 and India's main merchant seller of acetic anhydride. Since FY24 it has been turning into a CDMO and specialty-ingredients company: Specialty Chemicals EBITDA doubled to ₹510 cr in FY26 (26% margin), a US$300 mn agro-CDMO plant started shipping in March-2026 and a multi-purpose plant is due by end-2026. Q1FY27 was the best quarter in 15 (revenue +25%, PAT +41%), but most of the gain came from acetyl and vitamin prices lifted by the Gulf conflict. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, inside management's ₹750-800 cr FY27 EBITDA guide. The house rule (own forward P/E median since April 2021, FY24 trough out, ${n1(OWN.med)}x, moved by the ${pc1(sector)} five-year move of the specialty-chemicals peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The street (median ₹${n0(medTp)}) pays 27-30x for a CDMO re-rating that we show as the bull case; the DCF supports much less.`,
  arguments: [
    { h: 'The specialty franchise is real', p: 'Specialty Chemicals revenue grew from ₹1,586 cr (FY24) to ₹1,937 cr (FY26) and its margin from 16% to 26% as CDMO, pyridine derivatives and diketene products replaced base pyridine. The agro-CDMO plant was built in 14 months; 25+ molecules are confirmed (~₹1,500 cr peak revenue, management) and a 5,000 t cosmetic-grade niacinamide plant is half full. We forecast Specialty revenue +15-16% a year and a margin of 27-28%.' },
    { h: 'Half the company is still a commodity', p: 'Nutrition (B3, choline) and Chemical Intermediates (acetyls) are 56% of revenue and price-takers: their EBITDA fell from ₹581 cr in FY22 to ₹173 cr in FY26, and Q1FY27\'s jump (Intermediates EBITDA ₹57 cr vs ₹17 cr) came from acetic acid during the Gulf conflict. Management itself expects B3 prices to ease from end-Q2. We hold Intermediates at a 6% margin and Nutrition at 14%.' },
    { h: 'Capital is going in faster than returns come out', p: `About ₹1,950 cr of capex in FY22-26 and ~₹500 cr a year ahead; ROCE (Screener) was 10-11% in FY24-26 and our ROE reaches only {{F.roe.2|pct}} in FY29E, against a ~12.5% cost of equity. Management's FY30 ambition (~₹2,000 cr of EBITDA, 17-20% ROCE) would need ~35% a year; Pinnacle 345 is already behind schedule.` },
    { h: `Valuation: ${rating} on the rule`, p: `At ₹${n0(price)} the stock trades at ${n1(X.fwd27)}x FY27E and ${n1(X.fwdNow)}x FY28E EPS. Its own median (${n1(OWN.med)}x) was set while the sector traded at boom multiples; six usable peers now sit ${Math.abs(Math.round(sector))}% below theirs, which gives ${MULT.base}x and {{dcf.tp|inr}}. The brokers (₹711-980) use 27-30.5x; their segment multiples on our EBITDA give ₹${n0(SOTP.pl)}-${n0(SOTP.ar)}. The DCF gives ₹${n0(mv('dcf').value)} (₹${n0(DCFALT.wacc115)} at an 11.5% WACC).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): agro-CDMO volumes after the Q1 pause; whether acetyl and B3 prices held through September.',
    'Commissioning of the Gajraula multi-purpose plant (management: by end-calendar 2026).',
    'Innovator volume plan for the agro-CDMO contract (management expected visibility for Q3 "by next month" on 23-Jul-2026).',
    'New CDMO contracts or conversion of the 10+ advanced-stage molecules (~₹1,100 cr peak revenue, management).',
    'Vitamin B3 and acetic-acid price direction after the Gulf disruption; Chinese pyridine pricing.',
    'Promoter pledge levels in the Sep-2026 shareholding pattern (filed in October).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue: Intermediates shrank from ₹2,789 cr to ₹1,662 cr; Specialty grew to ₹1,937 cr', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Specialty Chemicals', values: SA.map(a => a.scRev), fmt: 'num' }, { name: 'Nutrition & Health', values: SA.map(a => a.nhsRev), fmt: 'num' }, { name: 'Chemical Intermediates', values: SA.map(a => a.ciRev), fmt: 'num' }], minLabel: 300, source: 'Company presentations (Q4FY23, Q4FY24, Q4FY26)' },
      { type: 'line', title: 'Segment margins: Specialty 16% → 26%; the other two swing with prices', unit: 'Segment EBITDA margin (%)', x: SA.map(a => a.fy), series: [{ name: 'Specialty', values: SA.map(a => Math.round(a.scOp / a.scRev * 1000) / 10), fmt: 'pct' }, { name: 'Nutrition', values: SA.map(a => Math.round(a.nhsOp / a.nhsRev * 1000) / 10), fmt: 'pct' }, { name: 'Intermediates', values: SA.map(a => Math.round(a.ciOp / a.ciRev * 1000) / 10), fmt: 'pct' }], labels: 'last', source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue by quarter: ₹1,024 cr (Q1FY25) to ₹1,300 cr (Q1FY27)', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Chemical Intermediates EBITDA: ₹10-22 cr a quarter, then ₹57 cr in Q1FY27', unit: 'Segment EBITDA (₹ crore)', x: QL, series: [{ name: 'Chemical Intermediates', values: SQ.map(q => q.ciOp), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹29.9 (FY22), ₹11.5 (FY24), ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Capex ~₹1,950 cr in five years; ~₹500 cr a year ahead', unit: '₹ crore', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; management guidance; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since Apr-2021 (FY24 trough out); our multiple ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (brokers standing on 30-Sep)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes Jul-Aug 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.cdmo, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
