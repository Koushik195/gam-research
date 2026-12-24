// HDFC Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./HDFCBANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, MU, n0, n1, n2, pc, price, pbMult, bvSep28, coreMult, subsNet, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, Q1, K, tpMed, SET, own, sensRows } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - 0.248) / F.patAttrib[1] * 100;
const coreNowX = MU.coreNow / F.bvps[1];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a franchise bank priced as if the merger were a permanent impairment',
  blocks: [
    { callout: `**What you are buying:** India's largest private bank, ₹31.7 lakh crore of deposits growing ~15% a year, gross NPA ${K[2].gnpa}% and net ${K[2].nnpa}%, CRAR ${K[2].crar}%, ₹21,400 cr of floating provisions, ROE ~14%, and stakes in five financial subsidiaries (three listed) worth ~₹${n0(MU.subsMktNet / 0.8)} a share at market. Profit should grow ~13-14% a year from FY28E once the FY26 one-offs drop out.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x FY26 book and ${n2(fwdPbNow)}x our FY28E book with the subsidiaries; ${n2(coreNowX)}x for the bank alone; ${n1(pe27)}x FY27E EPS. That is ${pc(own.moveTrail)} below the stock's own median P/B since 2021, against ${pc(SET.move)} for the other large banks. Our ${coreMult}x core multiple keeps the whole sector de-rating; it still gives {{dcf.tp|inr}}, ${pc((V.tp / tpMed - 1) * 100)} vs the street median of ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM turns up as ₹40-50k cr of >7% borrowings are replaced by deposits', 'Medium', 'Q2FY27 results (due mid-October 2026) and Q3; borrowings ÷ liabilities'],
      ['MD & CEO reappointed and the new Chairman settles in', 'Medium-High', 'Board announcement; RBI approval'],
      ['Loan growth above the system with retail mix rebuilding toward ~60%', 'Medium', 'Retail share of advances (52% at Jun-2026)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['NIM keeps falling as retail share slips and rate cuts reprice loans faster than deposits', 'Medium', `Each 10bp of NII ÷ advances is ~₹${n0(F.avgAum[1] * 0.001 * 0.752)} cr of FY28E profit (~${n1(cc10)}%)`],
      ['Credit cost rises (unsecured retail, agriculture) or the ECL switch in Apr-2027 costs more than the buffers', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['New governance or conduct findings (DIFC branch, board)', 'Low', 'Would keep the multiple at post-merger lows; no amount can be estimated'],
      ['The market keeps pricing the bank at today\'s core multiple', 'Medium', `At ${n2(coreNowX)}x core: ~₹${n0(sensRows[5][2])}`],
      ['Subsidiary values fall (HDFC Life, HDFC AMC, HDB)', 'Medium', 'Each ₹10 a share of gross subsidiary value is ₹8 on our target'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Not a marginal call.** The rating stays BUY up to a price of ~₹${n0(buyBelow)}; HOLD from there to ~₹${n0(sellAbove)}. Even our bear case ({{scen.bear.tp|inr}}, core at the post-merger lower quartile cut by the sector de-rating, subsidiaries at 80% of market) is above the current price, because the market already values the bank alone at ${n2(coreNowX)}x book.`,
      `**Biggest swing factors:** the core multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), NIM, and the subsidiary values (₹${n0(subsNet)} a share after the discount, ${pc(subsNet / V.tp * 100)} of the target).`,
      '**Portfolio fit:** a core holding for investors who want India\'s deposit franchise at a cyclical-low multiple; the payback needs patience (NIM recovery is a FY28 story).',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net NPA, Q1FY27', v: `${K[2].nnpa}%`, d: `gross ${K[2].gnpa}%` },
      { k: 'Deposits growth, Q1FY27', v: `${Q1.depYoY}%`, d: `loan-to-deposit ${Q1.ldr}%` },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Bank alone ÷ FY28E book', v: `${n2(coreNowX)}x`, d: `our multiple: ${coreMult}x Sep-28E` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans made by the bank, net of provisions. Our model calls this "AUM".'],
      ['Standalone / consolidated', 'Standalone covers the bank alone; consolidated adds the subsidiaries line by line. We model standalone and add the subsidiaries in the sum of the parts.'],
      ['Sum of the parts (SOTP)', 'Valuing each business separately and adding them up; here the bank on P/B plus the stakes in subsidiaries.'],
      ['Holding discount', 'A cut to the value of stakes held through a parent, because the parent\'s shareholders cannot sell them directly.'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ total deposits.'],
      ['LDR (CD ratio)', 'Loan-to-deposit ratio: advances ÷ deposits.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Cost of funds', 'Interest expended ÷ average funding (deposits + borrowings).'],
      ['Other income', 'Fees, commissions, forex income, treasury (investment) gains, recoveries from written-off loans and, in FY26, the gain on selling HDB Financial shares.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions for bad loans ÷ average advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage = provisions ÷ gross NPA.'],
      ['Floating / contingent provisions', 'Provisions not tied to a specific bad loan, held as a buffer against future losses.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a loan defaults; Indian banks move to it from 1-Apr-2027.'],
      ['CRAR, CET1, Tier 1', 'Capital ÷ risk-weighted assets; CET1 is common equity; Tier 1 adds other permanent capital.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY24': 'Advances +55%: HDFC Ltd merged in on 1-Jul-2023, adding its mortgage book (₹16.0 to ₹24.8 lakh cr).',
  'netWorth@FY24': 'Equity ₹2.80 to ₹4.40 lakh cr and shares 558 to 760 cr (₹1 face value) from the merger share issue.',
  'provisions@FY24': 'Provisions ₹23,492 cr (1.15% of average advances), the highest in the window.',
  'pat@FY24': 'Tax rate only 14.2% (₹10,083 cr on PBT of ₹70,895 cr, AR FY26 ten-year highlights) against ~24% in other years.',
  'otherIncome@FY26': 'Includes the ₹9,179 cr gain on selling HDB Financial shares in its IPO (Jul-2025).',
  'provisions@FY26': 'Includes a ₹9,000 cr floating provision and a ₹1,700 cr contingent provision made in Q1FY26.',
  'pat@FY26': 'Helped by the HDB gain, offset by the floating and contingent provisions; includes a ₹1,144 cr tax write-back.',
  'eps@FY26': 'Per-share figures for all years adjusted for the 1:1 bonus issue (allotted 28-Aug-2025).',
  'pat@FY27E': 'Growth of ~7% only: FY26 had the HDB gain, net of the extra provisions; adjusted growth is higher.',
};

module.exports = { risks, glossary, statementNotes };
