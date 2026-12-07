// DOMS report, part 6: glossary and statement notes.
const X = require('./DOMS.ctx');
const { n0, n1, F, AS0, FY26, FY25, Q1, OI, SB } = X;
const SBD = AS0.segmentBuild;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Scholastic stationery', 'Pencils, erasers, sharpeners, scales and geometry boxes: DOMS\'s largest category (31.5% of FY26 sales)'],
      ['Scholastic art', 'Crayons, sketch pens, colour pencils, oil pastels, water colours'],
      ['Office supplies', 'Pens, markers, highlighters, adhesives, stamp pads; Reynolds sits here'],
      ['Gross product sales (GPS)', 'Sales before trade incentives, rebates and discounts (FY26 ₹2,420 cr vs revenue ₹2,326 cr)'],
      ['General trade (GT) / modern trade (MT)', 'Traditional stationery and kirana shops / supermarket chains, e-commerce and quick-commerce apps'],
      ['Super-stockist / distributor', 'A large intermediary supplying distributors / a dealer that buys from DOMS and supplies shops'],
      ['Back to school (BTS)', 'The April-July season when schools reopen; also DOMS\'s bags-and-bottles category'],
      ['Backward integration', 'Making your own components and inputs (wood slats, leads, caps, barrels, ink, tins, pen tips) instead of buying them'],
      ['Greenfield plant', 'A new factory on empty land (DOMS\'s ~50-acre site at Umbergaon)'],
      ['Asset turn', 'Sales ÷ gross fixed assets; DOMS targets ~3x at maturity (2.7x in FY26)'],
      ['F.I.L.A.', 'Fabbrica Italiana Lapis ed Affini, the Italian art-and-stationery group (Dixon Ticonderoga, Canson, Lyra, Daler-Rowney); DOMS\'s co-promoter since 2012, 19% at Jun-2026'],
      ['OEM', 'Original equipment manufacturer: making products that another company sells under its own brand (DOMS for F.I.L.A.)'],
      ['Uniclan / Hygiene', 'DOMS\'s 51.77%-owned baby diaper and wipes maker; the Hygiene segment'],
      ['Minorities (non-controlling interest)', 'The share of subsidiaries\' profit owned by other shareholders; excluded from our net profit and EPS'],
      ['ESOP / share-based pay', 'Employee stock options; their fair value is charged to staff cost over the vesting period (non-cash)'],
      ['Sep-28E EPS', 'The EPS a buyer looks at in September 2027: half FY28E + half FY29E'],
      ['Sector factor', 'How far the peers\' P/E (or EV/EBITDA) at 30-Sep-2026 sits from their median over the same window as the stock\'s own history; applied to the stock\'s own median (PLAYBOOK §7c)'],
      ['Thin-peer rule', 'If fewer than three usable sector peers remain after excluding distorted ones, a wider peer set (here the 11-name FMCG set) supplies the factor'],
      ['Trough rule', 'A forward year is left out of the own-history median if its EPS is a loss or below half the highest EPS of the previous three years'],
      ['DCF / FCFF / WACC', 'Discounted cash flow; free cash flow to the firm; weighted average cost of capital (11.9% here, ~ the cost of equity as debt is small)'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−38%: Covid shut schools for most of the year.',
  'pat@FY21': 'Loss of ₹7 cr (attributable) as sales fell by more than a third.',
  'sales@FY22': '+69%: partial reopening of schools.',
  'sales@FY23': '+77%: first full school year after Covid; price increases after the crude spike.',
  'ebitdaMargin@FY23': '+5.2pp to 15.4%: operating leverage and price increases.',
  'sales@FY24': '+27%: the IPO year (listed 20-Dec-2023); Micro Wood consolidated from Aug-2023.',
  'ebitdaMargin@FY24': '+2.3pp to 17.7%: gross margin up to 41.9% as input costs eased.',
  'sales@FY25': '+24%: Skido from Apr-2024 and Uniclan from 16-Sep-2024 (₹112 cr of Hygiene revenue).',
  'ebitdaMargin@FY25': '18.2%: the peak; gross margin 43.5%.',
  'otherIncome@FY25': `₹${n1(FY25.otherIncome)} cr, of which ₹${n1(FY25.otherIncomeNote.depositInterest)} cr interest on IPO deposits.`,
  'sales@FY26': `+22%: Stationery +18%, Hygiene ₹203 cr; office supplies +59%, scholastic stationery +3% (capacity full).`,
  'ebitdaMargin@FY26': '−0.9pp to 17.3%: a larger, lower-margin Hygiene business; gross margin flat at 43.6%.',
  'otherIncome@FY26': `₹${n1(FY26.otherIncome)} cr: deposit interest down to ₹${n1(FY26.otherIncomeNote.depositInterest)} cr as the IPO cash funded capex; FX gain ₹${n1(FY26.otherIncomeNote.fx)} cr.`,
  'pat@FY26': `+14% to ₹230 cr attributable (minorities ₹${n1(FY26.nci)} cr).`,
  'capex@FY26': `₹${n0(FY26.capex)} cr: greenfield land and buildings, extra land at Umbergaon and Jammu, moulding and pen lines.`,
  'sales@Q3FY25': '+35%: Uniclan consolidated for a full quarter for the first time.',
  'sales@Q1FY26': '+26%: strong back-to-school season.',
  'sales@Q4FY26': '+19%; Uniclan ₹55.9 cr at a 6.3% margin.',
  'sales@Q1FY27': `+${Q1.growth}%: volume-led with a 4-5% price increase; Stationery +${Q1.stationeryGrowth}%, Hygiene +${Q1.hygieneGrowth}%.`,
  'pat@Q1FY27': `−22%: gross margin ${Q1.grossMargin}% (${Q1.grossMarginLy}% a year earlier) on ~20% raw-material inflation; ESOP and event costs.`,
  'sales@FY27E': `GAM build: Stationery +${SBD.stationery.growth[0]}%, Hygiene +${SBD.hygiene.growth[0]}%; guidance 18-20%.`,
  'ebitdaMargin@FY27E': `${n1(F.ebitdaMargin[0])}%: Stationery ${SBD.stationery.margin[0]}%, Hygiene ${SBD.hygiene.margin[0]}%; Q1 12.3%, recovery in H2.`,
  'otherIncome@FY27E': `Built: interest on working cash ₹${n1(OI[0].cash)} cr + other interest ₹1.3 cr + FX gain ₹8.3 cr (FY26 level) + misc ₹1.1 cr.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: PL Capital ₹${X.pl.eps.FY27E}, Axis ₹${X.axis.eps.FY27E}.`,
  'ebitdaMargin@FY28E': `${n1(F.ebitdaMargin[1])}%: price catch-up; management aims for ~16-17%.`,
  'eps@FY28E': `₹${n1(F.eps[1])}: PL Capital ₹${X.pl.eps.FY28E}, Axis ₹${X.axis.eps.FY28E}.`,
  'sales@FY29E': `Stationery ~₹${n0(SB[2].st)} cr, Hygiene ~₹${n0(SB[2].hy)} cr.`,
  'eps@FY29E': `₹${n1(F.eps[2])}; Axis ₹${X.axis.eps.FY29E}.`,
};

module.exports = { glossary, statementNotes };
