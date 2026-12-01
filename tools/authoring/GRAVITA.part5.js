// Gravita India report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the stock's own
// forward P/E history since Apr-2021 and the widened metals-and-battery sector move; EV/EBITDA and DCF cross-checks).
const X = require('./GRAVITA.ctx');
const { forwardMedian } = require('./valuation-blend');
const { D, F, V, M, AS, n0, n1, pc, price, shares, mv, FM, FMapr22, fmP25, fmP75, weeklyMed, buckets, sectorDr, drNonfer, drBatt, drPocl, k, derate, P, PEERS, PEER_SYMS, NONFER, BATT, MED5, shortName,
  MULT, SENS, epsSep, evMed, evP25, evNow, evMULT, evConv, ttmEbitda, ebitdaSep28, rating, ST, postQ1, medTp, shortDate, ASOF_TXT, medOf, sepNow, peg, epsCagrFwd, trailPe } = X;
const r10 = v => Math.round(v / 10) * 10, E = epsSep.base;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const drTxt = s => `${shortName(s)} ${pc(derate[s])}`;
const peerPe = medOf(PEER_SYMS.map(s => P[s].pe));
const wcDebt = AS.operatingDebt.base, wcPs = wcDebt / shares; // Mar-26 working-capital debt the engine treats as operating
const evNet = mv('ev').value * shares - evMULT.base * ebitdaSep28;
const evAt = m => r10((m * ebitdaSep28 + evNet) / shares);
const FM23 = forwardMedian('GRAVITA', M, { from: '2023-04-01' });
const MV22 = -9.15, MV23 = -17.95; // peers' P/E move vs their own medians over the same windows (sector-factor.js --from 2022-04-01 / 2023-04-01, same six names)

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street after Q1: four Buys at ₹2,020-2,400, all on ~27x FY28E EPS',
  blocks: [
    { p: `Four notes followed the Q1FY27 results (28-29 Jul-2026), all Buy. **Emkay** (₹2,400) cut FY27E EBITDA 6% for the lead volume shortfall but kept FY28-29E, calling the disruption temporary. **Motilal Oswal** (₹2,100, from ₹2,200) values Gravita at 27x FY28E EPS, "a 10% premium to its five-year average P/E", with copper as the next growth pillar. **Axis** kept ₹2,200 (27x FY28E in its May note). **ICICI Securities** (₹2,020) noted EBITDA below its estimate but kept its long-term view. Median target ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. The stock fell ~8% on results day and drifted from ~₹1,640 to ₹${n0(price)} by 30-Sep.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques.map(c => [rup(c), 'GAM Research from company disclosures']), source: 'Annual reports, presentations, calls, exchange filings; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); if (!m || s.method !== 'P/E') return '–'; return n0(r10(+m[1] * F.eps[1])); };
const sens = [
  [`Window from Apr-2022 (after the first re-rating year), peers' move over the same window (${pc(MV22)})`, `${n1(FMapr22.median)}x × ${(1 + MV22 / 100).toFixed(3)} = ${X.half(FMapr22.median * (1 + MV22 / 100))}x`, n0(r10(X.half(FMapr22.median * (1 + MV22 / 100)) * E))],
  [`Window from Apr-2023 (post re-rating regime), peers' move over the same window (${pc(MV23)})`, `${n1(FM23.median)}x × ${(1 + MV23 / 100).toFixed(3)} = ${X.half(FM23.median * (1 + MV23 / 100))}x`, n0(r10(X.half(FM23.median * (1 + MV23 / 100)) * E))],
  ['Every weekly close (not every fifth) since Apr-2021', `${n1(weeklyMed)}x × ${k.toFixed(3)} = ${SENS.weekly}x`, n0(r10(SENS.weekly * E))],
  ['Non-ferrous metals only (four names)', `move ${pc(drNonfer)} → ${SENS.nonfer}x`, n0(r10(SENS.nonfer * E))],
  ['Battery makers only (Exide, Amara Raja)', `move ${pc(drBatt)} → ${SENS.batt}x`, n0(r10(SENS.batt * E))],
  ['Pondy Oxides added to the set', `move ${pc(drPocl)} → ${SENS.pocl}x`, n0(r10(SENS.pocl * E))],
  ['No sector move (bull multiple)', `${MULT.bull}x`, n0(r10(MULT.bull * E))],
  ['The street\'s 27x on our FY28E EPS', `27x × ₹${n1(F.eps[1])}`, n0(r10(27 * F.eps[1]))],
  ['Growth premium', `EPS +${Math.round(epsCagrFwd)}% a year FY26-29E; PEG at our multiple ${peg.toFixed(1)}x. The window already covers years of 30-40% profit growth, so none is added (§7c)`, 'not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    { h: 'How the street values Gravita' },
    { p: 'Every broker that discloses its method values Gravita on P/E on FY28E EPS (27-28x). We use the same method on Sep-28E EPS (half FY28E, half FY29E: what the market will look at in Sep-2027) and test it against EV/EBITDA and a DCF. "At our EPS" applies a broker\'s multiple to our FY28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp ? n0(s.tp) : 'n.d.', s.method, s.multiple || 'n.d.', s.on || 'n.d.', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Good franchise; our EPS is ~20% below the street and the house multiple sits below the 27x the street uses'] },
    ], source: 'Emkay and Motilal Oswal result notes (28-Jul-2026); Trendlyne report list (ICICI Securities, Axis, 29-Jul-2026); Tradebrains (Axis method, 13-May-2026); Sharekhan (26-Feb-2026). Notes after 30-Sep-2026 not used.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (house function)', `Price ÷ next full year's EPS (reported, then ours) from Apr-2021: median ${n1(FM.median)}x (25th-75th percentile ${n1(fmP25)}-${n1(fmP75)}x); no trough years. By forward year: ${buckets.map(x => `${x.fy} ${n1(x.med)}x`).join(', ')}. The first two years (2021-23) are a small cap being re-rated (7-10x); under GAM Research's house rule regime breaks keep the window as written, with later windows as sensitivity rows`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Sector move (thin peer set, widened)', `Listed lead recyclers: only Pondy Oxides, so we widen to non-ferrous metals (how Screener and Emkay classify Gravita) and battery makers (its customers). Trailing P/E on ${ASOF_TXT} vs five-year medians: ${PEER_SYMS.map(drTxt).join(', ')}; median ${pc(sectorDr)}. Excluded: Gravita itself (${pc(derate.GRAVITA)}); Vedanta/VAML (no five-year P/E history on Screener)`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `Street FY28E EPS ₹79-85 at 27x; ours ₹${n1(F.eps[1])}. EPS +${Math.round(epsCagrFwd)}% a year FY26-29E on our numbers`, 'No adjustment (§7c); see sensitivity'],
      ['4. Peers', `Peer median trailing P/E ${n1(peerPe)}x; Gravita ${n1(P.GRAVITA.pe)}x on reported TTM EPS`, `A ${pc((P.GRAVITA.pe / peerPe - 1) * 100)} premium, earned by faster growth`],
      ['5. Returns', `ROE ~16% in FY26, ~{{F.roe.2|pct}} by FY29E in our model vs a ${n1(V.ke)}% cost of equity`, 'Above the cost of equity: supports a premium to commodity metals, already in the own median'],
      ['6. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(E)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(FM.median)}x). Bear: 25th-percentile forward P/E with the move (${n1(fmP25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates for FY27-28E EPS in the forward series; tools/authoring/sector-factor.js` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x; now ${n1(sepNow)}x on Sep-28E`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: X.fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median since Apr-21: ${n1(FM.median)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS, GAM estimates for FY27-28E. 2021-23: re-rating from a ₹700 cr small cap.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(E)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr (Screener basis) less net debt ex working-capital lines`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g 5.5%, less net debt ex working-capital lines', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA) gives ₹${n0(mv('ev').value)}: ${evMULT.base}x is Gravita's ${n1(evMed)}x median trailing EV/EBITDA since Apr-2021 (Screener), moved by the same ${pc(sectorDr)}, restated from trailing (₹${n0(ttmEbitda)} cr to Jun-26) to Sep-28E EBITDA (× ${evConv.toFixed(3)}); the stock trades at ${n1(evNow)}x trailing. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity: a business that ties up ~84 days of revenue in working capital while growing 15-20% a year turns little of its profit into free cash. Both cross-checks treat the ₹${n0(wcDebt)} cr of Mar-26 working-capital lines as part of working capital (as management does); counting them as debt would lower each by ~₹${n0(wcPs)} a share. All three methods point below the share price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house regime-break rule, window choices, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EPS {{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, which reflects the 2021-23 small-cap years, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27, excluding working-capital lines (shown negative)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Free cash flow to the firm; working capital ~23% of revenue (net of the working-capital lines); the engine discounts at the cost of equity. Memo: Mar-26 working-capital lines ₹${n0(wcDebt)} cr (₹${n0(wcPs)} a share).` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers used for the sector move', head: ['Company', 'Group', 'Market value (₹ cr)', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'GRAVITA' ? '**Gravita**' : shortName(p.symbol) + (['VAML', 'POCL'].includes(p.symbol) ? (p.symbol === 'VAML' ? ' (excluded)' : ' (sensitivity)') : ''), NONFER.includes(p.symbol) ? 'Non-ferrous' : BATT.includes(p.symbol) ? 'Battery maker' : p.symbol === 'POCL' ? 'Lead recycler' : p.symbol === 'VAML' ? 'Non-ferrous' : 'Recycler', n0(p.mcapCr), n1(p.pe), MED5[p.symbol] ? n1(MED5[p.symbol]) : '–', derate[p.symbol] != null ? pc(derate[p.symbol]) : '–', p.evEbitda != null && Math.abs(p.evEbitda) < 500 ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021 (positive points).` } },
  ],
};

module.exports = { street, valuation };
