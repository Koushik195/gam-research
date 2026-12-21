// NBCC report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, order
// book, PMC fee margin, redevelopment and real estate, client money, subsidiaries, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, notes). Shared inputs in NBCC.ctx.js / ctx1.js / ctx2.js.
const X = require('./NBCC.ctx');
const { C, F, V, A, n0, n1, n2, SA, SQ, QL, b, price, OWN, OWNR, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, sepNow, fwd, mv, Q1, FY26, pc1, trailPe, trailPeX, ratingAt, BL, YRS, peerPeMed, peerPeMin, peerPeMax, TRE0, yr, shares, subsets } = X;
const P2 = require('./NBCC.part2'), P3 = require('./NBCC.part3'), P4 = require('./NBCC.part4'), P5 = require('./NBCC.part5'), P6 = require('./NBCC.part6');
const peMult = MULT.base, B = FY26.balance, OB = FY26.orderBook, OI = FY26.otherIncomeBreakup;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const dcfV = Math.round(mv('dcf').value);
const BLY = ['FY25', 'FY26', ...YRS];
const L7 = SA.map(a => a.fy);

const cover = {
  headline: 'The government\'s project manager has the mandates; the price already pays for the ones it can build',
  lead: `NBCC manages building projects for the government, which owns 61.75% of it: offices, hospitals and housing for a fee, the redevelopment of Delhi's government colonies paid for by selling part of the space, and the completion of failed builders' projects for the Supreme Court. Clients fund the work, so NBCC has no debt and earned ${n1(A.roe[b])}% on equity in FY26. Its order book is ₹${n0(Q1.orderBook)} cr, almost ten years of revenue, but only ₹${n0(Q1.running)} cr of it is being built; revenue grew ${n1(A.salesGrowth[b])}% in FY26 and fell ${n1(-(Q1.revenue / Q1.revenuePrev - 1) * 100)}% in Q1FY27 while management guides growth of a quarter or more. The stock is 38% below its June 2025 peak. Coverage is thin and seven months old (two targets, median ₹${n0(medTp)}); the one broker that discloses a method uses **P/E**. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, well below guidance. Our house rule applies **${peMult}x** (NBCC's ${n1(OWN.med)}x median one-year-forward P/E since Apr-2021 on EPS before exceptional items, adjusted ${pc1(sector5)} for how construction companies trade against their own history) to **Sep-28E EPS of ₹${n2(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag two things plainly. Measured on reported EPS, as the rule is literally written, the multiple is ${ALT.reported}x and the target ₹${n0(altTp.reported)}; and NBCC's valuation history has a break in 2023-24, on either side of which the target would be ₹${n0(altTp.pre)} or ₹${n0(altTp.post)}. Read the target as a range of ₹${n0(V.tp)}-${n0(altTp.reported)}; the rating is ${rating} across it.`,
  arguments: [
    { h: 'Three quarters of the book has not started', p: `₹${n0(Q1.yetToStart)} cr of the ₹${n0(Q1.orderBook)} cr order book is "yet to award/start", held up by approvals and seed money. New business was ₹${n0(OB.businessSecuredFY25)} cr in FY25, ₹${n0(OB.businessSecured)} cr in FY26 and ₹${n0(Q1.businessSecured)} cr in Q1FY27. We forecast revenue of ₹{{F.sales.2|num}} cr in FY29E; management says ₹24,000-25,000 cr.` },
    { h: 'The fee is about 5%, and Q1 was flattered', p: `EBITDA was ${n1(A.ebitdaMargin[b])}% of revenue in FY26 and ${n1(X.qq('Q1FY27').ebitda / X.qq('Q1FY27').rev * 100)}% in Q1FY27, when marketing fees on the ₹10,000 cr Bharat Business Park sale arrived. Each 1pp of margin is about ${Math.round(F.sales[1] * 0.01 * (1 - X.AS.taxRate[1] / 100) / shares / F.eps[1] * 100)}% of our FY28E EPS. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; management guides 6.5-7%.` },
    { h: 'The cash is mostly clients\' money', p: `₹${n0(B.bankTotal)} cr sits in the bank; management put its own cash at ₹939 cr in December 2025. We count ₹${n0(TRE0)} cr (own cash and seed money), ₹${n1(TRE0 / shares)} a share. NBCC is now committing about ₹1,374 cr of its own to an office tower, and its record in own real estate includes ₹${n0(B.greenViewCumulative)} cr of provisions on one housing project.` },
    { h: 'Valuation: near what the rule gives', p: `At ₹${n0(price)} NBCC trades at ${n1(fwdNow)}x our FY28E EPS and ${n1(sepNow)}x Sep-28E. The rule gives ${peMult}x on EPS before exceptional items and ${ALT.reported}x on reported EPS; the EV/EBITDA cross-check gives ₹${n0(mv('ev').value)} and the DCF ₹${n0(dcfV)}. Construction peers trade at ${n1(peerPeMin)}-${n1(peerPeMax)}x trailing earnings.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): consolidated revenue after the 5.6% fall in Q1, and the EBITDA margin without the Bharat Business Park marketing fees.',
    'Auctions of redeveloped flats in Delhi (Africa Avenue, Vinayak Mandir Marg, Scindia Marg; about ₹12,450 cr expected by management), which management said would start from August 2026.',
    'Cabinet approval for five more GPRA colonies (about ₹30,000 cr), and work awarded to contractors against the ₹20,000-25,000 cr aim for FY27.',
    'Start of the stalled state projects (Jammu & Kashmir, Maharashtra) and tendering of the Supertech projects.',
    'Repayment of ₹450 cr of Amrapali seed money due on 31-Mar-2027; the merger of HSCC into NBCC; appointment of independent directors.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b])} cr in FY26; we assume ₹${n0(F.sales[2])} cr by FY29E`, unit: 'Consolidated revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'stacked', title: 'Almost all of it is PMC: the project cost plus a fee', unit: '₹ crore; FY27-29E = GAM', x: BLY, series: [{ name: 'PMC', values: BLY.map(y => BL[y].pmc), fmt: 'num' }, { name: 'Real estate', values: BLY.map(y => BL[y].realEstate), fmt: 'num' }, { name: 'EPC and other', values: BLY.map(y => BL[y].epc + BL[y].other), fmt: 'num' }], labels: 'none', source: 'NBCC AR FY26 (segments); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: `Order book at June 2026: ₹${n0(Q1.running)} cr running, ₹${n0(Q1.yetToStart)} cr yet to start`, unit: '₹ crore', x: ['Running', 'Yet to award or start', 'FY26 revenue'], series: [{ name: '₹ crore', values: [Q1.running, Q1.yetToStart, A.sales[b]], fmt: 'num' }], labels: 'all', source: 'NBCC Q1FY27 presentation (11-Aug-2026); Screener.in' },
      { type: 'line', title: `EBITDA margin: ${n1(A.ebitdaMargin[b])}% in FY26; we model 5.8-6.3%`, unit: 'Consolidated EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: reported and before exceptional items', unit: 'Consolidated EPS (₹), restated for bonus issues', x: L7, series: [{ name: 'Reported', values: SA.map(a => a.eps), fmt: 'n2' }, { name: 'Before exceptional items', values: SA.map(a => a.epsBefore), fmt: 'n2' }], labels: 'none', source: 'Screener.in; NBCC AR FY26; GAM arithmetic' },
      { type: 'column', title: `Bank balances ₹${n0(B.bankTotal)} cr; own cash and seed money ₹${n0(TRE0)} cr`, unit: '₹ crore, 31-Mar-2026 (own cash: management, December 2025)', x: ['Bank balances', 'Held for clients', 'Advances from clients', 'Contractor deposits', 'Own cash + seed money'], series: [{ name: '₹ crore', values: [B.bankTotal, B.heldForClients, B.clientAdvances, B.depositsFromContractors, TRE0].map(Math.round), fmt: 'num' }], labels: 'all', source: 'NBCC AR FY26; Q3FY26 call (16-Feb-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since 2021, ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); EPS before exceptional items, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => `${s.broker} (${X.sd(s.date).replace(/^\d+-/, '')})`), 'GAM, reported-EPS basis', 'GAM (base)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), altTp.reported, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Press reports of broker notes (February 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.fees, P3.redevelopment, P3.clientCash, P3.subs, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
