// LIC report, part B-5: ownership, governance, forecasts, street view.
const X = require('./LICI.ctx');
const { C, D, A, n0, n1, n2, tpAt, mult, ownMed, factor, multPost, multNoF, evMar27, evMar28, ST, price, chg, Q1, peNow } = X;
const O = D.ownership, MG = C.management, dmy = d => d.split('-').reverse().join('-');
const rs = s => String(s || '').replace(/Rs(?=[0-9])/g, '₹');

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns LIC', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    { hl: true, cells: ['**Government of India (promoter)**', `**${n2(O.jun26.promoters)}%**`, `About ${n0(O.afterOfs.promoters)}% after the Aug-2026 OFS`] },
    ['Foreign institutions', `${n2(O.jun26.fii)}%`, `${n2(O.mar26.fii)}% at Mar-2026`], ['Domestic institutions', `${n2(O.jun26.dii)}%`, `${n2(O.mar26.dii)}% at Mar-2026`], ['Public and others', `${n2(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders (Jun-2026)`],
  ], source: 'Shareholding pattern at 30-Jun-2026 via Screener.in; OFS from LIC press release (6-Aug-2026) and Business Today (4-Aug-2026)' } },
  { callout: `**A 10% float, and 15% more to come.** Institutions held under 1.5% of LIC at June 2026; the OFS took the public float from 3.5% to about 10%. The government must sell about 15% more by May-2032; each sale will need buyers at a discount.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a statutory corporation run by the state, for policyholders first',
  blocks: [
    { p: `${MG.mdCeo}. Owner: ${MG.owner}. LIC is a statutory corporation set up in 1956 (70 years on 1-Sep-2026); we did not collect board composition or auditors (gap).` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Ownership and control', 'The government owns about 90%; minority shareholders have little say', 'AMBER'],
      ['Policyholders first', 'Most of the book is participating: the surplus is shared mainly with policyholders, so shareholders get a thin margin by design', 'AMBER'],
      ['Investment role', 'LIC invests ₹59 lakh crore (AUM, Jun-2026), much of it in Indian equities and government bonds; the risk that it is asked to support state objectives is a common market concern (our view; we found no order or filing on it)', 'AMBER'],
      ['Expense discipline', 'A ₹12,914 cr charge for expenses above regulatory limits, spread over FY25-FY27 (FY24 deck)', 'AMBER'],
      ['Disclosure', 'EV only twice a year; quarterly press releases and decks; FY26 deck carries a full EV walk and sensitivities', 'GREEN'],
      ['Payout', 'Dividend raised (₹12 a pre-bonus share for FY25; ₹10 a post-bonus share for FY26); solvency 235-242%', 'GREEN'],
    ], source: 'LIC FY24 and FY26 decks; Q1FY27 press release (6-Aug-2026); Emkay (7-Aug-2026)' } },
    { callout: '**Verdict: AMBER.** Disclosure is good and the balance sheet strong. The issues are structural: state control, a policyholder-first design, and the market\'s worry that LIC\'s balance sheet can be used for state objectives (our view, not a finding).' },
  ],
};

const bk = ST.brokers.filter(b => b.forecasts && b.forecasts.EV_FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EV ₹${n0(evMar27)} cr by March 2027; accounting EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E`,
  blocks: [
    { p: 'The forecast that matters is embedded value. We do not model the insurer and roll EV forward at one growth rate. The profit-and-loss forecasts below feed only the statements and the P/E cross-check.' },
    { exhibit: { type: 'table', title: 'Embedded value: ours against the broker note we read (₹ crore)', head: ['', 'FY27E (Mar-27)', 'FY28E (Mar-28)', 'Note'], wide: [3], rows: [
      { hl: true, cells: ['**GAM (10.5% a year from Mar-26)**', `**${n0(evMar27)}**`, `**${n0(evMar28)}**`, 'Dividends paid out; no economic variance'] },
      ...bk.map(b => [`${b.broker} (${dmy(b.date)})`, n0(b.forecasts.EV_FY27E), n0(b.forecasts.EV_FY28E), 'Note read']),
    ], source: `Emkay (7-Aug-2026); GAM Research. Ours against Emkay, FY28E: ${bk.map(b => chg((evMar28 / b.forecasts.EV_FY28E - 1) * 100)).join(', ')}: the gap is the multiple, not the EV` } },
    { exhibit: { type: 'table', title: 'Profit and loss forecasts (₹ crore, consolidated)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue (net premium and investment income)', 'sales'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k].at(-1)), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat.at(-1))}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n2(A.eps.at(-1)), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)], ['Book value per share (₹)', n1(A.bvps.at(-1)), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in (consolidated) and FY26 results; GAM estimates' } },
    { callout: `**FY27E profit is below FY26** (₹{{F.pat.0|num}} cr against ₹${n0(A.pat.at(-1))} cr): FY26 had a tax credit and we assume 12% tax, while pre-tax profit grows ${n0((X.F.pbt[0] / A.pbt.at(-1) - 1) * 100)}%. Emkay, which assumes about 2% tax, expects ₹67,556 cr. Q1FY27 alone made ₹${n0(Q1.pat)} cr (standalone). None of this drives value: P/E on our FY27E EPS is ${n1(peNow)}x.` },
  ],
};

