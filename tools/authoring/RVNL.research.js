// RVNL report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, order book,
// nomination-to-bid margin, Ministry of Railways, joint ventures, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, notes). Shared inputs in RVNL.ctx.js / ctx1.js / ctx2.js.
const X = require('./RVNL.ctx');
const { C, F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWNW, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, medTpFresh, fwdNow, sepNow, fwd, mv, Q1, FY26, pc1, trailPe, ratingAt, BL, YRS, peerPeMed, peerPeMin, peerPeMax, GRIDS, DCFALT } = X;
const P2 = require('./RVNL.part2'), P3 = require('./RVNL.part3'), P4 = require('./RVNL.part4'), P5 = require('./RVNL.part5'), P6 = require('./RVNL.part6');
const peMult = MULT.base, OBH = SA.filter(a => a.orderBookEnd), B = FY26.balance;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const dcfV = Math.round(mv('dcf').value);
const net = i => A.otherIncome[i] - A.interest[i];

const cover = {
  headline: 'The railways\' own contractor now has to bid for its work; the price still belongs to the old business',
  lead: `Rail Vikas Nigam builds railway lines for the Ministry of Railways, which owns 72.84% of it. For twenty years the Ministry assigned it projects on a management fee. That work is running down, and RVNL now bids in open tenders for railway packages, metros, roads and rural broadband: bid work was 14% of revenue in FY25 and 31% in FY26. Revenue has stayed near ₹20,000 cr, but the EBITDA margin fell from ${n1(A.ebitdaMargin[b - 2])}% (FY24) to ${n1(A.ebitdaMargin[b])}% and EPS from ₹${A.eps[b - 2].toFixed(2)} to ₹${A.eps[b].toFixed(2)}. The stock is 68% below its July 2024 peak and still at ${n1(trailPe)}x trailing earnings; other railway PSUs trade at ${n1(peerPeMin)}-${n1(peerPeMax)}x. Coverage is thin; the brokers who disclose a method use **P/E**, and the two with a 2026 view say Sell (targets ₹165 and ₹204). We forecast EPS of ₹${F.eps[0].toFixed(2)} / ₹${F.eps[1].toFixed(2)} / ₹${F.eps[2].toFixed(2)} for FY27-29E. Our house rule applies **${peMult}x** (RVNL's ${n1(OWN.med)}x median one-year-forward P/E since Apr-2021, adjusted ${pc1(sector5)} for how railway PSUs trade against their own history) to **Sep-28E EPS of ₹${n1(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag plainly that RVNL's valuation history has a break: about 5x earnings before 2023, 40-140x since. The rule's median falls between the two; sampling alone moves the target between ₹${n0(altTp.weekly)} and ₹${n0(altTp.gridHi)}, and the post-2023 window alone would give ₹${n0(altTp.post)}. We underwrite the rule's answer because it matches what comparable railway PSUs trade on. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The protected work is running down', p: `About ₹43,000 cr of the ₹${n0(Q1.orderBook)} cr order book is railway work assigned on a fee; the Ministry now tenders more. Management itself expects a 50:50 split between fee work and bid work in two to three years. One customer gave ${n1(C.profile.singleCustomerPct.FY26)}% of FY26 revenue.` },
    { h: 'Bids bring revenue, not margin', p: `Bid revenue rose from ₹${n0(BL.FY25.bid)} cr to ₹${n0(BL.FY26.bid)} cr in FY26 while the company margin fell to ${n1(A.ebitdaMargin[b])}%. Each 1pp of margin is about 18% of our FY28E EPS. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; management aims for 5-7% in three years.` },
    { h: 'A third of profit is float income', p: `Other income less finance costs was ₹${n0(net(b))} cr in FY26, ${Math.round(net(b) / A.pbt[b] * 100)}% of profit before tax: interest on cash that is largely clients' advances, and joint-venture profit. Cash fell from ₹${n0(A.cash[b - 1])} cr to ₹${n0(A.cash[b])} cr when the Ministry paid late; we forecast ₹${n0(X.netOther[0])} cr for FY27E.` },
    { h: 'Valuation: twice the peer group', p: `At ₹${n0(price)} RVNL trades at ${n1(fwdNow)}x our FY28E EPS for a ${n1(A.roe[b])}% return on equity. The rule gives ${peMult}x; the EV/EBITDA cross-check ₹${n0(mv('ev').value)} and the DCF ₹${n0(dcfV)}. Only RVNL's own 2024-25 multiples support the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): EBITDA margin against 4.3% in Q1, other income, and the first half-year balance sheet since the Ministry\'s late payment.',
    'New orders against the ₹20,000-25,000 cr aim for FY27 (₹5,417 cr in Q1), and how much of them is nominated or fee-based.',
    'BharatNet: payment terms with BSNL and progress beyond the 15% reported in May 2026.',
    'Vande Bharat sleeper prototype, targeted for December 2026 after a ten-month design delay.',
    'Any further sale of shares by the government (72.84% held), and the Union Budget in February 2027 for railway capital spending.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat near ₹20,000 cr since FY22; we assume 9-10% growth', unit: 'Consolidated revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'stacked', title: 'More of it is won in bids: 14% (FY25), 31% (FY26), 47% (FY29E)', unit: '₹ crore; FY27-29E = GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Nomination and PMC', values: ['FY25', 'FY26', ...YRS].map(y => BL[y].nomination), fmt: 'num' }, { name: 'Bid work', values: ['FY25', 'FY26', ...YRS].map(y => BL[y].bid), fmt: 'num' }, { name: 'Subsidiaries', values: ['FY25', 'FY26', ...YRS].map(y => BL[y].subs), fmt: 'num' }], labels: 'none', source: 'RVNL calls (bid revenue FY25, FY26); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: about 6% in FY21-24, 3.8% in FY26; we model 4.5-4.8%', unit: 'Consolidated EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'Order book: ₹99,262 cr at Mar-26, ₹93,492 cr at Jun-26', unit: "Order book at year end (₹ '000 crore)", x: [...OBH.map(a => a.fy), 'Jun-26'], series: [{ name: 'Order book', values: [...OBH.map(a => Math.round(a.orderBookEnd / 100) / 10), Math.round(Q1.orderBook / 100) / 10], fmt: 'n1' }], labels: 'all', source: 'RVNL (FY25, FY26, Jun-26); PL Capital notes for FY20-24 (approximate)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹7.44 in FY24, ₹4.20 in FY26; FY29E still below FY23', unit: 'Consolidated EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'column', title: 'Cash fell to ₹968 cr as receivables rose to ₹5,371 cr', unit: '₹ crore at year end', x: SA.map(a => a.fy), series: [{ name: 'Cash and bank', values: SA.map(a => a.cash), fmt: 'num' }, { name: 'Trade receivables', values: SA.map(a => a.receivables), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: two regimes; ${n1(OWN.med)}x median since 2021, ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); realised EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => `${s.broker} (${X.sd(s.date).replace(/^\d+-/, '')})`), 'GAM (base)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Aug-2025 to Aug-2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.segments, P3.customer, P3.jvs, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
