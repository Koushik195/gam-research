// Tata Investment report, part B-5: ownership, governance, forecasts, street view.
const X = require('./TATAINVEST.ctx');
const { C, D, AS, A, n0, n1, tpAt, derived, now, medPost, medPre, price } = X;
const O = D.ownership, MG = C.management;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Tata Investment', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n1(p)}%`, '31-Mar-2026']), { hl: true, cells: ['**Promoter and promoter group**', `**${O.jun26.promoters}%**`, 'Unchanged'] },
    ['Foreign institutions', `${O.jun26.fii}%`, 'Up from 1.2% in Dec-2023'], ['Domestic institutions', `${O.jun26.dii}%`, 'Almost none'], ['Government', `${O.jun26.govt}%`, ''], ['Public and others', `${n1(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders (Jun-2026), against 1.14 lakh in Dec-2023`],
  ], source: 'FY26 annual report (note 7.19.1, promoter holdings at 31-Mar-2026); shareholding pattern at 30-Jun-2026 via Screener.in' } },
  { callout: '**A retail stock.** Of the 26.6% not held by the Tata group, institutions own about 3.6%; the rest is held by 2.4 lakh mostly small shareholders, double the number in 2023. That fits a stock priced on a story rather than on its assets: retail holders bought the Tata Sons listing theme.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a clean, conservative Tata company; the cross-holdings are the only blemish',
  blocks: [
    { p: `${MG.chairman}. ${MG.md}. ${MG.vc}. ${MG.board}. CFO ${MG.cfo}; company secretary ${MG.cs}. Auditors: ${MG.auditors}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', '5 of 8 directors independent, including the vice chairman; joint auditors; unmodified opinion', 'GREEN'],
      ['Disclosure', 'Publishes total equity per share every quarter and the full list of holdings every year', 'GREEN'],
      ['Payout to minorities', 'About 40% of EPS (₹3.40 for FY26); no buyback since 2019', 'AMBER'],
      ['Loans or pledges for group companies', 'None found; investments in group bonds (Tata Capital perpetual ₹40 cr, TMF Holdings ₹52 cr) at market terms', 'GREEN'],
      ['Related parties and cross-holdings', 'Five Tata companies own 3.25% of Tata Investment while it owns shares in all five; it took up the Tata Capital rights issue', 'AMBER'],
      ['Pay', `Managing director\'s pay ${MG.mdPayRatio}; modest for a company of this size`, 'GREEN'],
      ['Regulatory record', 'RBI-registered NBFC (middle layer). We found no penalty or order against the company up to 30-Sep-2026', 'GREEN'],
    ], source: 'FY26 annual report (corporate governance report, annexure on remuneration, notes 7.5.1 and 7.19.1)' } },
    { callout: '**Verdict: GREEN.** A well-governed company that tells shareholders what it owns every quarter. It is run for the long term inside the Tata group, which means it will not sell Tata stakes or return large amounts of capital to close any discount.' },
  ],
};

const blk = AS.segments[0], L = A.sales.length - 1;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E',
  blocks: [
    { p: 'No broker publishes estimates for Tata Investment, so there is no consensus to compare with. Our forecasts do not set the target; they feed the P/E cross-check and the statements. They assume no change in share prices.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Block', 'FY27-29E', 'Why'], wide: [2], rows: [
      [`**${blk.name}**`, blk.growth.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), blk._why.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Costs**', AS.unallocated.map(v => '₹' + v + ' cr').join(' / '), AS._unallocWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Share of associates**', AS.otherIncome.map(v => '₹' + n0(v) + ' cr').join(' / '), AS._otherIncomeWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Tax and payout**', `${AS.taxRate[0]}% / ${AS.payout[0]}%`, (AS._taxWhy + ' ' + AS._payoutWhy).replace(/Rs(?=[0-9])/g, '₹')],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit', 'ebitda'], ['Associates and other income', 'otherIncome'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Dividend per share (₹)', n1(A.dps[L]), ...[0, 1, 2].map(i => `{{F.dps.${i}|n1}}`)],
    ], source: 'Screener.in and FY26 annual report; GAM estimates' } },
    { callout: '**Profit is not the point.** FY27E EPS of ₹{{F.eps.0|n1}} is about 1.4% of what each share owns. A 1% move in the holdings changes value by more than a year of our profit growth.' },
  ],
};

const SD = D.street;
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: no broker covers it; only chart readers',
  blocks: [
    { p: SD.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + SD.method.replace(/Rs(?=[0-9])/g, '₹') },
    { exhibit: { type: 'table', title: 'Views found (none is a valuation)', head: ['Source', 'Date', 'View', 'Level (₹)', 'Basis', 'Standing on 30-Sep-2026'], wide: [4, 5], rows: SD.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, b.target ? n0(b.target) : '—', b.method.replace(/Rs(?=[0-9])/g, '₹'), b.standing]), source: 'Business Today (11-Sep-2026); Trendlyne. Street median target: none' } },
    { exhibit: { type: 'table', title: 'What we checked', head: ['Source', 'What we found'], wide: [1], rows: SD.checked.map(([u, w]) => [u.replace(/^https?:\/\//, '').replace(/\/.*$/, ''), w.replace(/Rs(?=[0-9])/g, '₹')]), source: 'Only material dated on or before 30-Sep-2026 is used' } },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** before the Tata Sons story the stock traded 46-67% below its holdings; at its 2021-23 median (${n1(medPre)}%) it is worth about ₹${n0(tpAt({ d: medPre }))}.`,
      '**Bear:** the Tata Sons stake is 326 shares. A listing gives them a price, not size; the reason for the re-rating is mostly symbolic.',
      '**Bear:** the biggest holdings (Titan, Trent, Indian Hotels) are richly priced; we rate three of the four largest Tata stocks we cover SELL.',
      `**Bull:** since March 2024 the market has priced it close to its holdings (median ${n1(medPost)}% discount); if that holds, it is worth about ₹${n0(tpAt({ d: medPost }))}.`,
      '**Bull:** a diversified, debt-free, transparent portfolio with a long record of beating the BSE 200 deserves a narrower discount than one-stock family holdcos.',
      '**Bull:** Tata AMC is carried far below what listed AMCs are worth, and a Tata Sons listing would at last put a price on Tata Sons.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
