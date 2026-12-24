// Bajaj Holdings report, part B-5: ownership, governance, forecasts, street view.
const X = require('./BAJAJHLDNG.ctx');
const { C, D, AS, A, n0, n1, tpAt, derived, now, medPost, X0 } = X;
const O = D.ownership, MG = C.management;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Bajaj Holdings', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n1(p)}%`, '31-Mar-2026']), { hl: true, cells: ['**Promoter and promoter group**', `**${O.jun26.promoters}%**`, 'Unchanged since Mar-2023'] },
    ['Foreign institutions', `${O.jun26.fii}%`, 'Down from 11.6% in Dec-2023'], ['Domestic institutions', `${O.jun26.dii}%`, 'Up from 6.0% in Dec-2023'], ['Public and others', `${n1(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders (Jun-2026)`],
  ], source: 'FY26 annual report (note 15, shareholders above 5% and promoter holdings at 31-Mar-2026; note 31); shareholding pattern at 30-Jun-2026 via Screener.in' } },
  { callout: '**Cross-holdings.** Bajaj Auto (3.15%, in the promoter group) and Maharashtra Scooters (3.04%) own shares of BHIL, while BHIL owns 34% of Bajaj Auto and 51% of Maharashtra Scooters. Jamnalal Sons, the family\'s main holding company, owns 18%.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a well-run family holdco',
  blocks: [
    { p: `${MG.chairman}. ${MG.md}. ${MG.vcs}. ${MG.board}. CFO ${MG.cfo}. Auditors: ${MG.auditors}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', '6 of 11 directors independent; joint auditors; unmodified opinion', 'GREEN'],
      ['Payout to minorities', 'Policy of at least 50% of standalone distributable profit; FY26 ₹195 a share against ₹2,196 cr of group dividends received', 'GREEN'],
      ['Loans or pledges for promoter companies', 'None found in the FY26 annual report', 'GREEN'],
      ['Related-party deals', 'Bought 18.1% of the two insurers alongside Bajaj Finserv and Jamnalal Sons at a price agreed with Allianz; disclosed and approved', 'AMBER'],
      ['Managing director\'s pay', 'Sanjiv Bajaj ₹22.2 cr from BHIL in FY26, on top of his role as Bajaj Finserv CMD; a large cost for a holding company (11.6% of standalone costs)', 'AMBER'],
      ['Cross-holdings', 'Bajaj Auto and Maharashtra Scooters own 6.2% of BHIL', 'AMBER'],
      ['Regulatory record', 'NBFC; core-investment-company application under RBI review. We found no penalty or order against BHIL up to 30-Sep-2026', 'GREEN'],
    ], source: 'FY26 annual report (corporate governance report, MD&A, notes 15 and 31)' } },
    { callout: '**Verdict: GREEN to AMBER, we score it AMBER.** BHIL treats minorities better than most Indian holdcos: it pays out, has no debt and does not lend to the family. But it exists to keep control within the family, its capital stays in the group, and its main new investment in FY26 was a related-party purchase.' },
  ],
};

const blk = AS.segments[0], L = A.sales.length - 1;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E',
  blocks: [
    { p: 'No broker published estimates for BHIL in the year to 30-Sep-2026, so there is no consensus to compare with. Our forecasts do not set the target; they feed the P/E cross-check and the statements. They follow our published Bajaj Auto model and an assumption for Bajaj Finserv.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Block', 'FY27-29E', 'Why'], wide: [2], rows: [
      [`**${blk.name}**`, blk.growth.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), blk._why.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Costs**', AS.unallocated.map(v => '₹' + v + ' cr').join(' / '), AS._unallocWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Share of associates, less minorities**', AS.otherIncome.map(v => '₹' + n0(v) + ' cr').join(' / '), AS._otherIncomeWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Payout**', AS.payout.map(v => v + '%').join(' / '), AS._payoutWhy.replace(/Rs(?=[0-9])/g, '₹')],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit', 'ebitda'], ['Associates and other income', 'otherIncome'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n0(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)], ['Dividend per share (₹)', n0(A.dps[L]), ...[0, 1, 2].map(i => `{{F.dps.${i}|num}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in and FY26 annual report; GAM estimates' } },
    { callout: '**FY27E EPS is below FY26** because FY26 held the ₹1,522 cr block-sale gain (₹1,381 cr or ₹124 a share after tax and minorities: ₹9,637 cr reported less ₹8,256 cr before the sale). Before it, FY26 EPS was ₹742 and FY27E is +11%. Q1FY27 EPS was ₹243.' },
  ],
};

const S = D.street, SK = S.brokers[0];
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: one broker, last heard from in March 2025',
  blocks: [
    { p: S.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + S.method.replace(/Rs(?=[0-9])/g, '₹') },
    { exhibit: { type: 'table', title: 'Broker views found (none current on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Standing on 30-Sep-2026'], wide: [4, 5], rows: S.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), b.method, b.standing]), source: 'Trendlyne research-report pages (summaries; PDFs need a login). Street median: none current' } },
    { exhibit: { type: 'table', title: 'What we checked', head: ['Source', 'What we found'], wide: [1], rows: S.checked.map(([u, w]) => [u.replace(/^https?:\/\//, '').replace(/\/.*$/, ''), w]), source: 'Only material dated on or before 30-Sep-2026 is used' } },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** before the 2024 re-rating the discount was 50-69% at every quarter-end; a return to its pre-2024 median (${derived.bear}%) would leave the stock worth about ₹${n0(tpAt({ d: derived.bear }))}.`,
      '**Bear:** cash freed from the financial portfolio went into unlisted insurance stakes at a related-party price, already marked up 34%.',
      '**Bear:** Bajaj Finserv is itself a holdco, so BHIL stacks two discounts; and our own view on Bajaj Auto is SELL.',
      `**Bull:** BHIL is a better holdco than most (payout, no debt, no family loans); the market showed in 2024-25 it will pay up: at the post-2024 median of ${Math.round(medPost)}% the stock is worth about ₹${n0(tpAt({ d: medPost }))}.`,
      `**Bull:** Sharekhan\'s last target (₹14,346) implied a discount of about ${Math.round(S.impliedDiscount.value)}% (our inference); at that discount the stock would be worth about ₹${n0(tpAt({ d: S.impliedDiscount.value }))}.`,
      '**Bull:** the core-investment-company move makes BHIL a purer group holdco, and the insurers give it direct exposure to a fast-growing business.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
