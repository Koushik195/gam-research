// DCM Shriram report, part 6: scenarios and DCF (appended to the valuation chapter), risks & honest summary, glossary,
// statement notes.
const X = require('./DCMSHRIRAM.ctx2');
const { F, SC, n0, n1, price, mv, HB, MULT, PEM, ebSep, epsSep, ndSep27, MAT, NCI, SENS, SET_EV, SET_PE, pc1, divYield, rating, ruleText, buyBelow, sellAbove, evFY26, evFY27, evFY28, peFY27, peFY28, val, exFy24, sotpVal, sotpVal20, capexWin } = X;
const G = X.M.forecast.dcf.sens, i5 = G.gs.indexOf(5), col = G.waccs.map((w, i) => [w, G.grid[i][i5]]);
let impl = null; for (let i = 0; i < col.length - 1; i++) { const [w1, v1] = col[i], [w2, v2] = col[i + 1]; if (v1 >= price && v2 <= price) impl = w1 + (v1 - price) / (v1 - v2) * (w2 - w1); }

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Chemicals +3pp growth and +2.5pp margin a year, Vinyl +2pp, sugar +1pp, Fenesta +4pp/+1pp, Bioseed +2pp; FY28E EPS ₹${n1(SC.bull.eps[1])}; ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `ECU ~₹30,500/t in FY27E; ECH, epoxy and AlCl3 ramp; sugar margin 11.5% easing to 10.5%; Fenesta +20%; FY28E EPS ₹${n1(F.eps[1])}. ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, less ₹${n0(ndSep27)} cr net debt at Sep-27E, plus MAT credit ₹${MAT.pv} cr, less minority ₹${NCI} cr.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Chemicals −4pp growth and −3.5pp margin a year, Vinyl −4pp, sugar −2pp, Fenesta −6pp/−1.5pp, Bioseed −3pp; FY28E EPS ₹${n1(SC.bear.eps[1])}; ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value (5% growth)', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27E (Screener basis, incl. leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate (rf 6.5% + 0.85 × 6%)', '{{dcf.ke|pct}}'],
    ['Memo: not in the DCF', `MAT credit (₹${MAT.pv} cr at PV), Gujarat incentive beyond FY29E, restructuring`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At 11.6% the cash flows are worth ~₹${n0(mv('dcf').value)} a share, ${pc1((mv('dcf').value / price - 1) * 100)} vs the price; ${impl ? `the share price implies a discount rate of about ${n1(impl)}%` : 'the share price sits outside the grid'} with 5% terminal growth. The DCF is held back by what the business earns on capital: we assume margins fade to 12.5% and capex to 4% of sales, which gives returns near the cost of equity. The multiple-based target is higher because the stock has historically traded at ~11-12x forward EBITDA through a cycle that included FY22's peak.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run, low-cost chlor-alkali and agri group at the bottom half of its cycle; the house rule says ${rating} at {{dcf.tp|inr}}, but only just, and the DCF says fair value`,
  blocks: [
    { callout: `**What you are buying:** India's third-largest caustic producer with captive power, four UP sugar mills with distilleries, the Fenesta windows brand, a farm-input franchise, urea and hybrid seeds; EBITDA of ₹${n0(F.ebitda[0])}-${n0(F.ebitda[2])} cr and EPS of ₹${n1(F.eps[0])}-${n1(F.eps[2])} in FY27-29E on our numbers, ${n1(divYield)}% dividend yield. **What you are not buying:** pricing power. The ECU, PVC, sugar, ethanol and urea prices are set by China, import duties or the government; the profit swing from FY22 to FY24 was ₹800 cr of EBITDA.` },
    { callout: `**What you are paying:** ₹${price} is ${n1(evFY26)}x FY26 EBITDA, ${n1(evFY27)}x FY27E and ${n1(evFY28)}x FY28E, and ${n1(peFY27)}x / ${n1(peFY28)}x FY27E / FY28E earnings: below its own forward median (${n1(HB.med)}x), which the chemicals peers' de-rating (${pc1(SET_EV)}) brings down to ${MULT.base}x. That gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating} under our rule (${ruleText}: BUY below ₹${buyBelow}, SELL above ₹${sellAbove}). **How fragile:** leaving out the FY24-forward points (${n1(exFy24.med)}x median) gives ${SENS.exFy24}x and ₹${n0(val(SENS.exFy24))}, a HOLD; the window since the capex wave gives ${SENS.capexWin}x and ₹${n0(val(SENS.capexWin))}; the DCF gives ₹${n0(mv('dcf').value)}. The peer-multiple sum of the parts gives ₹${n0(sotpVal)}, ₹${n0(sotpVal20)} after a 20% conglomerate discount.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['ECU holds above ₹32,000/t as China cuts capacity and India keeps PVC curbs', 'Low-medium', 'Quarterly ECU; PVC duty and MIP after Jan-2027'],
      ['ECH, epoxy, AlCl3 and CaCl2 run near capacity with positive chlorine realisation', 'Medium', 'Chemicals PBDIT margin; chlorine integration on calls'],
      ['A restructuring scheme that lists Fenesta / agri inputs separately on fair terms', 'Medium (application intended in FY27)', 'Board outcome filings; scheme ratios'],
      ['Net debt falls as capex drops to ₹650-700 cr', 'Medium-high', 'Half-year balance sheets'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['ECU back to ₹27,000-28,000 (FY24-type oversupply; new Indian capacity)', 'Medium', '~₹200-250 cr of EBITDA; bear case {{scen.bear.tp|inr}}'],
      ['Power cost: coal and gas prices after the West Asia conflict', 'Medium', '35-40% of chlor-alkali cost'],
      ['UP cane price rise ahead of sugar prices; ethanol prices frozen', 'Medium', 'Sugar margin −2pp ≈ ₹75 cr'],
      ['Weak monsoon or pest year for SFS and Bioseed', 'Medium', 'Bioseed already loss-making in Q1FY27'],
      ['Restructuring terms unfavourable to minorities; family pay keeps rising', 'Low-medium', 'Governance discount persists'],
      ['Tax: the 80-IA order is appealed or reversed', 'Low-medium', '₹474 cr of credits booked in Q1FY27 (₹218 cr in our target as MAT at PV)'],
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ECU', 'Electrochemical unit: one tonne of caustic soda plus the ~0.89 t of chlorine made with it; the realisation is the combined price'],
      ['Chlor-alkali / caustic soda / chlorine', 'Electrolysis of brine gives caustic soda (alkali), chlorine and hydrogen in fixed proportions'],
      ['ECH, AlCl3, H2O2, CaCl2', 'Epichlorohydrin (epoxy raw material), aluminium chloride, hydrogen peroxide, calcium chloride: chlorine and hydrogen outlets'],
      ['PVC / carbide', 'Polyvinyl chloride; at Kota made from calcium carbide (acetylene route)'],
      ['TPD / TCD / KLD', 'Tonnes per day / tonnes of cane crushed per day / kilolitres per day'],
      ['PBDIT / PBIT', 'Segment profit before depreciation, interest and tax (with other income booked in segments) / after depreciation'],
      ['Section 80-IA / 115BAA / MAT', '80-IA: tax deduction on captive power profits; 115BAA: 25.17% regime without exemptions; MAT: minimum alternate tax, creditable against later tax'],
      ['SFS', 'Shriram Farm Solutions: seeds, crop protection and plant nutrition'],
      ['EV / EBITDA', 'Enterprise value (market cap + net debt) ÷ operating profit before depreciation and other income'],
      ['Sector factor', `Median move of the peers' trailing multiple at 30-Sep vs their five-year median (EV/EBITDA ${pc1(SET_EV)}, P/E ${pc1(SET_PE)})`],
      ['Trough year', 'A forward year whose earnings are a loss or under half of the best of the three years before'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the year a buyer in September 2027 looks at'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+16%: caustic prices rose; chemicals PBIT ₹1,267 cr.',
  'ebitda@FY22': '₹1,796 cr, the peak of the caustic up-cycle.',
  'ebitda@FY24': '−38%: caustic prices halved; Chinese PVC; chemicals PBIT ₹78 cr.',
  'pat@FY24': '₹447 cr, −51%; tax rate 36%.',
  'capex@FY23': '₹1,804 cr: Bharuch caustic, power plant, H2O2, sugar, CBG.',
  'pat@FY26': '₹853 cr to owners incl. a ₹239 cr deferred-tax credit (115BAA); ₹637 cr before one-offs.',
  'sales@FY26': '+12%: caustic volume +12%, HSCL from Aug-2025, Fenesta +28%.',
  'otherIncome@FY26': '₹196 cr other income (incl. ₹97 cr Gujarat incentive) less ₹23 cr exceptional labour-code charge.',
  'pat@Q1FY27': '₹693 cr reported incl. ₹474 cr of 80-IA tax credits and a ₹79 cr gain; normal ₹147 cr.',
};

module.exports = { valuationTail, risks, glossary, statementNotes };
