// Sansera Engineering report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the stock's
// own forward P/E history since listing and the auto-component de-rating; EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./SANSERA.ctx');
const { D, F, V, n0, n1, pc, price, shares, mv, FM, FMapr22, FMpost, fmP25, fmP75, weeklyMed, buckets, sectorDr, sectorDrAll, postDr, forgDr, k, derate, MED5, P, PEERS, USED, EXCL, FPE, shortName,
  MULT, SENS, epsSep, evMed, evNow, evMULT, evConv, ttmEbitda, ebitdaSep28, rating, ST, postQ1, medTp, lowTp, hiTp, shortDate, ASOF_TXT, medOf, sepNow, fwdNow, peg, epsCagrFwd, trailPe, streetEps } = X;
const r10 = v => Math.round(v / 10) * 10, E = epsSep.base;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const drTxt = s => `${shortName(s)} ${pc(derate[s])}`;
const peerPe = medOf(USED.map(s => P[s].pe));
const evNet = mv('ev').value * shares - evMULT.base * ebitdaSep28; // net cash (negative = net debt) used by the EV method
const evAt = m => r10((m * ebitdaSep28 + evNet) / shares);
const epsFor = on => on === 'FY28E' ? F.eps[1] : on === 'FY29E' ? F.eps[2] : null;
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/), e = epsFor(s.on); return m && e && s.method === 'P/E' ? n0(r10(+m[1] * e)) : '–'; };
const stMed = on => medOf(streetEps[on]);
const multOf = s => +String(s.multiple).replace('x', '');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: targets of ₹${n0(lowTp)}-${n0(hiTp)} on 37-42x P/E, and the stock already above most of them`,
  blocks: [
    { p: `Four notes with a target came after the Q1FY27 results (12-Aug-2026). **ICICI Securities** upgraded to Buy (₹4,500, 40x FY29E) on the ADS backlog; **Choice** raised its multiple from 35x to 42x FY28E (Add, ₹3,880); **Arihant** cut to Hold (₹4,201, 37x FY29E) on valuation after the run-up; a **foreign brokerage** not named in our source initiated at Outperform (₹4,954, 8-Sep-2026). Every broker that gives a method uses P/E. Median of the four targets: ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. Goldman Sachs initiated at Buy (₹4,130) on 20-Jul-2026, before the results. Brokers forecast FY28E EPS of ₹${n1(Math.min(...streetEps.FY28E))}-${n1(Math.max(...streetEps.FY28E))} (median ₹${n1(stMed('FY28E'))}) against our ₹${n1(F.eps[1])}: our FY28E revenue is ~3-4% lower, and we charge depreciation at 7.2% of a gross block that ₹1,640 cr of FY27-29E capex adds to, while other income falls as the QIP cash is spent.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques.map(c => [rup(c), 'GAM Research from company disclosures and Screener.in']), source: 'Annual report FY26, Q1FY27 presentation and transcript, Screener.in; GAM Research' } },
  ],
};

