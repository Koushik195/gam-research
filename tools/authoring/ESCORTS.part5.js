// Escorts Kubota report, part 5: the street and the valuation (P/E on Sep-28E EPS; own forward median since Apr-2021 on
// EPS before one-offs and the company's share count x the auto-OEM peers' move vs five-year medians; EV/EBITDA and DCF
// cross-checks; scenarios; peers).
const X = require('./ESCORTS.ctx');
const { D, F, n0, n1, pc, pc1, price, mv, OWN, OWNCO, FM, byFyMed, exTrough, sectorDr, sectorDrAll, k, kTrac, tracDr, kAll, derate5, MED5, P, PEERS, USED, EXCL, PEER_SYMS, shortName,
  MULT, SENS, epsSep, evMed, evP25, evMULT, evNowS, ebitdaSep28, rating, ST, POSTQ1, medTp, medTpAll, medStreetPe, ASOF_TXT, fwdNow, trailPeRep, trailExPe, trailExEps, exPeCash, netCashSh } = X;
const r10 = v => Math.round(v / 10) * 10;
const at = m => n0(r10(m * epsSep.base));
const drTxt = s => `${shortName(s)} ${pc(derate5[s])}`;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three post-Q1 targets (₹2,869-3,400), all on P/E; most say "fairly valued"`,
  blocks: [
    { p: `Three brokers published after the Q1FY27 results: Motilal Oswal (Neutral, ₹3,348, ~24x FY28E), JPMorgan (Hold, ₹3,400) and BOB Capital Markets (Sell, ₹2,869, 20x Jun-28E, its long-term mean). Their median target, ₹${n0(medTp)}, is ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close; they were set when the stock was ~₹3,136, and it fell 13% by 30 September with the rest of the sector. Earlier in 2026, Axis (Hold, ₹3,530, 26x FY28E), Kotak (Add, ₹3,400), Macquarie (Buy, ₹3,485) and Geojit (Accumulate, ₹3,090). All three brokers that disclose a method use P/E on FY28E-type earnings (median ${medStreetPe}x); none uses EV/EBITDA or a sum of the parts. In Aug-Sep 2026, 19 analysts were split 5 buy, 9 hold, 5 sell. Bloomberg consensus EPS (4-Aug-2026) was ₹124.1 (FY27E) and ₹140.9 (FY28E), in line with ours.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'GAM Research, drawing on broker notes (Motilal Oswal 3-Aug-2026, BOB Caps 4-Aug-2026, Axis 8-May-2026) and company disclosures' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdNow)}x FY28E`,
  blocks: [
    { h: 'How the street values Escorts Kubota' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Implied on our Sep-28E EPS'], rows: [
      ...ST.map(s => [s.broker, s.date, s.rating, n0(s.tp), s.metric || 'n.d.', s.multiple || '–', s.on || '–', `${n1(s.tp / epsSep.base)}x`]),
      { hl: true, cells: ['**GAM Research**', '30-Sep-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', `**${MULT.base}x**`] },
    ], source: 'Motilal Oswal and BOB Caps PDFs; Axis Securities PDF; Kotak Securities one-pager; Investing.com (JPMorgan, Macquarie rows); Trendlyne (Geojit). n.d. = not disclosed. Notes published after 30-Sep-2026 are excluded.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule: start from the stock's own one-year-forward P/E (price ÷ next full year's EPS) since Apr-2021, leaving out trough years, and adjust for how far the sector trades from its five-year medians on the valuation date. Two adjustments are needed for Escorts. First, one-offs are large (FY26's railway gain alone was ₹91 a share), so we use EPS before one-offs. Second, the share count: until FY24, 2.14 cr shares sat in the company's own welfare trust; the company's EPS excludes them, Screener's does not. On Screener's EPS the forward median is ${n1(FM.median)}x; on the company's reported EPS ${n1(OWNCO.med)}x (pulled down by FY26's gains); on the company's EPS before one-offs ${n1(OWN.med)}x. We use the last. No year qualifies as a trough (lowest forward EPS: FY23 ₹${n1(X.eh('FY23').exEps)}, 69% of FY21's).` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history (Apr-2021 to 30-Sep-2026)', `Forward P/E on the house grid (every fifth weekly close), EPS before one-offs on the company's share count: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x, range ${n1(OWN.min)}-${n1(OWN.max)}x, ${OWN.n} points). By forward year: ${byFyMed.map(v => `${v.fy} ${n1(v.med)}x`).join(', ')}. Trough years: ${exTrough.length ? exTrough.join(', ') : 'none'}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move (five-year)', `Auto-OEM peers' trailing P/E at the ${ASOF_TXT} close vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sectorDr)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${pc(derate5[s])})`).join(', ')}; with it ${pc1(sectorDrAll)}. Escorts itself (${pc(derate5.ESCORTS)}) is not in the set.`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: own median, no sector move (${n1(OWN.med)}x). Bear: 25th percentile × the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Growth vs the price', `EPS before one-offs grows ~${Math.round((Math.pow(F.eps[2] / X.eh('FY26').exEps, 1 / 3) - 1) * 100)}% a year FY26-29E (₹${n0(X.eh('FY26').exEps)} → ₹${n0(F.eps[2])}), flat in FY27E. ${MULT.base}x is a mid-cycle multiple for a cyclical, not a growth premium.`, 'Shown, not applied'],
      ['6. Returns', `ROE {{F.roe.1|pct}} in FY28E vs a 12.5% cost of equity: the cash pile (~₹${n0(netCashSh)} a share) earns less than it costs. Ex cash, the business trades at ~${n1(exPeCash)}x FY28E operating earnings.`, 'Shown, not applied'],
    ], source: `Screener.in prices to ${ASOF_TXT}; AR FY22-FY26 (EPS notes, one-offs); GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: 'Forward P/E (EPS before one-offs) since 2021', unit: 'Price ÷ next full-year EPS (x)', x: X.exSeries.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.exSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; company EPS before one-offs; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA: the stock's own one-year-forward EV/EBITDA since Apr-2021 (EV = market value less net cash at the last year-end) had a median of ${n1(evMed)}x (25th percentile ${n1(evP25)}x); moved by the same ${pc1(sectorDr)}: ${evMULT.base}x Sep-28E EBITDA, worth ₹${n0(mv('ev').value)} (${pc(mv('ev').vsTarget)} vs the target). It trades at ~${n1(evNowS)}x FY28E EBITDA now. The DCF gives ₹${n0(mv('dcf').value)} (${pc(mv('dcf').vsTarget)}), below the price: on a 12.5% cost of equity and a 12.5% long-run margin, ten years of cash flow do not support the price. Our target therefore rests on the market paying its own usual multiple for this cyclical, not on intrinsic cash flows. That is the main weakness of the call.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Company reported EPS (one-offs included)', `${n1(OWNCO.med)}x × ${k.toFixed(3)} = ${SENS.company}x`, at(SENS.company)],
      ['Screener EPS (house forwardMedian; welfare-trust shares in the count)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${SENS.screener}x`, at(SENS.screener)],
      ['Tractor sub-set: M&M\'s move only', `${n1(OWN.med)}x × ${kTrac.toFixed(3)} (M&M ${pc1(tracDr)}) = ${SENS.tractor}x`, at(SENS.tractor)],
      ['Full auto set incl. Bajaj Auto', `${n1(OWN.med)}x × ${kAll.toFixed(3)} = ${SENS.all}x`, at(SENS.all)],
      ['No sector move (bull multiple)', `${MULT.bull}x on base earnings`, at(MULT.bull)],
      ['Street median target (post-Q1)', `₹${n0(medTp)} = ${n1(medTp / epsSep.base)}x our Sep-28E EPS`, n0(medTp)],
      ['Escorts\' own move (−39% vs its five-year trailing median)', 'Not applied: trailing P/E is distorted by the railway gain until Jun-2026 and the house rule does not blend in the stock\'s own de-rating', '–'],
    ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, sub-sets and growth or returns views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Tractors +{{as.volume.growth.0|n1}}% / +{{as.volume.growth.1|n1}}% / +{{as.volume.growth.2|n1}}%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, de-rated).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed auto peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ESCORTS' ? '**Escorts Kubota**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate5[p.symbol] != null ? pc(derate5[p.symbol]) : '–', n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (M&M and TVS standalone). Escorts' trailing P/E is on Screener's TTM EPS (₹${n0(X.trailEpsRep)}, ${n1(trailPeRep)}x); before one-offs ~₹${n0(trailExEps)} (${n1(trailExPe)}x). Its EV/EBITDA on Screener counts treasury investments inside EV.` } },
  ],
};

module.exports = { street, valuation };
