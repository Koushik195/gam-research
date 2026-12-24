// Sammaan Capital report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./SAMMAANCAP.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, price, pbMult, bvSep28, trailPb, HPB, rating, buyBelow, sellAbove, mv, Q1, cof10, rec500, NOWARR, tpIhc, tpAt, recShare } = X;
const recTot = AS.otherIncome.reduce((a, c) => a + c, 0);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a SELL on the rule; what we would underwrite is ₹75-90, and the post-IHC market says ₹130',
  blocks: [
    { callout: `**What you are buying:** a former wholesale lender that took ₹${n0(5069 + 6499)} cr of provisions and exceptional losses in two years to clean out its legacy book, now owned ~28% by Abu Dhabi's IHC, with a clean (fully provided) ₹${n0(Q1.aum)} cr book, AA+ ratings and a plan to nearly triple AUM by FY29. The company's own projections imply ROE of 13.5% in FY28 and 16.9% in FY29.` },
    { callout: `**What you are paying:** ${n2(trailPb)}x Jun-26 book for a lender whose interest income did not cover its interest cost in Q1FY27, whose profit for two years depends on recoveries (after tax, ~${n0(recShare[0] / 100 * 10) / 10}x FY27E profit in our forecast) and whose ROE we forecast at {{F.roe.0|pct0}}-{{F.roe.2|pct0}} to FY29E against a ${n1(V.ke)}% cost of equity. At ${pbMult}x Sep-28E book (its own ${n2(HPB.med)}x median × the HFC de-rating) the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}). Justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) agree that the price is ahead of the fundamentals; the price implies a ~{{dcf.impliedRoe|pct0}} ROE for ever.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Domestic AAA rating and a stock cost of funds below 9%', 'Medium (FY28)', 'Rating actions; quarterly cost of funds (Q2FY27 results due by mid-November 2026)'],
      ['Disbursals of ~₹20,000 cr in H2FY27 with interest income covering interest cost', 'Low-Medium', 'Q3-Q4FY27 results'],
      ['Recoveries above ₹7,000 cr, in cash', 'Medium', 'Security-receipt redemptions; write-backs'],
      ['Big-5 auditor, a board majority with no link to the old book, closure of the court matters', 'Medium (FY28)', 'AGM 2027; Supreme Court orders'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The CBI probe or the Supreme Court finds against the former promoters or the company (allegations unproven today)', 'Low-Medium', 'Reputation, funding cost and possibly restatement of past transactions'],
      ['Growth too fast in LAP, developer CRE and unsecured loans', 'Medium', 'Bear case: credit cost +0.5pp, EPS FY28E ₹{{scen.bear.eps.1|n2}}, target {{scen.bear.tp|inr}}'],
      ['Funding cost stays near 10%', 'Medium', `Each 10bp is ~${n1(cof10)}% of FY28E profit`],
      ['Recoveries slower or smaller than modelled', 'Medium', `Each ₹500 cr is ~${n0(rec500)}% of FY28E profit`],
      ['IHC does not exercise the warrants', 'Low', `Less capital for growth; book per share higher (target ~₹${n0(NOWARR.tp)} on the same multiple)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make us wrong on the upside', head: ['Risk to a SELL', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The market keeps the post-IHC multiple (~0.8-0.9x forward book)', 'Medium-High', `Value ~₹${n0(tpIhc)} (HOLD)`],
      ['IHC buys more shares in the market or makes a further offer', 'Low', 'A floor near the price; the warrants already take it to ~43%'],
      ['The plan is delivered (FY29 PAT ₹4,500 cr)', 'Low', 'Bull case {{scen.bull.tp|inr}} is still below the price; at 1.0x FY29 company book the value would be ~₹189'],
    ], source: 'GAM Research; company projections (Q4FY26 earnings update p17)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**What we would underwrite: ₹75-90.** The house method gives ₹75; justified P/B on an 11% long-run ROE gives ₹${n0(mv('jpb').value)}. The post-IHC multiple (${X.SENS[1].m}x, ₹${n0(tpIhc)}) is a market regime we can see but cannot yet justify on returns. On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and stay sellers above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), the cost of funds (10bp ≈ ${n1(cof10)}% of FY28E profit) and recoveries (₹500 cr ≈ ${n0(rec500)}% of FY28E profit).`,
      `**Portfolio fit:** a special situation, not a lender to own for compounding. Investors who believe IHC will turn it into a AAA retail lender are paying today for FY29-30 returns that the company has not yet shown in any quarter.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 interest income ÷ finance cost', v: `${n0(Q1.interestIncome / Q1.financeCost * 100)}%`, d: 'core lending below break-even' },
      { k: 'Recoveries in our FY27-29E', v: `₹${n0(recTot)} cr`, d: 'company: ~₹7,000 cr "in due course"' },
      { k: 'ROE, FY28E', v: `${n1(F.roe[1])}%`, d: `cost of equity ${n1(V.ke)}%; company 13.5%` },
      { k: 'Price ÷ Jun-26 book', v: `${n2(trailPb)}x`, d: `own forward median ${n2(HPB.med)}x since 2021` },
      { k: 'Target', v: `₹${V.tp}`, d: `bull ₹${X.SC.bull.tp} · bear ₹${X.SC.bear.tp}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HFC, NBFC', 'Housing finance company; non-banking financial company. Sammaan converted from an HFC to an NBFC in Jun-2024, when it changed its name.'],
      ['IHC, Avenir', 'International Holding Company (Abu Dhabi); Avenir Investment RSC is the IHC company that bought the shares and warrants and is now the promoter.'],
      ['Preferential issue, warrants, open offer', 'New shares sold to a named buyer; rights to buy shares later at a fixed price (₹139, 25% paid upfront); an offer to buy shares from the public that Indian takeover rules require when a buyer crosses 25%.'],
      ['Legacy / wholesale book', 'Loans to developers and companies made mainly before 2019, run down and in Mar-2026 sold or fair-valued.'],
      ['ARC, security receipts (SRs)', 'Asset reconstruction company; the instruments an ARC pays with when it buys bad loans. Their value depends on what the ARC recovers.'],
      ['Recoveries', 'Money collected on loans already written off or provided for; booked as write-backs or fair-value gains.'],
      ['Management overlay', 'Provisions above what the expected-credit-loss model says, set by management judgement (₹1,850 cr in FY26).'],
      ['AUM, disbursals', 'Assets under management, incl. loans sold to banks but still serviced; new loans paid out.'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM = NII ÷ average AUM (our basis, excl. fees; the company\'s "NIM" includes fees and gains).'],
      ['Cost of funds', 'Company: interest rate on the stock of borrowings at a date. Ours: finance cost ÷ average year-end borrowings.'],
      ['Credit cost', 'Impairment on financial instruments ÷ average AUM.'],
      ['GNPA / NNPA', 'Gross / net non-performing loans (90+ days overdue) as % of loans.'],
      ['CRAR, gearing', 'Capital ÷ risk-weighted assets; borrowings ÷ net worth.'],
      ['ROA, ROE', 'Profit ÷ average AUM or assets; profit ÷ average equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Turnaround rule', 'House rule: after a loss, the multiple window can start at the first full profitable year; it does not apply here because FY27 is not complete.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Profit −46% (Screener) as the book shrank after the 2018-19 NBFC funding squeeze.',
  'pat@FY21': 'Profit −45% (Screener); the book kept shrinking.',
  'pat@FY24': '₹1,214 cr; rights issue at ₹150 (₹3,693 cr) in Feb-2024.',
  'pat@FY25': 'Loss: ₹2,333 cr one-time provision when the subsidiary\'s legacy wholesale book was moved to the parent (Q2FY25).',
  'pat@FY26': 'Loss: ₹6,499 cr exceptional loss on selling / fair-valuing ₹14,953 cr of non-core exposures and a ₹1,850 cr overlay (Q4FY26).',
  'eps@FY26': `₹${n2(X.A.eps[X.b])} on year-end shares (incl. the 33 cr issued to IHC on 31-Mar-2026); ₹−91.50 reported on weighted shares.`,
  'dps@FY25': 'No dividend for FY25 or FY26.',
  'provisions@FY25': 'Incl. the ₹2,333 cr legacy-book provision.',
  'provisions@FY26': 'Incl. the ₹1,850 cr management overlay; the ₹6,499 cr loss is in other income (exceptional).',
  'otherIncome@FY26': 'Screener nets the ₹6,499 cr exceptional loss here.',
  'aum@FY26': '−15%: the legacy book (₹20,162 cr in Dec-2025) went to an ARC or to fair value.',
  'aum@FY27E': `GAM +22%; company plan ₹70,700 cr (+33%).`,
  'otherIncome@FY27E': 'GAM: recoveries on the provided pool (pre-tax).',
  'netWorth@FY26': '+₹5,653 cr from IHC on 31-Mar-2026 (shares + 25% of the warrants), less the FY26 loss.',
  'netWorth@FY27E': 'Incl. Tranche I warrant balance (₹906 cr at ₹139).',
  'netWorth@FY28E': 'Incl. Tranche II warrant balance (₹2,291 cr at ₹139).',
  'roe@FY25': 'Loss year (legacy provision).', 'roe@FY26': 'Loss year (exceptional loss on the legacy pool).',
  'pat@Q2FY25': 'Loss: ₹2,333 cr one-time provision on the transferred legacy book.',
  'expenses@Q2FY25': 'Incl. the ₹2,333 cr legacy-book provision.',
  'pat@Q4FY26': 'Loss: ₹6,499 cr exceptional loss plus ₹2,958 cr impairment incl. the overlay.',
  'expenses@Q4FY26': 'Impairment ₹2,958 cr incl. the ₹1,850 cr overlay.',
  'sales@Q4FY26': 'Fair-value and loan-sale gains small; interest income ₹1,105 cr.',
  'pat@Q1FY27': `₹${n0(Q1.pat)} cr: ₹240 cr impairment write-back and ₹491 cr fair-value gains; interest income below finance cost.`,
  'expenses@Q1FY27': '₹1 cr: opex ₹242 cr offset by a ₹240 cr impairment write-back.',
};

module.exports = { risks, glossary, statementNotes };