const sens = [
  ['From Apr-2022 (first months after listing left out)', `${n1(FMapr22.median)}x × ${k.toFixed(3)} = ${SENS.apr22}x`, n0(r10(SENS.apr22 * E))],
  ['Every weekly close (not every fifth) since listing', `${n1(weeklyMed)}x × ${k.toFixed(3)} = ${SENS.weekly}x`, n0(r10(SENS.weekly * E))],
  ['**Regime-break window (flagged):** Apr-2025 to Sep-2026 only, the period since the ADS orders started to re-rate the stock, with the peers\' P/E move over the same window', `${n1(FMpost.median)}x × ${(1 + postDr / 100).toFixed(3)} = ${SENS.post}x (no factor ${SENS.postNoF}x)`, `${n0(r10(SENS.post * E))} (${n0(r10(SENS.postNoF * E))})`],
  ['No sector de-rating', `${SENS.noFactor}x`, n0(r10(SENS.noFactor * E))],
  ['All eleven peers (Bharat Forge and Gabriel kept in)', `de-rating ${pc(sectorDrAll)} → ${SENS.all11}x`, n0(r10(SENS.all11 * E))],
  ['Forging peers instead (Bharat Forge, Ramkrishna, Happy Forgings, Craftsman, CIE)', `their median move ${pc(forgDr)}: ${FPE.map(r => `${shortName(r.s)} ${pc(r.move)}`).join(', ')} → ${SENS.forg}x. Not used: these stocks re-rated together with Sansera, so the move measures the same enthusiasm we are testing`, n0(r10(SENS.forg * E))],
  ...ST.filter(s => s.method === 'P/E').map(s => [`${s.broker}'s ${s.multiple} ${s.on} on our ${s.on} EPS`, `${s.multiple} × ₹${n1(epsFor(s.on))}`, ourAt(s)]),
  ['Growth premium', `EPS +${Math.round(epsCagrFwd)}% a year FY26-29E on our numbers; PEG at our multiple ${peg.toFixed(1)}x. The listing-to-date median already covers FY22-26 revenue growth of ~19% a year, so no premium is added (§7c)`, 'not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${Math.round(sepNow)}x`,
  blocks: [
    { h: 'How the street values Sansera' },
    { p: 'We use P/E on one-year-forward EPS, the method of every broker that discloses one (37x-42x FY28E or FY29E) and the house method for auto components, and test it against EV/EBITDA and a DCF. Our earnings year is Sep-28E (half FY28E, half FY29E): what the market will look at in September 2027. "At our numbers" applies a broker\'s multiple to our EPS for its year.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.preQ1 ? ', before Q1' : ''}`, s.rating, s.tp ? n0(s.tp) : 'n.d.', s.method, s.multiple || 'n.d.', s.on || 'n.d.', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A good precision-parts maker with a real ADS opportunity, but returns are ordinary and the price is more than twice the stock\'s own forward-P/E history while the sector trades below its own'] },
    ], source: 'ICICI Securities via DSIJ (13-Aug-2026); Choice (13-Aug-2026) and Arihant (14-Aug-2026) notes; JM Financial news report (8-Sep-2026); NiftyTrader (20-Jul-2026). Earlier: Axis Direct Hold ₹2,765 and ICICI Direct Hold ₹2,950 (22-May-2026).' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (house function)', `One-year-forward P/E (price ÷ next full year's EPS; reported EPS, then ours) from listing on 24-Sep-2021 (IPO months skipped): median ${n1(FM.median)}x (25th-75th percentile ${n1(fmP25)}-${n1(fmP75)}x, ${FM.series.length} points); no trough years. By forward year: ${buckets.map(x => `${x.fy} ${n1(x.med)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Sector de-rating', `Auto-component peers' trailing P/E on ${ASOF_TXT} vs their medians since Sep-2021: ${USED.map(drTxt).join(', ')}; median ${pc(sectorDr)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${pc(derate[s])}; ${D.peers.excluded[s].split(':')[0].toLowerCase()})`).join('; ')}; all eleven ${pc(sectorDrAll)}. Sansera itself (${pc(derate.SANSERA)} vs its own median) is not used`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `Brokers forecast FY28E EPS of ~₹${n0(Math.min(...streetEps.FY28E))}-${n0(Math.max(...streetEps.FY28E))} and pay 37-42x; we forecast ₹${n1(F.eps[1])}. EPS +${Math.round(epsCagrFwd)}% a year FY26-29E on our numbers`, 'No adjustment (§7c); see sensitivity'],
      ['4. Peers', `Peer median trailing P/E ${n1(peerPe)}x; Sansera ${n1(P.SANSERA.pe)}x on Screener (${n1(trailPe)}x on the four quarters to Jun-2026) with an 18% EBITDA margin and 11% ROE`, `Sansera trades at a ${pc((P.SANSERA.pe / peerPe - 1) * 100)} premium to peers`],
      ['5. Returns', `ROE 11.2% in FY26 (Screener), ~{{F.roe.2|pct}} by FY29E in our model vs a ${n1(V.ke)}% cost of equity`, 'Below the cost of equity: no case for a premium'],
      ['6. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(E)}**`],
      ['7. Bull / bear', `Bull: 75th-percentile forward P/E, de-rated (${n1(fmP75)}x × ${k.toFixed(3)}). Bear: 25th percentile, de-rated (${n1(fmP25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates for FY27-29E EPS in the forward series` } },
    { callout: `**A regime break, shown but not used.** The stock has re-rated since early 2025 as ADS orders arrived: forward P/E since Apr-2025 has a median of ${n1(FMpost.median)}x and the last six months ${n1(buckets.at(-1).med)}x, against ${n1(FM.median)}x since listing. Under the house rule (1-Dec) we publish on the full window and show the post-break window as a sensitivity: ${n1(FMpost.median)}x × ${(1 + postDr / 100).toFixed(3)} = ${SENS.post}x, or ~₹${n0(r10(SENS.post * E))}. Even that is less than half the share price. The gap to the street is not the rule alone: the brokers' own 37-42x multiples on our EPS give ₹${(()=>{const v=ST.filter(s => s.method === 'P/E').map(s => r10(multOf(s) * epsFor(s.on)));return n0(Math.min(...v))+'-'+n0(Math.max(...v));})()}, still below ₹${n0(price)}.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(FM.median)}x; now ${n1(sepNow)}x on Sep-28E`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: X.fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median since listing: ${n1(FM.median)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS, GAM estimates for FY27-29E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), Math.round(medTp), price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(E)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr less net debt`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%, less net debt', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: ${evMULT.base}x is Sansera's ${n1(evMed)}x median trailing EV/EBITDA since listing (Screener), cut by the peers' ${Math.abs(X.evDr).toFixed(1)}% EV/EBITDA de-rating and restated from trailing (₹${n0(ttmEbitda)} cr to Jun-26) to Sep-28E EBITDA (× ${evConv.toFixed(3)}). The stock trades at ${n1(evNow)}x trailing EBITDA. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity (₹${n0(V.sens.grid[0][4])} at ${n1(V.sens.waccs[0])}% and ${n1(V.sens.gs[4])}% growth): a business that spends 10-13% of revenue on capex for ~20% EBITDA margins does not produce the free cash to support ₹${n0(price)}. All three methods sit far below the share price; the P/E target is the highest of them.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, window choices, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile, de-rated).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, de-rated).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27 (shown negative)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Free cash flow to the firm; the engine discounts at the cost of equity (net debt is small after the Oct-2024 QIP, so a WACC would be only slightly lower: see the grid).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed auto-component peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Sep-21 (x)', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SANSERA' ? '**Sansera**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), p.revenue ? n0(p.revenue) : 'Dec year', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), MED5[p.symbol] != null ? n1(MED5[p.symbol]) : '–', derate[p.symbol] != null ? pc(derate[p.symbol]) : '–', n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Schaeffler reports on December years. Same peer set as the Bosch, Motherson, Uno Minda, Sona, Craftsman and CIE initiations.` } },
  ],
};

module.exports = { street, valuation };
