// Union Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./UNIONBANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, pbMult, bvSep28, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, Q1, tpMed, SET, uw, PB21 } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a repaired bank, fairly priced at best',
  blocks: [
    { callout: `**What you are buying:** a large public-sector bank with ₹12.8 lakh crore of deposits, the cleanest balance sheet in its history (GNPA ${Q1.gnpa}%, net NPA ${Q1.nnpa}%, PCR ${Q1.pcr}%), CET1 of ${Q1.cet1}% and a ${Q1.roe}% ROE in Q1FY27. Five years after the Andhra Bank and Corporation Bank merger the integration is done.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x FY26 consolidated book (${n2(X.own.pbNow)}x on the later published book) and ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E EPS, ${pc(X.own.moveTrail)} above the stock's own median P/B since 2021 while the other PSU banks are ${pc(SET.move)}. Profit falls in FY27E (recoveries fade, ECL starts) and ROE settles near 13%, roughly the cost of equity. The rule gives {{dcf.tp|inr}}, ${pc((V.tp / tpMed - 1) * 100)} below the street median of ₹${n0(tpMed)}; we would underwrite ~₹${uw}, about the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Deposit growth catches up with loans (FCNR, CASA) without a jump in funding cost', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['ECL transition absorbed with less than the ~₹6,000 cr management expects', 'Low-Medium', 'Final RBI ECL rules and the bank\'s transition choice'],
      ['ROE holds at 15%+ after recoveries normalise', 'Low-Medium', 'Core profit excluding recoveries and tax refunds'],
      [`A price fall toward ~₹${n0(buyBelow)}`, '–', 'At that level our rule gives a BUY'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Farm-loan stress (agri GNPA 7.5%; loan waivers) and MSME slippage', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['Deposit squeeze forces costlier bulk deposits or slower loan growth', 'Medium', 'NIM and growth; in our bear case'],
      ['Government policy: directed lending, a share sale (OFS) or a dividend call', 'Medium', 'Minority returns; supply overhang'],
      ['Wage revision for PSU bank staff', 'Medium', 'Opex; not in our numbers beyond trend'],
      ['PSU bank multiples revert to their medians (no set factor)', 'Medium', `At ${n2(PB21.med)}x Sep-28E book: ~₹${n0(PB21.med * bvSep28)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule and our judgement differ.** The rule (own history since Apr-2021 × PSU-set move) gives ₹${n0(V.tp)}; every variant we tried gives ₹${n0(Math.min(...X.sensRows.map(r => r[2])))}-${n0(Math.max(...X.sensRows.map(r => r[2])))}. Because that history includes the post-merger years of 6% ROE, we would underwrite ~₹${uw} (own median since the Apr-2024 re-rating), which is a HOLD at ₹${n1(price)}. The rule gives SELL at any price above ~₹${n0(sellAbove)}; we would not short it, but we would not buy it here.`,
      `**Biggest swing factors:** the P/B multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and deposit growth.`,
      '**Portfolio fit:** investors who want PSU-bank exposure get a cleaner balance sheet here than at most peers, but at a premium to the group; new money should wait for a lower price or for proof that ROE holds after ECL.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net NPA, Q1FY27', v: `${Q1.nnpa}%`, d: '0.62% a year earlier' },
      { k: 'Deposit growth, Q1FY27', v: `${Q1.depYoY}%`, d: `loans +${Q1.advYoY}%` },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `rule: ${pbMult}x Sep-28E` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}} · underwrite ~₹${uw}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans made by the bank, net of provisions. Our model calls this "AUM".'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ total deposits.'],
      ['RAM', 'Retail, agriculture and MSME loans: the smaller-ticket book, as opposed to large corporates.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Other income', 'Fees, treasury (investment) gains, recoveries from written-off loans and interest on income-tax refunds.'],
      ['Technical write-off', 'A bad loan removed from the books (fully provided) while recovery efforts continue; later recoveries come back as other income.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions for bad loans ÷ average advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage = provisions ÷ gross NPA.'],
      ['Slippage, SMA', 'Loans that became NPA in the period; special-mention accounts are loans overdue but not yet NPA.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a loan defaults; Indian banks move to it from 1-Apr-2027.'],
      ['CRAR, CET1, AT1', 'Capital ÷ risk-weighted assets; CET1 is core equity capital; AT1 are perpetual bonds that count as Tier 1.'],
      ['QIP', 'Qualified institutions placement: a share sale to institutional investors only.'],
      ['MPS', 'Minimum public shareholding: listed companies must have at least 25% of shares held by the public.'],
      ['OFS', 'Offer for sale: a promoter (here the Government) selling shares through the exchange.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': 'First full year after the Apr-2020 amalgamation of Andhra Bank and Corporation Bank; first profit after losses in FY18-FY20. Shares 342 → 641 cr.',
  'netWorth@FY22': 'Includes ₹1,447 cr from the May-2021 QIP (42.8 cr shares at ₹33.82).',
  'netWorth@FY24': 'Includes ₹8,000 cr from the Aug-2023 and Feb-2024 QIPs (79.9 cr shares).',
  'otherIncome@FY26': 'Standalone other income included ₹3,997 cr of recoveries from written-off loans and ₹1,622 cr of interest on income-tax refunds.',
  'provisions@FY26': 'Unusually low (credit cost 0.23%, company basis); includes a ₹700 cr one-time additional provision in Q4FY26.',
  'provisions@FY27E': 'Includes ~₹3,400 cr of ECL top-up (and ~₹2,600 cr in FY28E): our phasing of management\'s ~₹6,000 cr.',
  'pat@FY27E': 'Profit falls as recoveries normalise and ECL provisions start.',
};

module.exports = { risks, glossary, statementNotes };
