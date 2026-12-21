// NCC report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./NCC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, n0, n1, pc1, price, OWN, MULT, ALT, altTp, epsSep, rating, ratingAt, buyBelow, sellAbove, b, medTp, Q1, FY26, stMult, tpAt, GD, sepNow, DCFALT, trailPe, subsets, sector5, tpWithSubs } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100, B = FY26.balance;
const eps1pp = y => F.sales[y] * 0.01 * tx / F.shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const epsDebt = 500 * AS._interestRate / 100 * tx / F.shares;
const owed = Q1.unbilled + Q1.retention + Q1.tradeReceivables;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a full order book, thin returns, and a price that already says so',
  blocks: [
    { callout: `**What you are buying:** a 48-year-old contractor qualified for almost every kind of public construction, with ₹${n0(Q1.orderBook)} cr of orders, an AA- credit rating and no loss year in our data (FY15-26). Also: an EBITDA margin of ${n1(A.ebitdaMargin[b])}%, a return on equity of ${n1(A.roe[b])}%, ₹${n0(owed)} cr owed by government clients against ₹${n0(B.netWorth)} cr of net worth, finance costs that take 45% of EBITDA, and a family management that owns 23% and went nine months without giving guidance.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' earnings, ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS, and ${n1(price / F.bvps[0])}x Mar-27E book value, on forecasts below the street's. The market has paid a median ${n1(OWN.med)}x next-year earnings since 2021; construction peers now trade ${Math.abs(sector5).toFixed(1)}% below their own medians, and applying that gives ${peMult}x and {{dcf.tp|inr}}. Brokers use ${stMult}x on higher earnings and get a median ₹${n1(medTp)}. The DCF (₹${n0(DCFALT.engine)}-${n0(DCFALT.d20)}) says the shares are worth more if working capital stops growing with revenue.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['State payments stall again (Jal Jeevan Mission or another programme)', 'Medium', `₹${n0(Q1.jjm.totalReceivableAndUnbilled)} cr of water dues outstanding at Jun-2026; FY26 showed the result: revenue −9%, net debt +₹961 cr. Our bear case gives {{scen.bear.tp|inr}}`],
      ['Unbilled revenue needs provisions', 'Low-Medium', `₹${n0(Q1.unbilled)} cr unbilled against an allowance of ₹${n0(B.unbilledEcl)} cr; a 5% write-down would be ₹${n0(Q1.unbilled * 0.05)} cr, about ${Math.round(Q1.unbilled * 0.05 / FY26.pat * 100)}% of FY26 net profit`],
      ['Margin stays at 8-8.5%: competitive bids, BharatNet at a fixed price, 19% of contracts without escalation', 'Medium', `Each 1pp of margin is ~₹${n1(eps1ppSep)} of Sep-28E EPS (${Math.round(eps1ppSep / epsSep.base * 100)}%), or ₹${n0(Math.round(eps1ppSep * peMult / 5) * 5)} a share at ${peMult}x`],
      ['Debt rises faster than we model: capital-heavy mining, tunnel and smart-meter work', 'Medium', `Each ₹500 cr of extra debt costs ~₹${n1(epsDebt)} of EPS; we already take gross debt to ₹${n0(GD[3])} cr by Mar-29E`],
      ['Subsidiaries need more money: smart-meter SPVs carry ₹1,461 cr of debt; overseas units have been written down twice', 'Low-Medium', `Investments ₹${n0(B.investments)} cr and group loans ₹${n0(B.loansGroup)} cr at Mar-2026`],
      ['The sector de-rates further', 'Medium', `With the three excluded contractors included the peer move is ${pc1(subsets.withExcl)} and the target ₹${n0(altTp.withExcl)} (${ratingAt(altTp.withExcl)})`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Debt flat or lower by March 2027, as management expects', 'Medium', `Standalone gross debt against ₹${n0(Q1.grossDebt)} cr (Jun-2026); brokers assume it, we do not. It would add ~₹0.6 to FY28E EPS`],
      ['Unbilled revenue falls as a share of revenue', 'Medium', `${Q1.unbilledPctRevenue}% at Jun-2026; September 2026 and March 2027 balance sheets`],
      ['Revenue growth above 10% with margin at 9%', 'Medium', 'Q2 and Q3FY27 results (Q2 due by mid-November 2026); weak bases help'],
      ['BharatNet repriced or cable supply settled', 'Low-Medium', 'Company commentary; electrical division revenue'],
      ['Subsidiary value shown: Pachhwara dividends, smart-meter annuities', 'Medium', `Consolidated EPS was ₹${FY26.consolidated.eps.toFixed(2)} in FY26 against ₹${FY26.eps.toFixed(2)} standalone; subsidiaries at book add ₹14 a share (target ₹${n0(tpWithSubs)})`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change at:** BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's numbers. The street's median target is ₹${n1(medTp)}; the gap to ours is partly EPS (ours is about a fifth lower for FY28E) and partly the multiple (${peMult}x against ${stMult}x).`,
      `**The target is the middle of a range, not a point.** The same EPS gives ₹${n0(altTp.withExcl)} with the widest contractor set, ₹${n0(altTp.cg)} with the capital-goods set (${ratingAt(altTp.cg)}) and ₹${n0(tpAt(stMult))} at the street's ${stMult}x. The choice of peer set changes the rating; we have said which we use and why.`,
      `**Biggest swing factors:** debt (if it stays flat, EPS is ~6% higher), margin (1pp = ~₹${n1(eps1ppSep)} of EPS) and the multiple (one turn = ₹${n0(epsSep.base)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Jun-2026', v: `₹${n0(Q1.orderBook)} cr`, d: `${n1(Q1.orderBook / FY26.consolidated.revenue)}x FY26 consolidated revenue` },
      { k: 'EBITDA margin, FY26 / Q1FY27', v: `${n1(FY26.ebitdaMargin)}% / ${n1(Q1.ebitdaMargin)}%`, d: 'about 12% in FY19-21' },
      { k: 'Unbilled revenue, Jun-2026', v: `₹${n0(Q1.unbilled)} cr`, d: `${Q1.unbilledPctRevenue}% of annual revenue` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `forward median since 2021: ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EPC', 'Engineering, procurement and construction: the contractor designs, buys for and builds a project, usually at a fixed price.'],
      ['Standalone / consolidated', 'Standalone accounts are NCC Ltd alone (the contractor); consolidated accounts add its subsidiaries (coal mining, real estate, smart meters).'],
      ['Order book / order inflow', 'Value of signed orders not yet executed; value of new orders won in a period.'],
      ['Unbilled revenue', 'Work done and counted as revenue but not yet certified by the client, so not yet billed. Also called a contract asset.'],
      ['Retention', 'Part of each bill that the client keeps until the project is complete.'],
      ['Mobilisation advance', 'Money the client lends the contractor at the start of a project, against a bank guarantee and often at interest; it is recovered from later bills.'],
      ['Bank guarantee / letter of credit', 'A bank\'s promise to pay the client (or a supplier) if the contractor does not; the bank charges a commission.'],
      ['Net working capital days', 'Receivables, unbilled revenue and inventory less payables and advances, in days of revenue (company definition).'],
      ['Expected credit loss (ECL)', 'A provision for amounts owed that may not be collected.'],
      ['Jal Jeevan Mission (JJM)', 'The government programme for piped water to rural homes; the centre and states share the cost and states pay the contractors.'],
      ['BharatNet', 'The government programme to lay optical fibre to villages; NCC builds and maintains part of the network.'],
      ['MDO', 'Mine developer and operator: a contractor that develops and runs a coal mine for its owner for a fee per tonne.'],
      ['Smart-meter concession', 'A project company installs and owns electricity meters and is paid a monthly fee per meter for about ten years.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own five-year median; we apply the median move to NCC\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value plus net debt) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Revenue −32% from the FY19 peak; EPS ₹9.39 to ₹6.26.',
  'sales@FY21': 'The pandemic year: the low point for revenue.',
  'sales@FY23': '+34%: order book up from ₹39,361 cr to ₹50,244 cr in the year.',
  'sales@FY24': '+37%: the fastest year; margin slips to 9.0%.',
  'pat@FY25': 'Record profit: EPS ₹12.10.',
  'sales@FY26': '−9%: Jal Jeevan Mission payments stalled and NCC slowed water work.',
  'ebitdaMargin@FY26': '8.3%: the lowest in our data, on lower revenue.',
  'pat@FY26': '−24%: includes ₹54.65 cr of exceptional items (labour-code provision; loan to a subsidiary).',
  'borrowings@FY26': '+₹767 cr: working capital, a tunnel-boring machine and mining equipment.',
  'sales@Q2FY26': '−16%: heavy rains and delayed payments; guidance withdrawn.',
  'opm@Q2FY26': '7.4%, the low.',
  'sales@Q1FY27': '+12% after four falling quarters.',
  'sales@FY27E': 'GAM: +9.5%, the top of the 8-10% guidance.',
  'ebitdaMargin@FY27E': 'GAM: 8.7% (guidance 8.5-9.0%).',
  'interest@FY28E': 'GAM: 2.45% of revenue plus 11% on rising debt.',
};

module.exports = { risks, glossary, statementNotes };
