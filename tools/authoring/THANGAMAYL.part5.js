// Thangamayil Jewellery report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since
// Apr-2021 x the jewellery-and-retail sector move; EV/EBITDA and DCF cross-checks; earnings-break flag; scenarios; peers).
const X = require('./THANGAMAYL.ctx');
const { D, F, n0, n1, pc, pc1, price, mv, HA, OWNW, POST, OWN12, EXFY26, byFY, FM, sectorDr, k, dr5, drB, dr12, sens, P, PEERS, SET, NOTU, MED5, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, rating, ST, bob, ASOF_TXT, sepNow, trail5, trailPe } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpAt(mult))}`];
const drTxt = (s, d = dr5) => `${shortName(s)} ${pc1(d[s])}`;
const ebSep = (F.ebitda[1] + F.ebitda[2]) / 2;
const holdAt = Math.ceil(price * 0.95 / epsSep.base * 10) / 10;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one standing broker, BOBCAPS BUY at ₹${n0(bob.tp)}, 35x Sep-28E`,
  blocks: [
    { p: rs(`Only one broker published notes on Thangamayil in 2026 that we could find and read: BOB Capital Markets. Its standing view (21-Sep-2026) is BUY, target ₹${n0(bob.tp)}, 35x a Sep-28E EPS of ₹${n1(bob.eps.basis)} (75% FY28E + 25% FY29E), ${pc((bob.tp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. So the street median is that one target. Its 2026 targets ranged from ₹3,969 (17-May, HOLD) to ₹6,355 (29-Jul, HOLD); HDFC Securities' BUY at ₹2,500 (Sep-2024) is stale. ${D.street.methodSummary}`) },
    { p: rs(`BOBCAPS's thesis: ${bob.thesis}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes and ICRA as cited; company filings; GAM Research' } },
  ],
};

const sensRows = [
  row('**Post-break window (earnings-break flag):** own forward P/E since 1-Apr-2025', ALT.post, `Median ${n1(POST.med)}x since Apr-2025 (${POST.n} weeks) × the peers' move vs their medians since Apr-2025 (${pc1(sens.post)}: ${SET.map(s => drTxt(s, drB)).join(', ')})`),
  row('**Last 12 months**', ALT.last12, `Median ${n1(OWN12.med)}x since Oct-2025 × the peers' 12-month move (${pc1(sens.last12)}: ${SET.map(s => drTxt(s, dr12)).join(', ')})`),
  row('Without the weeks whose forward year is FY26', ALT.exFy26, `Median ${n1(EXFY26.med)}x × ${k.toFixed(3)}: removes the year the market did not foresee the gold-price jump`),
  row('Every weekly close instead of the house sampling', ALT.weekly, `${n1(OWNW.med)}x × ${k.toFixed(3)}`),
  row('Jewellers only (Titan, Kalyan)', ALT.jewellery, `Move ${pc1(sens.jewellery)}`),
  row('Retail set only', ALT.retail, `Move ${pc1(sens.retail)}`),
  row('Senco Gold and PC Jeweller added', ALT.withNotUsed, `Move ${pc1(sens.withNotUsed)} (their own medians are short or loss-distorted)`),
  row('Trailing P/E view', ALT.trailing, `Thangamayil's five-year trailing P/E median ${n1(trail5)}x × ${k.toFixed(3)}, applied to Sep-28E EPS`),
  row('No sector move (bull multiple)', MULT.bull, `${n1(HA.med)}x on base EPS`),
  ['Street multiple (BOBCAPS 35x)', 'Applied to our Sep-28E EPS', `₹${n0(tpAt(35))}`],
  ['Multiple needed for HOLD', `Target ≥ 95% of ₹${n0(price)}`, `~${n1(holdAt)}x`],
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x, and only the street's 35x supports it`,
  blocks: [
    { h: 'How the street values Thangamayil' },
    { p: 'The only broker that states a method uses one-year-forward P/E, so P/E on Sep-28E EPS (half FY28E, half FY29E: what the market will look at in September 2027) is our primary method. "At our numbers" applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? (s.stale ? ' – stale' : ' – superseded') : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', /^\d/.test(s.multiple || '') ? n0(tpAt(parseFloat(s.multiple))) : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A good regional jeweller whose FY26 profit was lifted by gold; the house rule prices it on its own history, cut by the sector de-rating'] },
    ], source: 'BOBCAPS (21-Sep-2026, 29-Jul-2026, 17-May-2026); HDFC Securities (2-Sep-2024, via Ventura Securities). Street median = the one standing target.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `Listed Jan-2010, so the full window from 1-Apr-2021 applies. House forward-median function (reported EPS FY22-26, ours FY27-28E): median ${n1(HA.med)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x; ${HA.n} points). Every weekly close: ${n1(OWNW.med)}x. By forward year: ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}. Trough years: ${FM.troughYears?.length ? FM.troughYears.join(', ') : 'none'}`, `**Starting point: ${n1(HA.med)}x**`],
      ['2. Sector move (five years)', `House jewellery set (TITAN report): trailing P/E on ${ASOF_TXT} vs each peer's median since 30-Sep-2021: ${SET.map(s => drTxt(s)).join(', ')}; median ${pc1(sectorDr)}. Not usable: ${NOTU.map(s => `${shortName(s)} (${rs(D.peers.notUsed[s].split(':')[0])})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['3. Earnings break (14-Dec note)', `EPS ₹38 (FY25) to ₹113 (FY26). Not a turnaround under the 24-Nov rule (FY25 was a normal year), so the full window stands. But the forward P/E for weeks whose forward year is FY26 was ${n1(byFY(2026).med)}x because the market did not foresee the gold-price jump; since Apr-2025 the median is ${n1(POST.med)}x (${ALT.post}x moved, ₹${n0(tpAt(ALT.post))}) and over the last 12 months ${n1(OWN12.med)}x (${ALT.last12}x, ₹${n0(tpAt(ALT.last12))})`, 'Published on the rule; flagged; sensitivity rows'],
      ['4. Growth vs the street', `Our Sep-28E EPS ₹${n1(epsSep.base)} is ${Math.round((1 - epsSep.base / bob.eps.basis) * 100)}% below BOBCAPS's ₹${n1(bob.eps.basis)}; BOBCAPS's 35x prices ~24% EPS growth`, 'No adjustment (§7c)'],
      ['5. Peers', `Peer median trailing P/E ${n1(X.medOf(SET.map(s => P[s].pe)))}x; Thangamayil ${n1(P.THANGAMAYL.pe)}x (30-Sep close)`, 'Below the peer median, but with the thinnest margins in the set'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'Above the cost of equity'],
      ['7. Result (nearest half-turn)', `${n1(HA.med)}x × ${k.toFixed(3)} = ${n1(HA.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(HA.med)}x). Bear: 25th percentile, moved (${n1(HA.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices, EPS and P/E series to ${ASOF_TXT}; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HA.med)}x; since Apr-2025 ${n1(POST.med)}x; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdAll.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdAll.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: POST.med, text: `Since Apr-2025: ${n1(POST.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; reported EPS FY22-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-break window', 'Last 12 months', 'BOBCAPS', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.post), tpAt(ALT.last12), bob.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; BOBCAPS' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr less net debt (excl. gold loans)`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, discount rate {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: the one-year-forward EV/EBITDA since Apr-2021 has a median of ${n1(EVS.med)}x (gold loans left out of debt), moved by ${pc1(sectorDr)} to ${evMULT.base}x; it agrees with P/E because it is the same history. The DCF gives ₹${n0(mv('dcf').value)}: 15-20% growth fading to 8% with a ~5.8% margin is worth well under half the share price at a {{dcf.ke|n1}}% cost of equity, because each rupee of growth needs stock. All three, and both post-break windows, say SELL. Only the street's 35x (₹${n0(tpAt(35))} on our EPS) supports the price; HOLD needs ~${n1(holdAt)}x. **Which value we would underwrite:** the post-break window (${ALT.post}x, ~₹${n0(tpAt(ALT.post))}) is the better guide to how the market now prices this business, and it is also SELL. We publish the rule's ${MULT.base}x and flag that it is low because FY26 was not foreseen.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, peer sub-sets, the post-break windows, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash (negative = net debt, excl. gold loans) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF after capex and working capital; beta 1.0; cost of equity used as the discount rate (modest financial debt; gold loans are working capital).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed jewellery and retail peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Five-year median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'THANGAMAYL' ? '**Thangamayil**' : shortName(p.symbol) + (NOTU.includes(p.symbol) ? ' (not used)' : ''), p.mcapCr != null ? n0(p.mcapCr) : '–', p.revenue != null ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', MED5[p.symbol] != null ? n1(MED5[p.symbol]) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; median trailing P/E from 30-Sep-2021 (Senco Gold from its Jul-2023 listing). Thangamayil standalone.` } },
  ],
};

module.exports = { street, valuation };
