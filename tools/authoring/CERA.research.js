// Cera Sanitaryware report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in CERA.ctx.js /
// CERA.ctx2.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CERA.ctx2');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, LINES, n0, n1, n2, pc1, price, mv, FM, sector, MULT, ALT, epsSep, rating, latest, medTp, Q1, FY26, tpAt, sepNow, fwdNow, house } = X;
const P2 = require('./CERA.part2'), P3 = require('./CERA.part3'), P4 = require('./CERA.part4'), P5 = require('./CERA.part5b'), P6 = require('./CERA.part6');
const { exHigh } = require('./CERA.part5');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'Sales are back; the margin has to follow',
  lead: `Cera sells sanitaryware (48% of revenue), faucets (41%), tiles and wellness products under one brand, makes about half of them at Kadi in Gujarat and buys in the rest. It had ₹${n0(FY26.revenue)} cr of revenue in FY26, no debt and ₹${n0(Q1.cash)} cr of cash at Jun-2026. After three slow years, revenue rose ${n1(Q1.revenueYoY)}% in Q1FY27 on volume, with 12-16% price rises still to come through. But the EBITDA margin, 16.3% in FY23, fell to 13.1% in FY26 and ${n1(Q1.ebitdaMargin)}% in Q1FY27 as brass, gas, wages and discounts rose. The stock (₹${n0(price)} on 30-Sep-2026) is down 17% in a year and trades at ${n1(house.at(-1)[1])}x one-year-forward EPS (${n1(fwdNow)}x FY28E), against a forward median of ${n1(FM.median)}x since 2021. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, in line with the street for FY28. The street values Cera on **P/E** (30x FY28E). The house rule (own forward median, moved by the building-materials peers' ${pc1(sector)} de-rating) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} The rating depends on the margin returning to 14-14.5% and on the window: the last-12-month and since-April-2025 windows give ${ALT.post25}-${ALT.post12}x (₹${tpAt(ALT.post25)}-${tpAt(ALT.post12)}), which is HOLD.`,
  arguments: [
    { h: 'Demand has turned', p: `Growth went from flat (Q2FY26) to +11% (Q4FY26) to +${n1(Q1.revenueYoY)}% (Q1FY27): sanitaryware +${Q1.growth.sanitaryware}%, faucetware +${Q1.growth.faucetware}%, mostly volume. Retail is recovering, and gas and labour trouble in Morbi has cut unorganised supply. Management guides 18-20% for FY27; we take 18% like for like, which shows as {{F.salesGrowth.0|chg}} in the table because turnover discounts are netted from revenue from FY27.` },
    { h: 'The margin has not', p: `EBITDA fell 7% in Q1 on a 10.1% margin. Management blames one-offs and timing worth 4.35 points and guides 13.5-14% for the year, down from 14-15% in May. Brass is still rising (₹900/kg from ₹665 in December). We take 13.0% for FY27E and 14.3-14.5% after: below guidance, below history.` },
    { h: 'Cash-rich, and under-using it', p: `₹${n0(Q1.cash)} cr of cash is ~14% of market value; treasury gains are a sixth of profit. Capex is ₹15-45 cr a year. Apart from a ₹130 cr buyback in 2024 and a rising dividend (₹75 for FY26), the cash sits in debt funds; a ₹150 cr plant awaits a decision.` },
    { h: `Valuation: ${rating} on the rule, HOLD on later windows`, p: `${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. The street median target is ₹${n0(medTp)} (four Buys). The stock's own de-rating matches its peers', so the rule is not flattering it; but the since-2021 median includes two years of multiples paid for growth that did not come.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance (family-run)', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): gross margin and whether the EBITDA margin moves back towards 13-14%.',
    'Brass prices: another price rise is needed if brass goes to ₹950-1,000/kg.',
    'Project orders moving to new prices from Q3FY27.',
    'Decision on the ~₹150 cr greenfield sanitaryware plant by March 2027; faucetware capacity up 25% from Q4FY27.',
    'Any move on the ₹943 cr of cash (buyback, payout).',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 5])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore; new presentation from FY27E)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: 16.3% in FY23, 13.1% in FY26; we assume 14.5% by FY29E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 18, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Growth by product: sanitaryware +14%, faucetware +25% in Q1FY27', unit: 'Revenue growth, year on year (%)', x: SQ.map(q => q.q), series: [{ name: 'Sanitaryware', values: SQ.map(q => q.swYoY), fmt: 'pct0' }, { name: 'Faucetware', values: SQ.map(q => q.fwYoY), fmt: 'pct0' }], labels: 'all', source: 'Company earnings calls' },
      { type: 'column', title: 'Quarterly EBITDA margin: 15.2% in Q4FY26, 10.1% in Q1FY27', unit: 'EBITDA margin before other income (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'all', source: 'Company earnings calls' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹191 in FY25, ₹158 in FY26, ₹${n0(F.eps[2])} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Investments (debt funds): ₹513 cr at Mar-2021, ₹815 cr at Mar-2026', unit: 'Investments (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(FM.median)}x median since 2021, ${n1(house.at(-1)[1])}x in Sep-2026`, unit: 'Price ÷ next full-year EPS (x)', x: house.map(x => x[0]), series: [{ name: 'Forward P/E', values: house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and reported EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker.replace(/ \(.*\)/, '')} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 8-10 August 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.products, P3.margin, P3.newBrands, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
