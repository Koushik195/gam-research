// Authum report, part B-5: ownership, governance, forecasts, street view.
const X = require('./AIIL.ctx');
const { C, D, AS, A, n0, n1, tpAt, derived, medPost, medPre, now, price } = X;
const O = D.ownership, MG = C.management, G = k => C.governance.find(g => g.k === k);
const W = (k, n = 260) => { const w = G(k).wording; return '"' + (w.length > n ? w.slice(0, n) + '…' : w) + '"'; };

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Authum, 30-Jun-2026', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n1(p)}%`, '']), { hl: true, cells: ['**Promoter and promoter group**', `**${O.jun26.promoters}%**`, 'No pledge; Sanjay, Divy and Druhi Dangi listed with no shares'] },
    ['Foreign portfolio investors', `${O.jun26.fii}%`, 'Up from 7.9% in Jun-2025'], ['Mutual funds', `${O.jun26.mf}%`, 'Almost none'], ['Public and others', `${n1(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'Shareholding pattern at 30-Jun-2026 (company website, Reg 31); Screener.in history' } },
  { p: 'The promoter group\'s holding was 74.95% at June 2025 and 68.79% at September 2025, while foreign holdings rose from 7.94% to 14.11%. We did not find the disclosure that explains the change in the documents we read, so we do not call it a sale.' },
  { callout: `**Promoter-group concentration is the defining fact.** One individual, Mrs. Alpana Dangi, holds ${O.named[0][1]}% and her company Mentor Capital ${O.named[1][1]}%. Mentor Capital is also the main lender and the holder of ₹2,050 cr of preference shares. The free float is 31%, and Indian institutions own 0.2% of it.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: family-controlled, promoter-funded, with legacy investigations around the acquired books',
  blocks: [
    { p: `Promoter: ${MG.promoter}. Whole-time directors: ${MG.wtd}. ${MG.ceo}. Auditors: ${MG.auditors}. ${MG.sanjayDangi}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence (as worded in the filings)', 'Score'], wide: [1], rows: [
      ['Promoter-group concentration', `Promoter group 68.81%; two of the whole-time directors are family; the interim CFO is a family director. ${W('Interim CFO', 160)} (board outcome, 25-Aug-2026)`, 'RED'],
      ['Related-party funding', `${W('Promoter funding (related party)', 300)} (AGM notice, FY26 annual report)`, 'RED'],
      ['Investigations around the acquired books', `${W('ED inquiry', 330)} (Q1FY27 results, note 3)`, 'AMBER'],
      ['Regulatory orders in the group', `On OEDL (ex-RCFL): ${W('SEBI order on RCFL/OEDL', 230)} The order arose in the matter of Reliance Home Finance, before Authum's acquisition. Also: ${W('ADT-4 (2019)', 150)}`, 'AMBER'],
      ['Investee relationships', 'Stakes above 20% in four companies are not treated as associates; Authum also lends to Nitco and its group (related-party note)', 'AMBER'],
      ['Disclosure', 'Quarterly results with segment data, a yearly presentation and MOIC tables; no conference calls, no full holdings list', 'AMBER'],
      ['Payout to minorities', 'No dividend for FY23-FY26; no buyback', 'AMBER'],
    ], source: 'Q1FY27 results (20-Jul-2026); FY26 annual report and AGM notice (25-Aug-2026); board outcome 25-Aug-2026; shareholding pattern Jun-2026' } },
    { p: 'The annual report quotes investee founders crediting Mr. Sanjay Dangi, who is in the promoter group with no shares, for Authum\'s investments; he holds no board seat or listed management role. Key-person dependence therefore sits with someone outside the formal governance structure. We did not review regulatory records of individuals outside the board for this report (see data gaps); nothing here should be read as a finding about any person.' },
    { callout: '**Verdict: RED.** None of the matters above is a finding against Authum itself, and the inquiries relate to the Reliance entities before Authum bought them. But a family that controls 69%, funds the company, runs its finances for now and is not represented by an independent CFO leaves minorities relying on trust. That is a reason the market priced this stock near book until 2024.' },
  ],
};

const segs = AS.segments, L = A.sales.length - 1;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} in FY27-29E',
  blocks: [
    { p: 'No broker publishes estimates for Authum, so there is no consensus to compare with. Our forecasts do not set the target; they feed the P/E and P/B cross-checks and the statements. They assume an average year for gains booked through profit and no OCI gains, so forecast book value understates what a good market would add.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Block', 'FY27-29E', 'Why'], wide: [2], rows: [
      ...segs.map(s => [`**${s.name}**`, s.growth.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), s._why.replace(/Rs(?=[0-9])/g, '₹')]),
      ['**Costs and impairment**', AS.unallocated.map(v => '₹' + v + ' cr').join(' / '), AS._unallocWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Finance cost**', AS.interest.map(v => '₹' + v + ' cr').join(' / '), AS._interestWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Tax and payout**', `${AS.taxRate[0]}% / ${AS.payout[0]}%`, (AS._taxWhy + ' ' + AS._payoutWhy).replace(/Rs(?=[0-9])/g, '₹')],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit', 'ebitda'], ['Other income', 'otherIncome'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹, no OCI)', n1(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|n1}}`)],
    ], source: 'Screener.in and FY26 results; GAM estimates' } },
    { callout: '**Profit is not the point.** A 10% move in the listed holdings is worth more than our whole FY28E profit. Our FY27E book (₹{{F.bvps.0|n1}}) is below the actual June 2026 book (₹' + n1(X.bps) + ') because the Q1 OCI gain is not in the engine\'s forecast.' },
  ],
};

const SD = D.street;
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: no broker covers Authum',
  blocks: [
    { p: SD.coverage + ' ' + SD.method },
    { exhibit: { type: 'table', title: 'What we checked', head: ['Source', 'What we found'], wide: [1], rows: SD.checked.map(([u, w]) => [u.replace(/^https?:\/\//, '').replace(/\/.*$/, ''), w]), source: 'Only material dated on or before 30-Sep-2026 is used' } },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** before mid-2024 the market priced Authum at about book; at that median (${n1(medPre)}% premium) it is worth about ₹${n0(tpAt({ m: medPre }))}.`,
      '**Bear:** FY24-FY26 profit rested on recoveries from the Reliance books, which are nearly exhausted; FY26 total comprehensive income was negative.',
      '**Bear:** promoter concentration, promoter funding, a family interim CFO and inquiries around the acquired books leave minorities relying on trust.',
      `**Bull:** since June 2024 the market has paid 1.8-3.1x book (median ${n1(medPost)}% premium); if that holds, it is worth about ₹${n0(tpAt({ m: medPost }))}.`,
      '**Bull:** book value per share has compounded more than ten-fold in five years; few managers in India have such a record.',
      '**Bull:** the NSE listing (Apr-2026) and rising foreign ownership widen the buyer base; a fresh credit book and an ARC add steadier income.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
