// AFCONS report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./AFCONS.ctx');
const { C, F, V, A, n0, n1, pc, b, price, Q1, FY26, MULT, altTp, epsSep, tpAt, rating, buyBelow, sellAbove, sepNow, fwdNow, DCFALT, medTp, OWN26 } = X;
const { ruleText } = require('../../src/ratings');

const risks = {
  id: 'risks', nav: 'Risks & verdict', kicker: 'Risks and honest summary', title: 'Risks and our honest summary',
  blocks: [
    { exhibit: { type: 'table', title: 'What can go wrong', head: ['Risk', 'How it hurts', 'What we watch'], wide: [1, 2], rows: [
      ['Execution stays slow', `Revenue has been flat since FY23 and fell 21% in Q1FY27. Each 5% of FY28E revenue is about ₹${n1(F.sales[1] * 0.05 * F.ebitdaMargin[1] / 100 * (1 - X.AS.taxRate[1] / 100) / F.shares)} of EPS before fixed-cost effects`, 'Q2 and Q3 revenue; tunnel boring on the high-speed rail package; start of Vadhvan and Croatia'],
      ['Clients do not pay', 'Working capital 143 days; operating cash negative two years; net debt rising. More debt means more interest and, in the end, an equity raise', 'Net debt against the ₹2,700-2,800 cr Mar-2027 target; Jal Jeevan Mission dues (about ₹400 cr in Uttar Pradesh)'],
      ['Provisions and claims', `₹${n0(FY26.balance.contractAssets)} cr of contract assets and ₹${n0(FY26.arbitration.netReceivable)} cr of contested arbitration awards against net worth of ₹${n0(A.netWorth[b])} cr; FY26 credit costs ₹335 cr`, 'Court outcomes on awards; quarterly expected-credit-loss charges'],
      ['Other income falls', `₹${n0(FY26.otherIncome)} cr in FY26, ₹56 cr in Q1FY27; we assume ₹${n0(X.AS.otherIncome[1])} cr. Each ₹50 cr is about ₹${n1(50 * (1 - X.AS.taxRate[1] / 100) / F.shares)} of EPS`, 'Foreign-exchange line; arbitration interest'],
      ['Overseas and fixed-price risk', 'Bangladesh, Gabon and supply chains hurt FY26; Croatia is a new country and Afcons\'s largest order; geology on tunnels', 'Margins as new jobs cross the 10% threshold'],
      ['Promoter pledge', 'The promoter group\'s 50.17% is shown as pledged or otherwise encumbered; a lender sale would be a large overhang', 'Exchange disclosures on pledges and stake sales'],
      ['Multiple', `Our ${MULT.base}x comes from a short history distorted by an earnings collapse; the market pays ${n1(sepNow)}x Sep-28E today and brokers use 25x`, 'Whether the stock re-rates as earnings recover; at 25x the target is ₹' + n0(tpAt(25))],
    ], source: 'GAM Research' } },
    { h: 'Our honest summary' },
    { bullets: [
      `**What you buy:** one of very few Indian contractors that can build tunnels, marine works and long bridges, with a record ₹${n0(Q1.orderBook)} cr order book (3.6x revenue). You also buy flat revenue since FY23, ROE under 5%, two years of negative operating cash, profit that leans on other income, and a promoter whose shares are shown as almost entirely pledged in the June 2026 filing.`,
      `**What you pay:** ₹${n0(price)}, which is ${n1(fwdNow)}x our FY28E EPS and ${n1(sepNow)}x Sep-28E, ${n1(price / (A.netWorth[b] / X.shares))}x book. That is below the 25x brokers use and far below what the stock traded on in its first year.`,
      `**What the methods say:** the house P/E rule gives {{dcf.tp|inr}} ({{dcf.upside|chg}}); post-break evidence gives ₹${n0(tpAt(25))}-${n0(altTp.r12)}; EV/EBITDA ₹${n0(X.mv('ev').value)}; the DCF ₹${n0(DCFALT.engine)}-${n0(DCFALT.d63)} depending on working capital. The street's median is ₹${n0(medTp)}.`,
      `**Rating:** ${rating}, by the rule (${ruleText}). The rating holds on every P/E row on our earnings; it would not hold on Arihant's earnings at 25x, and the DCF does not support it. This is a recovery call with a real cash-flow risk, not a quality compounder.`,
      `**Triggers:** we would be more confident if H2FY27 revenue returns above ₹3,000 cr a quarter and net debt falls. We would turn negative if FY27E EPS heads to ₹5-6, if working capital rises again, or if further large provisions appear. On our target, BUY applies below about ₹${n0(buyBelow)} and SELL above about ₹${n0(sellAbove)}; on the post-break range those levels are roughly ₹${n0(Math.round(tpAt(25) / 1.15 / 5) * 5)} and ₹${n0(Math.round(tpAt(25) / 0.95 / 5) * 5)}.`,
    ] },
    { callout: `**How we would act.** Size this as a recovery position, not a core holding, and judge it on two numbers each quarter: revenue and net debt. If both improve by Q3FY27, the gap between ${n1(sepNow)}x and 25x should close first; the rule's ${MULT.base}x needs Afcons to earn back its listing-year reputation, which is a longer story. Bear case {{scen.bear.tp|inr}}: the downside is real if execution stays stuck.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EPC', 'Engineering, procurement and construction: the contractor designs, buys for and builds a project, usually at a fixed price.'],
      ['Order book / order inflow', 'Value of contracted work not yet done / new contracts won in a period.'],
      ['L1', 'Lowest bidder in a tender; not an order until the contract is signed.'],
      ['Pre-qualification', 'The client\'s first screen: only bidders with the required past projects, equipment and net worth may submit a price.'],
      ['TBM', 'Tunnel boring machine.'],
      ['Contract assets', 'Work done and recognised as revenue but not yet billed or certified by the client, plus retention money.'],
      ['Contract liabilities / client advances', 'Money received from clients ahead of work (mobilisation advances); some carry interest.'],
      ['Net working capital days', 'Money tied up in receivables, contract assets and inventories less payables and advances, in days of revenue (company measure).'],
      ['Operating profit (statutory) vs company EBITDA', 'Statutory: revenue less operating costs, before other income; bank guarantee commission sits in finance costs. Company EBITDA: adds other income and deducts bank guarantee commission.'],
      ['Bank guarantee commission', 'Fees paid to banks for the performance and advance guarantees every contract needs.'],
      ['Expected credit loss (ECL)', 'A provision for receivables that may not be collected, now set by an ageing matrix.'],
      ['Arbitration award', 'A tribunal\'s decision on a contractor\'s claim; clients often challenge it in court, which delays payment for years.'],
      ['Jal Jeevan Mission', 'The central-state rural drinking-water programme; payments to contractors have been delayed in several states.'],
      ['Forward P/E', 'Price divided by the next full financial year\'s EPS. Sep-28E = half FY28E plus half FY29E.'],
      ['Trough year', 'House rule: a year whose EPS is a loss or below half the highest of the previous three years; left out of the P/E median.'],
      ['Pledge / encumbrance', 'Shares given as security for a loan; the lender can sell them if the borrower defaults.'],
      ['WACC / DCF', 'Blended cost of debt and equity / value of future free cash flows discounted at that rate.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': 'Covid year: −6%.',
  'pat@FY21': '−31%: margin held but finance costs rose 20%.',
  'pat@FY22': 'Doubled: revenue +18% and a 12% tax rate.',
  'ebitdaMargin@FY23': '10.5% from 8.6%.',
  'sales@FY24': 'Peak revenue so far: ₹13,268 cr.',
  'cfo@FY25': 'Negative: ₹1,523 cr into working capital as clients paid late.',
  'sales@FY26': '−5%: few new orders, slow sites, Bangladesh and Gabon.',
  'pat@FY26': '−48%: ~₹260 cr of Q4 one-time costs and provisions, ₹76.5 cr labour-code charge (netted from other income here).',
  'cfo@FY26': 'Negative again: ₹1,592 cr into working capital.',
  'sales@Q4FY26': '−19%: execution stalled.',
  'pat@Q4FY26': 'Loss: provisions of ~₹160 cr and extra marine costs.',
  'sales@Q1FY27': '−21%: weather, land, labour, payments.',
  'pat@Q1FY27': '−78% on a year earlier.',
  'sales@FY27E': 'GAM: −3%; H2 +10% on a weak base.',
  'sales@FY28E': 'GAM: +14% as Q1FY27 orders start.',
  'ebitdaMargin@FY28E': 'GAM: 10.8%, the FY25 level.',
  'interest@FY28E': 'GAM: built from loans, advances, bank charges.',
};

module.exports = { risks, glossary, statementNotes };
