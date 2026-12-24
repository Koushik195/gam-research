// Brookfield India REIT report, part B-5: our forecasts against the street; street view and critiques.
const X = require('./BIRET.ctx');
const { C, D, AS, SG, DPU, n0, n1, n2, price, stMed, sep28, mult } = X;
const ST = D.street, CD = ST.consensusDpu, BOB = { dpu: [23.17, 25.07, 27.17], rev: [4382.7, 5055.0], ebitda: [3258.2, 3529.7] };
const g = (a, b) => `${(a / b * 100 - 100).toFixed(1)}%`;
const cagr = Math.pow(DPU[2] / 21.4, 1 / 3) * 100 - 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], dd = d => `${+d.slice(8, 10)}-${MON[+d.slice(5, 7) - 1]}-${d.slice(0, 4)}`;

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Our forecasts', title: `Our DPU: ₹${n2(DPU[0])} in FY27E, ₹${n2(DPU[1])} in FY28E, ₹${n2(DPU[2])} in FY29E: ${n1(cagr)}% a year, a little below the street`,
  blocks: [
    { p: `We forecast DPU directly, because it is what the REIT pays and what the market prices. The path starts from the Q1FY27 run-rate (₹${n2(C.q1fy27.dpu)} a quarter, ₹${n1(C.q1fy27.dpu * 4)} a year) and adds: lease-up from 93% to about 95-96% occupancy over FY27-28 (management expects about 96% by Mar-27; we allow slippage at G1, G2 and Campus 3), contracted escalations (5% a year or 15% every three years on most leases), renewals at the 9-18% mark-to-market headroom, and the rent-free periods on 0.6-0.7 mn sq ft ending. Against that, a higher share of the payout must come as dividends once SPV loans are repaid, and interest income on the QIP cash falls as it is spent. Management's own "embedded" DPU of ₹${n1(C.q1fy27.proformaNdcfPerUnit)} a unit at 97.5% occupancy, without date, is above our FY28E; we reach it only in FY29E.` },
    { exhibit: { type: 'table', title: 'GAM forecasts against the street', head: ['', 'FY26 (actual)', 'FY27E', 'FY28E', 'FY29E', 'Comment'], wide: [5], rows: [
      { hl: true, cells: ['**DPU, GAM (₹)**', '21.40', `**${n2(DPU[0])}**`, `**${n2(DPU[1])}**`, `**${n2(DPU[2])}**`, `Growth ${g(DPU[0], 21.4)}, ${g(DPU[1], DPU[0])}, ${g(DPU[2], DPU[1])}`] },
      ['DPU, BOBCAPS (₹, 12-Aug-2026)', '21.40', n2(BOB.dpu[0]), n2(BOB.dpu[1]), n2(BOB.dpu[2]), `We are ${g(DPU[1], BOB.dpu[1])} in FY28E; BOBCAPS assumes more area from acquisitions`],
      ['DPU, Bloomberg consensus (₹, via BOBCAPS)', '–', n2(CD['FY27E']), n2(CD['FY28E']), '–', `We are ${g(DPU[1], CD['FY28E'])} in FY28E`],
      ['Revenue, GAM (₹ cr)', n0(C.fy26.revenue), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', 'Consolidated; Ecoworld for a full year'],
      ['Revenue incl. other income, BOBCAPS (₹ cr)', n0(3068.8), n0(BOB.rev[0]), n0(BOB.rev[1]), '–', 'Includes other income and acquisitions; not like-for-like'],
      ['Operating profit (EBITDA), GAM (₹ cr)', n0(X.A.ebitda[X.A.ebitda.length - 1]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', 'Margin {{F.ebitdaMargin.0|pct}} in FY27E'],
      ['Profit attributable, GAM (₹ cr)', n0(C.fy26.patAttrib), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}', 'After partners\' share; deferred tax at our 22% rate'],
    ], source: 'GAM estimates; BOBCAPS Q1FY27 note (12-Aug-2026, Fig 9 and key financials); Bloomberg consensus quoted by BOBCAPS' } },
    { exhibit: { type: 'table', title: 'Key assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ['Revenue growth', ...AS.revenueGrowth.map(v => `${v}%`), 'FY27E: Ecoworld for 12 months (3 in FY26) plus lease-up; then occupancy, escalations and renewals'],
      ['EBITDA margin', ...AS.ebitdaMargin.map(v => `${v}%`), 'Q1FY27 consolidated 72%; operating leverage as occupancy rises'],
      ['Finance cost (₹ cr)', ...AS.interest.map(n0), 'Q1FY27 ₹338 cr a quarter; debt roughly flat; 86% floating at about 7.3%'],
      ['DPU (₹)', ...DPU.map(n2), 'Run-rate plus lease-up and escalations (above); payout of NDCF 100%'],
    ], source: 'GAM Research (data/raw/BIRET/research/assumptions.json)' } },
    { callout: `**So what:** we are a little below the street on DPU (${g(DPU[1], CD['FY28E'])} on consensus FY28E) because we leave out the BKC purchase and the tax change, and allow for slower lease-up at G1, G2 and Campus 3. If both arrive, the street's numbers are the better guide; the bull case uses them.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'What the street thinks', title: `The two brokers we could verify are positive: median target ₹${n0(stMed)} (₹${n0(ST.low)}-${n0(ST.high)}), both above our ₹{{dcf.tp|num}}`,
  blocks: [
    { p: `${ST.coverage} BOBCAPS values BIRET as we do, on a multiple of forward DPU, but at ${ST.rows[0][4]} against our ${n1(mult.base)}x, from its link between DPU growth and the multiple; on our Sep-28E DPU of ₹${n2(sep28)}, 15.4x would give ₹${n0(Math.round(15.4 * sep28 / 5) * 5)}.` },
    { exhibit: { type: 'table', title: 'Broker calls standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.rows.map(r => [r[0], dd(r[7]), r[1], n0(r[2]), r[3] || 'Not seen', r[4] || '–', r[5] || '–', r[6]]),
      { hl: true, cells: ['**GAM Research**', '30-Sep-2026', `**${X.rating}**`, '**{{dcf.tp|num}}**', '**Price/DPU**', `**${n1(mult.base)}x**`, '**Sep-28E DPU**', 'Own forward P/DPU median × REIT-set move'] },
    ], source: 'BOBCAPS Q1FY27 note (12-Aug-2026, read in full); StockAnalysis analyst-actions list (Jefferies, 13-Aug-2026; note not read). Older calls (Geojit ₹337, Aug-2025; ICICI Securities ₹279, May-2023) not counted' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Critique', 'Our answer'], wide: [1], rows: [
      ['"DPU has still not regained its FY22 level" (a unitholder on the Q1FY27 call)', 'True: ₹21.40 in FY26 against ₹22.10 in FY22, because units were issued for acquisitions and the QIP. FY22 included a few weeks from listing, so the like-for-like gap is smaller, but DPU has hardly grown in five years. We forecast FY27E passes it (₹23.00).'],
      ['Dividends are only 17% of DPU; the rest is interest and loan repayment', 'Correct and disclosed. Repayment is a return of capital; as loans are repaid, more must come from SPV profit after tax. The tax change would help.'],
      ['Sponsor-sourced acquisitions dilute unitholders', 'The QIP alone added 10.7% more units in April 2026. We judge each deal on yield against cost of capital; none of the pipeline is in our numbers.'],
      ['SEZ and NCR assets deserve a discount', 'Agreed, and the market already applies one: BIRET has the highest trailing yield of the office REITs.'],
      ['NAV is a better anchor than yield', 'NAV depends on the valuer\'s cap rates and BIRET has traded below NAV most of the time; we use it as a cross-check only.'],
    ], source: 'Call of 11-Aug-2026; BOBCAPS; GAM Research' } },
  ],
};

module.exports = { forecasts, street };
