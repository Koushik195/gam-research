// Clean Science report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own forward
// P/E since 1-Jan-2022 (IPO months skipped) and the specialty-chemical peers' move over the same window; EV/EBITDA and DCF
// cross-checks; regime-break and other sensitivities; scenarios; peers).
const X = require('./CLEAN.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, PE, PEB, FML, byYear, ipoMed, sectorO, sector5, sectorOAll, sectorB, k, drO, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, evMed, evMULT, kev, sectorOev, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF_TXT, BREAK, tpAt, MEDO } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(drO[s])}`;
const tps = latest.map(s => s.tp), cons28 = D.street.consensus.epsFY28E;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after Q1: two Buys, two Holds, one Reduce; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Five brokers published after the Q1FY27 results (1-19 Aug 2026). IDBI Capital (upgraded to Buy, ₹951) and ICICI Securities (upgraded to Buy, ₹800) argue the worst is over and HALS, Kemin and Geneus restart growth; Motilal Oswal (Neutral, ₹790), PL Capital (Hold, ₹745) and HDFC Securities (Reduce, ₹755) see continuing price pressure from China and delays at the new plants. The median target is ₹${n0(medTp)} (range ₹${n0(Math.min(...tps))}-${n0(Math.max(...tps))}; ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Every house that shows its method uses **P/E on FY28E EPS**, at 22-32x. No broker in our sample uses a multiple anywhere near the stock's own history.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

const ourAt = s => { const one = /P\/E/.test(s.method || '') && String(s.multiple).match(/^(\d+(?:\.\d+)?)x$/); return one ? n0(Math.round(+one[1] * F.eps[1] / 5) * 5) : '–'; };
const sens = [
  [`Post-break window (since the ${sd(BREAK)} promoter sale; flagged)`, `Own forward median since ${sd(BREAK)} ${n1(PEB)}x × peers' move vs medians over the same window (${pc1(sectorB)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Five-year rule from listing (IPO months kept)', `Own median from listing ${n1(FML.median)}x × peers' five-year move (${pc1(sector5)}) → ${ALT.fiveYear}x`, n0(tpAt(ALT.fiveYear))],
  ['All eight peers (Aarti and Gujarat Fluoro in)', `${pc1(sectorOAll)} instead of ${pc1(sectorO)} → ${ALT.allEight}x`, n0(tpAt(ALT.allEight))],
  ['Vinati Organics alone (closest business peer)', `Vinati's move ${pc1(drO.VINATIORGA)} → ${ALT.vinati}x`, n0(tpAt(ALT.vinati))],
  ['Clean Science\'s own move instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.CLEAN.pe)}x vs its median since 2022 (${pc1(drO.CLEAN)}) → ${ALT.ownMove}x`, n0(tpAt(ALT.ownMove))],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(PE.med)}x → ${MULT.bull}x`, n0(tpAt(MULT.bull))],
  ['Street multiples on our EPS', `25x (Motilal Oswal) and 32x (IDBI) on our FY28E EPS of ₹${n2(F.eps[1])}`, `${n0(25 * F.eps[1])} / ${n0(32 * F.eps[1])}`],
  ['Our multiple on consensus EPS', `${MULT.base}x on consensus FY28E EPS of ₹${cons28} (IDBI, Aug-2026)`, n0(MULT.base * cons28)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x and the street 22-32x`,
  blocks: [
    { h: 'How the street values Clean Science' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s P/E to our FY28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'House rule: own history since 2022 less the sector\'s de-rating; far above the street, and flagged'] },
    ], source: 'IDBI Capital, Motilal Oswal, HDFC Securities, PL Capital (reports read); ICICI Securities (ratings table only); n.d. = not disclosed. Sources and dates in the research file.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Which rule applies', `Listed 19-Jul-2021 at a 95% premium; by Sep-2026 the history since listing is just over five years. The house rule for recent listings skips the IPO-premium months: we skip Jul-Dec 2021 (median forward P/E ${n1(ipoMed)}x) and start on 1-Jan-2022 (4.75 years), so the sector move is measured over the same window (§7c). The full five-year version gives almost the same answer (${ALT.fiveYear}x, sensitivity)`, 'Own window from 1-Jan-2022'],
      ['2. Own forward P/E (used)', `Price ÷ next full-year EPS from 1-Jan-2022 to ${ASOF_TXT}, every 5th weekly close (house forwardMedian): median ${n1(PE.med)}x, 25th-75th percentile ${n1(PE.p25)}-${n1(PE.p75)}x, range ${n1(PE.min)}-${n1(PE.max)}x (all weekly closes ${n1(PE.medWeekly)}x). No trough years (forward EPS never fell below half the prior three-year peak); no material exceptional items`, `**Starting point: ${n1(PE.med)}x**`],
      ['3. Regime break', `By year of price: ${byYear.map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}. After the promoters' 24% sale (${sd(BREAK)}), Chinese MEHQ pricing and the lost 4-MAP account, the stock never returned to its old range. House rule on regime breaks: publish on the rule as written, show the post-break window as a sensitivity (${ALT.postBreak}x) and flag it`, 'Flagged'],
      ['4. Sector move', `Specialty-chemical peers' trailing P/E on ${ASOF_TXT} vs their medians since 1-Jan-2022: ${USED.map(drTxt).join(', ')}; median ${pc1(sectorO)}. Excluded as trough-distorted: ${EXCL.map(s => `${shortName(s)} (${pc1(drO[s])})`).join(', ')}; with them ${pc1(sectorOAll)}. Clean Science itself is not used (its own move is ${pc1(drO.CLEAN)})`, `× ${k.toFixed(3)}`],
      ['5. Growth vs the street', `The street's 22-32x comes with FY28E EPS of ₹27.7-33.8 vs our ₹${n2(F.eps[1])}: the gap is the multiple, not earnings`, 'No adjustment (§7c); see sensitivity'],
      ['6. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Clean Science ${n1(P.CLEAN.pe)}x trailing with ROE of ~15% (FY26)`, 'Clean Science trades in line with peers on trailing earnings'],
      ['7. Result (nearest half-turn)', `${n1(PE.med)}x × ${k.toFixed(3)} = ${n1(PE.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(PE.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(PE.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in, current values scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(PE.med)}x since 2022, ${n1(PEB)}x since the Aug-2025 promoter sale`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdW.map(x => x[0]), yearTicks: true, yearStep: 1, series: [{ name: 'Forward P/E', values: X.fwdW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: PE.med, text: `Median since Jan-22: ${n1(PE.med)}x` }], source: 'Screener.in weekly prices; FY27-28E EPS GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is Clean Science's ${n1(evMed)}x median trailing EV/EBITDA since January 2022, moved by the peers' EV/EBITDA de-rating over the same window (${pc1(sectorOev)}) and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 5.5% terminal growth with the margin fading to 33%. Both cross-checks sit far below the P/E target and near the street: the P/E target needs the market to pay again a multiple formed when the company grew 30% a year at a 45% margin. That is why we flag it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, sub-windows, own moves, peer sub-sets and street views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. No debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed specialty-chemical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Jan-22', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'CLEAN' ? '**Clean Science**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', MEDO[p.symbol] != null ? n1(MEDO[p.symbol]) : '–', drO[p.symbol] != null ? pc(drO[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Excluded from the sector move: Aarti Industries and Gujarat Fluorochemicals (trough-distorted earnings inside the window).` } },
  ],
};

module.exports = { street, valuation };
