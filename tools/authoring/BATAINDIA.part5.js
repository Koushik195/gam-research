// Bata India report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since Apr-2021
// on EPS before exceptional items x the retail-sector move ex-Bata; EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./BATAINDIA.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, HA, HR, FM, medByFy, sector, sens, k, dr5, dr12, sector12, POST, own5, P, PEERS, USED, EXCL, FW, shortName,
  MULT, ALT, epsSep, evMed, evP25, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, postQ1, medTp, ASOF_TXT, MED5, tpAt, troughAdjYears, ADJ, REP } = X;
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpAt(mult))}`];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: Neutral, Hold, Accumulate; targets ₹645-781, median ₹${n0(medTp)}`,
  blocks: [
    { p: `Three brokers published after the Q1FY27 results (11-Aug-2026): Motilal Oswal Neutral at ₹645 (30x Sep-28E EPS of ~₹22), Axis Securities Hold at ₹755 (38x Jun-28E; raised from ₹700), Elara Accumulate at ₹781 (45x FY28E EPS of ₹17.4). Median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. Targets have been cut every quarter for two years (Elara ₹1,882 in Aug-2024; Axis ₹1,320 in Feb-2025). ${D.street.methodSummary} The common thread: the repair is visible, the growth is not, so nobody pays the old 55-70x premium.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

const sensRows = [
  row('**Post-break window (regime-break flag):** own forward P/E over the last 12 months', ALT.post12, `Median ${n1(POST.med)}x since Oct-2025 × the same peers' move against their 12-month medians (${pc1(sector12)}: ${USED.map(s => `${shortName(s)} ${pc1(dr12[s])}`).join(', ')})`),
  row('Reported EPS (house function; FY26 a trough)', ALT.reported, `Median ${n1(HR.med)}x on reported EPS, FY26 window left out as a trough (₹10.4 < half of ₹25.7) × ${k.toFixed(3)}`),
  row('Footwear peers instead of retail (Metro, Relaxo, Campus)', ALT.footwear, `Move ${pc1(sens.footwear)}: ${FW.map(drTxt).join(', ')}; Campus has no five-year history (listed May-2022)`),
  row('Retail and footwear peers together', ALT.retailFootwear, `Move ${pc1(sens.retailFootwear)} (six names)`),
  row('Vishal Mega Mart added (listed Dec-2024)', ALT.withVmm, `Move ${pc1(sens.withVmm)}`),
  row('Retail set without Trent', ALT.exTrent, `Move ${pc1(sens.exTrent)}`),
  row('Bata\'s own de-rating instead of the sector\'s', ALT.ownMove, `Bata's trailing P/E is ${pc1(own5)} vs its five-year median`),
  row('No sector move (bull multiple)', MULT.bull, `${n1(HA.med)}x on base EPS`),
  ['Street multiples (30x MOSL, 38x Axis, 45x Elara)', 'Applied to our Sep-28E EPS', `₹${n0(tpAt(30))} / ₹${n0(tpAt(38))} / ₹${n0(tpAt(45))}`],
  ['Growth view', `EPS ~${Math.round(X.epsCagrFwd)}% a year FY26-29E from a halved base; FY29E still below FY23`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x, and the rule reads that as upside`,
  blocks: [
    { h: 'How the street values Bata' },
    { p: 'All three current notes use one-year-forward P/E, so P/E on Sep-28E EPS (half FY28E, half FY29E: what the market will look at in September 2027) is our primary method. "At our numbers" applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? (s.stale ? ' – stale' : ' – superseded') : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', /^\d/.test(s.multiple || '') ? n0(tpAt(parseFloat(s.multiple))) : '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Repair under way; growth unproven; the house rule restores most of the lost premium'] },
    ], source: 'MOSL (13-Aug-2026), Axis Securities (14-Aug-2026) and Elara (20-Aug-2026) result updates; Trendlyne listings for the June-2026 and Feb-2026 notes. Median of the three post-Q1 targets.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `One-year-forward P/E since Apr-2021 on EPS before exceptional items (our FY27-28E for the latest forward years): median ${n1(HA.med)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x; ${HA.n} weekly points). By forward year: ${Object.entries(medByFy).map(([f, v]) => `${f} ${n1(v)}x`).join(', ')}. Trough years: ${troughAdjYears.join(', ') || 'none'} (FY26 ₹${n1(ADJ[2026])} is above half of FY23's ₹${n1(ADJ[2023])}; the Covid troughs FY21-22 fall before the window's first forward year, FY23)`, `**Starting point: ${n1(HA.med)}x**`],
      ['2. One-offs (§4)', `Exceptional items move EPS a lot: FY24 ₹${n1(REP[2024])} reported vs ₹${n1(ADJ[2024])} before them, FY25 ₹${n1(REP[2025])} vs ₹${n1(ADJ[2025])} (land gain), FY26 ₹${n1(REP[2026])} vs ₹${n1(ADJ[2026])}. On reported EPS FY26 is a trough and the house function gives ${n1(FM.median)}x`, 'Base on EPS before exceptional items (house practice, as HAVELLS and VOLTAS); reported-EPS median is a sensitivity row'],
      ['3. Sector move', `Retail peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: Bata itself (${pc1(own5)}); ${EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(':')[0].replace(/\.$/, '')})`).join('; ')}. ${D.peers.footwearNote}`, `× ${k.toFixed(3)}`],
      ['4. Regime break (1-Dec decision)', `Bata's forward P/E fell from 60-100x (FY23-26 windows) to ${n1(POST.med)}x over the last 12 months: the market stopped paying for a recovery. The rule as written uses the full window; the post-break window gives ${ALT.post12}x (₹${n0(tpAt(ALT.post12))})`, 'Published on the rule; flagged; sensitivity row'],
      ['5. Growth vs the street', `Our Sep-28E EPS ₹${n1(epsSep.base)} is close to MOSL's (~₹22) and above Axis/Elara; the street's 30-45x prices ~6% revenue growth and a slow margin recovery`, 'No adjustment (§7c)'],
      ['6. Peers', `Retail peer median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Bata ${n1(P.BATAINDIA.pe)}x (Screener, 30-Sep close)`, 'Bata trades at a discount to retail and in line with footwear'],
      ['7. Returns', 'ROE {{F.roe.1|pct}} in FY28E (after the FY27 payout) vs a {{dcf.ke|n1}}% cost of equity', 'Covers the cost of capital'],
      ['8. Result (nearest half-turn)', `${n1(HA.med)}x × ${k.toFixed(3)} = ${n1(HA.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['9. Bull / bear', `Bull: no sector move (${n1(HA.med)}x). Bear: 25th percentile, moved (${n1(HA.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices, EPS and P/E series to ${ASOF_TXT}; AR FY24 / FY26 for exceptional items; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since 2021: median ${n1(HA.med)}x; last 12 months ${n1(POST.med)}x; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: X.fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: HA.med, text: `Median ${n1(HA.med)}x`, color: '#6b7280' }], source: 'Screener.in prices; EPS before exceptional items; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-break window', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.post12), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash after leases`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, cost of capital {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: ${evMULT.base}x is Bata's ${n1(evMed)}x five-year median trailing EV/EBITDA, moved by the same ${pc1(sector)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value)}, below the share price: ~6% growth, a ~21% margin and capex including new leases fading to 11% of revenue, at a {{dcf.ke|n1}}% cost of capital, do not justify even today's price, let alone the target. Both cross-checks are flattered by an engine limit: the model's net cash does not deduct ~₹300 cr a year of new leases (about ₹25-35 a share by the target date). The P/E rule lands far above the DCF and every broker because it measures Bata against its own richer past; that is why we flag it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, peer sub-sets, the post-break window, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2.5pp a year, margin +1pp; ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −1.5pp; ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash less lease liabilities at Mar-27 (negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF after cash capex, the licence and (in the fade) new leases; leases treated as debt; beta 0.9, no bank debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed retail and footwear peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'BATAINDIA' ? '**Bata India**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : FW.includes(p.symbol) && !USED.includes(p.symbol) ? ' (footwear sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', MED5[p.symbol] != null ? n1(MED5[p.symbol]) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year median trailing P/E from Oct-2021 (Metro Brands from its Dec-2021 listing, Campus from Jun-2022, Vishal Mega Mart from Dec-2024, Bata's series from May-2022 after the Covid losses). Page, Relaxo and Campus on a standalone basis.` } },
  ],
};

module.exports = { street, valuation };
