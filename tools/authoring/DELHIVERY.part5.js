// Delhivery report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA, leases in net debt; multiple = own forward
// EV/EBITDA median since 1-Apr-2025 (turnaround rule) x the logistics peers' move over the same window; DCF cross-check; peers).
const X = require('./DELHIVERY.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, EVS, EV24, EV12, PES, byFY, fwdEv, fwdEvAll, secEv, secPe, kEv, evW, ev24, ev12, ev5, subsets, ownEvW, P, PEERS, USED, EXCL,
  medEvW, shortName, evMULT, ALT, ebSep, ndSep, tpEv, rating, ST, medTp, medPost, mo, em, pl, jm, ic, ASOF_TXT, ebTrough, evSepNow, evNow, evFy27Now, dcfTaxed, ebBy, epsBy } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = (s, d = evW) => `${shortName(s)} ${pc1(d[s])}`;
const rowEv = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpEv(mult))}`];
const atOurs = s => (/35x/.test(s.multiple) ? '–' : /30x/.test(s.multiple) ? `${n0(tpEv(30))} (30x our EBITDA)` : '–');
const WHY = D.peers.excluded;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: five Buys and a Hold, ₹503-605; median ₹${n0(medTp)} (₹${n0(medPost)} for the four post-Q1 views)`,
  blocks: [
    { p: rs(`${D.street.methodSummary} The median of the six standing targets is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}; the four published after the Q1 results (MOSL ₹${mo.tp}, Emkay ₹${em.tp}, PL ₹${pl.tp}, Kotak ₹${X.ko.tp}) have a median of ₹${n0(medPost)}. Every target sits above the price, which fell ~13% between the Q1 results and the end of September.`) },
    { bullets: ST.map(s => rs(`**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${s.tp}):** ${s.thesis}`)) },
    { p: `**What separates them is the margin.** JM (June) has FY28E EBITDA of ₹${n0(jm.ebitda.FY28E)} cr and ICICI Securities (May) ₹${n0(ic.ebitda.FY28E)} cr; after Q1, Emkay has ₹${n0(em.ebitda.FY28E)} cr and PL ₹${n0(pl.ebitda.FY28E)} cr, close to our {{F.ebitda.1|num}} cr. The DCF brokers reach ₹525-600 because their long-run margins are well above the 13.5% we use.` },
  ],
};

