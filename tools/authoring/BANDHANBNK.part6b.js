// Bandhan Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./BANDHANBNK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, pc, price, pbMult, bvSep28, fwdPbNow, trailPbNow, pbAll, pbPost, rating, buyBelow, sellAbove, mv, Q1, tpAt, underwrite, tpMed } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cheaper, safer bank than a year ago, but not the high-return bank it used to be',
  blocks: [
    { callout: `**What you are buying:** India's largest micro-lender inside a bank: ₹1.56 lakh cr of gross advances, ₹1.65 lakh cr of deposits, 3.2 crore customers, CET1 of 17.5%, and a micro-loan book that has just come through its second stress round in five years with credit cost back to 1.8%. EPS roughly doubles from FY26 to FY28E in our model (₹${n1(X.eps26)} → ₹${n1(F.eps[1])}), but ROE only reaches {{F.roe.2|pct}} by FY29E.` },
    { callout: `**What you are paying:** ${n1(trailPbNow)}x Mar-26 book and ${n1(fwdPbNow)}x our FY28E book, against ${pbAll}x median since 2021 and ${pbPost}x since Apr-2024. The house rule gives ${pbMult}x Sep-28E book = {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}. We flag it: justified P/B (₹${n0(mv('jpb').value)}), residual income (₹${n0(mv('ri').value)}), the street median (₹${n0(tpMed)}) and the last 12 months' multiple (₹${n0(underwrite)}) all say the stock is roughly fairly priced for its returns.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Credit cost holding near 1.5-1.8% through the monsoon quarters', 'Medium', 'Q2FY27 results (due by mid-November 2026): EEB slippages, SMA pool, collection efficiency'],
      ['Opex growth slowing below income growth', 'Low-Medium', 'Cost-to-income (61.5% in Q1FY27); tech spending'],
      ['CASA rising back above 32-33%', 'Low', 'Quarterly CASA ratio and cost of funds'],
      ['Exit-FY27 ROA at the top of the 1.2-1.4% range', 'Medium', 'Q4FY27 results'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A third micro-loan stress round (monsoon, energy prices, over-leverage, state-level events)', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case (credit cost ~2.5-2.7%) cuts FY28E EPS to ₹{{scen.bear.eps.1|n2}}`],
      ['Deposit competition keeps funding costs up while the mix shifts to lower-yield loans', 'Medium-High', 'NIM below 6%; bear-case yield −30bp, funding +20bp'],
      ['Wholesale book (33% of advances, +38% YoY) has a corporate default', 'Low-Medium', 'Lumpy provisions; the book is unseasoned at this size'],
      ['Change at the promoter holding company', 'Low-Medium', 'Overhang on the stock; management called the reports rumours (Apr-2026)'],
      ['The market keeps valuing Bandhan at ~1x book', 'High', `At 1.0x Sep-28E book, ~₹${n0(tpAt(1.0))}; at 1.3x (bear multiple) {{scen.bear.tp|inr}} with bear-case book`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}), by the house rule.** ${ruleText}`,
      `**What we would underwrite: ~₹${n0(underwrite)}.** On the rule, buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}; on our own judgement the stock is a HOLD around today's price, with upside only if ROE climbs back to the mid-teens.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share) and credit cost (10bp ≈ ${n1(cc10)}% of FY28E EPS).`,
      '**Portfolio fit:** a cyclical recovery trade on the micro-loan cycle, not a compounder. Size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross advances, Jun-2026', v: '₹1.56 lakh cr', d: '+16.4% YoY; micro-loans 33.8%' },
      { k: 'Credit cost, Q1FY27', v: '1.8%', d: '3.5% a year earlier' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: 'vs 13.7% cost of equity' },
      { k: 'Price ÷ Mar-26 book', v: `${n1(trailPbNow)}x`, d: `forward median ${pbAll}x since 2021, ${pbPost}x since 2024` },
      { k: 'Target (house rule)', v: '{{dcf.tp|inr}}', d: `we would underwrite ~₹${n0(underwrite)}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EEB', 'Emerging Entrepreneurs Business: Bandhan\'s micro-loans (group loans plus small business and agri loans, SBAL).'],
      ['Micro-finance, joint liability group', 'Small unsecured loans to low-income women, given through groups whose members guarantee each other.'],
      ['CGFMU, NCGTC', 'Credit Guarantee Fund for Micro Units, a government guarantee scheme for micro-loans, run by the National Credit Guarantee Trustee Company.'],
      ['Advances, gross / net', 'Loans; gross before NPA provisions, net after. Our model forecasts net advances (the engine\'s "AUM").'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ average interest-earning assets (bank basis) or ÷ average net advances (our basis, higher).'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits. CASA ratio = CASA ÷ total deposits.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['GNPA, NNPA, PCR', 'Gross / net non-performing assets (90+ days overdue) as % of advances; PCR = provisions ÷ gross NPA.'],
      ['SMA 1, SMA 2', 'Special mention accounts: loans 31-60 and 61-90 days overdue.'],
      ['ARC, security receipts, technical write-off', 'Asset reconstruction company that buys bad loans for cash plus security receipts; a technical write-off removes a fully provided loan from the books while recovery continues.'],
      ['CRAR, CET1', 'Capital ÷ risk-weighted assets; CET1 is the core equity part.'],
      ['CRR, SLR', 'Cash reserve ratio (cash held with the RBI) and statutory liquidity ratio (mostly government bonds) that banks must hold.'],
      ['IBPC, PTC', 'Inter-bank participation certificates and pass-through certificates: ways of buying or selling loan exposure.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, P/ABV, justified P/B', 'Price ÷ book value per share; P/ABV uses book less net NPAs. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book the market will look at in September 2027.'],
      ['Trough rule', 'House rule: years whose forward EPS is below half the best of the previous three years are left out of the own-history median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY22': 'Covid and the Assam micro-loan crisis: provisions ₹7,885 cr.', 'provisions@FY22': 'Covid and Assam; ~8.4% of year-end advances.',
  'pat@FY23': 'Recovery; ₹917 cr of CGFMU claims received; ₹2,320 cr NPA sale to an ARC (Q4).', 'provisions@FY24': 'Includes the ₹3,850 cr technical write-off in Q4FY24.',
  'otherIncome@FY25': 'Includes ₹536 cr CGFMU and ₹52 cr Assam government claims (one-off).', 'pat@FY25': '+23%, helped by one-off claims in other income.',
  'pat@FY26': '−55%: micro-loan stress; credit cost 3.0% (company basis).', 'provisions@FY26': '+10% on advances +14%: EEB stress; ₹2,600 cr ARC sale in Q3.',
  'aum@FY26': '+13.7%: non-EEB +25%, EEB shrinking.', 'aum@FY27E': 'GAM: +14% (guidance ~14%).', 'provisions@FY27E': 'GAM: 1.8% of average advances (top of the 1.6-1.8% guide).',
  'pat@FY27E': 'GAM: roughly doubles on lower provisions.', 'otherIncome@FY27E': 'GAM: core fees +16%, ~₹200 cr treasury, ~₹230 cr recoveries.',
  'pat@Q1FY27': '+35%: provisions −41%; opex +19% incl. ₹61 cr one-off gratuity.', 'pat@Q3FY26': 'Includes the effect of the ₹2,600 cr ARC sale; provisions ₹1,160 cr.',
};

module.exports = { risks, glossary, statementNotes };
