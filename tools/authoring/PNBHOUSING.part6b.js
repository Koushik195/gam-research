// PNB Housing Finance report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./PNBHOUSING.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, MU, n0, n1, n2, pc, price, pbMult, bvSep28, fwdPbNow, trailPb, rating, buyBelow, sellAbove, mv, underwrite, uwRating, Q1, tpMed } = X;
const m10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of margin as % of FY28E profit

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good lender after a hard decade, priced for returns it is not guiding to',
  blocks: [
    { callout: `**What you are buying:** a cleaned-up, well-capitalised (CRAR ${Q1.crar}%) retail mortgage lender with gross NPA under 1%, a deposit franchise, 18-20% growth guidance and a credible pivot to higher-yield Affordable and Emerging Markets loans. The legacy problems (corporate book, capital, Carlyle overhang, CEO vacancy) are resolved.` },
    { callout: `**What you are paying:** ${n1(trailPb)}x trailing book and ${n1(fwdPbNow)}x our FY28E book for an ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}} once write-backs end, against a ${n1(V.ke)}% cost of equity. The rule gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}; the rule's sector factor is distorted (see Valuation), and the value we would underwrite, ~₹${n0(underwrite)}, is still a ${uwRating}. The street (median ₹${n0(tpMed)}) assumes ROE moves to 13%+ and a 1.5x multiple.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM recovers to 3.6%+ (company basis) on Affordable mix and AAA upgrades', 'Medium', 'Q2FY27 results (due by mid-November 2026) and the next two quarters'],
      ['Affordable book grows 50%+ with 90+ delinquency under 1% as it seasons', 'Medium', 'Segment delinquency disclosures'],
      ['Capital put to work: payout or buy-back that lifts ROE toward 14%', 'Low', 'Board decisions on dividend and capital'],
      [`A price near ₹${n0(underwrite)} (our underwritten value)`, 'Low-Medium', 'Price'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Recoveries dry up faster; credit cost turns positive in FY27', 'Medium', 'Each 10bp of credit cost ≈ ₹90-100 cr of pre-tax profit (~3% of FY27E profit)'],
      ['Banks cut prime home-loan rates further; run-off rises', 'Medium', `Each 10bp of margin ≈ ${n1(m10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['Affordable (young, informal-income) book sees a delinquency cycle', 'Low-Medium', 'Bear case: credit cost +15bp'],
      ['Leadership churn again (two CEO vacancies in four years)', 'Low', 'Strategy and recovery momentum'],
      ['Sector de-rating spreads to PNBHF (its multiple is well above its own median)', 'Medium', `At its own median ${n2(MU.HPB.med)}x Sep-28E book: ~₹${n0(MU.HPB.med * bvSep28)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}), by the house rule.** ${ruleText}`,
      `**Flagged:** the rule applies a −35% housing-finance de-rating to a stock that re-rated for its own reasons; our underwritten value is ~₹${n0(underwrite)} (${pc((underwrite / price - 1) * 100)}), also a ${uwRating}. On the house target the rule would buy below ~₹${n0(buyBelow)} and sell above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), recoveries (the written-off pool of ~₹825 cr) and margin (10bp ≈ ${n1(m10)}% of FY28E profit).`,
      '**Portfolio fit:** a reasonable mortgage holding at ~1x book; at 1.5x book the price already pays for the Affordable pivot working.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross NPA, Jun-2026', v: `${Q1.gnpa}%`, d: '8.1% in Mar-2022' },
      { k: 'FY26 credit cost', v: '−0.47%', d: 'write-backs from recoveries' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `own median since 2021 ${n2(MU.HPB.med)}x` },
      { k: 'Target (rule)', v: '{{dcf.tp|inr}}', d: `underwrite ~₹${n0(underwrite)}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HFC', 'Housing-finance company: a non-bank lender specialising in home loans, regulated by the RBI and supervised by the National Housing Bank (NHB).'],
      ['Loan asset / AUM', 'Loan asset: loans on the balance sheet. AUM adds loans sold (assigned) to other lenders that PNBHF still services. This report models loan asset.'],
      ['Prime / Emerging Markets / Affordable (Roshni)', 'PNBHF\'s retail segments: large-city borrowers; tier-2/3 towns; first-time, lower-income and informal-income borrowers.'],
      ['Corporate / construction finance', 'Loans to property developers; the book that caused the FY20-23 losses, now under 1% of loans.'],
      ['Public deposits', 'Fixed deposits from the public, which some HFCs are allowed to take.'],
      ['Write-off, recovery, write-back', 'A write-off removes a bad loan from the books; later recoveries are booked as negative provisions (write-backs).'],
      ['Run-off / BT-out', 'Loans repaid or refinanced elsewhere; balance transfer = moving a home loan to another lender for a lower rate.'],
      ['Rights issue / ex-rights', 'New shares offered to existing shareholders in proportion to their holding, usually at a discount; the price falls on the ex-rights date by the value of the right.'],
      ['Share-issue-neutral', 'Restating past valuation multiples so that a share issue at a price different from the market price does not distort them.'],
      ['Preferential issue', 'New shares sold to selected investors at a price set by SEBI rules (the 2021 Carlyle-led deal).'],
      ['SAT', 'Securities Appellate Tribunal: hears appeals against SEBI orders.'],
      ['NII, NIM, spread', 'Net interest income; NII ÷ average earning assets (company) or average loans (our model); loan yield minus cost of borrowing.'],
      ['Credit cost', 'Provisions and write-offs (net of recoveries) ÷ average loans.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue (or significant increase in credit risk), non-performing; ECL = expected credit loss provisions.'],
      ['GNPA / NNPA', 'Gross / net non-performing assets (Stage 3) as % of loans.'],
      ['CRAR, Tier 1', 'Capital ÷ risk-weighted assets (minimum 15% for HFCs); Tier 1 is the core equity part.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY21': '−8%: the book shrank after the 2018-19 funding crisis; corporate loans sold down.',
  'aum@FY22': '−9%: corporate book down to 11% of AUM; retail slow.',
  'aum@FY24': '+10%: growth resumes after the May-2023 rights issue.',
  'aum@FY25': '+16%: retail +18%; Affordable (Roshni) scales.',
  'aum@FY26': '+15%: retail +16%; corporate lending restarted in Q4.',
  'aum@FY27E': 'GAM: +18%, bottom of the 18-20% guidance.',
  'nii@FY22': '−19%: smaller book and lower yields.',
  'nii@FY23': '+26%: lower funding costs.',
  'nii@FY26': '+13%: book growth; margins compressing from Q3.',
  'provisions@FY21': '−31%: still heavy corporate-book provisions.',
  'provisions@FY22': '−33%.', 'provisions@FY23': '+20%: final clean-up of the corporate book (GNPA 8.1% → 3.8%).',
  'provisions@FY24': '−75%: first clean year; 0.25% of loans.',
  'provisions@FY25': 'Net write-back: recoveries from written-off loans exceed new losses.',
  'provisions@FY26': 'Net write-back of ₹386 cr: ₹332 cr recovered from the written-off pool; Stage 1 cover cut.',
  'provisions@FY27E': 'GAM: smaller write-back (−0.12%); recoveries slowing.',
  'provisions@FY28E': 'GAM: positive again as recoveries end.',
  'provisions@FY29E': 'GAM: ~0.18% of loans as Affordable seasons.',
  'pat@FY21': '+44%: lower provisions.', 'pat@FY23': '+25%: margins and lower funding costs.', 'pat@FY24': '+44%: provisions collapse.', 'pat@FY25': '+28%: write-backs.',
  'pat@FY27E': 'GAM: flat-ish: smaller write-backs offset growth.',
  'netWorth@FY24': '+36%: ₹2,494 cr rights issue (May-2023).',
  'nim@FY23': 'Funding costs fell faster than yields.', 'nim@FY27E': 'GAM: yield bottoming; leverage rising.',
  'creditCost@FY25': 'Write-backs.', 'creditCost@FY26': 'Record write-backs (−0.47%).', 'creditCost@FY28E': 'GAM: normal losses resume.',
  'roe@FY24': 'Post-rights equity; first clean year.', 'roe@FY26': 'Includes ~1.6pp from write-backs.',
  'pat@Q1FY27': '+4%: smaller write-back (−₹29 cr vs −₹56 cr); NIM −19bp QoQ.',
  'pat@Q4FY26': '+19%: ₹167 cr of recoveries.',
  'expenses@Q4FY26': 'Low: provisions −₹176 cr (recoveries).',
  'expenses@Q2FY26': 'Low: write-backs (credit cost −0.53%).',
  'expenses@Q1FY27': '+32% YoY: smaller write-back than a year earlier.',
};

module.exports = { risks, glossary, statementNotes };
