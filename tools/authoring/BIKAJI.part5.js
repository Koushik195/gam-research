// Bikaji Foods report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since
// 1-Dec-2022 x the FMCG sector's move over the same window; EV/EBITDA and DCF cross-checks; regime-break check; scenarios; peers).
const X = require('./BIKAJI.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, OWN, OWN12, OWNXP, FM, byFY, sector, k, drL, dr12, subsets, own, P, PEERS, USED, EXCL, PF, medL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, rating, ST, current, medTp, ASOF_TXT, troughYears, sepNow } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpAt(mult))}`];
const drTxt = (s, d = drL) => `${shortName(s)} ${pc1(d[s])}`;
const ebSep = (F.ebitda[1] + F.ebitda[2]) / 2;
const WHY = { NESTLEIND: 'house set: P/E series negative or missing before Apr-2025', JYOTHYLAB: 'house set: TTM EPS stale since Aug-2025', GOPAL: 'listed Mar-2024; FY25 EPS collapse, P/E up to ~164x', PRATAAP: 'no Screener page' };
const lo = Math.min(...current.map(s => s.tp)), hi = Math.max(...current.map(s => s.tp));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four Buys, targets ₹${n0(lo)}-${n0(hi)} (median ₹${n0(medTp)}), all cut after Q1FY27`,
  blocks: [
    { p: rs(`Four broker views stood on ${ASOF_TXT}: three notes published after the Q1FY27 results (5-Aug-2026) and JM Financial's March note, for which we found no later update. All four are Buy, with targets of ₹${n0(lo)}-${n0(hi)} (median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ₹${n0(price)} close). Targets have come down: MOSL from ₹900 (Mar-2026) and ₹840 (May-2026) to ₹770; Emkay from ₹950 (Nov-2025) to ₹800. ${D.street.methodSummary} ${D.consensus.note}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

const sensRows = [
  row('**Last 12 months**', ALT.last12, `Median ${n1(OWN12.med)}x since Oct-2025 × the peers' 12-month move (${pc1(subsets.last12)}: ${USED.map(s => drTxt(s, dr12)).join(', ')})`),
  row('Peers\' five-year medians instead of the same window', ALT.five, `Own ${n1(OWN.med)}x × peers' move vs their medians since Oct-2021 (${pc1(subsets.five)})`),
  row('House forward-median function (every 5th week)', ALT.house, `${n1(FM.median)}x × ${k.toFixed(3)}`),
  row('Packaged-food sub-set (Britannia, Tata Consumer)', ALT.food, `Move ${pc1(subsets.food)}: ${PF.map(s => drTxt(s)).join(', ')}. Two usable names only, so not a base (§7c).`),
  row('FMCG set without P&G Hygiene (the −60% outlier)', ALT.exPghh, `Move ${pc1(subsets.exPghh)}`),
  row('History on EPS excluding PLI', ALT.exPli, `Own median ${n1(OWNXP.med)}x on PLI-free EPS × ${k.toFixed(3)}. Sep-28E EPS has no PLI, so this is like-for-like; we keep reported EPS in the base because PLI was part of earnings in every year of the window (§7c, A18)`),
  row('Bikaji\'s own de-rating instead of the sector\'s', ALT.ownMove, `Bikaji's trailing P/E is ${pc1(own)} vs its own median since Dec-2022`),
  row('No sector move (bull multiple)', MULT.bull, `${n1(OWN.med)}x on base EPS`),
  ['Street multiples applied to our Sep-28E EPS', 'HSIE 50x / Emkay 52x / MOSL 55x (implied)', `₹${n0(tpAt(50))} / ₹${n0(tpAt(52))} / ₹${n0(tpAt(55))}`],
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x after a 46% fall`,
  blocks: [
    { h: 'How the street values Bikaji' },
    { p: 'Brokers value Bikaji on one-year-forward P/E (MOSL uses a DCF and quotes the P/E it implies), so P/E on Sep-28E EPS (half FY28E, half FY29E: what the market will look at in September 2027) is our primary method. "At our numbers" applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.stale ? ' – superseded' : s.pre ? ' – before Q1FY27' : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', /^\d/.test(s.multiple || '') ? n0(tpAt(parseFloat(s.multiple))) : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Volume-led growth and mix gains; FY28 absorbs the end of PLI; the multiple follows the FMCG de-rating'] },
    ], source: `MOSL (6-Aug-2026, 22-May-2026); Emkay (7-Aug-2026, Nov-2025); HSIE (7-Aug-2026); JM Financial (28-Mar-2026). Street median = the four standing targets (₹${n0(medTp)}).` } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `Listed 16-Nov-2022; we skip the IPO weeks and start on 1-Dec-2022. One-year-forward P/E on every weekly close plus the ${ASOF_TXT} close (reported EPS FY24-26, ours for FY27-28E): median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; ${OWN.n} weeks). By forward year: ${[2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}. Trough years: ${troughYears.length ? troughYears.join(', ') : 'none'} (FY25 EPS ₹8.0 is 75% of FY24's ₹10.6); not a turnaround`, `**Starting point: ${n1(OWN.med)}x**`],
      ['2. Sector move (same window)', `FMCG peers' trailing P/E on ${ASOF_TXT} vs their own medians since 1-Dec-2022: ${USED.map(s => drTxt(s)).join(', ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${WHY[s]})`).join('; ')}. Bikaji is not in the house set, so all 11 are used`, `× ${k.toFixed(3)}`],
      ['3. Regime break (1-Dec decision)', `Bikaji's trailing P/E is ${pc1(own)} vs its own median since Dec-2022, against ${pc1(sector)} for the FMCG set: close to the sector, so no stock-specific break. The FY27-to-date forward P/E (${n1(byFY(2027).med)}x) is below the FY24-26 range (${n1(byFY(2024).med)}-${n1(byFY(2025).med)}x); the last 12 months give ${ALT.last12}x (₹${n0(tpAt(ALT.last12))})`, 'Published on the rule; last 12 months as a sensitivity row'],
      ['4. Growth vs the street', `Our Sep-28E EPS ₹${n1(epsSep.base)} is below Emkay's and HSIE's (their FY28E ₹14.1, FY29E ₹17.3-17.6)`, 'No adjustment (§7c)'],
      ['5. Peers', `FMCG median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Bikaji ${n1(P.BIKAJI.pe)}x on Screener\'s trailing EPS (${n1(price / X.A.eps[X.b])}x on FY26 EPS) at the 30-Sep close, with faster growth and a lower margin`, 'A premium to the set, as since listing'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'Above the cost of capital'],
      ['7. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices, EPS and P/E series to ${ASOF_TXT}; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Dec-2022: median ${n1(OWN.med)}x; last 12 months ${n1(OWN12.med)}x; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: OWN.med, text: `Median: ${n1(OWN.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; reported EPS FY24-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Last 12 months', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.last12), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, cost of capital {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: Bikaji's one-year-forward EV/EBITDA since Dec-2022 has a median of ${n1(EVS.med)}x (leases counted as debt), moved by the same ${pc1(sector)} to ${evMULT.base}x; it agrees with P/E because it is the same history. The DCF gives ₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs our target and below the share price: 13-14% growth to FY29E fading to 9% over 15 years, with margins reaching 14.5%, is not worth ${n1(sepNow)}x at an {{dcf.ke|n1}}% cost of capital. The P/E rule, like every broker, assumes the market keeps paying a premium for a long runway of double-digit growth. That is the main risk to the target, and why our bear case sits close to the DCF.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, peer sub-sets, other windows, the ex-PLI history, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Beta 0.85, risk-free 6.5%, equity risk premium 6%; net cash, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed FMCG and snack peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Dec-2022', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'BIKAJI' ? '**Bikaji Foods**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', medL[p.symbol] != null ? n1(medL[p.symbol]) : '–', drL[p.symbol] != null ? pc(drL[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; median trailing P/E from 1-Dec-2022 (Gopal Snacks from its Mar-2024 listing).` } },
  ],
};

module.exports = { street, valuation };
