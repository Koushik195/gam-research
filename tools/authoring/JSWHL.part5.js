// JSW Holdings report, part B-5: ownership, governance, forecasts, street view.
const X = require('./JSWHL.ctx');
const { C, D, AS, A, n0, n1, price, tpAt } = X;
const O = D.ownership;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns JSW Holdings', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n1(p)}%`, '31-Mar-2026']), { hl: true, cells: ['**Promoter and promoter group**', `**${O.jun26.promoters}%**`, '44 entities; unchanged for years'] },
    ['Foreign institutions', `${O.jun26.fii}%`, '100 accounts at Mar-2026; not named in anything we could read'], ['Domestic institutions', `${O.jun26.dii}%`, 'Mutual funds 0.06% at Mar-2026'], ['Public and others', `${n1(O.jun26.public + O.jun26.others)}%`, `${n0(O.jun26.holders)} shareholders (Jun-2026); individuals hold 6.3%`],
  ], source: 'FY26 annual report (notes 18.4-18.5, shareholder categories at 31-Mar-2026); shareholding pattern at 30-Jun-2026 via Screener.in' } },
  { p: `**The float is tiny.** 48 holders own 91% of the shares. Individuals hold 6.3%, about 7 lakh shares. That is one reason the price could triple in 2024-25 and halve again: a few orders move it a long way.` },
  { callout: '**Circular holdings.** Siddeshwari Tradex, OPJ Trading, Virtuous Tradecorp and Strata Multiventures own 33.6% of JSW Holdings, and JSW Holdings owns shares in each of them.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: compliant, but run for the group',
  blocks: [
    { p: 'N K Jain, an independent director, chairs the board. Manoj Kumar Mohta is whole-time director, CEO and CFO since June 2021; shareholders were asked to re-appoint him for five years from 1-Jun-2026. Three of the six directors are independent. The company has three employees; staff cost was ₹10.4 cr in FY26.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', 'Three of six directors independent; unmodified audit opinion', 'GREEN'],
      ['Payout to minorities', 'No dividend in any year shown (FY15-FY26), despite no debt and a profit every year', 'RED'],
      ['Loans to promoter companies', '₹1,342 cr unsecured at Mar-2026; approval sought for up to ₹2,000 cr', 'AMBER'],
      ['Pledging the company\'s JSW Steel shares for group loans', '50.44 lakh shares at Mar-2026; approval sought for up to 10 crore. Fee 0.5% a year', 'AMBER'],
      ['Valuation of private holdings', 'Set by management from the investees\' accounts; key audit matter', 'AMBER'],
      ['Circular ownership', '33.6% of the company is held by companies it invests in', 'AMBER'],
      ['Disclosure', 'No investor presentations or calls; what the private holdings own is not disclosed', 'AMBER'],
      ['Regulatory record', 'Exchanges sought clarification on volumes in Nov-2024; the company said trading was "purely market driven". We found no penalty or order against it', 'GREEN'],
    ], source: 'FY26 annual report (notice of AGM dated 28-May-2026, notes 7, 8, 18, 31); Business Today (11-Nov-2024)' } },
    { callout: '**Verdict: AMBER.** We found no allegation of wrongdoing in anything published up to 30-Sep-2026, and each related-party step is disclosed and put to a vote. But the company is run as the group\'s treasury: it keeps its cash, lends it to the promoters\' companies and pledges its main asset for their loans. Minority holders get no cash. That is the discount.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), L = A.sales.length - 1;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E',
  blocks: [
    { p: 'We found no broker estimates for JSW Holdings, so there is no consensus to compare with. Our forecasts do not set the target: the holdings are valued at market or audited book. They feed the P/B cross-check and the statements.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Block', 'Revenue growth FY27-29E', 'Why'], wide: [2], rows: ['div', 'lend'].map(k => { const b = blk(k); return [`**${b.name}**`, b.growth.map(g => g + '%').join(' / '), b._why.replace(/Rs(?=[0-9])/g, '₹')]; }).concat([['**Costs**', AS.unallocated.map(v => '₹' + v + ' cr').join(' / '), AS._unallocWhy.replace(/Rs(?=[0-9])/g, '₹')], ['**Associates**', AS.otherIncome.map(v => '₹' + v + ' cr').join(' / '), AS._otherIncomeWhy.replace(/Rs(?=[0-9])/g, '₹')]]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit', 'ebitda'], ['Associates and other income', 'otherIncome'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n0(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in and FY26 annual report; GAM estimates' } },
    { callout: '**What our model cannot show.** Forecast book value adds profit only. In reality it moves each quarter with the fair value of the holdings (₹1,555 cr after tax in FY26), so the P/B cross-check understates book when JSW Steel rises. Q1FY27 profit was ₹24.5 cr; the September quarter carries the ₹129 cr JSW Steel dividend.' },
  ],
};

const S = D.street;
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: we found no broker coverage',
  blocks: [
    { p: S.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + S.method },
    { exhibit: { type: 'table', title: 'What we checked', head: ['Source', 'What we found'], wide: [1], rows: S.checked.map(([u, w]) => [u.replace(/^https?:\/\//, '').replace(/\/.*$/, ''), w]), source: 'Only material dated on or before 30-Sep-2026 is used' } },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** before the 2024 re-rating the discount sat at 70-82% at every quarter-end for three and a half years. At ${n1(X.now.disc)}% the stock still trades above that history; a return to 78% would leave it worth about ₹${n0(tpAt({ d: 78 }))}.`,
      '**Bear:** nothing reaches minority holders: no dividend, profits lent to the promoter group, and the main asset pledged for the group\'s loans.',
      '**Bear:** more than a third of the value is in private companies we cannot see into.',
      `**Bull:** the 2025 re-rating showed the market will pay up: at the post-2024 median discount of ${Math.round(X.medPost)}% the stock would be worth about ₹${n0(tpAt({ d: X.medPost }))}.`,
      `**Bull:** JSW Steel is growing fast; every 10% on JSW Steel adds about ₹${n0(tpAt({ js: X.X0.JSWSTEEL * 1.1 }) - tpAt())} a share here at a ${X.derived.base}% discount.`,
      '**Bull:** a first dividend, a buyback or a simpler structure would narrow the discount, and the company has the cash and no debt.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
