// Sundram Fasteners report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the stock's own
// forward P/E history since Apr-2021 and the auto-component sector move; EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./SUNDRMFAST.ctx');
const { D, F, V, A, b, n0, n1, pc, price, mv, FM, fmP25, fmP75, weeklyMed, buckets, post25, sectorDr, sectorDrAll, sectorDrWide, k, derate, P, PEERS, USED, EXCL, shortName,
  MULT, SENS, epsSep, evMed, evP25, evMULT, evConv, ttmEbitda, ebitdaSep28, rating, ST, postQ1, medTp, ASOF_TXT, medOf, sepNow, epsCagrFwd, epsCagrHist } = X;
const r10 = v => Math.round(v / 10) * 10, E = epsSep.base;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc(derate[s])}`;
const peerPe = medOf(USED.map(s => P[s].pe));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: thin coverage; one post-Q1 target (₹1,270), one HOLD without a target',
  blocks: [
    { p: `Few brokers publish on SFL. After the Q1FY27 results the only fundamental note we could read is Monarch Networth Capital's (7-Aug-2026): BUY, target raised from ₹1,060 to ₹1,270 by lifting the multiple from 26x to 30x Jun-28E EPS (₹42.3), on export recovery and better growth visibility. Way2Wealth's 11-May-2026 note (HOLD, 27x FY28E EPS of ₹38 at ₹845, no target) still stood on ${ASOF_TXT}. Geojit's ₹1,190 (Dec-2025) is a chart-breakout call and we leave it out. Both fundamental houses use **P/E on one-year-forward EPS**. The ${ASOF_TXT} close of ₹${n0(price)} is ${pc((price / medTp - 1) * 100)} versus Monarch's target, so the post-Q1 rally (₹978 on 31-Jul to ₹1,270 on 11-Sep) has taken the stock most of the way.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques.map(c => [rup(c), 'GAM Research from company disclosures and Screener']), source: 'Annual reports, presentations, Screener.in; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return s.method === 'P/E' && m ? n0(r10(+m[1] * (/FY28/.test(s.on) ? F.eps[1] : E))) : '–'; };
