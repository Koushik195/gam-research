// Cello World report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since 1-Dec-2023
// x the housewares / writing / furniture peers' move over the same window; EV/EBITDA and DCF cross-checks; regime-break flag;
// scenarios; peers).
const X = require('./CELLO.ctx');
const { D, F, V, n0, n1, pc, pc1, rs, price, mv, MULT, EVM, epsSep, tpAt, rating, ST, withTp, medTp, ASOF_TXT, sepNow, fwdNow, shortDate, shortName, moveTxt, P, PEERS, atOurs, mosl, pl } = X;
const XM = X.X, HB = XM.HB, FA = XM.FACTOR, S = XM.SENS, kf = 1 + FA.pe / 100;
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpAt(mult))}`];
const ebSep = (F.ebitda[1] + F.ebitda[2]) / 2;
const lo = Math.min(...withTp.map(s => s.tp)), hi = Math.max(...withTp.map(s => s.tp));
const why = s => XM.WHY[s].replace(/^Excluded[,:]?\s*/, '');
const usedTxt = XM.USED.map(moveTxt).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three Buys and an Accumulate, targets ₹${n0(lo)}-${n0(hi)} (median ₹${n0(medTp)}), all cut through 2026`,
  blocks: [
    { p: rs(`Four broker views stood on ${ASOF_TXT}, all published after the Q1FY27 results (10-11 Aug 2026): Motilal Oswal Buy ₹480 (23x FY28E EPS, "average of past four years"), PL Capital Accumulate ₹410 (downgraded from Buy; SOTP implying 22x FY28E), ICICI Securities Buy ₹400 (from ₹425 in May) and Kotak Buy ₹550; the median is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ₹${n0(price)} close). ${D.street.history}. Anand Rathi's Buy (₹460) is dated after our as-of date and is excluded.`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

const sensRows = [
  row('**Last 12 months (flagged: post-de-rating window)**', S.last12m, `Own median ${n1(XM.H12.med)}x since 1-Oct-2025 × the peers' 12-month move (${pc1(FA.l12)})`),
  row('**Window from 1-Apr-2025 (after growth stalled)**', S.postBreak, `Own median ${n1(XM.HBRK.med)}x × the peers' move over the same window (${pc1(FA.brk)})`),
  row('Window from 1-Apr-2024 (first full listed year; DOMS practice)', S.fromApr24, `Own median ${n1(XM.HA4.med)}x × ${pc1(FA.a4)}`),
  row('Housewares sub-set only (Hawkins, Borosil, La Opala)', S.house, `Move ${pc1(FA.house)}`),
  row('Writing-instruments sub-set only (DOMS, Flair, Linc)', S.write, `Move ${pc1(FA.write)}`),
  row('Set including TTK Prestige', S.withTtk, `Move ${pc1(FA.withTtk)}`),
  row('Appliances set (Havells, Blue Star, Whirlpool, Polycab)', S.appl, `Move ${pc1(FA.appl)}`),
  row('Cello\'s own de-rating instead of the sector\'s', S.own, `Cello's P/E is ${pc1(FA.own)} vs its own median since Dec-2023`),
  row('House forward-median function (Screener EPS, every 5th week)', S.houseFn, `${n1(XM.FM.median)}x × ${kf.toFixed(3)}`),
  row('No sector move', S.noFactor, `${n1(HB.med)}x`),
  ['Street multiples on our FY28E EPS', 'MOSL 23x / PL 22x', `₹${n0(atOurs(mosl))} / ₹${n0(atOurs(pl))}`],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x, the brokers 22-23x, and the DCF says ₹${n0(mv('dcf').value)}`,
  blocks: [
    { h: 'How the street values Cello' },
    { p: 'The two brokers that disclose a method value Cello on one-year-forward P/E (MOSL directly; PL through a sum of the parts that it translates into P/E), so P/E on Sep-28E EPS (half FY28E, half FY29E: what the market will look at in September 2027) is our primary method. "At our numbers" applies each multiple to our FY28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', atOurs(s) ? n0(atOurs(s)) : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Plants fill and margins recover part-way; the multiple follows the peers\' de-rating since listing, not Cello\'s own'] },
    ], source: `MOSL and PL notes (10-Aug-2026); ICICI Securities and Kotak ratings and targets via Investing.com (10/11-Aug-2026; methods not public). Street median = the four standing targets (₹${n0(medTp)}).` } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `Listed 6-Nov-2023; we skip the IPO month and start on 1-Dec-2023 (SYRMA / KAYNES / BIKAJI practice). One-year-forward P/E on every weekly close plus the ${ASOF_TXT} close (company EPS FY25 ₹16.16 and FY26 ₹14.70, restated on 22.55 cr shares; ours for FY27-28E): median ${n1(HB.med)}x (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x; ${HB.n} weeks). By forward year: ${XM.FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}. Trough years: none (FY26 EPS is ${Math.round(XM.TROUGH_ROWS[1].ratio * 100)}% of FY25); not a turnaround`, `**Starting point: ${n1(HB.med)}x**`],
      ['2. Sector move (same window)', `Peers' trailing P/E on ${ASOF_TXT} vs their own medians since 1-Dec-2023: ${usedTxt}; median ${pc1(FA.pe)}. Excluded: ${XM.EXCL.map(s => `${shortName(s)} (${why(s)})`).join('; ')}`, `× ${kf.toFixed(3)}`],
      ['3. Regime break (1-Dec decision)', `Cello's P/E is ${pc1(FA.own)} vs its own median since Dec-2023, against ${pc1(FA.pe)} for the peers: a stock-specific de-rating as growth stalled (forward P/E ~50-58x on FY25-26 EPS, ~38x on FY27E, ~21x on FY28E). The last 12 months give ${S.last12m}x (₹${n0(tpAt(S.last12m))}); from Apr-2025 ${S.postBreak}x (₹${n0(tpAt(S.postBreak))})`, '**Published on the rule; flagged; post-break windows as sensitivity rows**'],
      ['4. Growth vs the street', `Our FY28E EPS ₹${n1(F.eps[1])} is in line with PL (₹18.2) and below MOSL (₹20.1 on 22.55 cr shares); EPS CAGR FY26-29E ${n1(X.epsCagr)}% vs 25-58% a year FY22-24 when the history was formed`, 'No adjustment (§7c), but it is why the market pays less'],
      ['5. Peers', `Usable peers' median trailing P/E ${n1(XM.medI(XM.USED.map(s => P[s].pe)))}x; Cello ${n1(P.CELLO.pe)}x on Screener's trailing EPS at the 30-Sep close`, 'Cello now trades below its peers'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'Roughly at the cost of capital (net cash drags)'],
      ['7. Result (nearest half-turn)', `${n1(HB.med)}x × ${kf.toFixed(3)} = ${n1(HB.med * kf)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `75th / 25th percentile, moved: ${n1(HB.p75)}x / ${n1(HB.p25)}x × ${kf.toFixed(3)}`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and P/E series to ${ASOF_TXT}; company EPS; GAM estimates for FY27-28E EPS (CELLO.mult.js)` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Dec-2023: median ${n1(HB.med)}x; last 12 months ${n1(XM.H12.med)}x; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: XM.sBase.map(x => x[0]), series: [{ name: 'Forward P/E', values: XM.sBase.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: HB.med, text: `Median: ${n1(HB.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; company EPS FY25-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Last 12 months', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(S.last12m), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr plus net cash`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF over 15 years, cost of capital {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: Cello's own forward EV/EBITDA since Dec-2023 has a median of ${n1(XM.HEV.med)}x (net debt and the scheme shares included), moved by the peers' EV/EBITDA change (${pc1(FA.ev)}) to ${EVM.base}x; it agrees with P/E because it is the same history. The DCF gives ₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs our target and ${pc((mv('dcf').value / price - 1) * 100)} vs the share price: 7-10% growth with margins of ~21% is worth about today's price at an {{dcf.ke|n1}}% cost of capital. The rule's ${MULT.base}x assumes the market will again pay close to the post-IPO multiple; the market, the brokers (22-23x) and the cash flows all say it may not. That is the main risk to our target, and why the regime break is flagged.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, other windows, peer sub-sets and own de-rating are shown, not put in the base multiple. Every row is above the ₹326 share price.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Beta 0.9, risk-free 6.5%, equity risk premium 6%; net cash, so the cost of equity is the discount rate. Net cash here is our end-FY27E figure (the valuation date), above the ₹710 cr of Mar-2026; the cross-check table shows the unrounded 12-month value (₹${n0(mv('dcf').value)}).` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed housewares, writing-instrument and furniture peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Dec-2023', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const r = X.moveOf(p.symbol); return [p.symbol === 'CELLO' ? '**Cello World**' : shortName(p.symbol) + (XM.EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.symbol === 'CELLO' ? X.mcap : p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe > 0 ? n1(p.pe) : '–', r ? n1(r.med) : '–', r ? pc(r.move) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']; }), source: `Screener.in via asof-peers.js at the ${ASOF_TXT} close (trailing multiples on Screener's EPS; Cello's market value on 22.55 cr post-scheme shares). Exclusions: ${XM.EXCL.map(s => `${shortName(s)}: ${why(s)}`).join(' ')}` } },
  ],
};

module.exports = { street, valuation };
