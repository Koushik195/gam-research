// Grindwell Norton report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in GRINDWELL.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}).
const X = require('./GRINDWELL.ctx');
const { C, F, V, A, n0, n1, n2, SA, SQ, QL, b, price, OWN, MULT, altTp, epsSep, rating, ratingFor, ST, fwdNow, sepNow, trailPe, fwd, yr, epsCagr, buyBelow } = X;
const P2 = require('./GRINDWELL.part2'), P3 = require('./GRINDWELL.part3'), P4 = require('./GRINDWELL.part4'), P5 = require('./GRINDWELL.part5'), P6 = require('./GRINDWELL.part6');
const peMult = MULT.base, rt = t => ratingFor((t / price - 1) * 100), [MN, PL] = ST, LQ = SQ.at(-1), RP = C.relatedParty;

const cover = {
  headline: 'Grindwell Norton: growth is back; now the multiple has to follow',
  lead: `Saint-Gobain's Indian abrasives, ceramics and polymers company had two slow years. The last two quarters were different: sales up 19% and 14%, EPS up 28% and 22%, led by Ceramics & Plastics. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, ~${Math.round(epsCagr)}% growth a year. Applying **${peMult}x** (the stock's ${n1(OWN.med)}x median forward P/E since Apr-2021, trimmed 2.5% for the move in capital-goods P/Es) to Sep-28E EPS of ₹${n1(epsSep.base)} gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** the earnings are in line with the street, the multiple is not. The shares have mostly traded at 36-40x since April 2025, and on that shorter history the target is ₹${n0(altTp.post25)}-${n0(altTp.post24)} (${rt(altTp.post25)}). The peer group matters too: against the peers we used for 3M India it is ₹${n0(altTp.nearMmm)} (${rt(altTp.nearMmm)}). Street targets: ₹${n0(PL.tp)} and ₹${n0(MN.tp)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The growth engine has restarted', p: `Ceramics & Plastics, ${Math.round(yr('FY26').cpPbit / yr('FY26').segPbit * 100)}% of segment profit, grew 23% in Q4FY26 and 19% in Q1FY27, and its margin rose from 17.4% to ${n1(LQ.cpMargin)}% in a year. New plants are filling up. Abrasives is back to 10-15% growth, though its margin is stuck near 13%.` },
    { h: 'A strong parent at a fair price', p: `Royalty is ${n1(RP.royaltyPaid.FY26 / C.fy26.revenue * 100)}% of revenue for full access to Saint-Gobain's research. But other charges from the group nearly doubled to ₹${n0(RP.expensesCharged.FY26)} cr in FY26 without explanation, and a sister company in India also makes ceramics.` },
    { h: 'Clean, cash-rich and debt-free', p: `No one-offs in the accounts. Cash from operations exceeded profit over five years. Cash and investments of ₹${n0(A.cashAndInvestments[b])} cr are ${Math.round(A.cashAndInvestments[b] / X.mcap * 100)}% of market value. The core business earns over 40% before tax on its capital.` },
    { h: 'The multiple carries the rating', p: `At ₹${n0(price)} the shares trade at ${n1(trailPe)}x trailing and ${n1(sepNow)}x Sep-28E earnings. Our ${rating} needs at least ${n1(price * 1.15 / epsSep.base)}x. Investors paid more than that in most of 2022-24, when profit grew 22-24% a year; we forecast ~${Math.round(epsCagr)}%.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'GREEN' }, { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): can Ceramics & Plastics hold a margin near 20%?',
    'Abrasives prices and margins as dealers run down the Chinese stock bought before April 2026.',
    'The final income-tax order for FY2022-23 and its amount.',
    'Any step to use the cash: a bigger dividend, a purchase or new plants at Halol.',
    'Saint-Gobain\'s plan to double its Indian business in five years, and how much of it goes through this company.',
  ],
};

const L6 = SA.map(a => a.fy), f5 = fwd.filter(x => x[0] >= '2021-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: +${Math.round(F.salesGrowth[0])}% in FY27E, then about +10.5%`, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'EPS stalled in FY24-25 and is moving again', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Ceramics & Plastics earns more than Abrasives', unit: 'Segment result (₹ crore)', x: L6, series: [{ name: 'Abrasives', values: SA.map(a => a.abPbit), fmt: 'num' }, { name: 'Ceramics & Plastics', values: SA.map(a => a.cpPbit), fmt: 'num' }], labels: 'all', source: 'Annual reports FY22-FY26' },
      { type: 'line', title: 'The margin gap has opened up again', unit: 'Segment result (% of revenue)', x: QL, series: [{ name: 'Abrasives', values: SQ.map(q => q.abMargin), fmt: 'pct' }, { name: 'Ceramics & Plastics', values: SQ.map(q => q.cpMargin), fmt: 'pct' }], labels: 'last', min: 8, max: 24, source: 'Results filings, as tabulated by PL' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash and investments have nearly doubled in three years', unit: '₹ crore (year end)', x: L6, series: [{ name: 'Cash and investments', values: SA.map(a => A.cashAndInvestments[X.ix(a.fy)]), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'What the parent takes: royalty steady, charges up', unit: '₹ crore', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Royalty paid', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => RP.royaltyPaid[y]), fmt: 'num' }, { name: 'Expenses charged', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => RP.expensesCharged[y]), fmt: 'num' }], labels: 'all', source: 'Annual reports, related-party note' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median, ${n1(fwdNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: f5.map(x => x[0]), series: [{ name: 'Forward P/E', values: f5.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our target against brokers and other choices', unit: `₹ per share; price ₹${n0(price)}`, x: ['GAM (base)', 'Monarch Networth (30-Sep)', 'PL (25-Jul)', '3M India\'s peers', 'History since Apr-2025'], series: [{ name: 'Target', values: [V.tp, MN.tp, PL.tp, altTp.nearMmm, altTp.post25], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'Broker notes (2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.abrasives, P3.ceramics, P3.digital, P2.parent, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
