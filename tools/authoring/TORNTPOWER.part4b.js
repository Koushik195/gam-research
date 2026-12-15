// Torrent Power report, part 4b: our forecasts and how they compare with the street.
const X = require('./TORNTPOWER.ctx');
const { F, AS, MO, EL, gen, reb, nd, ndEb, n0, n1, n2, pc } = X;
const OB = AS.oiBuild;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA +16% a year to FY29E, but EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}: flat, and 16-33% below the street in FY28-29E`,
  blocks: [
    { p: `Three segment builds. **Generation:** the existing fleet ₹${gen.map(g => n0(g.exRev)).join(' / ')} cr of revenue and ₹${gen.map(g => n0(g.exEb)).join(' / ')} cr of PBDIT, plus Nabha ₹${gen.map(g => n0(g.nab)).join(' / ')} cr and ₹${gen.map(g => n0(g.nabE)).join(' / ')} cr. **T&D:** revenue +8% / +6% / +6%, PBDIT ₹${F.seg.td.adjEbitda.map(n0).join(' / ')} cr. **Renewables:** ${reb.map(r => n0(r.mwp)).join(' / ')} MWp in service at year-end, revenue ₹${F.seg.re.driver.map(n0).join(' / ')} cr at an 80% PBDIT margin. Less corporate cost (₹230 cr) and the other income inside segments, operating EBITDA is ₹${F.ebitda.map(n0).join(' / ')} cr. Other income ₹${F.otherIncome.map(n0).join(' / ')} cr (consumers' late-payment interest ₹${OB.consumerInterest.join('/')} cr, treasury ₹110 cr, other); depreciation ₹${F.dep.map(n0).join(' / ')} cr (3.6% of gross block); finance cost ₹${F.interest.map(n0).join(' / ')} cr; tax and minorities 27%; payout ${AS.payout.join('% / ')}% (DPS held near ₹20).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (before other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex (FY27E incl. Nabha)', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported; FY25 profit includes the ₹637 cr tax one-off); GAM estimates (FY27-29E, no one-offs)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore; EPS ₹)', head: ['', ...F.years.map(y => 'GAM ' + y), ...F.years.map(y => 'MOSL ' + y), ...F.years.map(y => 'Elara ' + y)], rows: [
      ['EBITDA (before other income)', ...F.ebitda.map(n0), ...MO.ebitda.map(n0), ...EL.ebitda.map(n0)],
      ['EPS', ...F.eps.map(n2), ...MO.eps.map(n2), ...EL.eps.map(n2)],
      ['Depreciation', ...F.dep.map(n0), '1,887', '2,444', '2,988', '2,078', '2,360', '2,434'],
      ['Finance cost', ...F.interest.map(n0), '1,589', '2,043', '2,536', '1,876', '2,052', '2,130'],
      ['Net debt / EBITDA (x)', ...ndEb.map(n1), '3.8', '4.4', '4.4', '–', '–', '–'],
    ], source: 'Motilal Oswal initiation (Sep-2026; finance cost derived from its EBITDA, other income, depreciation and PBT); Elara (3-Aug-2026); GAM. Geojit (3-Jun-2026): EPS ₹56 / 65 for FY27-28E.' } },
    { callout: `**Where we differ:** our EBITDA is close to Motilal Oswal's (FY29E ${pc((F.ebitda[2] / MO.ebitda[2] - 1) * 100)}) and below Elara's. Our EPS is lower because (1) we carry more debt (net debt ₹${nd.map(n0).join(' / ')} cr, ${ndEb.map(n1).join('x / ')}x EBITDA: Nabha's ₹6,889 cr plus ~₹13,000 cr a year of capex), so finance cost is ~₹60-210 cr a year higher than Motilal Oswal's; (2) our other income (₹320-335 cr) is built from FY26's recurring parts, Motilal Oswal has ₹423-523 cr; (3) we tax at the actual 27% including minorities, Motilal Oswal at 20-24%. Each ₹100 cr of PBT is ~₹1.45 of EPS.` },
  ],
};

module.exports = { forecasts };