const read = ST.brokers.filter(b => /PDF/.test(b.sourceType));
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: ${ST.brokers.length} targets, median ₹${n1(ST.median)}; every one is far above ours`,
  blocks: [
    { p: `${rs(ST.coverage)} ${rs(ST.method)}` },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Source'], wide: [4], rows: ST.brokers.map(b => [b.broker, dmy(b.date), b.rating, n1(b.target), rs(b.multiple || b.method).slice(0, 110), /PDF/.test(b.sourceType) ? 'Note read' : /aggregator/.test(b.sourceType) ? 'Aggregator' : 'Press summary']), source: `Broker notes and summaries as dated (sources in deep.json); targets after the 1:1 bonus. Median ₹${n1(ST.median)}; median of the ${read.length} notes we read ₹${n1(ST.medianRead)}. Four rows come from one aggregator page whose date (4-Aug-2026) precedes the results it reports: low confidence. Excluded: ${ST.excluded.join(' ')}` } },
    { h: 'Where we differ' },
    { bullets: [
      `**The sector move.** Brokers value LIC on its own discount (0.6-0.7x) and expect it to narrow as margins rise. Our rule takes LIC\'s own median since listing (${n2(ownMed)}x) and cuts it by the private insurers\' de-rating over the same points (${chg(factor * 100)}): ${n2(mult)}x. Without the sector move it would be ${n2(multNoF)}x and ₹${n0(tpAt({ m: multNoF }))}, close to the street.`,
      `**The year.** Brokers apply their multiple to March-2028 EV. We use March-2027 EV, the latest the market will know at our target date. On March-2028 EV at the street\'s 0.65x LIC is worth ₹${n0(X.streetVal)}; at our ${n2(mult)}x, ₹${n0(tpAt({ ev: evMar28 }))}.`,
      `**The price.** Most notes were written at ₹388-406 in early August; the stock closed at ₹${n1(price)} on 30-Sep-2026 after the OFS.`,
    ] },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** the government must sell about 15% more; EV fell in two of the last four half-years on markets; if LIC de-rates as far as HDFC Life (${chg(X.peerMove.HDFCLIFE * 100)}) and EV grows 8%, it is worth {{scen.bear.tp|inr}}.`,
      '**Bear:** the margin gain is partly interest rates (Emkay: +5.0 points from rates and mix), which can reverse.',
      `**Bull:** the non-par shift is lifting the margin toward the mid-20s and VNB grew ${chg(Q1.vnbYoY)} in Q1FY27; on its own median with EV +12%, LIC is worth {{scen.bull.tp|inr}}; on the post-Dec-2024 window, ₹${n0(tpAt({ m: multPost }))}.`,
      `**Bull:** LIC never shared the private insurers\' 2021-22 premium, so it has nothing to de-rate from; applying their fall to it double-counts (the argument for the no-sector-factor row, ₹${n0(tpAt({ m: multNoF }))}).`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };
