// Page Industries report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since
// Apr-2021 x the retail-sector move; EV/EBITDA and DCF cross-checks; regime-break flag; scenarios; peers).
const X = require('./PAGEIND.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, OWN, OWN12, PRE12, ALLW, ADJ, medByFy, sector, sector12, k, dr5, dr12, sens, own5, P, PEERS, USED, EXCL, EXTRA, MED5, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, rating, ST, current, medTp, EM, ASOF_TXT, troughYears, sepNow, fwdNow, trailPe } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpAt(mult))} (${pc1((tpAt(mult) / price - 1) * 100)})`];
const drTxt = (s, d = dr5) => `${shortName(s)} ${pc1(d[s])}`;
const ebSep = (F.ebitda[1] + F.ebitda[2]) / 2;
const buys = current.filter(s => /buy|add/i.test(s.rating)).length;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${current.length} targets after Q1, median ₹${n0(medTp)}; ${buys} positive ratings at ~50x earnings, one Sell`,
  blocks: [
    { p: rs(`We found ${current.length} broker targets published after the Q1FY27 results (13-Aug-2026) and standing on ${ASOF_TXT}: ${current.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)}`).join(', ')}. The median is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the close of ₹${n0(price)}. ${D.street.methodSummary} Two notes were read in full (Emkay, 14-Aug-2026; JM Financial, 21-May-2026); the others are from broker report lists and dated press summaries, so their methods are not always disclosed.`) },
    { p: `The debate is narrow. The bulls say the Q1 miss was timing, that volume will grow 10%+ in FY27 and that a brand with 50%+ returns deserves 50x. The bears (ICICI Securities, Kotak) do not dispute the quality; they say growth has been single-digit for three years and the price already assumes it returns. Our numbers sit between: growth better than FY24-26, but not double-digit volume.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes and press summaries as cited in the valuation section; company filings; GAM Research' } },
  ],
};

const sensRows = [
  row('**Last 12 months (regime-break flag)**', ALT.last12, `Own forward P/E median ${n1(OWN12.med)}x since Oct-2025 × the same peers' move against their own last-12-month medians (${pc1(sector12)}: ${USED.map(s => drTxt(s, dr12)).join(', ')})`),
  row('Every weekly close instead of every fifth week', ALT.allWeeks, `Own median ${n1(ALLW.med)}x × ${k.toFixed(3)}`),
  row('FY26 EPS before the ₹35 cr labour-code charge', ALT.adj, `Own median ${n1(ADJ.med)}x × ${k.toFixed(3)}`),
  row('Vishal Mega Mart added (listed Dec-2024)', ALT.withVmm, `Sector move ${pc1(sens.withVmm)}`),
  row('Titan and Go Fashion added (branded consumer names)', ALT.branded, `Sector move ${pc1(sens.branded)}: ${EXTRA.map(s => drTxt(s)).join(', ')}`),
  row('Retail set without Trent', ALT.exTrent, `Sector move ${pc1(sens.exTrent)}`),
  row('Page\'s own de-rating instead of the sector\'s', ALT.ownMove, `Page's trailing P/E is ${pc1(own5)} vs its own five-year median of ${n1(MED5.PAGEIND)}x`),
  row('No sector move (bull multiple)', MULT.bull, `${n1(OWN.med)}x on base EPS`),
  row('Kotak\'s multiple (45x FY28E)', 45, 'Applied to our Sep-28E EPS'),
  row('**The bulls\' multiple (Emkay, Motilal Oswal: 50x)**', 50, 'Applied to our Sep-28E EPS: the only row that changes the rating'),
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E against ~10% in FY23-26`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x, so the price is about right`,
  blocks: [
    { h: 'How the street values Page' },
    { p: 'Every broker that states a method uses one-year-forward P/E, so P/E on Sep-28E EPS (half FY28E, half FY29E: what the market will look at in September 2027) is our primary method. "At our numbers" applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? ' – before Q1' : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', /^\d/.test(s.multiple || '') ? n0(tpAt(parseFloat(s.multiple))) : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A fine business at a fair price: growth is improving but not to the double digits the bulls need, and listed retailers have de-rated by ~30%'] },
    ], source: `Emkay (14-Aug-2026) and JM Financial (21-May-2026) notes read in full; Trendlyne report list; Business Today (16-Aug-2026); press summaries (Jul and Aug-2026). Street median ₹${n0(medTp)} = the ${current.length} targets issued after Q1; "before Q1" rows are not in the median. n.d. = not disclosed in what we could read.` } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `One-year-forward P/E since Apr-2021 (price ÷ next full year's reported EPS; ours for FY27-28E): median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; ${OWN.n} points). By forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}. Trough years: ${troughYears.length ? troughYears.join(', ') : 'none'} (no year's EPS below half the prior three-year peak). The FY26 exceptional charge is 3.4% of EPS, so reported EPS is used`, `**Starting point: ${n1(OWN.med)}x**`],
      ['2. Sector move', `Retail peers' trailing P/E on ${ASOF_TXT} vs their own five-year medians: ${USED.map(s => drTxt(s)).join(', ')}; median ${pc1(sector)}. Page is in the house retail set, so it is left out of its own factor. Excluded: ${rs(EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s]})`).join('; '))}`, `× ${k.toFixed(3)}`],
      ['3. Regime break (flag)', `Page's forward P/E had a median of ${n1(PRE12.med)}x before Oct-2025 and ${n1(OWN12.med)}x in the last 12 months, as growth slowed to single digits. Its own trailing P/E is ${pc1(own5)} vs its median, almost the same as peers (${pc1(sector)}): the whole sector de-rated, not Page alone. The last-12-months window gives ${ALT.last12}x (₹${n0(tpAt(ALT.last12))}, ${pc1((tpAt(ALT.last12) / price - 1) * 100)}): still a ${X.rating}`, 'Published on the rule; sensitivity row'],
      ['4. Growth vs the street', `Our Sep-28E EPS ₹${n1(epsSep.base)} vs Emkay's Jun-28E EPS of ~₹${n0(EM.tp / 50)} (target ÷ 50x): ours is ${Math.round((1 - epsSep.base / (EM.tp / 50)) * 100)}% lower and three months later`, 'No adjustment (§7c)'],
      ['5. Peers', `Retail peer median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Page ${n1(P.PAGEIND.pe)}x on Screener's EPS before the exceptional charge (${n1(trailPe)}x on reported EPS)`, 'Page trades in line with the retail set'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity, with ~80% of profit paid out', 'Far above the cost of capital'],
      ['7. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices, EPS and P/E series to ${ASOF_TXT}; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(OWN.med)}x; last 12 months ${n1(OWN12.med)}x; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: OWN.med, text: `Median: ${n1(OWN.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; reported EPS FY22-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Last 12 months', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.last12), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker targets as in the street table' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr less net debt`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, cost of capital {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: Page's one-year-forward EV/EBITDA since Apr-2021 has a median of ${n1(EVS.med)}x, moved by the same ${pc1(sector)} to ${evMULT.base}x. It agrees with P/E because it is the same history. The DCF gives ₹${n0(mv('dcf').value)}, about half the share price: growth fading from ~10% to 8% and a 21% margin at a {{dcf.ke|n1}}% cost of capital do not support 40x+ earnings. That gap is normal for Indian consumer brands (the market pays for decades of growth beyond any explicit forecast) and it is why the DCF is a cross-check, not the target. It does say where the stock could go if the market stopped paying for scarcity.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share (vs CMP)'], wide: [0, 1], rows: sensRows, source: `GAM Research. Per PLAYBOOK §7c, peer sub-sets, shorter windows, own de-rating, growth and returns views are shown, not added to the base multiple. HOLD covers −5% to +15%: every house row stays a HOLD; only the bulls' 50x gives a BUY.` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF after cash capex and (in the fade) new leases; risk-free 6.5%, equity premium 6%, beta 0.8; almost no debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed retail and branded-consumer peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Five-year median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'PAGEIND' ? '**Page Industries**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : EXTRA.includes(p.symbol) ? ' (sensitivity only)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', MED5[p.symbol] != null ? n1(MED5[p.symbol]) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; median trailing P/E from Oct-2021 (Vishal Mega Mart from its Dec-2024 listing). Page on a standalone basis (it has no subsidiaries).` } },
  ],
};

module.exports = { street, valuation };
