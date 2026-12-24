// Jaiprakash Power Ventures report, part 3: unit economics and operations, coal, competitive position.
const X = require('./JPPOWER.ctx');
const { C, SA, yr, QS, bld, n0, n1, n2, F } = X;
const fy = ['FY24', 'FY25', 'FY26'];

const operations = {
  id: 'operations', nav: 'Unit economics', kicker: 'Operations', title: 'EBITDA per unit: ₹1.65 (FY24), ₹1.43 (FY25), ₹0.97 (FY26); our ₹1.17-1.25',
  blocks: [
    { p: `The company publishes no investor presentation, so we build the economics from the annual reports: saleable units and plant load factors by plant, revenue and EBITDA in total. Revenue per unit fell from ₹${n2(yr('FY24').revPerKwh)} (FY24) to ₹${n2(yr('FY26').revPerKwh)} (FY26) and EBITDA per unit from ₹${n2(yr('FY24').ebitdaPerKwh)} to ₹${n2(yr('FY26').ebitdaPerKwh)}, while units sold were 13.0-14.1 billion. FY26 also carried ~₹100 cr of one-off costs (₹57 cr provisions for doubtful advances, ₹42 cr to end the FGD contract), worth ₹0.07 a unit. Quarterly, EBITDA swings with season and prices: ₹790 cr in Q1FY25, ₹121 cr in Q4FY26, ₹759 cr in Q1FY27. Hydro produces 75-80% of its output in the first half.` },
    { exhibit: { type: 'table', title: 'Unit economics (consolidated)', head: ['', ...fy, ...F.years], rows: [
      ['Saleable energy (MU)', ...fy.map(f => n0(yr(f).salesMu)), ...bld.map(b => n0(b.mu))],
      ['Revenue per unit (₹/kWh)', ...fy.map(f => n2(yr(f).revPerKwh)), ...bld.map(b => n2(b.rpk))],
      ['EBITDA per unit (₹/kWh)', ...fy.map(f => n2(yr(f).ebitdaPerKwh)), ...bld.map(b => n2(b.epk))],
      ['Revenue (₹ cr)', ...fy.map(f => n0(yr(f).sales)), ...bld.map(b => n0(b.rev))],
      ['EBITDA (₹ cr)', ...fy.map(f => n0(yr(f).ebitdaScr)), ...bld.map(b => n0(b.eb))],
      ['Nigrie / Bina PLF (%)', ...fy.map(f => `${n1(yr(f).plfNigrie)} / ${n1(yr(f).plfBina)}`), '~88 / ~74', '~88 / ~74', '~88 / ~74'],
    ], source: 'AR FY24-FY26 directors\' reports (MU, PLF); Screener.in (revenue, EBITDA); GAM per-unit figures and estimates' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹121 cr to ₹790 cr', unit: 'EBITDA (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in; Q1FY27 results (20-Jul-2026)' },
      { type: 'line', title: 'Quarterly EBITDA margin: 9% to 45%', unit: 'EBITDA margin (%)', x: QS.map(q => q.q), series: [{ name: 'Margin', values: QS.map(q => q.margin), fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: 'Screener.in; Q1FY27 results' },
    ] },
    { h: 'Coal: the captive mine is being given up' },
    { p: `${C.business.coal} The company called the mine financially and operationally unviable; we read that as a sign that buying coal will cost no more than mining it, but no number was given. We assume no net change in fuel cost per unit; a ₹0.10/kWh rise on Nigrie's ~9,700 MU would cut EBITDA by ~₹97 cr a year (~6%).` },
    { callout: '**So what:** a 1-paisa change in EBITDA per unit moves annual EBITDA by ~₹14 cr. Between FY25 and FY26 it moved by 46 paise. The forecast question is not volume but price and fuel cost.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'The moat: none to speak of; low-cost assets, but a price-taker',
  blocks: [
    { exhibit: { type: 'table', title: 'Where the advantage is, and where it is not', head: ['Source', 'Evidence', 'How durable'], wide: [1], rows: [
      ['Depreciated, efficient plant', 'Nigrie is supercritical and pit-head; ran at 88.8% PLF in FY26', 'Medium: cost position, not pricing power'],
      ['Cost-plus hydro PPA', 'Vishnuprayag sells 88% of output to UPPCL under a 30-year PPA from Jan-2007', 'Durable to ~2037; small (~1,550 MU)'],
      ['Captive coal', 'Amelia (North) being surrendered (May-2026)', 'Gone'],
      ['Merchant sales', 'About half of units; price set by the exchange', 'None: price-taker'],
      ['New owner', 'Adani Power: largest private thermal fleet; nominees on the board', 'Possible procurement and trading benefits; not yet visible'],
    ], source: 'AR FY26; Q1FY27 results; GAM' } },
    { verdicts: [
      ['Cost position', 'Medium', 'Supercritical pit-head Nigrie; depreciated assets', 'Keeps the plant in the merit order'],
      ['Pricing power', 'None', 'Half the output at exchange prices', 'Profit follows the market'],
      ['Growth options', 'Weak', 'No project under construction since 2015', 'Only through the new owner'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Competitive scorecard', source: 'GAM Research' },
    { callout: '**Honest verdict:** there is no moat. JPVL owns decent plants and sells their output at whatever the market pays.' },
  ],
};

module.exports = { operations, moat };
