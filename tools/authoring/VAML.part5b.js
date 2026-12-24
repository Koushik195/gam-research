// VAML report, part 5b: cross-checks, sensitivities, scenarios, DCF detail and the peer table (blocks appended to the
// valuation chapter in part 5).
module.exports = (X, ourAt) => {
  const { F, V, n0, n1, n2, pc, pc1, price, shares, bm, MULT, OWN, OWNPE, PEMULT, exJun, k, kPe, sectorMv, peMv, SENS, EVL, EV5, PEL, PE5, PEERS, SET, EXTRA, shortName, tpAt, sep, ASOF_TXT, NAL, ALT, balSep, ownSep, netSep, MI_ADJ, impliedNow, medMult, AS } = X;
  const sh = s => shortName(s) + (EXTRA.includes(s) ? ' (not in set)' : '');
  const icici = Math.round((ownSep * MULT.base - 0.51 * balSep * MULT.base * 0.2 + netSep + MI_ADJ) / shares);
  const cutVal = Math.round(tpAt(MULT.base) + (2870 * 87.5 * 94.5 / 1e4) * 0.84 * MULT.base / shares); // other half of the cut on ~84% owned volume
  return [
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA sum of the parts**', '**Target**', 'Sep-28E EBITDA (BALCO 51%); net debt Sep-27E', `${MULT.base}x`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(bm('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(bm('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** The P/E check (own forward median ${n2(OWNPE.med)}x since listing × the peers' ${pc1(peMv)} P/E move = ${PEMULT.base}x Sep-28E EPS) gives ₹${n0(bm('pe').value)}, below the target because the P/E multiple is applied to EPS after minorities and full interest. The DCF (₹${n0(bm('dcf').value)}) is higher because it assumes the margin only fades to 32% and the business grows 5% a year for ever with capex at 5% of revenue, i.e. no new smelter and no down-cycle like FY23-24. The target sits between them.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Street median multiple', `${medMult}x instead of ${MULT.base}x`, n0(tpAt(medMult))],
      ['No sector move (bull multiple)', `${n2(OWN.med)}x → ${MULT.bull}x`, n0(tpAt(MULT.bull))],
      ['Five-year sector move (as in our Hindalco report)', `${pc1(SENS.five)} instead of ${pc1(sectorMv)}: ${ALT.five}x`, n0(tpAt(ALT.five))],
      ['Own window without June (listing weeks)', `median ${n2(exJun.med)}x × move: ${ALT.exJun}x`, n0(tpAt(ALT.exJun))],
      ['Sector move with Vedanta Ltd', `${pc1(SENS.withVedl)}: ${MULT.base}x after rounding`, n0(tpAt(Math.round(OWN.med * (1 + SENS.withVedl / 100) * 2) / 2))],
      ['Widened metals-and-mining set (steel + NMDC + Coal India)', `${pc1(SENS.wide)} move: ${ALT.wide}x`, n0(tpAt(ALT.wide))],
      ...(NAL ? [['NALCO\'s five-year forward median as the anchor', `NALCO ${n2(NAL.med)}x (Apr-2021 to Mar-2025, from our Hindalco report) × move: ${ALT.nal}x`, n0(tpAt(ALT.nal))]] : []),
      ['BALCO with a 20% holding-company discount (ICICI Direct)', 'BALCO 51% less 20%', n0(icici)],
      ['Full US$175-200/t cost cut in FY28-29 (we bank half)', '+~US$88/t on all metal, owners\' share', n0(cutVal)],
      ['The market\'s own multiple on our Sep-28E numbers', `${n2(impliedNow)}x at ₹${n1(price)}`, n0(price)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets and other windows are shown, not blended into the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `LME US$3,280 / 3,000 / 3,000; ${AS.alBuild.jsgKt.map((j, i) => n0(j + AS.alBuild.balcoKt[i])).join(' / ')} kt; EBITDA US$${X.usdT.map(n0).join(' / ')} per t; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research. Net debt as in each scenario\'s cash flows.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. The engine discounts at one rate; beta 1.0 sets it at our ~12.5% WACC. Cash flows are after minorities (tax line), so the value is the owners\' share.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): WACC down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed non-ferrous peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs median since 15-Jun', 'vs 5-yr median', 'P/E (x)', 'P/E vs median since 15-Jun', 'ROE'], rows: [
      ...PEERS.filter(p => [...SET, ...EXTRA].includes(p.symbol)).map(p => [sh(p.symbol), n0(p.mcapCr), p.ebitdaMargin == null ? '–' : p.ebitdaMargin + '%', n1(p.evEbitda), EVL[p.symbol] == null ? '–' : pc1(EVL[p.symbol]), EV5[p.symbol] == null ? '–' : pc1(EV5[p.symbol]), n1(p.pe), PEL[p.symbol] == null ? '–' : pc1(PEL[p.symbol]), p.roe == null ? '–' : p.roe + '%']),
      { hl: true, cells: ['**Vedanta Aluminium (GAM)**', n0(price * shares), '{{F.ebitdaMargin.0|pct}} FY27E', `${n1((price * shares + X.Q1.netDebt - X.MI * X.Q1.netDebtBalco) / X.ownE[0])} FY27E (owners)`, '–', '–', `${n1(price / F.eps[0])} FY27E`, '–', '{{F.roe.0|pct}} FY27E'] },
    ], source: 'Screener.in via asof-peers (trailing multiples at the 30-Sep-2026 close); GAM estimates for VAML' } },
  ];
};
