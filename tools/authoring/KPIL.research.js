// KPIL report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, orders,
// businesses, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, notes).
// Shared inputs in KPIL.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./KPIL.ctx');
const { C, F, V, A, n0, n1, pc1, SA, SQ, QL, b, price, OWN, MULT, altTp, epsSep, sector5, subsets, rating, latest, medTp, fwdNow, fwd, mv, Q1, FY26, nBuy, stMult, tpAt, DCFALT, trailPe, sepNow } = X;
const P2 = require('./KPIL.part2'), P3 = require('./KPIL.part3'), P4 = require('./KPIL.part4'), P5 = require('./KPIL.part5'), P6 = require('./KPIL.part6');
const peMult = MULT.base, OB = C.orderBook.history;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const dcfV = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: `A well-run contractor with a clean balance sheet, at a price that already says so`,
  lead: `Kalpataru Projects International builds power transmission lines, buildings and factories, pipelines, water, railway and metro projects in India and more than 30 other countries. FY26 was its best year: revenue ₹${n0(A.sales[b])} cr (+22%), EBITDA margin ${n1(A.ebitdaMargin[b])}%, EPS ₹${A.eps[b].toFixed(2)} (+78%), net debt halved to ₹${n0(FY26.netDebt)} cr. Q1FY27 added a ${n1(Q1.ebitdaMargin)}% margin and +${Math.round((Q1.pat / Q1.patPrev - 1) * 100)}% profit on +4% revenue. The stock is at ₹${n0(price)}, within 5% of its record weekly close. Brokers rate it five Buys and one Accumulate and value it on **P/E (16-20x FY28E)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, close to the street for FY28E. Our house rule applies **${peMult}x** (Kalpataru's ${n1(OWN.med)}x median one-year-forward P/E since April 2021, times the capital-goods sector's ${pc1(sector5)} move against its own five-year history) to Sep-28E EPS of ₹${n1(epsSep.base)}: target **{{dcf.tp|inr}}**, {{dcf.upside|chg}}, **${rating}**.`,
  arguments: [
    { h: 'The business is in good order', p: `Order book ₹${n0(Q1.orderBook)} cr (${n1(Q1.orderBook / A.sales[b])} years of revenue) plus ₹${n0(Q1.l1)} cr of L1; 73% of it T&D and buildings. Net debt ₹${n0(Q1.netDebt)} cr, working capital ${Q1.nwcDays} days, rating AA+. The Brazil subsidiary that cost ₹515 cr is closed off and fully provided.` },
    { h: 'Growth is slowing from 22%', p: `The order book has been flat for 15 months and FY26 order intake (₹${n0(FY26.orderIntake)} cr) was below revenue. Management guides to "at least 15%" growth, now "annualised"; Q1 was +4% reported. We model {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, with margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Governance needs watching', p: `Promoters own 33.58% and have pledged 24.55% of that (AR FY26). About ₹460 cr of deposits, receivables and advances sit with promoter-group property companies. Management is professional and the audit opinion is clean; we flag governance amber.` },
    { h: 'Valuation: fair on its own history, dear on cash flows', p: `At ₹${n0(price)} Kalpataru trades at ${n1(fwdNow)}x our FY28E EPS and ${n1(sepNow)}x Sep-28E, against a ${n1(OWN.med)}x forward median since 2021. The street pays ${stMult}x (₹${n0(tpAt(stMult))} on our EPS). The DCF gives ₹${n0(dcfV)}. On the construction peer set instead of capital goods the rule gives ₹${n0(altTp.cons)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): revenue growth against the 15% guidance, margin, and whether the ₹30,000 cr order-intake guidance is raised as management suggested.',
    'Middle East oil & gas awards (bids of US$100-500 million each), which management expected late in Q2 or in Q3 of FY27.',
    'Jal Jeevan Mission collections against about ₹1,500 cr outstanding; net debt and working-capital days at September 2026.',
    'Linjemontage: any decision on raising money in the Swedish subsidiary (advisers appointed; no update in August 2026).',
    'Promoter pledge (24.55% of the promoter holding at March 2026) in the quarterly shareholding pattern.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: doubled since FY21; we assume 10-11% a year to FY29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Order book: doubled to Mar-2025, flat since', unit: "Order book (₹ '000 crore)", x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'KPIL investor presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 11-12% before FY22, 8% since; we model 8.7-9.0%', unit: 'EBITDA margin (%, company basis)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: 'Screener.in with bank charges in costs (annual reports); GAM estimates FY27-29E' },
      { type: 'column', title: `Q1FY27 margin ${n1(Q1.ebitdaMargin)}%: the best of nine quarters`, unit: 'EBITDA margin by quarter (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated quarters); KPIL presentations' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹45 in FY21, ₹27 in FY23, ₹${A.eps[b].toFixed(2)} in FY26`, unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `Net debt: ₹${n0(SA[2].netDebt)} cr (Mar-24) to ₹${n0(Q1.netDebt)} cr (Jun-26)`, unit: '₹ crore (company definition)', x: [...SA.map(a => 'Mar-' + a.fy.slice(2)), 'Jun-26'], series: [{ name: 'Net debt', values: [...SA.map(a => a.netDebt), Q1.netDebt], fmt: 'num' }], labels: 'all', source: 'KPIL investor presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since 2021; ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); realised EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and report summaries (May-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
