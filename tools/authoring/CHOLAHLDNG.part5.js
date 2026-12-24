// Cholamandalam Financial Holdings report, part B-5: ownership, governance, forecasts, street view.
const X = require('./CHOLAHLDNG.ctx');
const { C, D, AS, A, MF, n0, n1, n2, sh, tpAt, derived, now, medPost, eps, cmsPat, cifcShare } = X;
const O = D.ownership, MG = C.management;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Cholamandalam Financial Holdings', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n1(p)}%`, n.startsWith('Ambadi') ? '31-Mar-2026; unchanged in FY26' : 'Jun-2026 (balance of the promoter group)']), { hl: true, cells: ['**Promoter and promoter group**', `**${O.jun26.promoters}%**`, 'Was 47.37% in Dec-2023'] },
    ['Domestic institutions', `${O.jun26.dii}%`, 'Up from 21.4% in Jun-2025'], ['Foreign institutions', `${O.jun26.fii}%`, 'Down from 18.3% in Jun-2025'], ['Public and others', `${n1(O.jun26.public + O.jun26.govt)}%`, `${n0(O.jun26.holders)} shareholders (Jun-2026)`],
  ], source: 'FY26 annual report (note 11, shareholders above 5% and promoter holdings at 31-Mar-2026); shareholding pattern at 30-Jun-2026 via Screener.in; Q1FY27 presentation p5' } },
  { callout: `**Who sets the pace.** ${O.topDII}. Within the promoter group, a few family members' holdings rose in FY26 and one member's 0.34% went to nil (FY26 annual report, note 11(d); the report does not say how); none of it changes control.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a quiet, clean family holdco',
  blocks: [
    { p: `${MG.chairman}. ${MG.board}. ${MG.manager}. Auditors: ${MG.auditors}. Company secretary: ${MG.cs}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', '3 of 6 directors independent; unmodified audit opinion FY26', 'GREEN'],
      ['Payout to minorities', 'Dividend ₹1.30 a share (₹24 cr), about a third of standalone profit and 1% of consolidated EPS', 'AMBER'],
      ['Loans or pledges for promoter companies', 'None found; 99.8% of assets are group shares, no borrowings', 'GREEN'],
      ['Related-party dealings', '₹10 cr a year of service income; nothing else material at the holdco', 'GREEN'],
      ['Control structure', 'Two holding layers (Ambadi, then CFHL) between the family and CIFCL; CFHL did not keep its share in CIFCL\'s 2023 QIP', 'AMBER'],
      ['Regulatory record', 'Core investment company under RBI rules. No fines or regulatory action against CFHL in FY26 (annual report, BRSR); none found up to 30-Sep-2026', 'GREEN'],
    ], source: 'FY26 annual report (corporate information, corporate governance report, BRSR, notes 5 and 11); Q1FY27 presentation p8' } },
    { callout: '**Verdict: GREEN to AMBER; we score it AMBER.** Nothing is wrong at CFHL, but the structure exists to keep control within the family and passes almost none of the value to minority holders. That is why it trades at a wide discount.' },
  ],
};

