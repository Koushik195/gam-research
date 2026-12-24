// IRCON report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, order book,
// nomination-to-bid margin, concessions and SPV debt, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, notes). Shared inputs in IRCON.ctx.js / ctx1.js / ctx2.js.
const X = require('./IRCON.ctx');
const { C, F, V, A, n0, n1, SA, b, price, OWN, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, sepNow, fwd, mv, Q1, FY26, pc1, trailPe, BL, YRS, peerPeMin, peerPeMax, GRIDS, P } = X;
const P2 = require('./IRCON.part2'), P3 = require('./IRCON.part3'), P4 = require('./IRCON.part4'), P5 = require('./IRCON.part5'), P6 = require('./IRCON.part6');
const peMult = MULT.base, OBH = SA.filter(a => a.orderBookEnd), B = FY26.balance, SAL = FY26.standalone;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const evV = Math.round(mv('ev').value), dcfV = Math.round(mv('dcf').value);
const YB = ['FY25', 'FY26', ...YRS];

const cover = {
  headline: 'A railway builder that lost its assigned work, borrowed for concessions, and is priced as if neither happened',
  lead: `Ircon International builds railway lines, tunnels, electrification and highways; the Ministry of Railways owns 65.17% and gave 45% of FY26 revenue. Until 2021 much of its work was assigned by the Ministry; it now wins work in open tenders, against private contractors and Rail Vikas Nigam, at a 4-5% margin. Revenue fell from ₹${n0(A.sales[b - 2])} cr (FY24) to ₹${n0(A.sales[b])} cr, the parent's margin from 6.4% to 4.2%, and the order book from ₹43,758 cr (FY22) to ₹${n0(Q1.orderBook)} cr. Meanwhile the subsidiaries borrowed ₹${n0(B.borrowings)} cr for hybrid-annuity roads and a solar plant, and the profitable toll joint venture ended in May 2026. We forecast consolidated EPS of ₹${F.eps[0].toFixed(2)} / ₹${F.eps[1].toFixed(2)} / ₹${F.eps[2].toFixed(2)} for FY27-29E, against ₹${A.eps[b].toFixed(2)} in FY26 and ₹${A.eps[b - 2].toFixed(2)} in FY24. The stock is 65% below its July 2024 peak and still at ${n1(trailPe)}x trailing and ${n1(sepNow)}x our Sep-28E earnings. Coverage is thin; the one broker with a dated method uses **P/E** (PL Capital, Hold, ₹136). Our house rule applies **${peMult}x** (Ircon's ${n1(OWN.med)}x median one-year-forward P/E since Apr-2021, with FY27 left out as a trough year, adjusted ${pc1(sector5)} for how railway PSUs trade against their own history) to **Sep-28E EPS of ₹${n1(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Read the target as a range: ₹${n0(V.tp)}-${n0(altTp.post)}.** Ircon's valuation history has a break (about 5x earnings before mid-2023, 20-50x since) and the rule's median sits at the edge of the old regime. The post-2023 window alone gives ₹${n0(altTp.post)} (${X.ratingAt(altTp.post)}); keeping the trough year gives ₹${n0(altTp.noTrough)}; EV/EBITDA ₹${n0(evV)}. The value we would underwrite is about ₹${n0(altTp.noTrough)}-${n0(evV)}: still a SELL. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The assigned work is gone', p: `The Ministry of Railways stopped nominating work in October 2021. Nominated work left in the book is ₹${n0(Q1.bookByMode.nomination)} cr and grows only through scope changes; bid work is ${Q1.bookByMode.bidPct}%. Ircon won ${C.fy26.orderBook.winRate.FY26}% by value of what it bid in FY26 (6% in FY25), and management says bids "are going much below the estimate".` },
    { h: 'A 4% contractor with a leveraged concession arm', p: `The parent earned a ${SAL.coreEbitda && n1(SAL.coreEbitda / SAL.revenue * 100)}% core margin in FY26 and has no debt; the subsidiaries carry ₹${n0(B.borrowings)} cr of loans, lost ₹${n0(-FY26.subsidiaries.sumPat)} cr in FY26 and are guaranteed by the parent (₹${n0(B.corporateGuarantee)} cr). Finance costs (₹{{F.interest.0|num}} cr in FY27E) now exceed other income.` },
    { h: 'Profit falls before it grows', p: `FY27E EPS ₹{{F.eps.0|n2}} ({{F.epsGrowth.0|chg}}): Ircon-Soma's ₹111 cr of joint-venture profit has ended, FY26 carried ₹116 cr of exchange gains, and interest is up. Q1FY27 EPS was ₹${Q1.eps.toFixed(2)} (₹${Q1.epsPrev.toFixed(2)}). FY29E EPS of ₹{{F.eps.2|n2}} is about half of FY24's and below FY22's ₹6.30.` },
    { h: 'Valuation: a peer multiple for falling earnings', p: `At ₹${n0(price)} Ircon trades at ${n1(price / F.eps[1])}x our FY28E EPS for a {{F.roe.1|pct}} return on equity. Other railway PSUs trade at ${n1(peerPeMin)}-${n1(peerPeMax)}x trailing, with higher returns. The rule gives ${peMult}x; EV/EBITDA ₹${n0(evV)}, DCF ₹${n0(dcfV)}. Only the post-2023 window supports today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'RED' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the joint ventures\' share without Ircon-Soma, finance costs and the parent\'s core margin against 5.3% in Q1.',
    'Order inflow: the book fell from ₹24,984 cr to ₹23,366 cr in Q1FY27; PL Capital assumes ₹16,000 cr of inflow in FY28E.',
    'A regular chairman: Rail Vikas Nigam\'s CMD holds additional charge from 1-Jul-2026; press reports of an Ircon-RVNL merger were not confirmed by the company (25-May-2026).',
    'Full commissioning of the 500 MW solar plant and its first full year of revenue.',
    'Any further sale of shares by the government (65.17% held), and the Union Budget in February 2027 for railway and road spending.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹12,514 cr (FY24) to ₹9,071 cr (FY26); we assume a slow recovery', unit: 'Consolidated revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'column', title: 'Order book: ₹43,758 cr (FY22) to ₹23,366 cr (Jun-26)', unit: "Order book at year end (₹ '000 crore)", x: [...OBH.map(a => a.fy), 'Jun-26'], series: [{ name: 'Order book', values: [...OBH.map(a => Math.round(a.orderBookEnd / 100) / 10), Math.round(Q1.orderBook / 100) / 10], fmt: 'n1' }], labels: 'all', source: 'Ircon (FY25, FY26, Jun-26); PL Capital (FY20-24)' },
    ] },
    { pair: [
      { type: 'line', title: 'The parent\'s contracting margin halved: 9.2% (FY20) to 4.2% (FY26)', unit: 'Standalone core EBITDA margin (%)', x: SA.map(a => a.fy), series: [{ name: 'Standalone margin', values: SA.map(a => a.saOpm), fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: 'Ircon presentations and AR FY26 (FY25-26); PL Capital (FY20-24)' },
      { type: 'stacked', title: 'Revenue by type: contracting is 93%; concessions grow', unit: '₹ crore; FY27-29E = GAM', x: YB, series: X.LINES.map((k, i) => ({ name: BL._labels[k], values: YB.map(y => BL[y][k]), fmt: 'num', ...(i === 4 ? { color: '#8a8f98' } : {}) })), labels: 'none', source: 'Ircon AR FY26 (note 26); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Borrowings: ₹331 cr (FY21) to ₹5,726 cr (FY26), all in the subsidiaries', unit: '₹ crore at year end', x: SA.map(a => a.fy), series: [{ name: 'Borrowings', values: SA.map(a => a.borrowings), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'EPS: ₹9.88 in FY24, ₹3.92 in FY27E', unit: 'Consolidated EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: about 5x to mid-2023, 20-50x since; ${n1(OWN.med)}x median`, unit: 'Price ÷ next full-year EPS (x); forward year FY27 left out (trough)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(X.fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); realised EPS, GAM estimates for FY28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => `${s.broker} (${X.sd(s.date).replace(/^\d+-/, '')})`), 'GAM (base)', 'GAM (post-2023 window)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), V.tp, altTp.post], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes (Nov-2025 and Aug-2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.segments, P3.concessions, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
