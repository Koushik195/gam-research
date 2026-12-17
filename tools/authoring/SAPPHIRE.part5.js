// Sapphire Foods report, part 5: the street and the valuation (SOTP on EV/EBITDA, Sep-28E; one group multiple derived from the
// stock's own forward EV/EBITDA since 1-Apr-2022 and the QSR peers' EV/EBITDA move over the same window; P/E and DCF
// cross-checks; scenarios; sensitivity rows incl. the swap value; peers).
const X = require('./SAPPHIRE.ctx');
const { ratingFor } = require('../../src/ratings');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, mv, HEV, HEVL, HEV24, HEVM, HEVy, FM, sectorEv, sens, kEv, drW, MEDW, P, PEERS, USED, EXCL, RET, shortName, evMULT, evALT, peMULT, weeks,
  ebitdaSep28, netCashSep28, preSep28, preEbitda, leases, preMultAt, streetAtOurs, evAt, rating, ST, post, medTp, medAll, ASOF_TXT, medOf, evNow, evSepNow, SP, evCount, SW, leaseGrowthAdj, rawTp, rawUp } = X;
const MG = require('./SAPPHIRE.part3').MG;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(drW[s])}`, peerEv = medOf(USED.map(s => P[s].evEbitda)), tpPre = preMultAt(V.tp), preBasis = s => /pre-Ind AS/.test(s.method);
const sr = (view, what, v) => [view, what, n0(v), pc((v / price - 1) * 100), ratingFor((v / price - 1) * 100)];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all ${ST.length} dated notes are positive; post-results median target ₹${n0(medTp)}, mostly on EV/EBITDA after rent`,
  blocks: [
    { p: `After the Q1FY27 results (24-Jul-2026) four houses published dated targets: Motilal Oswal ₹240 (20x Mar-28E EV/EBITDA after rent), Emkay ₹300 (22x Jun-28E after rent), Anand Rathi ₹260 (12x FY28E EV/EBITDA, cut from 15x and from a target of ₹308) and Macquarie ₹300 (26-Aug-2026, raised from ₹200 in a sector note; known to us from a press summary). Median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n2(price)}); including the two April notes still standing (Elara ₹260, BOB Capital Markets ₹236 on a DCF) the median is ₹${n0(medAll)}. All value Sapphire on its own numbers, without the merger, and name the merger as a source of upside. The stock had risen from ₹179 on the day of the results to ₹${n2(price)} by ${ASOF_TXT}, so the upside brokers quoted in July is larger than what remains.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Detail'], wide: [1], rows: D.critiques.map(r => [`**${r.view}**`, rup(r.detail)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const ourAt = s => (s.mult && preBasis(s) ? n0(streetAtOurs(s.mult)) : s.mult ? `${n0(evAt(s.mult))} (post-Ind AS)` : '–');
const sensRows = [
  sr('Restaurant Brands Asia added to the peer set', `QSR move ${pc1(sens.withRba)} (vs ${pc1(sectorEv)}) → ${evALT.withRba}x`, evAt(evALT.withRba)),
  sr('Devyani left out (its price and Sapphire\'s have been tied by the swap ratio since Jan-2026)', `Jubilant and Westlife only: ${pc1(sens.exDevyani)} → ${evALT.exDev}x`, evAt(evALT.exDev)),
  sr('Retail set instead of QSR', `${RET.map(s => shortName(s)).join(', ')}: ${pc1(sens.retailEv)} → ${evALT.retail}x`, evAt(evALT.retail)),
  sr('Widened set (QSR + retail)', `${pc1(sens.widened)} → ${evALT.widened}x`, evAt(evALT.widened)),
  sr('Peers against their five-year medians (not the same window)', `${pc1(sens.five)} → ${evALT.five}x`, evAt(evALT.five)),
  sr('Own window from listing (IPO months included), same-window peer move', `Own median ${n1(HEVL.med)}x, peers ${pc1(sens.listing)} → ${evALT.listing}x`, evAt(evALT.listing)),
  sr('Own window from Apr-2024, same-window peer move', `Own median ${n1(HEV24.med)}x, peers ${pc1(sens.qsr24)} → ${evALT.since24}x`, evAt(evALT.since24)),
  sr('Only the weeks since the merger was announced', `Own median ${n1(HEVM.med)}x, peers ${pc1(sens.merger)} → ${evALT.merger}x`, evAt(evALT.merger)),
  sr('No sector move', `${n1(HEV.med)}x → ${evALT.noMove}x`, evAt(evALT.noMove)),
  sr('Street multiple on our numbers (Motilal Oswal 20x after rent)', `20x our Sep-28E after-rent EBITDA (₹${n0(preSep28)} cr), net cash before leases`, streetAtOurs(20)),
  sr('Street multiple on our numbers (Emkay 22x after rent)', '22x, same basis', streetAtOurs(22)),
  sr('Lease liabilities keep growing (the model holds them flat)', `They rose ₹139 cr in FY26; the same pace to Sep-28 would add ~₹${n0(-leaseGrowthAdj * shares)} cr of debt`, rawTp + leaseGrowthAdj),
  sr('Merger completes: 1.77 Devyani shares at Devyani\'s 30-Sep close', `1.77 × ₹${n2(SW.devPx)}`, SW.atMkt),
  sr('Merger completes: merged company at our two standalone values, no synergies', 'See the merger chapter', MG.perSapNoSyn),
  sr('Merger completes: 1.77 Devyani shares at our Devyani target', `1.77 × ₹${n0(SW.devTp)}`, SW.atTp),
];
const nBuyRows = sensRows.slice(0, 9).filter(r => r[4] === 'BUY').length;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the market pays ${n1(evSepNow)}x and the swap value is ₹${n0(SW.atMkt)}`,
  blocks: [
    { h: 'How the street values Sapphire' },
    { p: `The street uses EV/EBITDA, mostly on EBITDA after rent ("pre-Ind AS 116") about 1.5-2 years forward (Mar-28E to Jun-28E) at 20-22x; Anand Rathi uses 12x reported FY28E EBITDA and BOB Capital Markets a DCF. We use the same method on the same date (Sep-28E: half FY28E, half FY29E) on reported EBITDA before rent, with lease liabilities (₹${n0(leases)} cr at Mar-2026) counted as debt: the same economics, and the basis on which the stock's own history and the peers' multiples can be measured, as in our Devyani and Jubilant FoodWorks reports. India and Sri Lanka are valued at one group multiple. To compare, our target equals **${n1(tpPre)}x** Sep-28E EBITDA after rent (₹${n0(preSep28)} cr) on the street's basis, with Mar-2026 leases left out of debt.` },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest dated note per broker, standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EBITDA (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.postQ1 ? '' : ' – before Q1'}`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on, ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP on EV/EBITDA (reported, leases as debt)**', `**${evMULT.base}x (≈${n1(tpPre)}x after rent)**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'KFC recovery is real, but the house rule gives a multiple close to today\'s; the merger is a cross-check, not the base'] },
    ], source: 'Broker PDFs and dated press summaries as listed in deep.json. "At our EBITDA" applies each after-rent multiple to our Sep-28E after-rent EBITDA (net cash before leases); Anand Rathi\'s to our reported EBITDA. Macquarie: method not available to us; Elara: as reported in the press.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', `Listed 18-Nov-2021 in an offer for sale. We skip the IPO months and start on 1-Apr-2022: ${weeks} weekly closes to ${ASOF_TXT}, four and a half years. Because that is less than five years, the peers' move is measured against their medians over the same window (§7c)`, 'Window: 1-Apr-2022 to 30-Sep-2026'],
      ['2. Own forward EV/EBITDA (used)', `EV = price × shares (on ₹2 shares throughout: Screener restates prices and per-share data for the 1:5 split of FY25; 31.77 cr to 32.14 cr shares) + net debt incl. leases (latest March balance sheet public; term deposits counted as cash) ÷ next full-year EBITDA (Screener basis; FY27E-FY28E ours). Median ${n1(HEV.med)}x, 25th-75th percentile ${n1(HEV.p25)}-${n1(HEV.p75)}x, range ${n1(HEV.min)}-${n1(HEV.max)}x. By calendar year: ${['2022', '2023', '2024', '2025', '2026'].map(y => `${y} ${n1(HEVy(y).med)}x`).join(', ')}`, `**Starting point: ${n1(HEV.med)}x**`],
      ['3. Trough and turnaround check', `EBITDA never fell below half its previous peak inside the window, so no years are excluded. EPS is unusable: near zero or negative in FY24-FY27E, so the house forward P/E function gives ${n0(FM.median)}x after excluding ${FM.troughYears.join(' and ')} (${n0(FM.medianAll)}x with them)`, 'EV/EBITDA, not P/E; no adjustment'],
      ['4. Sector move (same window)', `QSR peers' trailing EV/EBITDA (Screener, leases in EV) on ${ASOF_TXT} vs their medians since 1-Apr-2022: ${USED.map(drTxt).join(', ')}; median ${pc1(sectorEv)}. Excluded: Sapphire itself; ${EXCL.map(s => `${shortName(s)} (EBITDA negative at the start of the window: ${evCount(s)} of ${weeks} weeks; ${pc1(drW[s])})`).join('; ')}. Set as in our Jubilant FoodWorks and Devyani reports. **The median peer is Devyani, the merger partner** (ex-Devyani row below)`, `× ${kEv.toFixed(3)}`],
      ['5. The merger', `Since 1-Jan-2026 the stock has followed 1.77 Devyani shares and its own forward multiple has been ${n1(HEVM.med)}x (median). The rule is applied as written, on Sapphire's own numbers; the swap value is a cross-check (merger chapter), as in our ACC report`, 'No adjustment'],
      ['6. Growth vs the street', `The street's 20-22x after-rent multiples sit on similar EBITDA (Motilal Oswal FY28E ₹384 cr after rent vs our ₹${n0(preEbitda[1])} cr)`, 'No adjustment (§7c); see sensitivity'],
      ['7. Peers', `QSR peer median trailing EV/EBITDA ${n1(peerEv)}x; Sapphire ${n1(P.SAPPHIRE.evEbitda)}x trailing (Screener)`, 'Below peers on trailing numbers'],
      ['8. Returns vs cost of capital', 'Screener ROCE 4% in FY26 (10% at the FY23 peak) against an ~11.6% cost of capital: returns do not justify a premium', 'No adjustment (§7c); the DCF cross-check shows it'],
      ['9. Result (nearest half-turn)', `${n1(HEV.med)}x × ${kEv.toFixed(3)} = ${n1(HEV.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep28)} cr**`],
      ['10. Bull / bear', `75th / 25th percentile forward EV/EBITDA with the move (${n1(HEV.p75)}x / ${n1(HEV.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
    ], source: `Screener.in prices to ${ASOF_TXT}; Screener EBITDA and balance sheets; AR FY26 note 6; GAM estimates for FY27-28E; peers' Screener EV/EBITDA series` } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case, ₹ crore)', head: ['Part', 'Metric', 'Multiple', 'Value (₹ cr)', '₹ per share'], wide: [0], rows: [
      ...SP.map(p => [p.name, p.metric != null ? n0(p.metric) : '–', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.value / shares)]),
      { hl: true, cells: [`**Equity value / target (₹${n2(rawTp)} before rounding to ₹5)**`, '', '', `**${n0(V.sotp.equity)}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net cash: cash, mutual funds and term deposits less lease liabilities and borrowings, average of Mar-28E and Mar-29E. Unrounded upside ${pc1(rawUp)}; the rating does not turn on the rounding.` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2022: median ${n1(HEV.med)}x; ${n1(evNow)}x FY28E now`, unit: 'EV (incl. leases) ÷ next full-year EBITDA (x)', x: X.fwdEvChart.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEvChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }, { v: Math.round(HEV.med * 10) / 10, text: `Median ${n1(HEV.med)}x`, color: '#8c8c8c' }], source: 'Screener.in weekly prices and EBITDA; FY27-28E GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA SOTP (target)', 'P/E', 'DCF', 'Swap value at Devyani\'s price', 'Street median (post-Q1)', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), Math.round(SW.atMkt), Math.round(medTp), Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA SOTP (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA (SOTP)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr, net debt incl. leases ₹${n0(-netCashSep28)} cr`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2((F.eps[1] + F.eps[2]) / 2)}`, `${peMULT.base}x (Jubilant FoodWorks' derived forward P/E)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E (lease principal as capex), discount rate {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** The P/E and the DCF sit well below the price; the swap value sits above the target. Sapphire's own P/E history is unusable, so we test its earnings at Jubilant FoodWorks' derived ${peMULT.base}x forward P/E: Sep-28E EPS of ₹${n2((F.eps[1] + F.eps[2]) / 2)} is worth ₹${n0(mv('pe').value)}. The DCF (${n1(V.ke)}% discount rate, 5.5% terminal growth, EBITDA margin fading up to 18%) gives ₹${n0(mv('dcf').value)}: store and lease spending absorb most of the EBITDA for years. **At ₹${n2(price)} the stock is on ${n1(evSepNow)}x Sep-28E EBITDA, almost exactly the ${evMULT.base}x the rule gives, so there is little upside on Sapphire's own numbers.** The rating is sensitive to the peer set: ${nBuyRows} of the nine alternative derivations below give a BUY, including the one that leaves out Devyani, whose de-rating sets the sector median.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)', 'vs CMP', 'Rating it would imply'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, sub-windows, other peer sets, street multiples and the pending merger are shown, not added to the base. Values before rounding to ₹5.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${evMULT.bull}x (75th percentile, with the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep28)} cr.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${evMULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net debt incl. lease liabilities at Mar-27 (negative = debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months)**', '**₹{{dcf.blend.methods.2.value|n1}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. The engine discounts at one rate: beta 0.85 sets it at ~11.6%, our cost of capital with lease liabilities at ~17% of enterprise value.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'r / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed QSR peers (and the retail set used for sensitivity)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'Median since Apr-2022 (x)', 'vs median', 'ROE'], rows: [...PEERS, ...RET.map(s => P[s])].map(p => [p.symbol === 'SAPPHIRE' ? '**Sapphire**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : RET.includes(p.symbol) ? ' (retail, sensitivity)' : ''), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', MEDW[p.symbol] ? n1(MEDW[p.symbol]) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing EV/EBITDA (leases in EV) at the NSE close on ${ASOF_TXT}; medians 1-Apr-2022 to ${ASOF_TXT}. P/E is not shown: Sapphire, Devyani and Westlife earn close to nothing.` } },
  ],
};

module.exports = { street, valuation };
