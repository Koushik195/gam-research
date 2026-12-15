// Eris Lifesciences report, part 5b: valuation. P/E primary (two of the three standing notes use it) on Sep-28E EPS to
// shareholders before one-off items; multiple = Eris's own one-year-forward P/E median since Apr-2021 on that basis x the
// pharma factor for names outside the nine-peer set (+8.2%, PLAYBOOK §7c A21); EV/EBITDA (+7.5% analogue) and DCF cross-checks.
const X = require('./ERIS.val');
const { D, F, V, SC, n0, n1, pc, pc1, ASOF_TXT, price, mv, MULT, ENGINE, EPSC, SENS, sensVal, val, ownersSep, epsSep, ownersEps, epsU, preAmSep, HB, HR, HP, HW, post24, FWDFY, sBase, FM, troughBase,
  PEERS, P, MED5, MED5EV, derate, derateEv, PEER_SET, EXCL, CONTEXT, DOM, sectorCalc, sectorEvCalc, sectorDom, SECTOR, SECTOR_EV, k, kev, shortName, HEV, EVM, EVM_PE, ebitdaT27, treasT27, evNowFy28,
  peFy28, peTtm, SHARES, epsCagr, atOurs, jun28, sensRating, ratingFor, minPs } = X;
const r10 = v => n0(Math.round(v / 10) * 10);
const vs = v => pc(v / V.tp * 100 - 100);
const sortDesc = (arr, by) => [...arr].sort((a, c) => by[c] - by[a]);
const evPe = (EVM_PE * ebitdaT27 + treasT27) / SHARES;
const row = (label, m, base, v) => [label, `${m}x`, `₹${n1(base)}`, r10(v), vs(v), ratingFor((v / price - 1) * 100)];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the stock trades at ${n1(peFy28)}x FY28E, well below its own ${n1(HB.med)}x median`,
  blocks: [
    { h: 'How the street values Eris' },
    { p: `Two of the three notes standing on ${ASOF_TXT} value Eris on **P/E** (BOBCAPS 28x Jun-28E EPS; Motilal Oswal 25x 12-month-forward EPS); PL uses 17x FY28E EV/EBITDA. All three use reported EPS or EBITDA, after brand amortisation; none values Eris on EPS before amortisation (cash EPS). We follow the majority: **P/E on Sep-28E EPS (half FY28E, half FY29E) to shareholders**. Two adjustments make the history comparable with the forecast: FY26 EPS excludes the one-off ₹150 cr deferred-tax credit and the ₹13 cr (after tax) labour-code charge (₹${n1(X.byBase[2026])} instead of ₹${n1(X.epsRep[2026])}), and forecast EPS deducts the minorities' share (₹${n1(minPs[1])}-${n1(minPs[2])} a share). EV/EBITDA and a DCF are cross-checks.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `The house rule (PLAYBOOK §4, §7c): Eris's own one-year-forward P/E (price ÷ next full fiscal year's EPS) from Apr-2021 to ${ASOF_TXT}, every fifth weekly close (${HB.n} points), leaving out trough years (${troughBase.length ? troughBase.join(', ') : 'none: EPS never fell below half its prior three-year peak'}); then multiplied by the pharma sector factor for names outside the nine-peer set (the median move of all nine peers' trailing P/E at the ${ASOF_TXT} close against their five-year medians: +${SECTOR}%, §7c A21). Rounded to the nearest half-turn. We set the base peer set (the nine) before computing; the domestic-formulations sub-set is a sensitivity.` },
    { exhibit: { type: 'table', title: 'Deriving the target multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Its own history', `Forward P/E since Apr-2021 on EPS before one-offs: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}. On reported EPS (house forwardMedian): ${n1(FM.median)}x. Every weekly close: ${n1(HW.med)}x. Since Apr-2024 (after the insulin deal): ${n1(post24.med)}x`, `Starting point: ${n1(HB.med)}x`],
      ['2. Sector move', `Nine pharma peers' trailing P/E at the ${ASOF_TXT} close vs each one's five-year median (table below): median **+${SECTOR}%** (our reproduction ${pc1(sectorCalc)})`, `${n1(HB.med)}x × ${k} = ${n1(HB.med * k)}x → **${MULT.base}x**`],
      ['3. Growth', `EPS to shareholders ${Math.round(epsCagr)}% a year FY26-29E (before one-offs), helped by falling interest; revenue ~12%`, 'No premium or discount (the history spans similar debt-funded years)'],
      ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Torrent ${n1(P.TORNTPHARM.pe)}x, Alkem ${n1(P.ALKEM.pe)}x, Mankind ${n1(P.MANKIND.pe)}x, J.B. Chemicals ${n1(P.JBCHEPHARM.pe)}x, Ajanta ${n1(P.AJANTPHARM.pe)}x; Eris ${n1(P.ERIS.pe)}x reported (${pc1(derate.ERIS)} vs its own five-year median)`, `${MULT.base}x Sep-28E ≈ ${n1(MULT.base * ownersSep / ownersEps[0])}x FY27E`],
      ['5. Street basis', 'BOBCAPS 28x Jun-28E, MOSL 25x 12-month forward (both from a ~₹1,425 share price in July)', 'Our multiple is above theirs; see sensitivities'],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; AR FY26 note 35 (one-offs); GAM estimates (FY27-28E EPS in the forward history); peers' Screener files (asof-peers.js)` } },
    { exhibit: { type: 'table', title: `Pharma sector factor: trailing P/E at the ${ASOF_TXT} close vs five-year median (and the EV/EBITDA analogue)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median'], rows: [
      ...sortDesc(PEER_SET, derate).map(s => [shortName(s) + (DOM.includes(s) ? ' (domestic sub-set)' : ''), n1(P[s].pe), n1(MED5[s]), pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), pc1(derateEv[s])]),
      { hl: true, cells: ['**Median of the nine (set: P/E +8.2%, EV/EBITDA +7.5%)**', '', '', `**${pc1(sectorCalc)}**`, '', '', `**${pc1(sectorEvCalc)}**`] },
      ['Domestic-formulations sub-set (sensitivity)', '', '', pc1(sectorDom), '', '', ''],
      ['Eris (outside the set; not in its own factor)', n1(P.ERIS.pe), n1(MED5.ERIS), pc1(derate.ERIS), n1(P.ERIS.evEbitda), n1(MED5EV.ERIS), pc1(derateEv.ERIS)],
      ...EXCL.map(s => [shortName(s), '', '', '', '', '', `Excluded: ${D.peers.excluded[s]}`]),
    ], source: `Screener.in "Price to Earning" and "EV Multiple" series from 30-Sep-2021 to ${ASOF_TXT}, scaled to the NSE close (asof-peers.js); peer set and factors per PLAYBOOK §7c (A21). ${D.peers.note || ''}` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: our ${MULT.base}x vs a ${n1(HB.med)}x median`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: sBase.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBase.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median: ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every 5th); actual EPS to FY26, GAM FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Share price today'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'From multiple to target', head: ['', 'Base', 'Note'], wide: [2], rows: [
      ['Sep-28E EPS to shareholders (₹)', n2v(ownersSep), `Half FY28E (₹${n1(ownersEps[1])}) + half FY29E (₹${n1(ownersEps[2])}); after minorities`],
      ['× target multiple', `${MULT.base}x`, `Own median ${n1(HB.med)}x × ${k}, nearest half-turn`],
      ['= Value per share (₹)', n0(MULT.base * ownersSep), `The model applies the equivalent ${ENGINE.base}x to its EPS before minorities (₹${n1(epsSep)}): same value`],
      { hl: true, cells: ['**12-month target (rounded)**', '**{{dcf.tp|inr}}**', `vs CMP ₹${n0(price)}: {{dcf.upside|chg}}`] },
    ], source: 'GAM Research (checked in ERIS.val.js)' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(ownersSep)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Trailing EBITDA at the target date ₹${n0(ebitdaT27)} cr; net debt Sep-27E ₹${n0(-treasT27)} cr`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF, Ke 11.2%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA: Eris's median trailing EV/EBITDA since Apr-2021 is ${n1(HEV.med)}x (Screener); with the EV analogue of the sector factor (+${SECTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} on trailing EBITDA at the target date, ${pc(mv('ev').vsTarget)} vs the target. Today the stock trades at ${n1(evNowFy28)}x FY28E EBITDA (PL uses 17x). The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'}. All three methods put fair value well above the share price; the question is how far.` },
    { exhibit: { type: 'table', title: 'Sensitivity: other ways to value it (not used in the base)', head: ['Alternative', 'Multiple', 'Applied to', 'Value (₹)', 'vs base', 'Rating'], wide: [0], rows: [
      row('Reported EPS history (house forwardMedian; FY26 incl. the DTL credit)', SENS.reported, ownersSep, val(SENS.reported)),
      ['EPS before brand amortisation, history and forecast (no broker uses it)', `${SENS.preAm}x`, `₹${n1(preAmSep)}`, r10(sensVal.preAm), vs(sensVal.preAm), ratingFor((sensVal.preAm / price - 1) * 100)],
      row(`Domestic-formulations sub-set factor (${DOM.map(shortName).join(', ')}: ${pc1(sectorDom)})`, SENS.dom, ownersSep, val(SENS.dom)),
      row('No sector factor (own median only)', SENS.noFactor, ownersSep, val(SENS.noFactor)),
      row(`Eris's own five-year move instead of the sector's (${pc1(derate.ERIS)})`, SENS.own, ownersSep, val(SENS.own)),
      row('Every weekly close instead of every fifth', SENS.weekly, ownersSep, val(SENS.weekly)),
      row(`Only since Apr-2024 (after the insulin deal; median ${n1(post24.med)}x)`, SENS.post24, ownersSep, val(SENS.post24)),
      ['Street methods on our EPS: MOSL 25x FY28E / PL 17x FY28E EV/EBITDA / BOBCAPS 28x Jun-28E', '25x / 17x / 28x', `₹${n1(ownersEps[1])} / EBITDA / ₹${n1(jun28)}`, `${r10(atOurs.mosl)} / ${r10(atOurs.pl)} / ${r10(atOurs.bob)}`, vs(atOurs.mosl), `${ratingFor((atOurs.mosl / price - 1) * 100)} / ${ratingFor((atOurs.pl / price - 1) * 100)} / ${ratingFor((atOurs.bob / price - 1) * 100)}`],
      ['EV/EBITDA with the P/E factor instead of the EV analogue', `${EVM_PE}x`, `Trailing EBITDA ₹${n0(ebitdaT27)} cr`, r10(evPe), vs(evPe), ratingFor((evPe / price - 1) * 100)],
    ], source: 'GAM Research. Rating = what the value would imply against the 30-Sep price under the house rule' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2pp a year, margin +1pp; ${MULT.bull}x (75th percentile × sector factor) on Sep-28E EPS of ₹${n1(EPSC.bull.own)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(ownersSep)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −2.5pp a year, margin −1.5pp; ${MULT.bear}x (25th percentile × sector factor) on ₹${n1(EPSC.bear.own)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27 (model, incl. leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity 11.2% (rf 6.5%, beta 0.78, ERP 6%); the model does not weight in debt; terminal growth 5.5%; revenue growth fades to 7% and margin to 36% by FY42; capex 4% of sales; minorities (₹6-8 cr a year of profit) not deducted.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Listed pharma peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ERIS' ? '**Eris Lifesciences**' : shortName(p.symbol) + (CONTEXT.includes(p.symbol) ? ' (context; not in the factor set)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[p.symbol] != null ? pc1(derate[p.symbol]) : '–', n1(p.evEbitda), p.roe + '%']), source: `Screener.in, multiples scaled to the ${ASOF_TXT} NSE close (asof-peers.js). ROE is Screener's own figure (its equity base and period); the model's FY26 ROE for Eris is ${n1(X.A.roe[X.b])}%, and both include the FY26 DTL credit` } },
  ],
};
function n2v(v) { return (Math.round(v * 100) / 100).toFixed(2); }

module.exports = { valuation };
