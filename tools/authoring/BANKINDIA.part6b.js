// Bank of India report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./BANKINDIA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, pbMult, bvSep28, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, Q1, tpMed, SET } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: the clean-up is done and the price is fair; the re-rating needs a better margin',
  blocks: [
    { callout: `**What you are buying:** A public-sector bank with ₹${n1(Q1.globalBusiness / 100000)} lakh cr of global business, with its bad-loan problem largely behind it (GNPA ${Q1.gnpaPct}%, NNPA ${Q1.nnpaPct}%, PCR ${Q1.pcr}%), CET1 ${Q1.cet1Sa}%, no equity need, and gross advances up 18.6% in the year to Jun-2026. Profit should rise ~19% in FY27E and 5-7% a year after as credit cost normalises.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x trailing consolidated book and ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E EPS, for a ~12-13% ROE against a 13.7% cost of equity. The PSU set trades ${pc(SET.move)} against its own history, so the sector has not re-rated; our ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, ${pc((V.tp / tpMed - 1) * 100)} vs the street median of ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM recovers to the guided 2.55-2.60% despite 66% repo-linked loans', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['ROA stays at 1%+ without recoveries and treasury gains', 'Medium', 'Core fee income; cost-to-income at 48-49%'],
      ['PSU banks re-rate against their own history (set move turns strongly positive)', 'Low-Medium', 'The PSU set table in our valuation'],
      [`A price fall toward ~₹${n0(buyBelow)}`, '–', 'At that level our rule gives a BUY'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['West Asia disruption turns MSME and overseas stress into slippages', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['Rate cuts compress the margin (66% repo-linked domestic loans)', 'Medium', 'NII; our bear case cuts yield 20bp'],
      ['Written-off recoveries fade faster', 'Medium', '₹2,674 cr in FY26, 27% of other income'],
      ['ECL transition and wage revision raise costs', 'Medium', 'One-time hit to book; staff cost is ~60% of opex'],
      ['Policy direction (directed lending, mergers, dividend demands)', 'Low-Medium', 'Government holds 73.38%'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `Our rule would give BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}. Under every variant in our sensitivity table except "large private banks as the set" the value is ₹133-147, so HOLD is robust to method choice.`,
      `**Biggest swing factors:** the P/B multiple (0.05x ≈ ₹${n0(0.05 * bvSep28)} a share), credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and NIM.`,
      '**Portfolio fit:** for investors who want PSU-bank exposure, Bank of India is a reasonable, cheap holding; we would add on weakness rather than chase it.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net NPA, Q1FY27', v: `${Q1.nnpaPct}%`, d: `${Q1.nnpaPctPrior}% a year earlier` },
      { k: 'NIM, Q1FY27', v: `${Q1.nim}%`, d: `${Q1.nimPrior}% a year earlier` },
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
      ['PSU bank', 'Public-sector bank: majority-owned by the Government of India.'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ total deposits.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['EBLR / repo-linked loans', 'Loans whose rate is reset with the RBI repo rate, so they reprice at once when rates change.'],
      ['Other income', 'Fees, commissions, forex income, treasury (investment) gains and recoveries from written-off loans.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions for bad loans ÷ average advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage incl. written-off loans.'],
      ['Slippage, SMA', 'Loans that became NPA in the period; special-mention accounts (overdue 31-90 days, early stress).'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a loan defaults; Indian banks are moving to it.'],
      ['CRAR, CET1, AT1, Tier II, RWA', 'Capital ÷ risk-weighted assets; CET1 is core equity; AT1 and Tier II are bonds that count as capital; RWA weights each asset by its risk.'],
      ['QIP, preferential issue', 'Qualified institutions placement: a share sale to institutions; preferential issue: shares sold to a named buyer (here the government).'],
      ['MPS', 'Minimum public shareholding: listed companies must have at least 25% of shares held by the public.'],
      ['ECLGS', 'Emergency Credit Line Guarantee Scheme: government-guaranteed loans to stressed MSMEs.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': 'First profit after five loss years (FY16-FY20); GNPA was still 13.8%.',
  'netWorth@FY22': 'Includes ₹3,000 cr from the government preferential issue (Jun-2021, ₹71.23 a share) and ₹2,550 cr from the Aug-2021 QIP (₹62.89).',
  'provisions@FY23': '₹7,163 cr incl. ₹1,208 cr depreciation on non-performing investments and ₹2,354 cr on standard assets and others (Q4FY23 presentation).',
  'netWorth@FY24': 'Includes ₹4,500 cr from the Dec-2023 QIP (44.9 cr shares at ₹100.20).',
  'pat@FY25': 'Tax rate fell to ~25% from ~37% in FY22-FY24.',
  'otherIncome@FY26': 'Includes ₹2,674 cr of recoveries from written-off loans and ₹1,674 cr of treasury gains (standalone); net of a ₹281 cr exceptional item (Screener).',
  'provisions@FY26': '0.44% of average advances: the lowest credit cost in our data.',
  'otherIncome@FY27E': 'We assume slower growth than the book as written-off recoveries fade.',
};

module.exports = { risks, glossary, statementNotes };
