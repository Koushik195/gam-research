// Kotak Mahindra Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./KOTAKBANK.ctx');
const { ruleText, buyBelow: buyAt } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, rating, sellAbove, Q1, tpMed, SET, SOTP, SUBS, pbCore, coreNow, fwdConsNow, own, sensRows } = X;
const sb = SOTP.base, buyLine = buyAt(V.tp);
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a high-quality group at a fair-to-cheap price, but only just a BUY',
  blocks: [
    { callout: `**What you are buying:** India's fourth-largest private bank, with a ~2% ROA, net NPA of 0.27%, CET1 of ${Q1.cet1Sa}% and a 4.5% margin, plus a set of broking, fund, insurance and car-loan businesses that earned ~27% of FY26 group profit. Group profit should grow ~12-15% a year; book value per share ~12%.` },
    { callout: `**What you are paying:** ${n2(fwdConsNow)}x our FY28E group book, or ${n2(coreNow)}x core bank book once the subsidiaries are valued at the street's ₹${n0(SUBS)}. That is below the stock's own history: its standalone P/B is ${pc(own.moveTrail)} against its median since 2021, more than the large-four set's ${pc(SET.move)}. Our ${pbCore}x core multiple already includes that set de-rating. Our target is ${pc((V.tp / tpMed - 1) * 100)} vs the street median of ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A strong, early CEO appointment (internal continuity or a respected outsider)', 'Medium-High', 'Board / RBI announcement before 31-Dec-2026'],
      ['Capital put to work: faster growth, acquisitions, or a higher payout', 'Medium', 'Deutsche closing (Sep-2027); dividend policy'],
      ['Unsecured retail and cards grow again, NIM back toward 4.7%+', 'Medium', 'Q2-Q3FY27 results'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A difficult CEO transition, or a successor the market doubts', 'Medium', 'Multiple: each 0.1x of core P/B ≈ ₹' + n0(0.1 * sb.core) + ' a share'],
      ['Another regulatory action (IT, KYC, cards)', 'Low', 'The 2024 order cost ~10 months of digital growth and a de-rating'],
      ['CASA keeps falling; deposit competition raises funding costs', 'Medium', 'NIM; in our bear case'],
      ['Vehicle, SME or microfinance stress lifts credit cost', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['Capital-market slowdown hits broking, AMC and investment banking', 'Medium', 'Subsidiary profit and value (ICICI Direct\'s ₹127 a share: ~₹' + n0(sensRows[6][1]) + ')'],
      ['ECL transition', 'Certain, timing open', 'Under 2% of net worth one-time; +12-15bp credit cost; not in our numbers'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**This is a marginal BUY.** The target is ₹${n0(V.tp)} against a CMP of ₹${n0(price)}; above a price of ~₹${n1(buyLine)} our rule would give HOLD. On the five-year window instead of since-Apr-2021 the same rule gives ~₹${n0(sensRows[1][1])} (HOLD), and the rule as written (as-traded standalone P/B, no SOTP) gives ~₹${n0(sensRows[0][1])} (HOLD). Reviewers should read this as "attractive, not compelling".`,
      `**Biggest swing factors:** the core multiple (0.1x ≈ ₹${n0(0.1 * sb.core)} a share), the value of the subsidiaries (₹127-181 a share across brokers) and the CEO choice.`,
      '**Portfolio fit:** a lower-risk way to own Indian banking and capital markets together; the return depends on management using its capital, which a new CEO may or may not prioritise.',
      `**Sell discipline:** above ~₹${n0(sellAbove)} our rule gives SELL.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'CET1, Jun-2026', v: `${Q1.cet1Sa}%`, d: '8% regulatory floor incl. buffer' },
      { k: 'Net NPA, Q1FY27', v: '0.27%', d: 'PCR 78%' },
      { k: 'ROE, FY28E (group)', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Core bank P/B, FY28E', v: `${n2(coreNow)}x`, d: `our multiple: ${pbCore}x Sep-28E` },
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
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Cost of funds', 'Interest expended ÷ average funding (deposits + borrowings).'],
      ['Other income', 'Fees, commissions, treasury gains; in the group accounts also broking, fund-management and insurance premium income.'],
      ['Credit cost', 'Provisions for bad loans ÷ average advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage = provisions ÷ gross NPA.'],
      ['Slippage, SMA-2', 'Loans that became NPA in the period; SMA-2 = loans 61-90 days overdue.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a default; Indian banks are moving to it.'],
      ['CAR, CET1, RWA', 'Capital ÷ risk-weighted assets; CET1 is core equity capital; RWA weights each asset by its risk.'],
      ['Core book', 'Standalone book value less what the bank paid for its subsidiaries, so they are not counted twice in a sum of the parts.'],
      ['SOTP, holding discount', 'Sum of the parts: each business valued separately and added up; the discount reflects that the subsidiaries are owned through the bank, not directly.'],
      ['VNB, embedded value', 'Life insurance: value of new business written in the year; embedded value = net worth plus the value of in-force policies.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY25': 'Includes the ₹3,013 cr post-tax gain on selling 70% of Kotak General Insurance (Q1FY25); ₹19,113 cr excluding it.',
  'pat@FY26': 'Includes ₹185 cr gain on the Infina stake sale; flat on FY25 excluding one-offs as NIM fell after the repo cuts.',
  'nii@FY26': 'Bank NIM fell from 4.96% to 4.60% after 100bp of repo cuts; 63% of loans repo-linked.',
  'eps@FY26': 'Post-split (1:5, Jan-2026) basis throughout.',
  'provisions@FY27E': 'Lower: Q1FY27 credit cost 46bp vs 93bp a year earlier.',
  'provisions@FY28E': 'Credit cost assumed to rise to 0.68%, partly for the ECL transition (management: +12-15bp once implemented).',
};

module.exports = { risks, glossary, statementNotes };
