// IFCI report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./IFCI.ctx');
const { ruleText } = require('../../src/ratings');
const { V, SH, n0, n1, n2, price, pbMult, fwdPbNow, trailPb, navPs, pNav, rating, buyBelow, sellAbove, shares, TAX, SENS } = X;
const per100 = SH.nseSharesApprox * 100 * (1 - TAX) * SH.stake / 100 / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a ${rating}: the NSE story is now in the price and in the book`,
  blocks: [
    { callout: `**What you are buying:** 52.86% of StockHolding (custody, depository, e-stamping, and ~10.4 cr NSE shares plus ~₹1,100 cr of IPO cash after the offer for sale), attached to a parent that cannot lend (CRAR −17.6%), carries ~₹3,500 cr of ~11.5% debt and ₹3,522 cr of gross NPAs, pays no dividend, and is 72.6% owned by a government that recapitalises it by issuing itself shares. Owners' ROE is ~2%.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n2(trailPb)}x FY26 book, ${n2(fwdPbNow)}x our FY28E book and ${n2(pNav)}x net asset value with NSE at its 30-Sep price (₹${n1(navPs)}). Our ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}) and a ${rating}. ${ruleText.replace('12−month', '12-month')} On the rule the stock would be a HOLD only below ~₹${n0(sellAbove)} and a BUY below ~₹${n0(buyBelow)}. Every sensitivity row is below the price (highest: no sector factor, ₹${SENS[5].tp}). Read honestly: the size of the downside depends on the sector factor (government financiers −39% over the window), but the direction does not.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NSE re-rates sharply', 'Unknowable', `Each ₹100 on NSE ≈ ₹${n1(per100)} on IFCI's book a share`],
      ['A consolidation swap ratio that favours IFCI\'s minorities', 'Low-Medium', 'Valuation reports, DFS/RBI/NCLT approvals'],
      ['SHCIL pays out its IPO cash as a special dividend', 'Low-Medium', 'IFCI would receive 52.86%: ~₹580 cr before tax'],
      ['Large recoveries from the NPA pool', 'Low', 'Write-backs; NARCL security receipts'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['NSE falls from its listing price', 'Medium', `₹${n1(per100)} of book a share per ₹100`],
      ['More GoI equity at market prices', 'Medium', 'Dilution; the capital ratio is still negative'],
      ['Consolidation on terms set by the majority owner', 'Medium', 'SHCIL\'s other holders (banks, insurers) get IFCI shares; value may not move to IFCI\'s minorities'],
      ['Further write-offs or legal costs on the legacy book', 'Medium', 'FY26 precedent: ₹279 cr standalone impairment'],
      ['Retail momentum unwinds', 'High', 'The stock fell from ₹101 (4-Sep) to ₹69 (30-Sep) in four weeks'],
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['DFI', 'Development finance institution: a state-backed long-term lender to industry or infrastructure (IFCI 1948; NaBFID 2021).'],
      ['SHCIL / StockHolding', 'Stock Holding Corporation of India: custodian, depository participant and e-stamping record-keeper; 52.86% owned by IFCI.'],
      ['NSE', 'National Stock Exchange of India; listed on BSE on 24-Sep-2026 after an IPO at ₹1,785 that was entirely an offer for sale.'],
      ['Offer for sale (OFS)', 'Existing shareholders sell shares in an IPO; the company receives nothing.'],
      ['FVTOCI / OCI', 'Fair value through other comprehensive income: gains on such investments go straight to equity, not to profit.'],
      ['Non-controlling interest (minorities)', 'The share of a subsidiary\'s profit and equity that belongs to its other shareholders (47.14% of SHCIL).'],
      ['Earning assets', 'Our "AUM" for IFCI: cash, bank deposits, loans and investments.'],
      ['Gross / net NPA', 'Non-performing loans before / after provisions.'],
      ['CRAR', 'Capital to risk-weighted assets; NBFC minimum 15%. IFCI\'s is negative.'],
      ['Stage 3, ECL', 'Ind AS 109: credit-impaired loans; expected credit loss provisions.'],
      ['Net asset value (NAV)', 'Owners\' book with the NSE stake at market value, after tax.'],
      ['P/B, justified P/B', 'Price ÷ book value per share; justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of profit above the cost of equity.'],
      ['Turnaround window', 'House rule: after loss years, the own valuation window starts on 1 April after the first full profit year (here 1-Apr-2024).'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': 'Owners\' loss ₹1,942 cr: provisions on corporate loans.',
  'pat@FY22': 'Owners\' loss ₹1,831 cr; fresh lending stopped.',
  'pat@FY23': 'Owners\' loss ₹208 cr.',
  'pat@FY24': 'First full profit year since FY18: impairment write-back ₹294 cr.',
  'pat@FY25': 'Write-back ₹225 cr; tax 53% (DTA write-down).',
  'pat@FY26': 'Standalone impairment ₹279 cr; NSE dividend up (dividends ₹390 cr); tax 17%.',
  'netWorth@FY25': '+₹3,512 cr owners\' OCI: NSE stake marked up (₹7,157 cr gain at 100%); ₹500 cr GoI allotment (Feb-2025).',
  'netWorth@FY27E': 'GAM: + ₹2,333 cr NSE re-mark to the 30-Sep-2026 close (owners\' share, after tax).',
  'aum@FY25': '+47%: NSE stake marked up through OCI.',
  'aum@FY27E': 'GAM: +₹5,190 cr NSE re-mark plus 3% organic.',
  'provisions@FY26': 'Charge ₹261 cr (standalone ₹279 cr) after write-backs in FY24-25.',
  'borrowings@FY25': 'Bonds repaid (−₹1,653 cr).',
  'pat@Q2FY26': 'NSE dividend quarter.',
  'pat@Q1FY27': 'Write-back ₹44.6 cr; revenue −20% (fair-value loss).',
  'pat@FY27E': 'GAM: no impairment; fees and dividends ~₹1,440 cr; minorities 52%.',
};

module.exports = { risks, glossary, statementNotes };
