// Indian Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./INDIANB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, tpMed, SET, PB21, underwrite, sensRows } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a bank we rate highly, at a price that already says so',
  blocks: [
    { callout: '**What you are buying:** a 119-year-old, government-controlled bank with a granular ~40% CASA deposit base, 0.15% net NPA and 98% coverage, CET1 of 16.5%, a ~2.3% dividend yield and ROE of ~15% on consolidated book. Profit should grow ~7-15% a year with loans; the credit-cost windfall that drove FY22-FY25 is over.' },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x FY26 book (${n2(X.own.pbNow)}x the Jun-2026 book) and ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E EPS. On returns that is fair (the price implies a ~{{dcf.impliedRoe|pct0}} long-run ROE; we assume 14%). Against the stock's own history it is expensive: its forward P/B median since 2021 is ${n2(PB21.med)}x, and the other PSU banks moved only ${pc1(SET.move)} against their own medians. Our rule-based target {{dcf.tp|inr}} is ${pc((V.tp / tpMed - 1) * 100)} below the street median of ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['ROA holds at 1.3% through the ECL transition, with deposits growing as fast as loans', 'Medium', 'Q2FY27 results (due by mid-November 2026) and Q3; CD ratio'],
      ['Evidence that the PSU re-rating is permanent (a full cycle without a credit-cost relapse)', 'Low-Medium', 'Would justify the post-2024 window (~₹' + n0(sensRows[2][2]) + ') or our underwrite value (~₹' + n0(underwrite) + ')'],
      ['A price fall toward ~₹' + n0(buyBelow), '–', 'At that level our rule gives a BUY'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Agriculture / MSME / jewel-loan stress after tariffs, the West Asia shock or a gold-price fall', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['ECL transition charged through profit (~₹3,000 cr, PL\'s view)', 'Medium', '~₹17 a share after tax (our arithmetic); in the bear case'],
      ['A weaker PSU bank merged into Indian Bank', 'Low-Medium', 'Dilution of quality, ROE and book per share; outside management\'s control'],
      ['Rate cuts squeeze NIM (floating-rate loans reprice faster than deposits)', 'Medium', 'Each 10bp of NIM ≈ 5% of profit (our arithmetic)'],
      ['Staff-cost step-up (wage revision, pension)', 'Medium', 'Cost-to-income above the ~45% guide'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Read the SELL carefully.** It is the house rule applied as written: ${pbMult}x Sep-28E book, anchored on a forward P/B history that averaged ~0.4x in 2021-22. On the post-re-rating window (since Apr-2024) the same rule gives ~₹${n0(sensRows[2][2])} (HOLD), and on returns (justified P/B, residual income) we would underwrite ~₹${n0(underwrite)}, ${pc((underwrite / price - 1) * 100)} from the price. Above a price of ~₹${n0(sellAbove)} our rule gives SELL; we would not short a bank of this quality, and we would not add at 1.06x forward book.`,
      `**Biggest swing factors:** the P/B multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and NIM.`,
      '**Portfolio fit:** the cleanest large PSU bank for investors who want state-bank exposure; existing holders are paid a ~2.3% yield to wait, new money gets little margin of safety.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net NPA, Q1FY27', v: '0.15%', d: 'PCR 98.2%' },
      { k: 'NIM, Q1FY27', v: '3.29%', d: 'guide 3.10-3.25%' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `own median since 2021: ${n2(PB21.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `underwrite ~₹${n0(underwrite)} · bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans made by the bank, net of provisions. Our model calls this "AUM".'],
      ['PSU bank', 'Public-sector bank: a bank majority-owned by the Government of India.'],
      ['RAM', 'Retail, agriculture and MSME (micro, small and medium enterprise) loans: the bank\'s small-ticket book.'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ total deposits.'],
      ['CD ratio', 'Credit-deposit ratio: advances ÷ deposits.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Other income', 'Fees, forex, PSLC commission, treasury (investment) gains and recoveries from written-off loans.'],
      ['PSLC', 'Priority-sector lending certificate: a bank with surplus farm and small-business loans sells certificates to banks with a shortfall.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost, slippage', 'Provisions for bad loans ÷ average advances; slippage = loans that became NPA in the period ÷ advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage = provisions ÷ gross NPA (incl. technical write-offs where stated).'],
      ['SMA', 'Special mention accounts: loans 31-60 (SMA-1) or 61-90 (SMA-2) days overdue, an early warning of NPAs.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a loan defaults; RBI moves banks to it from 1-Apr-2027 (as discussed on the Q4FY26 call).'],
      ['CRAR, CET1, RWA', 'Capital ÷ risk-weighted assets; CET1 is core equity capital; RWA weights each asset by its risk.'],
      ['QIP, MPS', 'Qualified institutions placement (a share sale to institutions); minimum public shareholding (at least 25% must be held by the public).'],
      ['RRB', 'Regional rural bank, sponsored and part-owned by a commercial bank.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY21': 'First year after the Allahabad Bank amalgamation (1-Apr-2020): advances and deposits roughly doubled; earlier years are Indian Bank alone.',
  'provisions@FY22': 'Provisions 2.5% of advances: clean-up of the merged book.',
  'pat@FY24': 'Profit +51%: provisions fell from ₹9,384 cr to ₹5,920 cr; QIP of ₹4,000 cr (Dec-2023) added 10.15 cr shares.',
  'netWorth@FY22': 'Includes the ₹1,650 cr QIP of Jun-2021 (11.61 cr shares at ₹142.15).',
  'pat@FY26': 'Includes a ₹766.59 cr exceptional loss (consolidated only) on the amalgamation of the associate Saptagiri Grameena Bank into Andhra Pradesh Grameena Bank.',
  'provisions@FY26': 'Provisions 0.58% of advances; PCR 98.3%; technical write-offs of ₹6,005 cr.',
  'provisions@FY27E': 'Includes the ₹1,000 cr floating ECL provision of Q1FY27 and another ~₹750 cr assumed in FY27.',
};

module.exports = { risks, glossary, statementNotes };