const sensRows = [
  rowEv('**Since 1-Apr-2024** (first positive-EBITDA year done)', ALT.ev24, `Median ${n1(EV24.med)}x × peers' move against their medians since Apr-2024 (${pc1(subsets.ev24)}: ${USED.map(s => mvTxt(s, ev24)).join(', ')}). Mar-24 associate value assumed (gap)`),
  rowEv('**Last 12 months**', ALT.ev12, `Median ${n1(EV12.med)}x since Oct-2025 × peers' 12-month move (${pc1(subsets.ev12)})`),
  rowEv('Peers\' five-year move instead of the same-window move', ALT.ev5, `${n1(EVS.med)}x × (1 ${pc1(subsets.ev5)}): the settled BLUEDART/CONCOR horizon, mismatched with a 1.5-year own window`),
  rowEv('Set without Blue Dart', ALT.exBd, `Move ${pc1(subsets.exBd)}`),
  rowEv('Set without CONCOR (rail containers)', ALT.exConcor, `Move ${pc1(subsets.exConcor)}`),
  rowEv('TCI Express added', ALT.withTciex, `Move ${pc1(subsets.withTciex)} (${mvTxt('TCIEXP')})`),
  rowEv('Delhivery\'s own move instead of the sector\'s', ALT.evOwn, `Delhivery's trailing EV/EBITDA is ${pc1(ownEvW)} vs its own median since Apr-2025`),
  rowEv('No sector move (bull multiple)', evMULT.bull, `${n1(EVS.med)}x on base EBITDA`),
  rowEv('JM\'s 30x applied to our Sep-28E EBITDA', 30, 'JM uses adjusted (post-rent) EBITDA, so 30x on our pre-rent basis is generous'),
  ['DCF with tax at 25.17% after the loss pool', 'The engine carries FY29E\'s 0% tax into the terminal value', `₹${n0(dcfTaxed)}`],
  ['P/E (not used)', `Own forward P/E median since Apr-2025 ${n1(PES.med)}x (range ${n1(PES.min)}-${n1(PES.max)}x) on EPS of ₹${n1(epsBy[2027])}-${n1(epsBy[2028])} with no tax; peers' P/E move ${pc1(secPe)}`, 'Not meaningful'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EV/EBITDA gives {{dcf.tp|inr}}; the market pays ${n1(evSepNow)}x, and our DCF says less than the price`,
  blocks: [
    { h: 'How the street values Delhivery' },
    { p: 'Half the brokers value Delhivery on a DCF (MOSL, Emkay, ICICI Securities) and the rest on EV/EBITDA for FY28E (PL 35x, JM 30x); the DCF brokers also quote the EV/EBITDA their targets imply. The house rule needs a multiple it can derive from the stock\'s own history and the sector\'s move, and the published logistics reports (Blue Dart, CONCOR) use EV/EBITDA on the same peer set, so EV/EBITDA on Sep-28E EBITDA (half FY28E, half FY29E) is our primary method and the DCF, the majority method, is the cross-check. Lease liabilities count as debt: EV = market value + leases − company cash (incl. deposits) − the associate at book, and EBITDA is after Ind AS 116 and the ESOP charge.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.preQ1 ? ' – pre-Q1' : ''}`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', atOurs(s), rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${evMULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Volume and Ecom consolidation are real; margins recover more slowly than the DCF brokers assume'] },
    ], source: 'MOSL 9-Aug-2026 (DSIJ summary); Emkay 9-Aug-2026; PL 10-Aug-2026; Kotak PCG 26-Aug-2026; JM 19-Jun-2026; ICICI Securities 18-May-2026. Street median = the six standing targets.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; turnaround rule of 24-Nov)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window (turnaround rule)', `EPS FY22-26: −15.7, −13.8, −3.4, +2.2, +2.0; EBITDA −₹475, −₹452, +₹127, +₹376, +₹640 cr. FY25 is the first full year of profit, so the own window starts on 1-Apr-2025 (1 April after the first full recovery year). Before that forward EBITDA was negative or near zero (FY24 1.6% margin) and the multiple meaningless`, '**Own window: 1-Apr-2025 to 30-Sep-2026**'],
      ['2. Own forward EV/EBITDA', `EV (leases in, company cash out) ÷ next full-year EBITDA on every weekly close: median ${n1(EVS.med)}x (25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; ${EVS.n} weeks). By forward year: FY27 ${n1(byFY(fwdEv, 2027).med)}x, FY28 ${n1(byFY(fwdEv, 2028).med)}x. Trough years: ${ebTrough.length ? ebTrough.join(', ') : 'none'}`, `**Starting point: ${n1(EVS.med)}x**`],
      ['3. Sector move (same window)', `Logistics peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 1-Apr-2025: ${USED.map(s => mvTxt(s)).join(', ')}; median ${pc1(secEv)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${WHY[s].split(';')[0].split(' (')[0]})`).join('; ')}`, `× ${kEv.toFixed(3)}`],
      ['4. Growth vs the street', `Our Sep-28E EBITDA ₹${n0(ebSep.base)} cr vs Emkay ~₹${n0((em.ebitda.FY28E + em.ebitda.FY29E) / 2)} cr`, 'No adjustment (§7c)'],
      ['5. Peers today', `Peer median trailing EV/EBITDA ${n1(X.medOf(USED.map(s => P[s].evEbitda)))}x; Delhivery ${P.DELHIVERY.evEbitda != null ? n1(P.DELHIVERY.evEbitda) + 'x' : 'n.m.'} on trailing EBITDA (Screener)`, 'Delhivery is priced for growth, not on today\'s EBITDA'],
      ['6. Result (nearest half-turn)', `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(EVS.med)}x). Bear: 25th percentile, moved (${n1(EVS.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
    ], source: `Screener.in weekly prices, EBITDA and EV/EBITDA series to ${ASOF_TXT}; company cash (Q4FY26 presentation); GAM estimates for FY27-28E EBITDA` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2024: median ${n1(EVS.med)}x since Apr-2025; ${n1(evNow)}x FY28E today`, unit: 'EV ÷ next full-year EBITDA (x), leases in net debt', x: fwdEvAll.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEvAll.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EBITDA FY26, GAM estimates FY27-28E; net cash at the prior year-end' },
      { type: 'hbar', title: 'Target, cross-check and the street vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'DCF', 'Since Apr-2024 window', 'Last 12 months', 'PL', 'Emkay', 'MOSL', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('dcf').value), tpEv(ALT.ev24), tpEv(ALT.ev12), pl.tp, em.tp, mo.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-check', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr; net cash ₹${n0(-ndSep)} cr at Sep-28E after leases`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E after capex and new leases, {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.1.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-check tells us.** Our DCF gives only ₹${n0(mv('dcf').value)} (₹${n0(dcfTaxed)} if tax is charged after the loss pool), ${pc(mv('dcf').vsTarget)} vs the target and below the share price. Once new leases count as capex, free cash flow is negative in FY27-28E and the margin path we use (13.5% long-run, before rent) does not support ${evMULT.base}x. The brokers' DCFs (₹525-600) need long-run margins well above ours. The rule-based target says the market's own multiple over the last 18 months, de-rated with the sector, still leaves upside; the DCF says that upside depends on margins we have not yet seen. We publish on the rule and flag the gap.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 24-Nov / 1-Dec decisions, other windows, peer sub-sets and own moves are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${evMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMULT.base}x Sep-28E EBITDA.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${evMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash after lease liabilities at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. FCFF after cash capex and new right-of-use assets; leases treated as debt; beta 1.1; no tax (FY29E rate carried forward: engine limit). Rounded to ₹10 here; the same value is ₹${n0(mv('dcf').value)} before rounding in the target table and the text.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed logistics peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'Median EV/EBITDA since Apr-2025', 'vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'DELHIVERY' ? '**Delhivery**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', medEvW[p.symbol] != null ? n1(medEvW[p.symbol]) : '–', evW[p.symbol] != null ? pc(evW[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians of Screener's EV/EBITDA series from 1-Apr-2025. VRL Logistics standalone; the rest consolidated.` } },
  ],
};

module.exports = { street, valuation };
