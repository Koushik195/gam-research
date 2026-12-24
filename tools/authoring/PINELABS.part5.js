// Pine Labs report, part 5: the street and the valuation (EV/EBITDA on Sep-28E reported EBITDA; multiple = own forward EV/EBITDA median on
// daily closes from 14-May-2026 (recently-listed rule; 19 weekly points too few) x the platform and capital-market peers' move; P/E and DCF cross-checks).
const X = require('./PINELABS.ctx');
const { D, F, V, AJ, n0, n1, pc, pc1, price, shares, mvM, EVW, EVWk, EVL, EVIPO, PEW, secEv, kEv, secPe, kPe, SUB, P, PEERS, USED, EXCL, SENS, evMv, evMed, evMax, peMax,
  shortName, evMULT, peMULT, tpEv, ALT, ebitdaSep, adjSep, epsSep, pickTreas, adjMultAt, streetAtOurs, rating, ST, latest, medTp, ASOF_TXT, evSepNow, adjEvSepNow, peSepNow } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc1(evMv[s])}`;
const WHY = D.peers.excluded;
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpEv(mult))}`];
const earlier = ST.filter(s => !s.latest);

// Sensitivity: working capital at 15% of incremental revenue (company guide) instead of the engine's ~61% (FY26 balance sheet). Engine gap:
// owcPctOfSales moves the model but not the Excel workbook, so the base keeps the default and this row shows the difference.
const OWC_ALT = 15, EXTRA = (F.owcPct - OWC_ALT) / 100;
const sales = [X.A.sales[X.b], ...F.sales], drain = []; let cum = 0;
F.sales.forEach((s, i) => { cum += EXTRA * (s - sales[i]); drain.push(cum); });
const tpOwc = Math.round((evMULT.base * ebitdaSep + pickTreas + (drain[1] + drain[2]) / 2) / shares / 5) * 5;
const last = V.rows.at(-1), g = V.terminalGrowth, w = V.wacc;
const dcfDrain = V.rows.reduce((s, r, k) => s + EXTRA * r.sales * (r.growth / (100 + r.growth)) * r.disc, 0) + EXTRA * last.sales * (last.growth / (100 + last.growth)) * (1 + g / 100) / ((w - g) / 100) * last.disc;
const dcfOwc = mvM('dcf').value + (dcfDrain + drain[0]) / shares * (mvM('dcf').value / V.perShare);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${latest.length} brokers, targets ₹${Math.min(...latest.map(s => s.tp))}-${Math.max(...latest.map(s => s.tp))}, median ₹${n0(medTp)}; every one above our {{dcf.tp|inr}}`,
  blocks: [
    { p: rs(`${D.street.methodSummary} ${D.street.consensus} The median of the latest views is ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}. JPMorgan's ₹190 (18-Sep) comes from one aggregator page only; if it is rejected, JPMorgan's latest is ₹145 (30-Jul) and the median is still ₹${n0(medTp)}.`) },
    { h: 'Latest view per broker' },
    { bullets: latest.map(s => rs(`**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${n0(s.tp)}${s.prev && s.prev !== s.tp ? `, from ₹${n0(s.prev)}` : ''}):** ${s.thesis}`)) },
    { h: 'Earlier notes (superseded)' },
    { bullets: earlier.map(s => rs(`**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${n0(s.tp)}):** ${s.thesis}`)) },
  ],
};

const sensRows = [
  row('**Weekly closes only** (19 Fridays)', ALT.weekly, `Median ${n1(EVWk.med)}x × the same move. Fewer than the brief's minimum, which is why we use daily closes`),
  row('**Since listing** (IPO months included)', ALT.listed, `Median ${n1(EVL.med)}x since 14-Nov-2025 (${EVL.n} closes) × peers' move since then (${pc1(SUB.listed)}). The first six months ran at a median ${n1(EVIPO.med)}x next-year EBITDA`),
  row('Platforms only (Info Edge, IndiaMART)', ALT.plat, `Move ${pc1(SUB.plat)}: ${X.PS.platforms.map(mvTxt).join(', ')}`),
  row('Capital-market platforms only (CDSL, CAMS, KFin)', ALT.capm, `Move ${pc1(SUB.capm)}: ${X.PS.capmkt.map(mvTxt).join(', ')}`),
  row('Set plus Paytm (the closest business)', ALT.withPaytm, `Move ${pc1(SUB.withPaytm)}; Paytm ${pc1(evMv.PAYTM)} (EV/EBITDA ${n1(P.PAYTM.evEbitda)}x, P/E up to ${n1(peMax.PAYTM)}x in the window)`),
  row('Platforms plus Paytm', ALT.platPay, `Move ${pc1(SUB.platPay)}`),
  row('Set plus BSE and MCX (exchanges)', ALT.withExch, `Move ${pc1(SUB.withExch)}: BSE ${pc1(evMv.BSE)}, MCX ${pc1(evMv.MCX)}`),
  row('Pine Labs\' own move instead of the sector\'s', ALT.own, `No sector move applied to its own median: ${n1(EVW.med)}x`),
  row('The multiple the market pays today', ALT.now, `₹${n1(price)} → ${n1(evSepNow)}x Sep-28E reported EBITDA (${n1(adjEvSepNow)}x adjusted)`),
  ['**Working capital at 15% of incremental revenue** (company guide: NWC below ~15% of revenue) instead of ~61%', `FY26 cash from operations (₹395 cr) exceeded EBITDA (₹358 cr), which the ~61% ratio cannot reproduce. Treasury higher by ₹${n0((drain[1] + drain[2]) / 2)} cr at Sep-28E`, `${evMULT.base}x → ₹${n0(tpOwc)}; DCF ~₹${n0(dcfOwc)}`],
  ['The street\'s 25x on our adjusted EBITDA', `MOSL-type multiple on our Sep-28E adjusted EBITDA of ₹${n0(adjSep)} cr`, `25x → ₹${n0(streetAtOurs(25))}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; P/E and DCF cross-checks sit at ₹${n0(mvM('pe').value)}-${n0(mvM('dcf').value)}`,
  blocks: [
    { h: 'How the street values Pine Labs' },
    { p: `Of the brokers who disclose a method, three use a forward enterprise multiple (MOSL 25x FY28E EV/EBITDA, Morgan Stanley 28x FY28E EV/EBITDA, Jefferies 24x Sep-28E EV/EBIT) and two a DCF (Emkay, ICICI Securities). Counted by dated note the DCF leads, but four of those notes are Emkay repeating itself. A DCF cannot be derived from the house rule, so, as for Delhivery and PB Fintech, EV/EBITDA on Sep-28E (half FY28E, half FY29E) is primary and the DCF is a prominent cross-check. We apply the multiple to reported EBITDA (after the ESOP charge), the series our history uses; the brokers apply theirs to adjusted EBITDA.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest view per broker)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On'], rows: [
      ...latest.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–']),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA (reported)**', `**${evMULT.base}x**`, '**Sep-28E**'] },
    ], source: 'Broker notes as reported by the press and aggregators (see Street view); n.d. = method not disclosed in what we found' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently-listed and turnaround rules)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', `Listed 14-Nov-2025, so the window starts six months later, on 14-May-2026. That leaves ${EVWk.n} weekly closes, too few, so we use every daily close (${EVW.n}), as for Lenskart and LG Electronics India. The turnaround rule points to the same start: FY26 is the first profit year, so the window would open on 1-Apr-2026, before the six-month mark`, '**14-May to 30-Sep-2026, daily**'],
      ['2. Own forward EV/EBITDA', `EV (price × ${n1(shares)} cr shares less own net treasury of ₹${n0(X.treas0)} cr) ÷ next full-year reported EBITDA: median ${n1(EVW.med)}x (25th-75th percentile ${n1(EVW.p25)}-${n1(EVW.p75)}x; range ${n1(EVW.min)}-${n1(EVW.max)}x). Weekly: ${n1(EVWk.med)}x. No loss year and no P/E above 100x on the forward basis in the window`, `**Starting point: ${n1(EVW.med)}x**`],
      ['3. Sector move (same window)', `Peers' EV/EBITDA on ${ASOF_TXT} vs their own medians since 14-May-2026: ${USED.map(mvTxt).join(', ')}; median ${pc1(secEv)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${WHY[s]})`).join('; ')}`, `× ${kEv.toFixed(3)}`],
      ['4. Result (nearest half-turn)', `${n1(EVW.med)}x × ${kEv.toFixed(3)} = ${n1(EVW.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr**`],
      ['5. Bull / bear', `Bull: no sector move (${n1(EVW.med)}x). Bear: 25th percentile, moved (${n1(EVW.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
      ['6. On the street\'s basis', `Our target equals ${n1(adjMultAt(V.tp))}x Sep-28E adjusted EBITDA (₹${n0(adjSep)} cr); the price is ${n1(adjEvSepNow)}x`, 'The brokers use 24-28x'],
    ], source: `Screener.in daily closes and peers' EV/EBITDA series to ${ASOF_TXT}; GAM estimates for FY27-29E EBITDA` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(EVIPO.med)}x in the IPO months, ${n1(EVW.med)}x since 14-May-2026`, unit: 'EV ÷ next full-year reported EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in daily closes; GAM EBITDA FY27E-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Since listing', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mvM('ev').value), Math.round(mvM('pe').value), Math.round(mvM('dcf').value), tpEv(ALT.listed), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr + net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep)}; own median ${n1(PEW.med)}x × peers' P/E move ${pc1(secPe)}`, `${peMULT.base}x`, '{{dcf.blend.methods.1.value|num}}', pc(mvM('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, cost of equity {{dcf.ke|n1}}%, g 6%, plus own net cash', '–', '{{dcf.blend.methods.2.value|num}}', pc(mvM('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** The P/E check (₹${n0(mvM('pe').value)}) is ${pc(mvM('pe').vsTarget)} vs the target. The DCF (₹${n0(mvM('dcf').value)}, ${pc(mvM('dcf').vsTarget)}) lets the margin rise to 30% by FY42E but holds operating working capital at ~${Math.round(F.owcPct)}% of revenue, the ratio on the Mar-26 balance sheet, so every extra rupee of revenue absorbs ~60 paise of cash. At the company's own working-capital guide (15%) the DCF would be ~₹${n0(dcfOwc)} and the target ₹${n0(tpOwc)} (see the sensitivity table); this is the largest modelling judgement in the report. The street's ₹${n0(medTp)} needs the street's margins (25-30% adjusted by FY28E) and its multiples (24-28x); on our adjusted EBITDA, MOSL's 25x would give ₹${n0(streetAtOurs(25))}. The rule-based ${evMULT.base}x reflects what the market has actually paid since the lock-in ended, a period of heavy block selling, which is why we show the since-listing view (₹${n0(tpEv(ALT.listed))}) prominently.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets, own moves and today\'s multiple are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${evMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; adjusted EBITDA margin rising ~3 points a year; ${evMULT.base}x Sep-28E EBITDA.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${evMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: own net cash after leases at Mar-27E (earmarked balances excluded)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Beta ${AJ.dcf.beta}; growth fades to ${AJ.dcf.fadeGrowthTo}% and the EBITDA margin rises to ${AJ.dcf.fadeMarginTo}% by FY42E; capex ${AJ.dcf.fadeCapexPctTo}% of revenue; operating working capital held at ~${Math.round(F.owcPct)}% of revenue (Mar-26 balance sheet); tax 25.5%. ₹${n0(mvM('dcf').value)} before rounding elsewhere.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'Median since 14-May-26', 'vs median', 'Max P/E in window'], rows: PEERS.map(p => [p.symbol === 'PINELABS' ? '**Pine Labs**' : shortName(p.symbol) + (SENS.includes(p.symbol) ? ' (excluded; sensitivity)' : EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.evEbitda > 0 ? n1(p.evEbitda) : '–', evMed[p.symbol] != null ? n1(evMed[p.symbol]) : '–', evMv[p.symbol] != null ? pc(evMv[p.symbol]) : '–', peMax[p.symbol] > 0 ? n1(peMax[p.symbol]) : 'loss']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians and maxima of Screener's series from 14-May-2026. Pine Labs' trailing figures are Screener's; our own series above is forward.` } },
  ],
};

module.exports = { street, valuation, tpOwc, dcfOwc };
