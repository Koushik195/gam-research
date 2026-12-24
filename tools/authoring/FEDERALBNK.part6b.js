// Federal Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./FEDERALBNK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, fin, n0, n1, n2, pc, price, pbMult, bvSep28, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, mv, Q1, tpMed, SET } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a bank we like, at a price we do not',
  blocks: [
    { callout: `**What you are buying:** a 95-year-old, widely held private bank with a rare NRI deposit franchise, a decade-low net NPA (0.18%), 17% CRAR, improving margins and costs under a credible CEO, and a large new shareholder (Blackstone) paying ₹227 a share. Profit should grow ~20% in FY27E and ~15% a year after.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x trailing book and ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E EPS, for a ~12% ROE. That is ${pc(X.own.moveTrail)} above the stock's own median P/B since 2021. Our ${pbMult}x Sep-28E book already credits the mid-size set's ${pc(SET.move)} re-rating; it still gives {{dcf.tp|inr}}, ${pc((V.tp / tpMed - 1) * 100)} below the street median of ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM holds at 3.3%+ after deposit repricing ends, as the mix shifts to commercial banking, gold and cards', 'Medium', 'Q2FY27 results (due by mid-November 2026) and Q3'],
      ['ROA reaches ~1.4% (ROE 14%+) by FY28, as Breakthrough 4.0 targets imply', 'Medium', 'Cost-to-income toward 50%; fee growth ~20%'],
      ['A price fall toward ~₹' + n0(buyBelow), '–', 'At that level our rule gives a BUY'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['MSME / agri / MFI stress lifts credit cost toward 90bp', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['ECL transition costs more than the ₹456 cr floating buffer', 'Medium', 'One-time hit to book; not in our numbers'],
      ['Gulf slowdown or oil shock cuts remittances and NR deposits', 'Low-Medium', 'Funding cost and fee income'],
      ['Mid-size bank multiples revert to their medians (no set factor)', 'Medium', `At ${n2(X.PB21.med)}x Sep-28E book: ~₹${n0(X.PB21.med * bvSep28)}`],
      ['Integration or pricing risk in the Standard Chartered card book', 'Medium', 'Unsecured credit cost; terms not disclosed'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**This is a marginal SELL.** The target is ₹${n0(V.tp)} against a CMP of ₹${n1(price)}; below a price of ~₹${n0(sellAbove)} our rule would give HOLD, so the rating flips on a small move. On the five-year window instead of since-Apr-2021 the same rule gives ~₹${n0(X.sensRows[1][2])} (HOLD). We would not short it; we would not buy it here.`,
      `**Biggest swing factors:** the P/B multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and NIM.`,
      '**Portfolio fit:** a quality mid-size bank for investors who already own it can be held for the franchise; new money should wait for a better price or for ROE to reach 14%.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net NPA, Q1FY27', v: '0.18%', d: '0.48% a year earlier' },
      { k: 'NIM, Q1FY27', v: '3.33%', d: '2.94% a year earlier' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `our multiple: ${pbMult}x Sep-28E` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans made by the bank, net of provisions. Our model calls this "AUM".'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ total deposits.'],
      ['NR / NRE deposits', 'Deposits from Non-Resident Indians; NRE accounts are rupee accounts funded from abroad.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Cost of funds / deposits', 'Interest expended ÷ average funding (deposits + borrowings) / ÷ average deposits.'],
      ['Other income', 'Fees, commissions, forex income, treasury (investment) gains and recoveries from written-off loans.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions for bad loans ÷ average advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage = provisions ÷ gross NPA.'],
      ['Slippage', 'Loans that became NPA during the period.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a loan defaults; Indian banks are moving to it.'],
      ['CRAR, Tier 1, RWA', 'Capital ÷ risk-weighted assets; Tier 1 is core capital (equity and reserves); RWA weights each asset by its risk.'],
      ['CRR, SLR, LCR', 'Cash reserve ratio (cash kept with the RBI), statutory liquidity ratio (government securities held), liquidity coverage ratio (liquid assets ÷ 30-day stressed outflows).'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
      ['Warrant', 'A right to buy a new share at a fixed price; here 25% paid upfront and 75% on conversion within 18 months.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY23': 'Profit +61%: credit cost fell to 0.48% of advances and NII rose 22% as loan yields repriced with rates.',
  'aum@FY24': 'Advances +20%; equity capital rose from ₹423 cr to ₹487 cr (share issue in FY24).',
  'provisions@FY24': 'Provisions only ₹260 cr (0.13% of advances): recoveries and upgrades; an unusually low year.',
  'interest@FY25': 'Interest expended +22%: deposit costs peaked (cost of funds 5.9% on our basis).',
  'nii@FY26': 'Includes ₹456 cr interest on an income-tax refund (Q4FY26).',
  'provisions@FY26': 'Includes a ₹456 cr floating NPA provision created in Q4FY26 as an ECL buffer.',
  'netWorth@FY26': 'Includes ₹1,549 cr received on the Blackstone warrants (25% of ₹6,196 cr).',
  'netWorth@FY28E': 'Adds ₹4,647 cr on conversion of the warrants (27.3 cr shares at ₹227).',
  'eps@FY28E': 'EPS growth muted by ~10% more shares from the warrant conversion.',
};

module.exports = { risks, glossary, statementNotes };
