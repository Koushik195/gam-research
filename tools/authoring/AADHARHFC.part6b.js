// Aadhar Housing Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./AADHARHFC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, price, pbMult, bvSep28, fwdPbNow, trailPb, PBW, rating, buyBelow, sellAbove, mv, SENS, AXDI_SH, CONS } = X;
const m5 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of margin as % of FY28E profit
const MU = AS.valuation.blend.methods[0].multiple;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a very good lender at a fair price; the sector, not the company, sets the multiple',
  blocks: [
    { callout: `**What you are buying:** the largest affordable-housing lender in India, with a 5.8% spread, ~0.25% loan losses, a 4%+ ROA, AA+ funding and more capital than it needs. Profit and book compound at ~18% a year; management has met its guidance. The owner is Blackstone, now through younger funds.` },
    { callout: `**What you are paying:** ${n1(trailPb)}x trailing book and ${n1(fwdPbNow)}x our FY28E book for a ~16% ROE against a ${n1(V.ke)}% cost of equity. That is below Aadhar's own history (${PBW.med}x forward since Nov-2024) but the whole housing-finance group has de-rated by more. The street's method at our derived multiple gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}; justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) agree that the price is about fair. The street (median ₹${CONS.medianTp}) is ~${Math.round((CONS.medianTp / price - 1) * 100)}% higher because it does not adjust for the sector de-rating.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Affordable-HFC multiples recover toward their 2025 medians (our bull multiple ' + MU.bull + 'x)', 'Medium', 'Peer P/B vs medians; Aavas, Home First, Aptus results'],
      ['Capital returned (dividend or buyback), lifting ROE toward ~17-18%', 'Low', 'Board decisions; CFO says no plan (Jul-2026)'],
      ['Disbursement growth of 20%+ in Q2-Q4 with credit cost back to 23-25bp', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      [`A price fall to ~₹${n0(buyBelow)} or below (our buy-below level)`, 'Medium', 'Price'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Competition from banks, small finance banks and prime lenders\' near-prime units cuts yields', 'Medium', `Each 10bp of margin is ~${n1(m5)}% of FY28E profit; bear case (yield −25bp, growth −5pp) target {{scen.bear.tp|inr}}`],
      ['Stress in informal incomes (slowdown, policy shock) lifts losses', 'Low-Medium', 'Bear case: credit cost +25bp (~0.5% of AUM)'],
      [`Block sale by AXDI (${n1(AXDI_SH)} cr shares) or a later Blackstone exit`, 'Medium', 'Price resets at each block; ~2 months of average trading for AXDI\'s stake'],
      ['The sector de-rates further', 'Medium', `At ${MU.bear}x Sep-28E book: ~₹${n0(MU.bear * bvSep28)}`],
      ['Rising rates squeeze the spread before the PLR is reset', 'Low-Medium', '78% of borrowings float; repricing lags by one or two quarters'],
      ['Regulatory change on assignments or LAP (e.g. limits on upfront gains)', 'Low', 'Fees ~14% of PBT at risk in the extreme'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would buy below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.** The rating is sensitive to the window used for the multiple: the last-12-month window gives ₹${n0(SENS[3].tp)} (${SENS[3].rating}); including Bajaj Housing in the set gives ₹${n0(SENS[1].tp)} (${SENS[1].rating}).`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n1(0.1 * bvSep28)} a share) and margin (10bp ≈ ${n1(m5)}% of FY28E profit). Credit cost matters only in a real downturn.`,
      '**Portfolio fit:** a steady compounder for investors who want exposure to low-income housing with a clean operator; the upside case is a sector re-rating, not an earnings surprise.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Spread, Jun-2026', v: '5.8%', d: 'yield 13.5%, cost 7.7%' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `median since Nov-2024 ${PBW.med}x` },
      { k: 'Housing-finance set vs its median', v: `${Math.round(X.setPbW)}%`, d: 'P/B, same window' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HFC', 'Housing-finance company: a non-bank lender specialising in home loans, regulated by the RBI and supervised by the National Housing Bank (NHB).'],
      ['Affordable housing finance', 'Small home loans (here under ₹15 lakh) to low-income households, often with informal incomes.'],
      ['EWS / LIG', 'Economically weaker section / low-income group: government income bands used for housing subsidies.'],
      ['PMAY', 'Pradhan Mantri Awas Yojana: the government housing scheme that subsidises interest on small home loans.'],
      ['AUM / loan assets', 'Assets under management: all loans Aadhar manages, including those assigned to banks that it still services. Loan assets: loans on its own balance sheet (~81% of AUM).'],
      ['Direct assignment', 'Selling a pool of loans to a bank while continuing to collect the instalments; Aadhar books the present value of its retained interest margin upfront.'],
      ['LAP', 'Loan against property: a loan secured on a home the borrower already owns.'],
      ['Spread, NII, NTI, NIM', 'Portfolio yield minus cost of borrowing; net interest income; net total income (NII + fees); NII ÷ average AUM in our model.'],
      ['PLR', 'Prime lending rate: Aadhar\'s reference rate for its floating-rate loans.'],
      ['BT-out', 'Balance transfer: a borrower refinances the loan with another lender.'],
      ['Credit cost', 'Loan losses and provisions ÷ average AUM.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, non-performing (90+ days). ECL = expected credit loss provisions.'],
      ['GNPA / NNPA', 'Gross / net non-performing assets (Stage 3) as % of loans.'],
      ['CRAR, Tier 1', 'Capital ÷ risk-weighted assets (minimum 15% for HFCs); Tier 1 is the core equity part.'],
      ['SAST, open offer', 'SEBI takeover rules: a buyer acquiring control must offer to buy at least 26% more from the public at a regulated minimum price.'],
      ['ROA, ROE', 'Profit ÷ average assets (company: average loan assets); profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY22': '+11%: post-Covid; ₹148 bn (rounded).',
  'aum@FY23': '+16%: growth resumes; disbursements ₹5,903 cr.',
  'aum@FY24': '+23%: branch expansion (523 branches).',
  'aum@FY25': '+21%: IPO year.', 'aum@FY26': '+20%: record ₹3,087 cr Q4 disbursements; 626 branches.',
  'netWorth@FY25': '+43%: ₹1,000 cr IPO fresh issue (May-2024) plus profit.',
  'pat@FY21': '+80%: funding costs fell after the 2019 Blackstone takeover (cost of funds 8.9% to 8.2% on our basis).',
  'pat@FY24': '+38%: margin peak and low credit cost; FY23 carried a ₹25 cr exceptional charge.',
  'pat@FY26': '+20%; ₹1,108 cr before the ₹12 cr (after-tax) Labour Code charge.',
  'provisions@FY24': '−16%: benign credit.', 'provisions@FY26': '+19%: in line with AUM.',
  'roe@FY24': 'Peak 18.4%, before IPO equity.', 'roe@FY25': 'Diluted by the IPO\'s ₹1,000 cr.',
  'feeIncome@FY25': 'Upfront assignment income ₹167 cr + other fees ₹201 cr.', 'feeIncome@FY26': 'Upfront assignment income ₹201 cr + other fees ₹226 cr.',
  'aum@FY27E': 'GAM: +19%, a point below ~20% guidance after a soft Q1.',
  'provisions@FY27E': 'GAM: 26bp of AUM vs 23-25bp guidance (Q1: ~41bp, seasonal).',
  'pat@FY27E': 'GAM: in line with the street (₹1,290-1,302 cr).',
  'creditCost@FY23': 'Inflated by the rounded FY22 AUM in the average.',
  'pat@Q1FY27': '+19%: credit cost ~41bp (seasonal) and ₹14 cr ESOP charge.',
  'pat@Q4FY26': '+27%: record disbursements and ₹70 cr upfront assignment income.',
  'expenses@Q1FY27': '+20%: ESOP charge and a seasonal rise in credit cost.',
};

module.exports = { risks, glossary, statementNotes };
