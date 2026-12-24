// SPR Auto Technologies report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the
// stock's own forward P/E history and the auto-component de-rating; post-break windows as flagged sensitivity rows;
// EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./SHRIPISTON.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, FM, fmP25, fmP75, buckets, sectorDr, sectorDrAll, k, derate, P, PEERS, USED, EXCL, shortName,
  MULT, epsSep, evMed, evMULT, evConv, ttmEbitda, ebitdaSep28, rating, ST, medTp, ASOF_TXT, medOf, postBreak, derateWin, multPost, last12, derate12, mult12, MED5, shortDate } = X;
const r10 = v => Math.round(v / 10) * 10;
const drTxt = s => `${shortName(s)} ${pc1(derate[s])}`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const peerPe = medOf(USED.map(s => P[s].pe));
const at = m => n0(r10(m * epsSep.base)), up = m => pc((r10(m * epsSep.base) / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys, ₹4,850-6,150 (median ₹${n0(medTp)}) on 25-30x forward EPS`,
  blocks: [
    { p: `Two brokers had targets standing on ${ASOF_TXT}. Motilal Oswal initiated on 24-Sep-2026 with Buy and ₹6,150 (30x Sep-28E EPS; bull 35x, bear 25x), arguing that the piston franchise is "stronger for longer" and the new businesses will reach ~40% of legacy revenue by FY29E. Emkay (Buy, ₹4,850, 25x FY28E) wrote after the Q4FY26 results in May, before Q1FY27 and the QIP; we found no later Emkay note dated on or before ${ASOF_TXT}. Median target ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Both use **P/E on one-year-forward EPS**. We found no bear.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes as cited; company presentations and calls; Screener.in; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return s.method === 'P/E' && m ? at(+m[1]) : '–'; };
const sens = [
  ['**Post-break window (flagged):** own forward P/E since Apr-2024 only, after the shareholder base widened and the acquisitions began', `Median ${n1(postBreak)}x × peers' move vs their own medians over the same window (${pc1(derateWin)}) = ${multPost}x`, `${at(multPost)} (${up(multPost)})`],
  ['**Last twelve months (flagged)**', `Median ${n1(last12)}x since Oct-2025 × same-window peer move (${pc1(derate12)}) = ${mult12}x`, `${at(mult12)} (${up(mult12)})`],
  ['No sector de-rating', `${MULT.bull}x on base EPS`, at(MULT.bull)],
  ['Sector de-rating including all eleven peers', `${pc1(sectorDrAll)} instead of ${pc1(sectorDr)}`, at(X.half(FM.median * (1 + sectorDrAll / 100)))],
  ['SPR\'s own re-rating (not blended, §7c)', `Trailing P/E ${n1(P.SHRIPISTON.pe)}x vs its five-year median ${n1(MED5.SHRIPISTON)}x (${pc1(derate.SHRIPISTON)})`, at(X.half(FM.median * (1 + derate.SHRIPISTON / 100)))],
  ['Street multiple: MOSL 30x Sep-28E', '30x on our Sep-28E EPS', at(30)],
  ['Street multiple: Emkay 25x', '25x on our Sep-28E EPS', at(25)],
  ['Growth premium (PEG-style)', `EPS growth ~${Math.round(X.epsCagrFwd)}% a year FY26-29E, below the ~43% a year of FY21-26 that the history already includes`, 'not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values SPR' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS (post-QIP shares).' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple, s.on, ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'An excellent legacy business and lower-return acquisitions, priced at roughly twice the stock\'s own forward multiple since 2021'] },
    ], source: 'Motilal Oswal PDF (via InvestmentGuruIndia, 24-Sep-2026); Emkay summary (InvestmentGuruIndia, 14-May-2026); Trendlyne research list' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E', `Price ÷ next full-year EPS since Apr-2021: median ${n1(FM.median)}x (25th-75th percentile ${n1(fmP25)}-${n1(fmP75)}x); no trough years. By forward year: ${buckets.map(x => `${x.fy} ${n1(x.med)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. Regime break (1-Dec rule)', `The stock re-rated from ~5x forward in 2022 to ${n1(X.fwdNow)}x as shareholders rose from 3,043 (Mar-23) to 54,998 (Jun-26) and the acquisitions began. The turnaround exception does not apply (FY21 EPS was ₹${n1(X.eps21)}, not a loss). We publish on the rule and show the post-Apr-2024 window (${multPost}x) as a flagged sensitivity`, 'No change to the base; see sensitivities'],
      ['3. Sector de-rating', `Auto-component peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sectorDr)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(':')[0].toLowerCase()})`).join('; ')}; with them ${pc1(sectorDrAll)}. SPR itself (${pc1(derate.SHRIPISTON)}) is not used`, `× ${k.toFixed(3)}`],
      ['4. Growth vs the street', `MOSL's 30x comes with ~21% PAT growth FY26-29E; ours is ~${Math.round(X.epsCagrFwd)}% EPS growth`, 'No adjustment (§7c); see sensitivity'],
      ['5. Peers', `Peer median trailing P/E ${n1(peerPe)}x; SPR ${n1(P.SHRIPISTON.pe)}x trailing. Peers have traded at these levels for years; SPR's own five-year median is ${n1(MED5.SHRIPISTON)}x`, P.SHRIPISTON.pe < peerPe ? 'SPR below the peer median, but well above its own history: peers are not used for the level (§7c)' : 'SPR above the peer median: no support for a premium'],
      ['6. Returns', 'ROE ~16-17% forecast vs a 12.5% cost of equity; Screener ROCE down from 28% (FY24) to 21% (FY26)', 'Supports no premium'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no de-rating (${n1(FM.median)}x). Bear: 25th-percentile forward P/E, de-rated (${n1(fmP25)}x × ${k.toFixed(3)}); the 25th percentile sits in the pre-break years, so the bear is mechanically low`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; tools/authoring/valuation-blend.js forwardMedian; GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: `Forward P/E since 2021: median ${n1(FM.median)}x; ${n1(postBreak)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: FM.series.map(x => x[0]), series: [{ name: 'Forward P/E', values: FM.series.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: FM.median, text: `Median ${n1(FM.median)}x`, color: '#8c8c8c' }], source: 'Screener.in prices and EPS; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'P/E, post-break window', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), r10(multPost * epsSep.base), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: ${evMULT.base}x is SPR's ${n1(evMed)}x median trailing EV/EBITDA since 2021, cut by the same ${Math.abs(sectorDr).toFixed(1)}% de-rating and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${evConv.toFixed(3)}). It agrees with the P/E value. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 5% terminal growth with margins fading to 17.5%: higher than the multiples because it gives the legacy cash flows a long life, but still a third below the price. Only the street's 25-30x, or the stock's own last-twelve-month multiple, gets near today's price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec regime-break rule, post-break windows, the stock\'s own re-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector de-rating).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, de-rated; pre-break levels).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash at Mar-27 (incl. the QIP money, less NCDs and leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27, post-QIP)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. The cost of equity is used as the discount rate (debt is small against enterprise value).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed auto-component peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SHRIPISTON' ? '**SPR Auto Tech**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), p.revenue ? n0(p.revenue) : 'Dec year', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', derate[p.symbol] != null ? pc(derate[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Schaeffler reports on December years.` } },
  ],
};

module.exports = { street, valuation };
