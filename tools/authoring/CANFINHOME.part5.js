// Can Fin Homes report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./CANFINHOME.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, cur, CONS, tpHi, tpLo, tpMed, GV, FR, shortDate } = X;
const OW = D.ownership;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 Canara Bank held ${OW.categories.promoter}%, unchanged for years. Foreign investors held ${OW.categories.fii}% and domestic institutions ${OW.categories.dii}% (mutual funds ${OW.categories.mutualFunds}%); retail and other public holders ${OW.categories.public}%. The largest outside holders at Mar-2026 were Chhattisgarh Investments (6.27%), 3P India Equity Fund (4.87% across two funds), Axis Small Cap Fund (3.20%) and SBI Life (2.17%).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholders above 1%, 31-Mar-2026', head: ['Holder', '% of shares'], rows: OW.named.map(([h, v]) => [h, `${v.toFixed(2)}%`]), source: 'Annual Report FY2025-26 (shareholder information); the Jun-2026 named list was not in our sources' } },
    { callout: '**So what:** Can Fin is a Canara Bank associate, not a subsidiary (29.99% < 50%). The bank nominates non-executive directors and has deputed executives (deputy MD Vikram Saha, Apr-2024 to Apr-2026), lends ₹2,323 cr and lends its name to the AAA rating. Minorities own 70% and the register is institutional. Any change in Canara\'s stake would be the biggest event in the stock\'s life; nothing was announced by 30-Sep-2026.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a bank-run lender with a branch-fraud history',
  blocks: [
    { p: `Suresh S Iyer is MD & CEO; he was re-appointed for two years from 18-Mar-2026. The board turns over with Canara Bank's own appointments: the chairman (Canara's MD & CEO) left on superannuation on 31-Dec-2025, a promoter director in May-2025, and the Canara-deputed deputy MD in Apr-2026 on transfer by the bank; Shailesh Kumar Singh became deputy MD on 3-Jul-2026. As a Canara group entity, Can Fin is regulated as an upper-layer NBFC.` },
    { h: 'The 2023 Ambala branch fraud, as the filings word it' },
    { p: `The FY2023-24 annual report's fraud table lists "Ambala | Embezzlement of funds by manipulation of books of accounts | ₹39.67 crore". The independent auditor's report for that year describes it as "Misusing of cheque signing authority by certain staff of the Company": "one of the officer of the branch who was authorized to sign the cheques has mis used his powers and en-cashed cheques to the tune of ₹3,967.44 lacs during the period of September 2021 to July 2023. The Company has made 100% provision for the same." The directors' report adds that "incidences of misappropriation of funds by the officers of the company in 3 branches amounting to ₹40.21 crores have been declared as fraud". On the Q1FY27 call the MD described "that INR40 crores of Ambala" as "a non-credit issue". Separately, ordinary loan frauds (forged documents, multiple sale deeds) run at a few crore a year: ₹4.36 cr across 20 accounts in 10 branches in FY26, all fully provided.` },
    { verdicts: [
      ['Promoter', 'Strong', 'Canara Bank since 1987; stake 29.99% throughout; funding, brand, board seats.', 'Supports funding cost; decisions follow a public-sector bank\'s rhythm.'],
      ['Management execution', 'Moderate', 'Asset quality and cost discipline excellent; growth missed plans in FY26 (10.4% vs 15%).', 'Delivery on growth is the open question.'],
      ['Internal controls', 'Weak → improving', `Ambala fraud (₹${FR.amountCr} cr) ran for ~two years before detection; loan frauds every year. New core systems (live Jul-2026), centralised vendor and statutory payments, auto-reconciliation.`, 'Controls were the weak spot; the IT overhaul addresses it.'],
      ['Board stability', 'Moderate', 'Chairman and promoter directors change with Canara postings; three Canara nominees left in a year.', 'Typical of PSU-bank affiliates.'],
      ['Related parties', 'Strong', 'Dealings with Canara Bank (₹2,323 cr of borrowings, rent, arranger fees) in the ordinary course; disclosed.', 'No sign of value leakage.'],
      ['Disclosure', 'Strong', 'Delinquency pool, run-down, ticket and zone mix, ECL stages and fraud tables every quarter or year.', 'Better than most HFCs.'],
      ['Dividends', 'Moderate', 'Unbroken since inception; payout ~18%.', 'Low payout suits growth; leaves ROE high.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (flag: AMBER)', source: 'Annual Reports FY2023-24 (p55, p173) and FY2025-26; Q1FY27 presentation and call' },
    { callout: '**Our view: AMBER.** Nothing suggests the management or the promoter acted against minorities. But a single officer could encash ~₹40 cr of cheques over almost two years before anyone noticed, and branch-level loan frauds recur. The new systems should close these gaps; until they have a clean record, we score governance amber.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: flat profit in FY27, then 13-15% growth; ROE ~16.5%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Loan book (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM on AUM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'DPS (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. FY26 includes ₹59.5 cr of one-time tax gains.' } },
    { p: `FY27E profit of ₹{{F.pat.0|num}} cr equals Q1FY27's ₹268 cr a quarter: growth in the book is offset by the ~₹40 cr of extra IT cost (live from July) and a slightly lower yield. On FY26 core profit (₹1,027 cr) that is +{{F.patGrowth.0|pct}} reported but ~${pc((F.pat[0] / 1027 - 1) * 100)} on a like-for-like basis. FY28-29E profit grows with the book (13-15%) as IT costs level off.` },
    { exhibit: { type: 'table', title: 'Our estimates vs management and the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM FY27E', 'Management FY27', 'Street'], wide: [3], rows: [
      ['AUM growth', '{{F.aumGrowth.0|pct}}', '~14%', 'Prabhudas Lilladher 14% (FY28E 13%)'],
      ['NIM', '{{F.nim.0|pct}} (on AUM)', '3.75% guided; "3.81% plus"', 'PL: tracks the 3.75% guidance'],
      ['Credit cost', '{{F.creditCost.0|n2}}% of AUM', '~10bp', 'PL ~15bp'],
      ['Cost-to-income', '{{F.costToIncome.0|pct}}', '"a little elevated"', 'PL ~18%'],
      ['ROA / ROE', '{{F.roa.0|pct}} / {{F.roe.0|pct}}', '~2.4% / ~18%', 'n.d.'],
    ], source: 'Q4FY26 and Q1FY27 calls; Prabhudas Lilladher (28-Apr-2026, Trendlyne summary). Brokers\' EPS estimates were not available to us (PDFs login-gated): gap.' } },
    { callout: '**Where we differ:** on cost and growth, not on credit. We take management\'s IT cost guidance at face value (PL assumes ~18% cost-to-income; we have ~21%), and one point less AUM growth than guided, because run-down has beaten plan for five quarters. The result is a lower ROE (~16.5% vs management\'s ~18%).' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three Buys and a Neutral, targets ₹${n0(tpLo)}-${n0(tpHi)}`,
  blocks: [
    { p: `At 30-Sep-2026 four brokers had current views (Apr-Jul 2026): Axis Direct Buy ₹1,100, Prabhudas Lilladher Buy ₹1,075, ICICI Direct Buy ₹1,050 and Motilal Oswal Neutral ₹940. The median ₹${n0(tpMed)} is ${pc((tpMed / price - 1) * 100)} above the 30-Sep price. Every target has been cut since April (Axis ₹1,140 → ₹1,100, ICICI Direct ₹1,100 → ₹1,050, Motilal ₹1,000 → ₹940) while the stock fell from ~₹883 to ₹${n0(price)}. Motilal Oswal, Neutral since at least Oct-2025, headlined its Q1 note "elevated portfolio attrition weighs on loan growth".` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Run-down (prepayments and balance transfers) caps loan growth', 'Motilal Oswal (Neutral)', 'Agree: the central issue; we model 13% vs 14% guided.'],
      ['Margins compress as rate cuts pass through', 'ICICI Direct (NIM −38bp QoQ in Q1)', 'Partly: Q4\'s 4.19% NIM was flattered; the spread is still wider than a year ago.'],
      ['Opex stays elevated through the IT transition', 'Prabhudas Lilladher', 'Agree; ~₹40 cr in FY27, guided.'],
      ['Core markets have stabilised and asset quality is healthy', 'PL, ICICI Direct, Axis Direct', 'Agree on the facts; it supports the multiple, not growth.'],
    ], source: 'Broker reports listed by Trendlyne (Apr-Jul 2026; summaries only), GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
