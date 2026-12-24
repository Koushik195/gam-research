// SBI Life report, part B-5: ownership, governance, forecasts, street view.
const X = require('./SBILIFE.ctx');
const { C, D, A, n0, n1, n2, tpAt, mult, ownMed, factor, evAt, evJun27, evMar27, evMar28, ST, stTg, price, chg, up, vnb27, vnb28, apeG, vM, streetVal, multPost } = X;
const O = D.ownership, MG = C.management, CS = ST.consensus;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns SBI Life (30-Jun-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    { hl: true, cells: ['**State Bank of India (promoter)**', `**${O.jun26.promoters}%**`, '55.33% at Mar-26; 55.5% at Mar-21 after market sales in FY21'] },
    ['Foreign institutions', `${O.jun26.fii}%`, `${O.mar26.fii}% at Mar-26; 22.3% at Jun-25`], ['Domestic institutions', `${O.jun26.dii}%`, 'Mutual funds 15.27% (PL, Jun-2026)'], ['Public and others', `${n1(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'Shareholding pattern at 30-Jun-2026 via Screener.in; PL Capital (25-Jul-2026) for the mutual-fund split; FY21 annual report for the Mar-21 holding' } },
  { callout: '**A state-bank subsidiary with a 45% free float.** SBI has not sold since FY21 and has pledged nothing (PL, Jul-2026). Any future SBI sale would be an overhang; we found no plan to sell disclosed by 30-Sep-2026.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: professional, SBI-appointed management and an independent-majority board',
  blocks: [
    { p: `${MG.mdCeo}. ${MG.parent}. Board: ${MG.board}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board independence', '62.5% independent directors; nine committees chaired by independent directors (FY26 data, Q1FY27 deck)', 'GREEN'],
      ['Parent and related parties', 'SBI is the controlling owner and the largest distributor (commission flows to the parent); terms are regulated by IRDAI commission rules. We have not read the FY26 related-party note (gap)', 'AMBER'],
      ['Minority treatment', 'No capital raised from minorities since listing; dividends paid every year except FY20; no acquisitions', 'GREEN'],
      ['Regulatory record', 'No regulatory action against SBI Life found in our sources to 30-Sep-2026', 'GREEN'],
      ['Disclosure', 'Quarterly EV from FY25, EV reviewed by an independent actuary, VNB walk and sensitivities each quarter', 'GREEN'],
    ], source: 'SBI Life Q1FY27 release and presentation (24-Jul-2026); FY21-FY22 annual reports; GAM Research' } },
    { callout: '**Verdict: GREEN.** Good disclosure, an independent-majority board and clean treatment of minorities. The thing to watch is structural, not behavioural: the parent is also the distributor.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EV ₹${n0(evJun27)} cr by June 2027; accounting EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E`,
  blocks: [
    { p: 'The forecast that matters is embedded value. Brokers forecast it from APE, margin and unwinding; we roll EV forward at one rate (17%) and check it against that build. The P&L forecasts below feed only the statements.' },
    { exhibit: { type: 'table', title: 'Embedded value: ours against the three broker notes we read (₹ crore)', head: ['', 'FY27E (Mar-27)', 'FY28E (Mar-28)', 'Note'], wide: [3], rows: [
      ['GAM (17% a year from Jun-26 EV ₹85,290 cr)', n0(evMar27), n0(evMar28), 'Includes our allowance for dividends and variances'],
      ['Motilal Oswal (24-Jul)', n0(CS.EV_FY27E.MOSL), n0(CS.EV_FY28E.MOSL), 'EV per share × 100.3 cr; operating RoEV ~18%'], ['PL Capital (25-Jul)', n0(CS.EV_FY27E.PL), n0(CS.EV_FY28E.PL), 'RoEV 18.0% / 17.7%'], ['ICICI Direct (28-Jul)', n0(CS.EV_FY27E.IDIR), n0(CS.EV_FY28E.IDIR), 'RoEV 16.8% / 16.5%'],
    ], source: 'Broker notes as dated; GAM Research' } },
    { exhibit: { type: 'table', title: 'Our new-business path (a check on EV growth, not a target input)', head: ['', 'FY26', 'FY27E', 'FY28E'], rows: [['APE (₹ cr)', n0(C.fy26.ape), n0(C.fy26.ape * (1 + apeG)), n0(C.fy26.ape * (1 + apeG) ** 2)], ['VNB margin', `${C.fy26.vnbMargin}%`, `${vM * 100}%`, `${vM * 100}%`], ['VNB (₹ cr)', n0(C.fy26.vnb), n0(vnb27), n0(vnb28)], ['VNB ÷ opening EV', `${n1(C.fy26.vnb / 70250 * 100)}%`, `${n1(vnb27 / 80790 * 100)}%`, `${n1(vnb28 / evMar27 * 100)}%`]], source: 'GAM Research; APE growth = guidance (14-15% individual), margin within the 26-28% guidance' } },
    { p: 'VNB adds about 9% of opening EV a year and unwinding about 8% (FY26: ₹5,930 cr on ₹70,250 cr); positive operating variances have added 1-2 points. That is how an operating RoEV of about 18-19% arises; after dividends and normal economic variances, 17% EV growth is our base.' },
    { exhibit: { type: 'table', title: 'Profit and loss forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit', 'ebitda'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k].at(-1)), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat.at(-1))}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps.at(-1)), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)], ['Book value per share (₹)', n0(A.bvps.at(-1)), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in; GAM estimates. Brokers\' FY27E/FY28E profit: MOSL ₹3,070 / 3,690 cr, PL ₹3,083 / 3,829 cr, ICICI Direct ₹2,715 / 3,041 cr' } },
    { callout: '**We are in line with the brokers.** Our FY27E profit is below MOSL and PL and above ICICI Direct; our Mar-28E EV is about 0.3% above the three-note average. Neither gap drives the rating; the multiple does.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: ${ST.brokers.length} targets, median ₹${n0(ST.median)}; every one is above ours`,
  blocks: [
    { p: ST.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + ST.method.replace(/Rs(?=[0-9])/g, '₹') },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Source'], wide: [4], rows: ST.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), b.multiple.slice(0, 110), /PDF/.test(b.sourceType) ? 'Note read' : 'Press summary']), source: `Broker notes and press summaries as dated (sources in deep.json). Median ₹${n0(ST.median)}; median of the three notes we read ₹${n0(ST.medianRead)}` } },
    { h: 'Where we differ' },
    { bullets: [
      `**The multiple.** Brokers pay 1.9-2.0x FY28E EV. Our rule takes SBI Life\'s own median (${n2(ownMed)}x on published EV) and moves it with the two peers\' de-rating (${chg(factor * 100)}): ${mult}x.`,
      `**The year.** Brokers apply the multiple to March-2028 EV, 18 months ahead. We apply ours to the EV the market will know at our target date (June 2027), because our history is price over the EV already published. On March-2028 EV our multiple gives ₹${n0(tpAt({ ev: evMar28 }))}.`,
      `**The street\'s method on our numbers** (2.0x Mar-28E EV) gives ₹${n0(streetVal)}, close to the street median: our EV is not the difference.`,
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** expense-of-management caps and any curb on bank-led selling hit SBI Life hardest, because banca is 47-60% of its business; ICICI Direct cut to HOLD on exactly this. If SBI Life de-rates as far as HDFC Life (1.50x), it is worth {{scen.bear.tp|inr}} with 12% EV growth.`,
      `**Bear:** the margin has fallen from 30.1% to 26.2%, operating RoEV from 22.9% to 19.7%; the post-Dec-2024 window alone gives ${multPost}x, ₹${n0(tpAt({ m: multPost }))}.`,
      '**Bull:** SBI Life has the best mix of growth, cost and returns among the three, and the market has already recognised it by de-rating it least; there is no reason to force it down to the peers\' move.',
      '**Bull:** at 2.0x on Jun-27E EV (its own 30-Sep P/EV) it is worth {{scen.bull.tp|inr}}; at its own median with no sector move, far more.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
