// CEMPRO report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./CEMPRO.ctx');
const md = v => String(Math.round(v * 100) / 100); // median shown to two decimals (12.45x), so the arithmetic reads true
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, n0, n1, pc, pc1, price, mcap, shares, OWN, OWNC, MULT, ALT, altTp, epsSep, rating, ratingAt, upAt, buyBelow, sellAbove, b, medTp, Q1, FY26, GD, sepNow, fwdNow, DCFALT, trailPe, subsets, sector5, tpMgmtDebt, tpMgmtDebtC, epsMgmtDebt } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100, B = FY26.balance, R = FY26.related;
const eps1pp = y => F.sales[y] * 0.01 * tx / shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const rev10 = (F.sales[1] + F.sales[2]) / 2 * 0.10 * (F.ebitdaMargin[1] / 100) * tx / shares; // 10% less revenue at our margin, before fixed costs
const dil = 5000 / price, dilPct = dil / shares * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a better company than the one the rule remembers, and a price above both readings',
  blocks: [
    { callout: `**What you are buying:** a 95-year-old heavy-civil contractor with a rare record in marine and underground work, ₹${n0(Q1.orderBook)} cr of orders (${n1(Q1.orderBook / FY26.revenue)} times revenue), an EBITDA margin of ${n1(A.ebitdaMargin[b])}% before other income, a return on equity of ${n1(A.roe[b])}%, an AA- credit rating and modest debt. Also: an owner whose group is ${Q1.adaniSharePct}% of the order book and ${Math.round(R.receivablesAdani / B.tradeReceivables * 100)}% of receivables, a book that is mostly unstarted, a year of profit flattered by claims, and an approval to issue up to ₹5,000 cr of shares.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' earnings, ${n1(price / F.eps[0])}x our FY27E, ${n1(fwdNow)}x our FY28E and ${n1(sepNow)}x our Sep-28E EPS, and ${n1(price / F.bvps[0])}x March 2027E book value. The market paid a median ${md(OWN.med)}x next-year earnings since 2021 and ${n1(OWNC.med)}x since the change of control; construction peers now trade ${Math.abs(sector5).toFixed(1)}% below their own medians. The rule gives {{dcf.tp|inr}}; the since-control reading gives ₹${n0(altTp.control)}. The price is above both.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['New jobs start late (Vadhvan, Munger, the metros, Morsagar): land, approvals, labour', 'Medium', `71% of the book is under 20% complete. Each 10% of revenue lost in FY28-29E is about ₹${n1(rev10)} of Sep-28E EPS before the effect on fixed costs. Our bear case gives {{scen.bear.tp|inr}}`],
      ['The group slows its capital spending, reprices contracts or pays later', 'Low-Medium', `${Q1.adaniSharePct}% of the book and ₹${n0(R.receivablesAdani)} cr of receivables; our build has the group at about ${Math.round(AS.businessLines.FY29E.adani / F.sales[2] * 100)}% of FY29E revenue`],
      ['Margin falls back to 9%: no claims, fixed-price risk on new types of work (data centres, reservoirs), labour cost', 'Medium', `Each 1pp of margin is ~₹${n1(eps1ppSep)} of Sep-28E EPS (${Math.round(eps1ppSep / epsSep.base * 100)}%), or ₹${n0(Math.round(eps1ppSep * ALT.control / 5) * 5)} a share at ${ALT.control}x`],
      ['Working capital rises with growth, as management itself expects', 'High', `Our engine lets debt fall to ₹${n0(GD[3])} cr; with debt rising at half the pace of revenue, EPS is ₹${n1(epsMgmtDebt[1])} in FY28E against ₹${n1(F.eps[1])}, and the since-control value ₹${n0(tpMgmtDebtC)}`],
      ['Shares are issued below the value of what the cash earns', 'Medium', `₹5,000 cr at the 30-Sep-2026 price would be about ${n1(dil)} cr new shares (${Math.round(dilPct)}%). Not in our numbers; no terms were known at our date`],
      ['A claim, arbitration or loss-making contract goes against the company', 'Low-Medium', `Claims not acknowledged as debt ₹${n0(B.contingentClaims)} cr; provision for foreseeable losses ₹${n1(FY26.provisions.foreseeableLosses)} cr`],
      ['The market stops paying the post-deal multiple', 'Medium', `At the five-year rule the value is ₹${n0(V.tp)}; with Sep-28E EPS on management's debt view, ₹${n0(tpMgmtDebt)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Revenue growth reaches 25%+ from Q3FY27 with the margin at 10% or more', 'Medium', 'Q2 and Q3FY27 results; revenue of ₹3,000 cr or more a quarter'],
      ['Group receivables are collected on time', 'Medium', `₹${n0(R.receivablesAdani)} cr at March 2026 (₹${n0(R.receivableArtl)} cr from the Ganga Expressway company); the September 2026 and March 2027 balance sheets`],
      ['Orders from outside the group keep pace', 'Medium', 'The SAIL and Delhi metro orders in Q1FY27 are examples; the group share of the book against 53%'],
      ['The fund-raising is small, well priced and tied to named uses', 'Medium', 'Size against ₹5,000 cr; price against the market; what the cash is for'],
      ['Related-party terms are shown: third-party certification published', 'Low-Medium', 'The governance plan in the August 2026 presentation'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target is the rule's; the value we would underwrite is ₹${n0(altTp.control)} (${pc(upAt(altTp.control))}).** The rule's five-year window is mostly a different company. The since-control window (${ALT.control}x after the same peers' ${pc1(subsets.control)} move) fits the company as it is now, and it still leaves the stock ${Math.abs(Math.round(upAt(altTp.control)))}% above value. Our rating is ${ratingAt(altTp.control)} on both.`,
      `**The rating would change at:** on the rule, BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}. On the since-control value, the stock would be a HOLD below about ₹${n0(altTp.control / 0.95)} and a BUY below about ₹${n0(altTp.control / 1.15)}. The one broker target we found is ₹${n0(medTp)}; the gap to ours is the multiple (25x against ${peMult}x or ${ALT.control}x) and cash from a share sale that we do not count.`,
      `**Biggest swing factors:** the multiple (one turn = ₹${n0(epsSep.base)} a share), the start of the new jobs (FY28E revenue), margin (1pp = ~₹${n1(eps1ppSep)} of EPS) and debt (₹${n1(F.eps[1] - epsMgmtDebt[1])} of FY28E EPS between our engine and management's view).`,
      `**What we do not know:** the terms of group contracts, the size and price of any share issue, and how the other analysts polled value the stock. Each is listed in the data gaps.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Jun-2026', v: `₹${n0(Q1.orderBook)} cr`, d: `${n1(Q1.orderBook / FY26.revenue)}x FY26 revenue; ${Q1.adaniSharePct}% from the owner's group` },
      { k: 'EPS, FY26 / FY28E', v: `₹${n1(FY26.eps)} / ₹${n1(F.eps[1])}`, d: 'FY26 included about ₹200 cr of one-off gains before tax' },
      { k: 'Forward P/E median', v: `${md(OWN.med)}x / ${n1(OWNC.med)}x`, d: 'since Apr-2021 / since the change of control' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `rule ${peMult}x; since-control ${ALT.control}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `since-control value ₹${n0(altTp.control)} · bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EPC', 'Engineering, procurement and construction: the contractor designs, buys for and builds a project, usually at a fixed price with escalation clauses.'],
      ['Order book / order inflow', 'Value of signed orders not yet executed; value of new orders won in a period.'],
      ['L1', 'Lowest bidder in a tender: the order is expected but not yet awarded.'],
      ['Contract asset', 'Work done and counted as revenue but not yet billed to the client. Also called unbilled revenue.'],
      ['Contract liability', 'Money received from a client ahead of work, mainly mobilisation advances.'],
      ['Mobilisation advance', 'Money the client pays the contractor at the start of a project against a bank guarantee; it is recovered from later bills.'],
      ['Bank guarantee', 'A bank\'s promise to pay the client if the contractor fails; the bank charges a commission, shown in finance costs.'],
      ['Joint operation', 'A project run with a partner in which each party books its own share of revenue, cost, assets and liabilities line by line.'],
      ['Related party', 'A company or person connected to the controlling shareholder or management; dealings with them must be disclosed and approved by the audit committee.'],
      ['Open offer', 'The offer an acquirer of control must make to buy shares from public shareholders.'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors.'],
      ['TBM', 'Tunnel-boring machine, used for underground metro and road tunnels.'],
      ['EBITDA (two bases)', 'Screener and our model: operating profit before other income. The company: the same plus other income.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own median over a window; we apply the median move to Cemindia\'s own multiple over the same window.'],
      ['Since-control window', 'The period from June 2025, after Renew Exim DMCC took control on 28-May-2025.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value plus net debt) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY20': '11.8% in FY20; history before FY20 (December years and a 15-month period) is left out.',
  'pat@FY21': 'The pandemic year: EPS ₹0.92, the low.',
  'sales@FY22': '+40%: back above the pre-pandemic level.',
  'sales@FY24': '+52%: the fastest year; margin up to 9.7%.',
  'cfo@FY25': '₹184 cr against net profit of ₹373 cr: working capital absorbed cash.',
  'sales@FY26': '+9%: first year under the new owner; ₹2,834 cr from Adani group companies.',
  'otherIncome@FY26': 'Includes ₹50 cr of interest on awards and a ₹53 cr currency gain.',
  'pat@FY26': '+60%: about ₹150 cr of claims in the year, ₹100 cr of it in Q4.',
  'opm@Q4FY26': '12.0%: a one-time claim and provisions released on metro jobs.',
  'sales@Q1FY27': '+6%: the largest new orders had not started.',
  'sales@FY27E': 'GAM: +19%; management guides to +25%.',
  'ebitdaMargin@FY27E': 'GAM: 10.0% before other income (guidance 10-10.5% with it).',
  'interest@FY28E': 'GAM: 1.0% of revenue plus 10.5% on debt that our engine lets fall.',
};

module.exports = { risks, glossary, statementNotes };
