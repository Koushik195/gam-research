// Vedant Fashions report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since
// 1-Jun-2022 x the retail-sector move over the same window; EV/EBITDA and DCF cross-checks; regime-break flag; scenarios; peers).
const X = require('./MANYAVAR.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, OWN, OWN12, POST, PRE, FM, byFY, sector, k, drL, dr12, drB, subsets, own, P, PEERS, USED, EXCL, APPU, medL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, rating, ST, mo, medTp, ASOF_TXT, troughYears, sepNow } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpAt(mult))}`];
const drTxt = (s, d = drL) => `${shortName(s)} ${pc1(d[s])}`;
const ebSep = (F.ebitda[1] + F.ebitda[2]) / 2;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one standing note after Q1, MOSL Neutral at ₹${n0(mo.tp)}, below the share price`,
  blocks: [
    { p: rs(`Only one broker note published after the Q1FY27 results (25-Jul-2026) could be found and read: Motilal Oswal, Neutral, target ₹${n0(mo.tp)} (25x Sep-28E EPS of ~₹${n1(mo.eps.Sep28E)}; raised from ₹440), ${pc((mo.tp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. So the street median is that one target. Older notes were far higher: MOSL ₹725 (Oct-2025), Geojit Buy ₹890 (Sep-2025), JM Financial Buy ₹930 at 45x Mar-27E (Jul-2025): targets have fallen ~50% in a year as growth stalled and the GST change hit margins. ${D.street.methodSummary}`) },
    { p: rs(`MOSL's thesis: ${mo.thesis}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

const sensRows = [
  row('**Post-break window (regime-break flag):** own forward P/E since 1-Apr-2025', ALT.post, `Median ${n1(POST.med)}x since Apr-2025 × the same peers' move against their medians since Apr-2025 (${pc1(subsets.post)}: ${USED.map(s => drTxt(s, drB)).join(', ')})`),
  row('**Last 12 months**', ALT.last12, `Median ${n1(OWN12.med)}x since Oct-2025 × the peers' 12-month move (${pc1(subsets.last12)}: ${USED.map(s => drTxt(s, dr12)).join(', ')})`),
  row('Peers\' five-year medians instead of the same window', ALT.five, `Own ${n1(OWN.med)}x × peers' move vs their medians since Oct-2021 (${pc1(subsets.five)})`),
  row('House forward-median function (every 5th week)', ALT.house, `${n1(FM.median)}x × ${k.toFixed(3)}`),
  row('Vishal Mega Mart added (listed Dec-2024)', ALT.withVmm, `Move ${pc1(subsets.withVmm)}`),
  row('Apparel sub-set (Trent, Page, Go Fashion)', ALT.apparel, `Move ${pc1(subsets.apparel)}: ${APPU.map(s => drTxt(s)).join(', ')}. ${D.peers.apparelNote.split('.').slice(-2, -1)[0].trim()}.`),
  row('Retail set without Trent', ALT.exTrent, `Move ${pc1(subsets.exTrent)}`),
  row('Vedant\'s own de-rating instead of the sector\'s', ALT.ownMove, `Vedant's trailing P/E is ${pc1(own)} vs its own median since Jun-2022`),
  row('No sector move (bull multiple)', MULT.bull, `${n1(OWN.med)}x on base EPS`),
  ['Street multiples (MOSL 25x; JM Financial 45x, stale)', 'Applied to our Sep-28E EPS', `₹${n0(tpAt(25))} / ₹${n0(tpAt(45))}`],
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E after three years of decline`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E (inflated by cash) vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x, and the rule reads that as upside`,
  blocks: [
    { h: 'How the street values Vedant' },
    { p: 'Every broker that states a method uses one-year-forward P/E, so P/E on Sep-28E EPS (half FY28E, half FY29E: what the market will look at in September 2027) is our primary method. "At our numbers" applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? (s.stale ? ' – stale' : ' – superseded') : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', /^\d/.test(s.multiple || '') ? n0(tpAt(parseFloat(s.multiple))) : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Best-in-class model, growth returning with the 2027 calendar; the house rule restores most of the lost premium'] },
    ], source: 'MOSL (27-Jul-2026, 16-Apr-2026, 31-Oct-2025); Geojit (16-Sep-2025); JM Financial (3-Jul-2025). Street median = the one standing post-Q1 target.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `Listed 16-Feb-2022; we skip the IPO months and start on 1-Jun-2022. One-year-forward P/E on every weekly close (reported EPS FY23-26, ours for FY27-28E): median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; ${OWN.n} weeks). By forward year: ${[2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}. Trough years: ${troughYears.length ? troughYears.join(', ') : 'none'} (no year's EPS below half the prior three-year peak); no exceptional items in FY22-26`, `**Starting point: ${n1(OWN.med)}x**`],
      ['2. Sector move (same window)', `Retail peers' trailing P/E on ${ASOF_TXT} vs their own medians since 1-Jun-2022: ${USED.map(s => drTxt(s)).join(', ')}; median ${pc1(sector)}. Excluded: ${rs(EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(':')[0].replace(/\.$/, '')})`).join('; '))}. Vedant is not in the house set, so all five are used`, `× ${k.toFixed(3)}`],
      ['3. Regime break (1-Dec decision)', `Vedant's forward P/E was ${n1(PRE.med)}x before Apr-2025 and ${n1(POST.med)}x since (last 12 months ${n1(OWN12.med)}x). Its own trailing P/E is ${pc1(own)} vs its median, against ${pc1(sector)} for peers: a stock-specific de-rating (the BATAINDIA / HAVELLS pattern). The post-break window gives ${ALT.post}x (₹${n0(tpAt(ALT.post))}); the last 12 months ${ALT.last12}x (₹${n0(tpAt(ALT.last12))})`, 'Published on the rule; flagged; sensitivity rows'],
      ['4. Growth vs the street', `Our Sep-28E EPS ₹${n1(epsSep.base)} is ~${Math.round((epsSep.base / mo.eps.Sep28E - 1) * 100)}% above MOSL's ₹${n1(mo.eps.Sep28E)}; MOSL's 25x prices ~6-7% growth`, 'No adjustment (§7c)'],
      ['5. Peers', `Retail peer median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Vedant ${n1(P.MANYAVAR.pe)}x (30-Sep close) with the highest margins and returns in the set`, 'Vedant trades at a discount to the retail set'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity; pre-tax return on capital excluding cash 63% in FY26 (company)', 'Far above the cost of capital'],
      ['7. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices, EPS and P/E series to ${ASOF_TXT}; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Jun-2022: median ${n1(OWN.med)}x; since Apr-2025 ${n1(POST.med)}x; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: POST.med, text: `Since Apr-2025: ${n1(POST.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; reported EPS FY23-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-break window', 'Last 12 months', 'MOSL', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.post), tpAt(ALT.last12), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; MOSL' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, cost of capital {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: Vedant's one-year-forward EV/EBITDA since Jun-2022 has a median of ${n1(EVS.med)}x (leases counted as debt), moved by the same ${pc1(sector)} to ${evMULT.base}x. It agrees with P/E because it is the same history. The DCF gives ₹${n0(mv('dcf').value)}, ${mv('dcf').value < price ? 'below' : 'near'} the share price: ~6-7% growth and a ~44% margin at a {{dcf.ke|n1}}% cost of capital do not justify the old 60-80x multiples. The model's net cash also does not deduct new store leases (~₹${n0(X.CF.FY26.rouAdditions)} cr of right-of-use additions in FY26). The P/E rule lands far above the DCF and MOSL because it measures Vedant against its own richer past; that is why we flag it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, peer sub-sets, the post-break windows, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash less lease liabilities at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF after cash capex and (in the fade) new leases; leases treated as debt; beta 0.9, no bank debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed retail and apparel peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Jun-2022', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'MANYAVAR' ? '**Vedant Fashions**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : APPU.includes(p.symbol) && !USED.includes(p.symbol) ? ' (apparel sensitivity)' : p.symbol === 'ARVINDFASN' ? ' (not used: loss quarters)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', medL[p.symbol] != null ? n1(medL[p.symbol]) : '–', drL[p.symbol] != null ? pc(drL[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; median trailing P/E from 1-Jun-2022 (Vishal Mega Mart from its Dec-2024 listing). Vedant, Page and Go Fashion on a standalone basis.` } },
  ],
};

module.exports = { street, valuation };