const sens = [
  ['Post-de-rating window: forward median since Apr-2025 (regime-break check, 1-Dec rule)', `${n1(post25)}x × ${k.toFixed(3)} = ${SENS.post25}x`, n0(r10(SENS.post25 * E))],
  ['Every weekly close (not every fifth) since Apr-2021', `${n1(weeklyMed)}x × ${k.toFixed(3)}`, n0(r10(SENS.weekly * E))],
  ['All eleven peers (Bharat Forge and Gabriel kept)', `move ${pc(sectorDrAll)} → ${SENS.allPeers}x`, n0(r10(SENS.allPeers * E))],
  ['Set widened to CIE India and Craftsman (metal forming)', `move ${pc(sectorDrWide)} → ${SENS.wide}x`, n0(r10(SENS.wide * E))],
  ['No sector move (bull multiple)', `${MULT.bull}x`, n0(r10(MULT.bull * E))],
  ['Monarch Networth\'s 30x on our Sep-28E EPS', `30x × ₹${n1(E)}`, n0(r10(30 * E))],
  ['Growth view', `EPS +${Math.round(epsCagrFwd)}% a year FY26-29E vs +${n1(epsCagrHist)}% in FY19-26; the market paid 36-48x forward in FY22-25 for slower growth, so no premium (§7c)`, 'not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    { h: 'How the street values SFL' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for the same year.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp ? n0(s.tp) : 'none', s.method, s.multiple || 'n.d.', s.on || 'n.d.', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A cyclical recovery in a steady franchise; the rule leaves a small margin of safety, the cash flows none'] },
    ], source: 'Monarch Networth Q1FY27 and Q4FY26 updates; Way2Wealth (11-May-2026); Investment Guru India (Geojit, 1-Dec-2025)' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (house function)', `One-year-forward P/E (price ÷ next full year's EPS; actuals, then ours) from Apr-2021 to ${ASOF_TXT}: median ${n1(FM.median)}x (25th-75th percentile ${n1(fmP25)}-${n1(fmP75)}x); no trough years. By year: ${buckets.map(x => `${x.fy} ${n1(x.med)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Sector move', `Auto-component peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc(sectorDr)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${pc(derate[s])}; ${D.peers.excluded[s].split(':')[0].toLowerCase()})`).join('; ')}. SFL itself (${pc(derate.SUNDRMFAST)}) is not used`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', `Monarch pays 30x Jun-28E for 18% PAT CAGR (FY26-28E); our EPS grows ~${Math.round(epsCagrFwd)}% a year`, 'No adjustment (§7c); see sensitivity'],
      ['4. Peers', `Peer median trailing P/E ${n1(peerPe)}x; SFL ${n1(P.SUNDRMFAST.pe)}x`, `SFL at a ${pc((P.SUNDRMFAST.pe / peerPe - 1) * 100)} gap to the peer median`],
      ['5. Returns', `ROE ${n1(A.roe[b])}% in FY26, ~{{F.roe.2|pct}} by FY29E vs a ${n1(V.ke)}% cost of equity`, 'Modestly above the cost of equity: no premium'],
      ['6. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(E)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(FM.median)}x). Bear: 25th-percentile forward P/E with the sector move (${n1(fmP25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates for FY27-28E EPS in the forward series; tools/authoring/sector-factor.js` } },
    { callout: `**Flag: a regime break inside the window.** SFL's forward P/E was ~48x in FY24 and ~42x in FY25, then fell to ~29x in FY26 and ~25x in FY27 to date as growth stalled. The since-Apr-2021 median (${n1(FM.median)}x) includes the peak years. Per the 1-Dec rule we publish on the rule as written, but on the post-Apr-2025 median (${n1(post25)}x) the same rule gives ${SENS.post25}x and ~₹${n0(r10(SENS.post25 * E))}, a SELL. The value we would underwrite sits between the two: the rule's {{dcf.tp|inr}} requires the market to pay again for growth it has just seen return for one quarter.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x; now ${n1(sepNow)}x on Sep-28E`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: X.fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: post25, text: `Since Apr-25: ${n1(post25)}x`, color: '#b4232a' }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street (Monarch)', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(E)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr less net debt`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA less net debt) gives ₹${n0(mv('ev').value)}: ${evMULT.base}x is SFL's ${n1(evMed)}x median trailing EV/EBITDA since Apr-2021, cut by the same ${Math.abs(sectorDr).toFixed(1)}% sector move and restated from trailing (₹${n0(ttmEbitda)} cr to Jun-26) to Sep-28E EBITDA (× ${evConv.toFixed(3)}). It sits below the P/E value because EBITDA grows more slowly than EPS in our model (interest falls). The DCF gives only ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity: working capital at ~{{F.owcPct|n1}}% of revenue absorbs a third of every rupee of extra sales, so a 16%-margin business growing 8-11% leaves little free cash. The market price assumes either a lower cost of capital or much leaner working capital than SFL has shown.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, window choices, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash (less net debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Free cash flow to the firm excludes treasury income; the cost of equity is the discount rate (debt/equity 0.11).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed auto-component peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SUNDRMFAST' ? '**Sundram Fasteners**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : X.WIDE.includes(p.symbol) ? ' (sensitivity only)' : ''), n0(p.mcapCr), p.revenue ? n0(p.revenue) : 'Dec year', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe ? n1(p.pe) : '–', derate[p.symbol] != null ? pc(derate[p.symbol]) : '–', p.evEbitda ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Schaeffler and CIE India report on December years. Same set as the Bosch, Motherson, Uno Minda, Sona and CIE India initiations. Screener\'s trailing P/E for SFL (${n1(P.SUNDRMFAST.pe)}x) uses its own TTM earnings; the cover\'s ${n1(X.trailPe)}x divides the 30-Sep close by the four reported quarters to Jun-2026 (EPS ₹${n1(X.trailEps)}).` } },
  ],
};

module.exports = { street, valuation };
