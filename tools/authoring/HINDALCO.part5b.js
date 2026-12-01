// HINDALCO report, part 5b: cross-checks, sensitivities, scenarios, DCF detail and the peer table (blocks appended to
// the valuation chapter in part 5).
module.exports = (X, ourAt) => {
  const { F, V, n0, n1, n2, pc, pc1, price, mv, MULT, NAL, NOV, CONS, CONSX, NOVX, k, sectorMv, SENS, evMove, peMove, EVMED5, PEERS, USED, EXCL, EXTRA, shortName, sotpAt, sep, ASOF_TXT, mcap, A26, ST } = X;
  const mos = ST.find(s => /Motilal/.test(s.broker));
  const sh = s => shortName(s) + (EXCL.includes(s) ? ' (excluded)' : EXTRA.includes(s) ? ' (not in set)' : s === 'HINDALCO' ? ' (self)' : '');
  const inSet = ['HINDALCO', 'HINDZINC', 'NATIONALUM', 'HINDCOPPER', 'VAML', 'VEDL'];
  return [
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts**', '**Target**', 'Sep-28E segment EBITDA; net debt Sep-27E', `Novelis ${MULT.nov.base}x, India ${MULT.ind.base}x`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA (consolidated)', 'Cross-check', `Sep-28E EBITDA ₹${n0(sep(F.ebitda))} cr (Screener basis) less net debt`, `${MULT.ev.base}x (bull ${MULT.ev.bull}x, bear ${MULT.ev.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** Hindalco's own consolidated forward EV/EBITDA since 2021 has a median of ${n2(CONS.med)}x (${n2(X.now.cons)}x on ${ASOF_TXT}); de-rated and rounded, ${MULT.ev.base}x on Sep-28E EBITDA gives ₹${n0(mv('ev').value)}, close to the SOTP: the split between Novelis and India does not drive the answer, the level of the multiples does. The DCF (₹${n0(mv('dcf').value)}) is far higher because it assumes a 12.5% EBITDA margin and 5% growth for ever on today's high metal prices, with ${Math.round(V.tvShare)}% of the value in the terminal year; for a commodity producer at a cyclical high we trust it least. All three are cross-checks, not weights.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Street multiples (Motilal Oswal)', 'Novelis 7.5x, India 7.0x, stakes less 10%', n0(ourAt(mos))],
      ['Street median multiples', 'Novelis 6.5x, India 7.0x', n0(sotpAt(6.5, 7))],
      ['No sector move', `Novelis ${n2(NOV.med)}x, India ${n2(NAL.med)}x`, n0(sotpAt(NOV.med, NAL.med))],
      ['Excluding the war-windfall forward year (FY27)', `Novelis implied median ${n2(NOVX.med)}x; India unchanged; × move`, n0(sotpAt(NOVX.med * k, NAL.med * k))],
      ['Market\'s current implied Novelis multiple', `Novelis ${n2(X.now.nov)}x, India ${MULT.ind.base}x`, n0(sotpAt(X.now.nov, MULT.ind.base))],
      ['Sector move with Vedanta', `${pc1(SENS.withVedl)} instead of ${pc1(sectorMv)}`, n0(sotpAt(NOV.med * (1 + SENS.withVedl / 100), NAL.med * (1 + SENS.withVedl / 100)))],
      ['Widened metals-and-mining set (steel + NMDC + Coal India)', `${pc1(SENS.wide)} move`, n0(sotpAt(NOV.med * (1 + SENS.wide / 100), NAL.med * (1 + SENS.wide / 100)))],
      ['P/E-based sector move', `${pc1(SENS.pe)} move`, n0(sotpAt(NOV.med * (1 + SENS.pe / 100), NAL.med * (1 + SENS.pe / 100)))],
      ['Copper at JM\'s discount to aluminium', 'Copper 5.5/7.5 of the India multiple', n0(sotpAt(MULT.nov.base, MULT.ind.base, 20, MULT.ind.base * 5.5 / 7.5))],
      ['Stakes at market (no 20% discount)', 'Listed group shares at the 30-Sep close', n0(sotpAt(MULT.nov.base, MULT.ind.base, 0))],
      ['Each ₹10K cr more net debt (management\'s peak guidance)', 'Net debt at Sep-27E +₹10,000 cr', `−${n0(1e4 / X.shares)}`],
    ], source: 'GAM Research. Per PLAYBOOK §7c, growth and returns views and sub-sets are shown, not added to the base multiples.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiples: Novelis ${MULT.nov.bull}x, India ${MULT.ind.bull}x; stakes at market.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Upstream US$2,050 / 1,800 / 1,800 per t (LME ~US$3,280 / 3,000 / 3,000); Novelis US$540 / 560 / 590 per t on 3.78 / 4.00 / 4.25 Mt; Novelis ${MULT.nov.base}x, India ${MULT.ind.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiples: Novelis ${MULT.nov.bear}x, India ${MULT.ind.bear}x; stakes less 30%.`],
    ], source: 'GAM Research. Net debt as in the base.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (Screener basis; negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. The engine discounts at one rate; beta 0.75 sets it at our 11% WACC.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): WACC down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed metals peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs 5-yr median EV/EBITDA', 'P/E (x)', 'vs 5-yr median P/E', 'ROE'], rows: PEERS.filter(p => inSet.includes(p.symbol) && p.symbol !== 'VAML').map(p => [sh(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin == null ? '–' : p.ebitdaMargin + '%', n1(p.evEbitda), evMove[p.symbol] == null ? '–' : pc1(evMove[p.symbol]), n1(p.pe), peMove[p.symbol] == null ? '–' : pc1(peMove[p.symbol]), p.roe + '%']).concat([['Vedanta Aluminium (excluded)', n0(PEERS.find(p => p.symbol === 'VAML').mcapCr), '–', '–', 'n.m.', '–', '–', '–', '–']]), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (EV on Screener's definition). Vedanta Aluminium listed in Jun-2026 (no full-year accounts on Screener); Vedanta's history is the pre-demerger company. Hindustan Zinc's EV/EBITDA series has 16 non-positive points (left out of its median).` } },
  ];
};
