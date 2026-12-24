// Reliance Power report, part 3: plant economics (generation, revenue and EBITDA per unit), the solar + storage pipeline,
// and the moat.
const X = require('./RPOWER.ctx');
const { C, D, F, SA, QS, A26, bld, n0, n1, n2, AS, shares } = X;
const G = C.business.generationFY26;

const operations = {
  id: 'operations', nav: 'Plant economics', kicker: 'Operations', title: `₹${n2(A26.revPerKwh)} of revenue and ₹${n2(A26.ebitdaPerKwh)} of EBITDA per unit: cheap power, thin margin per kWh, huge volume`,
  blocks: [
    { p: `We look at the business per unit generated (plant-wise figures are not disclosed). FY26: ${n0(A26.totalMu)} MU, revenue ₹${n0(A26.sales)} cr (₹${n2(A26.revPerKwh)}/kWh including Rosa's finance-lease income), EBITDA ₹${n0(A26.ebitdaScr)} cr (₹${n2(A26.ebitdaPerKwh)}/kWh). Sasan's low tariff is the reason: its coal comes from its own adjacent mine (17.18 MT mined, 48 million cubic metres of overburden moved in FY26), so fuel cost is mostly mining cost, ₹1,712 cr in FY26 including ₹912 cr of mine amortisation and ₹511 cr of taxes and duties; Rosa bought ₹2,158 cr of coal. Quarterly EBITDA has been ₹${QS.slice(-5).map(q => n0(q.ebitdaScr)).join(' / ')} cr over the last five quarters; Q1FY27's margin (${QS.at(-1).opm}%) slipped as fuel cost rose 10.3% YoY.` },
    { exhibit: { type: 'table', title: 'Unit economics', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Generation (MU)', 'n.d. (Rosa 7,403)', n0(A26.totalMu), ...bld.map(r => n0(r.mu))],
      ['Sasan PLF (%)', '~90 (multi-year avg)', `~${G.sasanPlf}`, '~87', '~87', '~87'],
      ['Revenue per unit (₹/kWh)', '–', n2(A26.revPerKwh), ...bld.map(r => n2(r.rpk))],
      ['EBITDA per unit (₹/kWh)', '–', n2(A26.ebitdaPerKwh), ...bld.map(r => n2(r.epk))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', '**2,142**', `**${n0(A26.ebitdaScr)}**`, ...bld.map(r => `**${n0(r.eb)}**`)] },
      ['EBITDA margin (%)', '28.2', '31.0', ...AS.segments[0].marginPct.map(n1)],
    ], source: 'AR FY26 / FY25 (generation); Screener.in (revenue, EBITDA; FY25 includes VIPL to 17-Sep-2024); GAM estimates' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue (₹ cr): flat, ±5%', unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Revenue', values: QS.map(q => q.sales), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Quarterly EBITDA margin (%)', unit: '%', x: QS.map(q => q.q), series: [{ name: 'Margin', values: QS.map(q => q.opm), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { callout: `**Our assumption:** generation flat at ${n0(bld[0].mu)} MU, revenue per unit +1-1.5% a year (fuel pass-through at Rosa), margin ${AS.segments[0].marginPct.map(n1).join(' / ')}%: EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr. Each 1 point of margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA, ~₹${n1(F.sales[1] / 100 * X.MULT.base / shares)} a share at our multiple.` },
  ],
};

const growth = {
  id: 'growth', nav: 'The solar + storage pipeline', kicker: 'Growth', title: 'Three solar-plus-storage awards (~1.9 GW, ~5,900 MWh): real contracts, no funding yet; we value them at nil',
  blocks: [
    { p: `${C.business.pipeline}` },
    { exhibit: { type: 'table', title: 'The pipeline', head: ['Project', 'Size', 'Buyer / terms', 'Status at 30-Sep-2026'], wide: [3], rows: [
      ['Reliance NU Suntech (SECI Tranche XVII)', '930 MW solar + 465 MW / 1,860 MWh BESS (>1,700 MWp of panels)', '25-year PPA with SECI', 'PPA signed; company said commissioning within 24 months; no financial closure disclosed'],
      ['Reliance NU Energies (SJVN award 1)', '350 MW solar + 175 MW / 700 MWh BESS', 'SJVN', 'Awarded 2025'],
      ['Reliance NU Energies (SJVN award 2)', '650 MW solar + 750 MW / 3,300 MWh BESS', 'SJVN', 'Awarded 2025'],
      ['Bhutan (associate JV)', '500 MW solar; 770 MW hydro planned', 'With Bhutan state entities', 'Early stage'],
    ], source: 'AR FY26 (Directors\' report, MD&A, note on SECI PPA); AR FY25 timeline' } },
    { callout: `**Why nil:** the projects are worth something only if they can be financed at a cost below the return their tariffs allow. Reliance Power's own borrowing costs 11-15%, two subsidiaries are in default, and the parent faces an IBC application. Funding would likely need new equity (authority for ₹6,000 cr) and project debt. We put no value on the pipeline and no capex in the model; a funded, on-time SECI project would be an upside to EBITDA from FY29-30, and an equity raise near today's price would dilute existing holders heavily (each ₹1,000 cr at ₹${n2(X.price)} is ~${n0(1000 / X.price)} cr shares, +${n1(1000 / X.price / shares * 100)}%).` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'The moat: Sasan\'s mine-mouth cost; nothing at the company level',
  blocks: [
    { exhibit: { type: 'table', title: 'Where the advantage is, and where it is not', head: ['Source', 'Rating'], wide: [0], rows: D.moat.items, source: 'GAM Research; AR FY26' } },
    { callout: `**Verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { operations, growth, moat };