const blk = AS.segments[0], L = A.sales.length - 1, FY = ['FY27E', 'FY28E', 'FY29E'], yrs = [2027, 2028, 2029];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: consolidated EPS of ₹${n0(eps[2027])} / ₹${n0(eps[2028])} / ₹${n0(eps[2029])} in FY27-29E`,
  blocks: [
    { p: 'No broker published estimates for CFHL in the year to 30-Sep-2026, so there is no consensus to compare with. Our forecasts do not set the target. The consolidated EPS below follows our published CIFCL model and feeds the P/E cross-check; the standalone forecast feeds the statements.' },
    { exhibit: { type: 'table', title: 'Consolidated profit for CFHL\'s owners (₹ crore)', head: ['', 'FY26', ...FY, 'How'], wide: [4], rows: [
      ['CIFCL profit (100%)', n0(C.fy26.contrib.cifcl), ...MF.forecast.F.pat.map(v => n0(v)), 'Our published CIFCL forecast'],
      [`× CFHL share (${n1(cifcShare * 100)}%)`, n0(C.fy26.contrib.cifcl * 0.4376), ...MF.forecast.F.pat.map(v => n0(v * cifcShare)), '37.29 crore of CIFCL\'s shares after the CCD conversion'],
      ['Chola MS profit (100%, Ind AS)', n0(C.fy26.contrib.cms), ...yrs.map(y => n0(cmsPat[y])), 'FY25 ₹484 cr, FY26 ₹253 cr, Q1FY27 ₹128 cr; a slow recovery'],
      { hl: true, cells: ['**Profit for owners**', `**${n0(C.fy26.consolidated.attributable)}**`, ...yrs.map(y => `**${n0(eps[y] * sh)}**`), 'Plus about ₹5 cr of other items'] },
      ['EPS (₹)', n2(C.fy26.consolidated.eps), ...yrs.map(y => n1(eps[y])), `${n1((eps[2027] / C.fy26.consolidated.eps - 1) * 100)}% growth in FY27E`],
    ], source: 'FY26 annual report; Q1FY27 presentation; our CHOLAFIN model; GAM estimates' } },
    { exhibit: { type: 'table', title: 'What drives the standalone forecast', head: ['Block', 'FY27-29E', 'Why'], wide: [2], rows: [
      [`**${blk.name}**`, blk.growth.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), blk._why.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Costs**', AS.unallocated.map(v => '₹' + v + ' cr').join(' / '), AS._unallocWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Tax**', AS.taxRate.map(v => v + '%').join(' / '), AS._taxWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Payout**', AS.payout.map(v => v + '%').join(' / '), AS._payoutWhy.replace(/Rs(?=[0-9])/g, '₹')],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Standalone forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit', 'ebitda'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n1(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|n1}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n1(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|n1}}**`)] }, ['EPS (₹)', n2(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n2}}`)], ['Dividend per share (₹)', n2(A.dps[L]), ...[0, 1, 2].map(i => `{{F.dps.${i}|n2}}`)],
    ], source: 'Screener.in standalone and FY26 annual report; GAM estimates' } },
    { callout: `**FY27E consolidated EPS +${n0((eps[2027] / C.fy26.consolidated.eps - 1) * 100)}%** rests on our CIFCL forecast (profit +32% in FY27E after +23% in FY26; Q1FY27 was +46%). If CIFCL grows profit 20% instead, FY27E EPS is about ₹${n0((C.fy26.contrib.cifcl * 1.2 * cifcShare + 0.6 * cmsPat[2027] + 5) / sh)}.` },
  ],
};

const S = D.street;
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: no broker covered CFHL on 30-Sep-2026',
  blocks: [
    { p: S.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + S.method.replace(/Rs(?=[0-9])/g, '₹') },
    { exhibit: { type: 'table', title: 'Broker views found (none current on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Standing on 30-Sep-2026'], wide: [4, 5], rows: S.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), b.method, b.standing]), source: 'HDFC Securities via search summary; Trendlyne research-report pages (PDFs need a login). Street median: none current' } },
    { exhibit: { type: 'table', title: 'What we checked', head: ['Source', 'What we found'], wide: [1], rows: S.checked.map(([u, w]) => [u.replace(/^https?:\/\//, '').replace(/\/.*$/, ''), w]), source: 'Only material dated on or before 30-Sep-2026 is used' } },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** the discount has widened for five straight quarters, to ${n1(now.disc)}%; if it simply stays there the stock is worth about ₹${n0(tpAt({ d: derived.bear }))}, no more than today.`,
      '**Bear:** Chola MS is losing money on underwriting (combined ratio 120% in Q1FY27) and a pending Supreme Court ruling on motor third-party claims could add to reserves.',
      '**Bear:** CFHL passes on almost nothing of the value it holds; there is no buyback, merger or listing plan to close the gap.',
      `**Bull:** after the 2024-25 holding-company re-rating the median discount was ${n1(medPost)}%; at that level the stock is worth about ₹${n0(tpAt({ d: medPost }))}.`,
      `**Bull:** we rate CIFCL BUY (₹${n0(X.CIFC_TP)}); if it gets there, CFHL is worth about ₹${n0(tpAt({ c: X.CIFC_TP }))} at our base discount.`,
      '**Bull:** HDFC Securities (2021) put the discount at 24-54% since Dec-2019, average 37%: the wide readings of 2022-24 and today are not the norm.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
