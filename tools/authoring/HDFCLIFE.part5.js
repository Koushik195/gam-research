// HDFC Life report, part B-5: ownership, governance, forecasts, street view.
const X = require('./HDFCLIFE.ctx');
const { C, D, A, n0, n1, n2, ST, stTg, mult, own, sectorMove, evAt, evJun27, evMar28, sh, price, chg, tpAt, streetVal, bull, bear, lifeSet } = X;
const O = D.ownership, MG = C.management;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns HDFC Life (30-Jun-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    { hl: true, cells: ['**HDFC Bank (promoter)**', `**${O.jun26.promoters}%**`, '50.21% at Mar-26; rose with the ₹1,000 cr preferential issue'] },
    ['Foreign institutions', `${O.jun26.fii}%`, '30.03% at Mar-24'], ['Domestic institutions', `${O.jun26.dii}%`, '7.93% at Mar-24'], ['Public and others', `${n1(O.jun26.public + O.jun26.others)}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'Shareholding pattern at 30-Jun-2026 via Screener.in; Angel One (allotment, 16-Jun-2026)' } },
  { callout: '**A bank-controlled company with a big domestic-fund base.** HDFC Bank controls the company and has put in capital when it was needed (June 2026). Foreign funds cut their holding from 30% to 19% in two years while domestic funds went from 8% to 20%: the stock has changed hands rather than lost its holders.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a stable professional team and a parent that is also the main distributor',
  blocks: [
    { p: `${MG.chairman}. ${MG.ceo}. ${MG.cfo}. ${MG.cbo}. ${MG.nominee}. Auditors: ${MG.auditors}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and management', 'Long-serving professional CEO (since 2018) and CFO; HDFC Bank nominee on the board; joint auditors', 'GREEN'],
      ['Related-party dealings', `HDFC Bank is promoter and largest distributor: ₹${n0(C.hdfcBankCommission.fy26Cr)} cr commission in FY26, plus banking, bond and treasury dealings, approved annually by shareholders as material related-party transactions (above ₹3,997 cr)`, 'AMBER'],
      ['Treatment of minorities', `June 2026 equity issued only to HDFC Bank, at ₹${C.prefIssue.price} a share (above the 30-Sep-2026 price); Jan-2022 shares to Exide Industries for Exide Life`, 'GREEN'],
      ['Regulatory and tax record', `GST demands of ₹1,041 cr plus penalty under appeal (the notices allege wrongly availed input-tax credit; the company says its grounds are well supported); an income-tax demand of ₹15.6 cr for FY23 under appeal`, 'AMBER'],
      ['Payout', 'Dividends of 24-30% of profit every year since FY21 (none for FY20)', 'GREEN'],
    ], source: `HDFC Life FY26 annual report and AGM notice (published 24-Jun-2026; pp.15-17, ${C.gstDemand.page}, ${C.hdfcBankCommission.page}); Screener.in` } },
    { callout: '**Verdict: AMBER.** A well-governed, professionally run company. The amber comes from the structural conflict of a parent that is both owner and the channel whose terms it negotiates, and from the open GST dispute; we describe the GST matter only as alleged in the notices.' },
  ],
};

const PL = ST.brokers.find(b => /Prabhudas/.test(b.broker));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EV ₹${n0(evJun27)} cr by June 2027; EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E`,
  blocks: [
    { p: 'The forecast that matters is embedded value. Brokers model it in detail; we roll EV forward at one growth rate (operating return on EV less dividends). The P&L forecasts below feed only the statements.' },
    { exhibit: { type: 'table', title: 'Embedded value: ours against the broker notes we read (₹ crore)', head: ['', 'FY27E (Mar-27)', 'FY28E (Mar-28)', 'Note'], wide: [3], rows: [
      ['GAM (14% a year from Jun-26)', n0(evAt(0.75)), n0(evMar28), 'No new capital, no market gains'],
      ['PL Capital (16-Jul)', n0(PL.forecasts.EV[0] / 10), n0(PL.forecasts.EV[1] / 10), 'From the note'],
      ['Emkay (16-Jul), EV per share × 217.25 cr', n0(332.9 * 217.25), n0(381.0 * 217.25), 'EVPS ₹332.9 / ₹381.0'],
      ['Elara (16-Jul), EV per share × 217.25 cr', '—', n0(386 * 217.25), 'Mar-28E EVPS ₹386'],
    ], source: 'Broker notes as dated; GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit', 'ebitda'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k].at(-1)), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat.at(-1))}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps.at(-1)), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)], ['Book value per share (₹)', n0(A.bvps.at(-1)), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in and FY26 results (FY26 EPS on 217.25 cr shares); GAM estimates' } },
    { callout: `**Our EV is below the brokers\'.** We assume ${n0(X.G * 100)}% growth, the current operating return less dividends; PL and Emkay have FY28E EV 14-16% above FY27E. Each point of EV growth is worth about ₹${n0(tpAt({ ev: X.evJun26 * (1 + X.G + 0.01) }) - tpAt())} a share on our multiple.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: ${ST.brokers.length} BUYs, median ₹${n0(ST.median)}; we are close to the middle`,
  blocks: [
    { p: `${ST.coverage.replace(/Rs(?=[0-9])/g, '₹')} ${ST.method}` },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Source'], wide: [4], rows: ST.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), (b.multiple || b.method || '').replace(/Rs(?=[0-9])/g, '₹').slice(0, 110), /PDF/.test(b.sourceType) ? 'Note read' : 'Press summary']), source: `Broker notes and press summaries as dated (sources in deep.json). Median ₹${n0(ST.median)}; median of the four notes we read ₹${n0(ST.medianRead)}` } },
    { h: 'Where we differ' },
    { bullets: [
      `**The multiple.** Brokers pay 1.8-2.0x March-2028 EV. Our rule gives ${n2(mult)}x: HDFC Life\'s own median (${n2(own.med)}x since 2021) cut by the ${n1(-sectorMove * 100)}% the two peers have de-rated against their own history.`,
      `**The year.** We apply it to June-2027 EV (₹${n0(evJun27)} cr), the EV published by our target date, not March-2028 EV. On the street\'s form (1.9x Mar-28E EV on our growth) the value is ₹${n0(streetVal)}.`,
      '**The growth.** Our 14% EV growth is a little below the brokers\' 14-16%.',
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** the de-rating reflects lasting damage: distribution-pay rules, bank-channel rules and a possible higher tax rate all cut VNB, and HDFC Life keeps losing share. At today\'s ${n2(lifeSet.HDFCLIFE.now)}x on EV grown ${n0(bear.g * 100)}%, it is worth ₹${n0(tpAt({ m: bear.m, ev: X.evJun26 * (1 + bear.g) }))}.`,
      '**Bear:** growth of 7% in individual APE against an industry at ~15% is not a "quality franchise" result; persistency and costs moved the wrong way.',
      `**Bull:** EV still compounds at ~15% and the stock trades at ${n2(lifeSet.HDFCLIFE.now)}x, its lowest in the window; if half the sector de-rating reverses (${n2(bull.m)}x) on EV +${n0(bull.g * 100)}%, it is worth ₹${n0(tpAt({ m: bull.m, ev: X.evJun26 * (1 + bull.g) }))}.`,
      '**Bull:** HDFC Bank\'s counter share is back, protection and annuity are growing fast, and the GST hit is almost absorbed.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
