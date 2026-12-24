// Max Financial Services report, part B-5: ownership, governance, forecasts, street view.
const X = require('./MFSL.ctx');
const { C, D, AS, A, n0, n1, n2, tpAt, derived, now, medPost, evAt, sNow, sh, ST, stTg, med, price, chg, up } = X;
const O = D.ownership, MG = C.management, HD = C.holders;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Max Financial Services', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...HD.mar26.map(([n, p]) => [n, `${n2(p)}%`, '31-Mar-2026']), { hl: true, cells: ['**Promoter group (Analjit Singh family, Max Ventures)**', `**${O.jun26.promoters}%**`, 'Down from 6.52% in Jun-2024'] },
    ['Foreign institutions (incl. Mitsui Sumitomo)', `${O.jun26.fii}%`, '30-Jun-2026'], ['Domestic institutions', `${O.jun26.dii}%`, '30-Jun-2026'], ['Public and others', `${n1(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders (Jun-2026)`],
  ], source: 'FY26 annual report (note 15, holders above 5% and promoter holdings at 31-Mar-2026; p. 225); shareholding pattern at 30-Jun-2026 via Screener.in' } },
  { callout: `**A widely held company with a founder in the chair.** The promoter group\'s holding fell from 6.52% to 1.25% in two years; the FY26 annual report records that Max Ventures Investment Holdings "has sold 1,600,000 equity shares" during the year (1.62% to 1.16%). Analjit Singh remains chairman. Mitsui Sumitomo (21.86%) is the largest holder and HDFC Mutual Fund\'s midcap index fund the second (9.12%).` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a thin holdco, a strong insurer board, and one open SEBI matter',
  blocks: [
    { p: `${MG.chairman}. ${MG.board}. ${MG.manager}. CFO ${MG.cfo}. Company secretary ${MG.cs}. ${MG.amliCeo}. Auditors: ${MG.auditors}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', 'Eight non-executive directors, four independent; unmodified audit opinion with an emphasis of matter (SEBI notice)', 'GREEN'],
      ['Treatment of minorities in deals', 'MFSL sold 12% of the insurer to Axis in 2021 at ₹31.5-32.1 a share and booked a loss; it bought MSI\'s 5.17% at ₹85 in 2022; Axis later paid ₹113 and ₹152 for new shares. Prices set by valuation rules; the 2021 price was low against what followed', 'AMBER'],
      ['Regulatory record', 'SEBI show-cause notice (FY25) alleging non-compliance in FY11 and FY22 over transactions in Axis Max Life shares; company says it complied; outcome pending', 'AMBER'],
      ['Promoter alignment', 'Founder family and its company own 1.25%; Max Ventures sold 16 lakh shares in FY26 (annual report)', 'AMBER'],
      ['Payout', 'No dividend; the holdco keeps almost no cash', 'AMBER'],
      ['Holdco costs', 'Ten employees; the manager\'s pay ₹1.89 cr; small against the value', 'GREEN'],
    ], source: 'FY26 annual report (pp. 13, 30, 86, 122, 193, 225, 249-250); FY21 results notes' } },
    { callout: '**Verdict: AMBER.** Nothing in the accounts worries us, and the insurer is run professionally. But the founder\'s economic stake is now small, the 2021 sale to Axis was at a price far below later deals, and the SEBI notice about past share transactions is unresolved; we describe it only as alleged.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EV ₹${n0(X.evJun27)} cr by June 2027; accounting EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E`,
  blocks: [
    { p: 'The forecast that matters is embedded value. Brokers forecast it in detail; we do not model the insurer, and roll EV forward at one growth rate. The consolidated P&L forecasts below feed only the statements.' },
    { exhibit: { type: 'table', title: 'Embedded value: ours against the three broker notes we read (₹ crore)', head: ['', 'FY27E (Mar-27)', 'FY28E (Mar-28)', 'Note'], wide: [3], rows: [
      ['GAM (17% a year from Jun-26)', n0(evAt(0.75)), n0(evAt(1.75)), 'No new capital, no dividends'],
      ...['PL', 'MOSL', 'Emkay'].map(b => [{ PL: 'PL Capital (14-Aug)', MOSL: 'Motilal Oswal (13-Aug)', Emkay: 'Emkay (20-Aug)' }[b], n0(ST.consensus.brokerForecastsFY27E_FY28E.EV[b][0] * 100), n0(ST.consensus.brokerForecastsFY27E_FY28E.EV[b][1] * 100), 'From the notes']),
    ], source: 'Broker notes as dated; GAM Research. Brokers include planned capital in some cases (Emkay\'s May note added 7% for an assumed FY27 raise)' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit', 'ebitda'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k].at(-1)), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit (after minorities)**', `**${n0(A.pat.at(-1))}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps.at(-1)), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)], ['Book value per share (₹)', n0(A.bvps.at(-1)), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in and FY26 results; GAM estimates' } },
    { callout: `**FY27E profit recovers from FY26\'s ₹84 cr** because the GST and labour-code hits were one-offs in the year and Q1FY27 alone made ₹96 cr. It does not matter for value: at the price, P/E on our FY27E EPS is over 100x.` },
  ],
};

const lowest = Math.min(...stTg);
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: ${ST.brokers.length} positive targets, median ₹${n0(ST.median)}; every one is above ours`,
  blocks: [
    { p: ST.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + ST.method.replace(/Rs(?=[0-9])/g, '₹') },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Source'], wide: [4], rows: ST.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), (b.multiple || b.method || '').replace(/Rs(?=[0-9])/g, '₹').slice(0, 110), /PDF/.test(b.sourceType) ? 'Note read' : /aggregator|disclosure/.test(b.sourceType) ? 'Data row' : 'Press summary']), source: `Broker notes and press summaries as dated (sources in deep.json). Median ₹${n0(ST.median)}; median of the three notes we read ₹${n0(ST.medianRead)}` } },
    { h: 'Where we differ' },
    { bullets: [
      `**The multiple.** Brokers pay about 2.0x FY28E EV. The listed private insurers trade at ${n2(now.ppm)}x their latest EV (median), against 2.7-3.1x in 2021-24. At their multiples on our EV, the street\'s method gives about ₹${n0(X.streetVal)} (2.0x Mar-28E EV less 10%).`,
      `**The year.** Brokers apply the multiple to March-2028 EV, 18 months ahead. We apply today\'s peer P/EV to the EV the market will know at our target date (June 2027).`,
      `**The discount.** Brokers deduct 0-15%. MFSL\'s own median since 2021 is ${derived.base}%; today the stock trades at a ${n1(-now.disc)}% premium to look-through value, which the bull case keeps.`,
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** the sector de-rating may not be over: expense caps (15% of premium by FY29 in the draft brokers cite, against ~23% now) would squeeze margins or growth. Back at its 2021-24 median discount (${derived.bear}%) MFSL is worth ₹${n0(tpAt({ d: derived.bear }))}.`,
      '**Bear:** part of the Q1FY27 margin gain was the yield curve; persistency fell; Axis keeps diluting MFSL.',
      `**Bull:** the merger would remove the holdco layer for good; since Dec-2024 the market has priced MFSL at a ${n1(-medPost)}% premium (median), worth ₹${n0(tpAt({ d: medPost }))}.`,
      `**Bull:** VNB grew 26% in FY26 and 33% in Q1FY27; if the sector re-rates halfway back to its history, the stock is worth well over ₹${n0(tpAt({ pev: (now.ppm + X.med(X.peerMed)) / 2 }))}.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
