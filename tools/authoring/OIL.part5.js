// Oil India report, part B-5: our forecasts vs the street, and the street's view and critiques.
const X = require('./OIL.ctx');
const { C, D, AS, A, SA, n0, n1, sh, STR, current, medTp, build, CP, coreSepEps, coreNorm, nrl } = X;
const b = A.labels.length - 1, B = AS.build, FY26 = SA[SA.length - 1];
const rup = s => String(s).replace(/Rs ?(?=[0-9])/g, '₹');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dt = d => `${+d.slice(8)}-${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: standalone EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} (FY27-29E)',
  blocks: [
    { p: `We build revenue from volumes, the crude realisation, the rupee and the gas price, and costs from royalty, cess, GST on royalty, operating costs and exploration write-offs (assumptions in the Excel model). FY27E carries one quarter at US$98.73 already booked and the EIA path for the rest (realisation US$${B.realUsd[0]} for the year); FY28E assumes US$${B.realUsd[1]} (Brent US$${B.brent[1]}), below the street's US$75-80.` },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Crude revenue', n0(B.base.crudeRev), ...build.map(r => n0(r.crude))],
      ['Gas revenue', n0(B.base.gasRev), ...build.map(r => n0(r.gas))],
      ['Pipelines, LPG, renewables', n0(FY26.otherRev), ...build.map(r => n0(r.oth))],
      ['Less: GST on royalty (netted by Screener)', n0(-FY26.gstRoyalty), ...build.map(r => n0(-r.gst))],
      { hl: true, cells: ['**Revenue**', `**${n0(A.sales[b])}**`, ...build.map(r => `**${n0(r.rev)}**`)] },
      ['Royalty + cess + other levies', n0(FY26.royalty + FY26.cess + 17), ...build.map(r => n0(r.levies))],
      ['Operating costs', '5,657', ...build.map(r => n0(r.opex))],
      ['Exploration write-offs', n0(FY26.explWo), ...build.map(r => n0(r.expl))],
      ['Exchange loss and provisions', '1,066', ...build.map(r => n0(r.other))],
      { hl: true, cells: ['**EBITDA**', `**${n0(A.ebitda[b])}**`, ...build.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'Oil India AR FY26; Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'Standalone forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitda[b] / A.sales[b] * 100)}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation and depletion', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Other income (incl. dividends)', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Profit before tax', n0(A.pbt[b]), '{{F.pbt.0|num}}', '{{F.pbt.1|num}}', '{{F.pbt.2|num}}'],
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[b])}**`, '**{{F.pat.0|num}}**', '**{{F.pat.1|num}}**', '**{{F.pat.2|num}}**'] },
      ['EPS (₹)', n1(A.eps[b]), '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'],
      ['DPS (₹)', '11.50', '{{F.dps.0|n1}}', '{{F.dps.1|n1}}', '{{F.dps.2|n1}}'],
      ['Memo: core profit (ex dividends, normalised tax)', n0(coreNorm.FY26), ...CP.base.map(r => n0(r.core))],
      ['Memo: NRL PAT (100%, not in standalone)', n0(C.stakes.nrl.fy26.patCr), ...nrl.map(r => n0(r.pat))],
    ], source: 'Screener.in (FY26); GAM estimates' } },
    { p: `**Against the street.** Comparable standalone EPS: PL ₹56.8 / ₹53.4 (FY27-28E, Brent US$85.5 / 75), MOSL ₹51.0 / ₹45.1, against our ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}}; HSIE's Sep-27E core EPS (after dividends) is ₹54.5 vs our ₹${n1(CP.base[0].core / sh * 0.5 + CP.base[1].core / sh * 0.5)}. BOB and Emkay publish consolidated EPS (₹58.7-62.1 for FY27E, ₹64.7-66.9 for FY28E), which include NRL's peak margins. **Our FY27E is in line; our FY28E is ~10-25% below the street, almost entirely because we use ~US$70 Brent rather than US$75-80.** Every US$5/bbl is ~₹${n1(build[1].crude * (1 - B.cessPct[1] / 100 - B.royaltyPct[1] / 100 * 1.18) / B.realUsd[1] * 5 * (1 - 0.2517) / sh)} of FY28E EPS.` },
  ],
};

const streetRows = STR.map(s => [s.broker, s.rating, s.tp ? n0(s.tp) : 'n.d.', rup(s.method), s.earningsYear, dt(s.date), s.standing]);
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: mostly Buy, median target ₹${n0(medTp)} on 30-Sep-2026`,
  blocks: [
    { p: rup(`${D.street.coverage} ${D.street.method}`) },
    { exhibit: { type: 'table', title: 'Broker notes we found (dated on or before 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Year', 'Date', 'Standing on 30-Sep-2026'], wide: [3], rows: streetRows, source: 'Broker PDFs: Emkay, HDFC Securities, BOB Caps, PL Capital, Motilal Oswal (DSIJ summaries checked against the PDFs)' } },
    { p: `The ${current.length} current targets range from ₹${n0(Math.min(...current.map(s => s.tp)))} (MOSL, Neutral) to ₹${n0(Math.max(...current.map(s => s.tp)))} (Emkay, Buy); median ₹${n0(medTp)}. The brokers agree on the structure (standalone earnings at 6.5-10x plus NRL, Indian Oil and Mozambique) and differ on two things: the oil price (all use US$75-85 for FY28E) and NRL (₹61 to ₹169 a share). Targets rose after Q1 (PL ₹455 → ₹511, BOB ₹560 → ₹586, Emkay ₹575 → ₹625), but HSIE cut from ₹602 to ₹568 in September on execution risk.` },
    { h: 'What the bears and bulls argue' },
    { bullets: [
      ...D.critiques.map(c => `**Bear:** ${c}`),
      '**Bull:** oil volumes are finally growing (Q1FY27 +11%, ~4 MMT run-rate), unusual among Indian producers (Emkay).',
      '**Bull:** gas can jump >50% to 5 BCM by FY29 once the pipelines are built, all at new-well prices (Emkay, management).',
      '**Bull:** NRL triples capacity into a strong refining cycle, and Mozambique LNG starts in 2028-29: two step-ups the standalone P/E does not capture (BOB, HSIE).',
    ] },
  ],
};

module.exports = { forecasts, street };
