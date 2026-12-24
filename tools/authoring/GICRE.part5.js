// GIC Re report, part B-5: ownership, governance, forecasts, street view.
const X = require('./GICRE.ctx');
const { C, D, A, F, KF, K, n0, n1, n2, chg, price, sh, ST, HS, AO, bvMar28, streetVal, aoVal, mult, bookT, tpPost, multPost } = X;
const O = D.ownership, MG = C.management, GR = Object.fromEntries(C.governanceRecords.map(g => [g.item, g]));
const fyI = KF.labels.indexOf('FY27E'), kf = (k, i) => KF[k][fyI + i];

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns GIC Re (30-Jun-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    { hl: true, cells: ['**Government of India (President of India)**', `**${O.jun26.promoters}%**`, `${O.mar26.promoters}% at Mar-26; 85.78% until the Sep-2024 offer for sale`] },
    ['Domestic institutions', `${O.jun26.dii}%`, `${O.mar26.dii}% at Mar-26: they bought most of the June offer`], ['Foreign institutions', `${O.jun26.fii}%`, `${O.mar26.fii}% at Mar-26`], ['Public and others', `${n1(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'Shareholding pattern at 30-Jun-2026 via Screener.in; Q1FY27 deck p.12. We did not read the list of holders above 1% (gap)' } },
  { callout: '**The Government is a seller, at a discount.** The June-2026 offer was priced at a floor of ₹352, about 9% below the previous close, and was reported as part of the FY27 divestment programme and the minimum-public-shareholding rules. At 77.40% the Government is 2.4 points above the 75% ceiling those rules set (our arithmetic): another offer is likely, and the last two were priced below market.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a Government-appointed board that has not met the listing rules on independence',
  blocks: [
    { p: `${MG.cmd}. ${MG.board}. The Government appoints the directors through the Ministry of Finance.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board independence', `The FY26 secretarial audit: "${GR['Board composition'].wording}" (AR FY26, published ${GR['Board composition'].published.split('-').reverse().join('-')})`, 'RED'],
      ['Regulatory record', `Exchange fines for board composition: "${GR['Exchange fines'].wording}"; the company asked for waivers. No IRDAI penalty found in our sources`, 'AMBER'],
      ['Related parties', `"${GR['Related parties'].wording}" (AR FY26). The Government also owns the state general insurers, which are large clients (our observation)`, 'AMBER'],
      ['Accounts', 'The C&AG commented that the deferred tax asset on the catastrophe reserve overstates FY26 profit by ₹186 cr; management disagrees (Earnings quality)', 'AMBER'],
      ['Minority treatment', 'No equity raised since the IPO; dividend from nil (FY21) to ₹13.25 (FY26); but two Government sales at a discount to market', 'AMBER'],
      ['Disclosure', 'Quarterly decks and calls; the Q1FY27 investment slide had to be corrected (19-Aug-2026); no profit split by segment or geography', 'AMBER'],
    ], source: 'GIC Re AR FY26 (31-Aug-2026): directors\' report, corporate-governance report, C&AG comments; Q1FY27 deck and corrigendum; GAM Research' } },
    { callout: '**Verdict: AMBER.** We found no sign of minority shareholders being exploited, but the board has repeatedly fallen short of the listing rules on independence because the owner has not appointed directors in time, and the exchanges have fined the company for it. In a state reinsurer that also deals with state insurers, an independent board is the main protection minorities have.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E; book including unrealised gains ₹{{F.bvps.2|num}} a share by March 2029',
  blocks: [
    { p: 'We forecast premium, the loss and expense ratios, and investment income on the float plus book; unrealised gains are held at their June-2026 level (₹37,665 cr), so book grows only by retained profit. GWP grows 6% in FY27 (management: single digits to about 10%) and 8% after; the loss ratio eases from 85.0% to 84.0% and the combined ratio from 106% to 104%, short of the company\'s 1-2 points a year.' },
    { exhibit: { type: 'table', title: 'Forecast summary (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Gross written premium', n0(K.at(-1).gwp), ...[0, 1, 2].map(i => n0(kf('gwp', i)))], ['Combined ratio', `${K.at(-1).combinedRatio}%`, ...[0, 1, 2].map(i => `${n1(kf('combinedRatio', i))}%`)],
      ['Underwriting result', n0(K.at(-1).uwResult), ...[0, 1, 2].map(i => n0(kf('uwResult', i)))], ['Investment income', n0(K.at(-1).investmentIncome), ...[0, 1, 2].map(i => n0(kf('investmentIncome', i)))],
      ['Profit before tax', n0(K.at(-1).pbt), ...[0, 1, 2].map(i => `{{F.pbt.${i}|num}}`)], { hl: true, cells: ['**Net profit**', `**${n0(K.at(-1).pat)}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] },
      ['EPS (₹)', n2(K.at(-1).pat / sh), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)], ['Dividend per share (₹)', n2(K.at(-1).dps), ...[0, 1, 2].map(i => `{{F.dps.${i}|num}}`)], ['Book incl. unrealised gains per share (₹)', n1(A.bvps.at(-1)), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
      ['ROE on that book', `${n1(A.roe.at(-1))}%`, ...[0, 1, 2].map(i => `${n1(kf('roe', i))}%`)],
    ], source: 'Company (FY26); GAM estimates. FY27E book includes the June-2026 rise in unrealised gains (₹4,937 cr)' } },
    { exhibit: { type: 'table', title: 'Against the two brokers with dated views', head: ['', 'GAM', HS.broker, AO.broker], rows: [
      ['EPS FY27E (₹)', n2(F.eps[0]), n1(HS.eps.FY27E), '—'], ['EPS FY28E (₹)', n2(F.eps[1]), n1(HS.eps.FY28E), n1(AO.eps.FY28E)], ['Book per share FY28E (₹)', n0(bvMar28), '662 (adjusted book)', 'about 374 (implied by 1.18x; ex-gains)'],
    ], source: 'HSIE Results Daily (18-Aug-2026): its EPS is on its own adjusted profit (FY26 ₹10,400 cr against ₹8,392 cr reported); Angel One via Business Today (1-Sep-2026)' } },
    { callout: '**We are below the street on profit.** Our FY28E EPS is about 12% below Angel One\'s and further below HSIE\'s adjusted EPS (a different profit measure). The gap is mostly investment income: we hold it near ₹13,000-15,000 cr, while the brokers assume more realised gains. On book the gap is smaller and partly definitional.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: two dated targets, median ₹${n1(ST.median)}; both above ours`,
  blocks: [
    { p: ST.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + ST.method.replace(/Rs(?=[0-9])/g, '₹') },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Source'], wide: [4], rows: [...ST.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), b.multiple.replace(/Rs(?=[0-9])/g, '₹'), /PDF/.test(b.sourceType) ? 'Note read' : 'Press summary']), ...ST.notRated.map(b => [b.broker, b.date.split('-').reverse().join('-'), 'Not rated', '—', 'Management meet', 'Note read'])], source: `Broker notes and press summaries as dated (sources in deep.json). Median of the two targets ₹${n1(ST.median)}` } },
    { h: 'Where we differ' },
    { bullets: [
      `**The multiple.** HSIE pays 0.8x March-2028 adjusted book. Our rule takes GIC Re\'s own forward P/B median since April 2021 (${n2(X.HPB.med)}x) and moves it with the insurers\' de-rating (${chg(X.PB.f)}): ${mult}x on Sep-28E book.`,
      `**The street\'s method on our numbers:** 0.8x our Mar-28E book (₹${n0(bvMar28)}) is ₹${n0(streetVal)}; Angel One\'s 7.8x on our FY28E EPS is ₹${n0(aoVal)}. So both our book and our EPS are lower than the brokers\', but the multiple is most of the gap.`,
      `**The window.** Since GIC Re re-rated (April 2023), its own median is ${n2(X.HPOST.med)}x; with the same-window move that is ${multPost}x and ₹${n0(tpPost)}: still below both brokers.`,
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: D.critiques.map(c => `**${c.who}:** ${c.point.replace(/Rs(?=[0-9])/g, '₹')}`).concat([
      `**Bull (Angel One):** a "decisive underwriting turnaround" with the combined ratio heading to 103% by FY28E, strong solvency and a dividend yield; the bull case is {{scen.bull.tp|inr}}.`,
    ]) },
  ],
};
module.exports = { ownership, governance, forecasts, street };
