// Fine Organic report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, moat, Q1FY27 and guidance, growth projects, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in FINEORG.ctx.js; forecast and valuation figures are live tokens ({{...}})
// that follow assumptions.json. As of 30-Sep-2026.
const X = require('./FINEORG.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SQ, QL, n0, n1, n2, pc1, price, mv, OWN, sector, MULT, epsSep, rating, latest, medTp, dr5 } = X;
const P2 = require('./FINEORG.part2'), P3 = require('./FINEORG.part3'), P4 = require('./FINEORG.part4'), P5 = require('./FINEORG.part5'), P6 = require('./FINEORG.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A fine franchise waiting for its next plant, priced as if it were already running',
  lead: `Fine Organic is India's pioneer and largest maker of oleochemical-based additives (food emulsifiers, polymer slip and anti-fog agents, feed and cosmetic ingredients), debt-free with ~₹1,500 cr of cash. Every plant is full, so revenue has gone sideways since the FY23 boom (₹3,023 cr then, ₹2,366 cr in FY26) and management says volumes stay flat until its ₹700-750 cr JNPA SEZ plant starts, in the second half of FY28 at best. Q1FY27 was strong (revenue +18%, EBITDA margin 25.3%) on higher realisations, above the 18-20% margin management calls sustainable. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E. The house rule (own forward P/E median since April 2021, ${n1(OWN.med)}x, moved by the ${pc1(sector)} five-year move of the specialty-chemicals peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The street (median ₹${n0(medTp)}, range ₹4,510-6,357) pays 28-35x FY28E for the SEZ and US growth phase; we show that as the bull case.`,
  arguments: [
    { h: 'The franchise is real', p: '950+ direct customers in 110+ countries, the largest ~3-4% of revenue; additives used at 0.1-0.5% of the customer\'s product and locked in by approvals; a 19-27% EBITDA margin through two raw-material shocks; no debt.' },
    { h: 'But growth is on hold until FY28-29', p: 'All plants run at almost full capacity. Management: "very flat till the SEZ plant is commissioned ... even if you see some top line growth, it will be because of the price increase". The SEZ (₹700-750 cr) is due in H2FY28; the US plant has land but no cost or start date; Malaysia (~₹54 cr revenue) was not completed by 30-Sep.' },
    { h: 'Q1FY27 is a price quarter', p: 'Gross margin 45.4% vs 40.4% as vegetable-oil prices rose; management still calls 18-20% EBITDA sustainable. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and FY28E EPS of ₹{{F.eps.1|n0}}, below all three brokers (₹161-182).' },
    { h: `Valuation: ${rating} on the rule`, p: `At ₹${n0(price)} the stock trades at ${n1(X.fwd27)}x FY27E and ${n1(X.fwdNow)}x FY28E EPS, about its own median, while six usable peers sit ${Math.abs(Math.round(sector))}% below theirs (Fine ${pc1(dr5.FINEORG)}). The rule gives ${MULT.base}x and {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)} and the DCF ₹${n0(mv('dcf').value)} support it. Bull {{scen.bull.tp|inr}} at the own median ${MULT.bull}x.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether realisations and the 25% margin held as oil prices moved.',
    'SEZ progress: capital work in progress and capex in the half-year balance sheet; any firm start date.',
    'US plant: cost and phasing (management expected to announce them in the quarter after May-2026).',
    'Completion and terms of the 80% Oleofine Organics (Malaysia) purchase, half of it from a promoter group company.',
    'Vegetable-oil prices (palm, soya) and biodiesel mandates in Indonesia and Malaysia.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,876 cr (FY22), ₹3,023 cr (FY23 boom), ₹2,366 cr (FY26); flat volumes until the SEZ', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'EBITDA margin: 27% (FY23) to 20% (FY26); management says 18-20% is sustainable', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹694 cr in Q1FY27, the highest since Q3FY23', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Gross margin jumped to 45.4% in Q1FY27 on realisations', unit: 'Gross margin (%)', x: QL, series: [{ name: 'Gross margin', values: SQ.map(q => q.gm), fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: 'Company decks; MOSL' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹202 (FY23), ₹134-136 (FY24-26), ₹{{F.eps.2|n0}} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n0' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Capex: under ₹150 cr a year in FY22-26, then the SEZ', unit: '₹ crore', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; management guidance; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since Apr-2021; our multiple ${MULT.base}x after the sector's de-rating`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (brokers standing on 30-Sep)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 10-11 Aug 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.moat, p.financials, P3.guidance, P3.projects, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
