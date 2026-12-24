// State Bank of India report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./SBIN.ctx');
const { F, V, AS, fin, n0, n1, n2, pc, price, SB, bankMult, CORE21, trailPbNow, fwdCoreNow, rating, ruleText, buyBelow, sellAbove, tpMed, SET, sensRows, HOLD, shares } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100;
const q1 = X.K.find(k => k.q === 'Q1FY27');

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a bank in its best shape, at about the price it deserves',
  blocks: [
    { callout: `**What you are buying:** India's largest bank, with a quarter of the system's deposits, gross NPA at a two-decade low (${q1.gnpa}%), CET1 ${q1.cet1}%, a mid-teens ROE, and majority stakes in SBI Life, SBI Card and SBI MF worth ~₹${n0(SB.subsNetPs)} a share after a ${HOLD}% discount. Profit should grow ~15% in FY27E (with the SBI MF gain) and ~6-10% a year after.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x trailing standalone book; ${n2(fwdCoreNow)}x our FY28E book for the core bank after taking out the subsidiaries, against a ${n2(CORE21.med)}x median since 2021. Our target ({{dcf.tp|inr}}) is ${pc((V.tp / tpMed - 1) * 100)} below the street median of ₹${n0(tpMed)}: the difference is almost entirely the core-bank multiple (ours ${n2(bankMult.base)}x, the street's 1.4-1.5x).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Deposit growth catches up with loans without a margin squeeze', 'Medium', 'Q2FY27 results (due by mid-November 2026): deposit growth, domestic NIM above 3%'],
      ['A sustained re-rating of PSU banks (the set factor rising)', 'Low-Medium', 'PSU set P/B vs medians; government policy on dividends and stakes'],
      ['SBI General listing or further monetisation at good prices', 'Medium', 'Board announcements; no timeline yet'],
      ['A price fall toward ~₹' + n0(buyBelow), '–', 'At that level our rule gives a BUY'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Agri / SME slippages rise as those books grow 20%+', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['ECL transition costs more than management expects', 'Low-Medium', 'One-time hit to book; not in our numbers'],
      ['Rate cuts and deposit competition compress NIM below 2.9%', 'Medium', `Each 10bp of NIM on advances ≈ ₹${n0(F.avgAum[1] * 0.001)} cr of FY28E pre-tax profit (our arithmetic)`],
      ['Policy: directed lending, wage settlements, dividend demands', 'Medium', 'Returns and capital; hard to forecast'],
      ['Subsidiary prices fall (SBI Life, SBI Card, SBI MF)', 'Medium', `They are ~${Math.round(SB.subsNetPs / V.tp * 100)}% of our target; a 20% fall costs ~₹${n0(SB.subsNetPs * 0.2)} a share`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule and the street disagree.** The street's 1.4-1.5x core multiple implies the market will pay for SBI's bank what it paid only briefly (Feb-Mar 2026). On the rule SBI is fairly priced; on the five-year window the same rule gives ~₹${n0(sensRows[1][2])}. The value we would underwrite is our target: we see no stock-specific reason to depart from the rule here.`,
      `**Biggest swing factors:** the bank multiple (0.1x ≈ ₹${n0(0.1 * SB.bv28)} a share), the subsidiaries' prices, and credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit).`,
      `**Portfolio fit:** a core holding for investors who want the Indian banking system at a low multiple and a clean balance sheet; below ~₹${n0(buyBelow)} it becomes a BUY on our rule; above ~₹${n0(sellAbove)} a SELL.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross NPA, Q1FY27', v: `${q1.gnpa}%`, d: '3.97% at Mar-2022' },
      { k: 'CET1, Jun-2026', v: `${q1.cet1}%`, d: '10.81% at Mar-2025' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Core bank ÷ FY28E book', v: `${n2(fwdCoreNow)}x`, d: `median since 2021 ${n2(CORE21.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans made by the bank, net of provisions. Our model calls this "AUM".'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ deposits.'],
      ['FCNR(B)', 'Foreign-currency deposits from non-residents.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Other income', 'Fees, commissions, forex income, treasury (investment) gains, recoveries from written-off loans, dividends from subsidiaries.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets as % of advances; provision coverage = provisions ÷ gross NPA ("incl. AUCA" also counts loans already written off).'],
      ['Slippage', 'Loans that became NPA during the period.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a loan defaults; Indian banks are moving to it.'],
      ['CRAR, CET1, Tier 1', 'Capital ÷ risk-weighted assets; CET1 is common equity, the core of Tier 1.'],
      ['LDR, LCR, SLR', 'Loan-deposit ratio; liquidity coverage ratio; statutory liquidity ratio (government securities a bank must hold).'],
      ['QIP', 'Qualified institutional placement: a share sale to institutions.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Core-bank P/B', 'Our measure: (SBI price − SBI\'s share of its listed subsidiaries after a 20% holding discount) ÷ standalone book.'],
      ['SOTP, holding discount', 'Sum of the parts: the bank plus the subsidiaries valued separately; the holding discount reflects that SBI shareholders do not own the subsidiaries directly.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves at a steady ROE and book growth g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY18': 'Loss of ₹6,547 cr: bad-loan recognition after the RBI asset-quality review.',
  'provisions@FY22': 'Provisions ₹24,452 cr: the tail of the bad-loan cycle (GNPA 3.97%).',
  'opex@FY24': 'Includes the ₹7,100 cr one-time pension/wage charge (exceptional item in SBI\'s press release).',
  'provisions@FY24': 'Provisions only ₹4,914 cr: write-backs and recoveries; an unusually low year.',
  'interest@FY24': 'Interest expended +36%: deposit costs reset upward after the 2022-23 rate hikes.',
  'netWorth@FY26': 'Includes the ₹25,000 cr QIP of Jul-2025 (30.6 cr shares at ₹817).',
  'otherIncome@FY27E': 'Includes ~₹7,000 cr pre-tax gain on the sale of ~6.4% of SBI Funds Management (Jul-2026; our estimate).',
  'aum@FY26': 'Net advances +17%: corporate, agri and SME all grew double digits.',
};

module.exports = { risks, glossary, statementNotes };
