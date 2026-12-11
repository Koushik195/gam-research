// Gallantt Ispat report, part 5: the street and the valuation (EV/EBITDA on Sep-28E plus net cash at Sep-27E; P/E and DCF
// cross-checks; scenarios; peers). Own forward EV/EBITDA median from 1-Apr-2021 × the steel set's move vs five-year
// medians (§4, §7c; set of JSWSTEEL.ctx.js). Regime break since 2024 shown as a sensitivity row (1-Dec rule).
const X = require('./GALLANTT.ctx');
const { D, F, A, b, n0, n1, pc, pc1, price, mv, OWN, POST, POSTMULT, evByCal, sectorMv, k, evMove, peMove, evMoveB, PEERS, USED, MID, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nc27, atMult, r5, ICD } = X;
const mvList = (list, m = evMove) => list.map(s => `${shortName(s)} ${pc1(m[s])}`).join(', ');
const at = (m, eb, nc) => n0(atMult(m, eb, nc));
const mAt = mvv => half(OWN.med * (1 + mvv / 100));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no institutional coverage we could date; the method follows the steel sector',
  blocks: [
    { p: `We found no broker note on Gallantt with a dated target that stood on ${ASOF_TXT}. Trendlyne lists no research reports. One aggregator page (updated 19-Jun-2026) shows "JM Financial Neutral ₹880" and "Kotak Securities Neutral ₹811", with no dates, methods or links; we could not find either note, so we do not use them. A US data site shows one unnamed analyst at Hold, ₹675, without a date we could verify. Gallantt held its first earnings call only on 6-May-2026, hosted by Ashika Institutional Equities, which published no target we could find. The callers on both calls were individual investors and family offices. **Method:** with no stock-specific street method, we follow the sector. Brokers value Indian steel on EV/EBITDA on FY28E (our JSW Steel report; Shyam Metalics' brokers use 6.5-10x), so that is our primary method, with P/E and DCF as cross-checks.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Company filings and calls as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. EV = price × 24.13 cr shares (the merged count throughout: old Gallantt Metal shares carried over one for one, and the market priced the merger from the Sep-2021 NCLT order) + borrowings − cash − investments at the latest published March book (the merged Mar-21 book from AR FY22 until Mar-22; the ₹${ICD} cr of ICDs netted from the Mar-26 book). EBITDA = the next full year's operating EBITDA (Screener; our FY27E-28E for recent dates). ${OWN.n} weekly points. No trough years: FY23-24 was a downturn for steel prices, but Gallantt's EBITDA kept rising (₹296 / 364 / 448 cr in FY22-24) as its pellet plant came in.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history from Apr-2021', `Forward EV/EBITDA median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). Median by calendar year: ${Object.entries(evByCal).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Steel set of our JSW Steel report. Trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${mvList(USED)}; median ${pc1(sectorMv)}. Excluded as distorted: Jindal Steel (${pc1(evMove.JINDALSTEL)}) and Lloyds Metals (${pc1(evMove.LLOYDSME)}); the full six-name set gives ${pc1(SENSMV.all)}. Gallantt itself: ${pc1(evMove.GALLANTT)}`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median. Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime break (flag)', `The stock re-rated after the 2023 pellet plant: median ${n1(POST.med)}x since 1-Jan-2024 (${POST.n} points), × the same set's move over that window (${pc1(SENSMV.brk)}: ${mvList(USED, evMoveB)}) = ${POSTMULT}x`, 'Sensitivity row (1-Dec rule: publish on the rule as written); EPS did not break up from a loss, so the turnaround rule does not apply'],
      ['6. Peers and street', `Steel majors ${n1(PEERS.find(p => p.symbol === 'TATASTEEL')?.evEbitda)}-${n1(PEERS.find(p => p.symbol === 'JSWSTEEL')?.evEbitda)}x trailing; mid-cap integrated peers ${MID.map(s => `${shortName(s)} ${n1(PEERS.find(p => p.symbol === s)?.evEbitda)}x`).join(', ')}; Shyam Metalics' brokers 6.5-10x FY28E`, 'Our multiple sits at the low end; shown, not applied'],
      ['7. Growth and returns', `EBITDA CAGR FY26-29E ${n1((Math.pow(F.ebitda[2] / A.ebitda[b], 1 / 3) - 1) * 100)}%; ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} vs a ~13% cost of equity`, 'Returns at or below the cost of capital do not argue for a premium; not applied (§7c)'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR FY22 (merged FY21); GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(Math.abs(p.metric))} cr Sep-28E` : `₹${n0(p.metric)} cr`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', `EBITDA ₹${n0(ebSep)} cr`, '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net cash at Sep-27E = ½ Mar-27E + ½ Mar-28E (negative = net debt), ICDs at book. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-35E, discount rate {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA from Apr-2021: median ${n1(OWN.med)}x; ${n1(POST.med)}x since 2024`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; AR FY22; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', `Post-2024 window ${POSTMULT}x`, 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), atMult(POSTMULT), price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks say.** **P/E:** own forward P/E from Apr-2021 (FY22 EPS on the merged share count) has a median of ${n1(PEOWN.med)}x with ${peTroughFy.length ? `${peTroughFy.join(', ')} left out` : 'no trough years'}; × the steel set's P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. The house function on Screener's raw EPS gives ${n1(FM.median)}x, because it treats FY23-24 as troughs against the pre-merger FY22 EPS of ₹21.62 (the old 8.13 cr share count); on all points it gives ${n1(FM.medianAll)}x, close to ours. **DCF:** ₹${n0(mv('dcf').value)}: at a 13.1% cost of equity, ₹2,300 cr of capex over FY27-29E and a margin fading to 16%, the cash flows do not support today's price either. All three methods land at roughly ₹170-250, against a price of ₹${n0(price)}.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['**Regime break: own window since 1-Jan-2024 × same-window steel move**', `${n1(POST.med)}x × ${(1 + SENSMV.brk / 100).toFixed(3)} → ${POSTMULT}x`, `**${at(POSTMULT)}**`],
      ['Since-2024 median, no move', `${n1(POST.med)}x → ${half(POST.med)}x`, at(half(POST.med))],
      ['Steel set plus mid-cap integrated peers (Shyam, Sarda, Godawari)', `${pc1(SENSMV.withMid)} → ${mAt(SENSMV.withMid)}x (mid-caps alone ${pc1(SENSMV.mid)}: ${mvList(MID)})`, at(mAt(SENSMV.withMid))],
      ['Shyam Metalics\' brokers\' range on our EBITDA: 6.5x / 7.5x / 10x', 'Mid-cap integrated steel as the street values it', `${at(6.5)} / ${at(7.5)} / ${at(10)}`],
      ['Without the ICDs in net cash', `−₹${ICD} cr (borrower: the group's real-estate partner)`, at(MULT.base, ebSep, nc27 - ICD)],
      ['Mines on time at management\'s ₹2,000/t', '+₹150 cr of FY29E EBITDA (the rest of the ₹2,000/t), i.e. +₹75 cr on Sep-28E', at(MULT.base, ebSep + 75)],
      ['What the price implies', `${n0(price)} × ${n1(shares)} cr = ₹${n0(price * shares)} cr equity; + Sep-27E net debt = EV ₹${n0(price * shares - nc27)} cr`, `${n1((price * shares - nc27) / ebSep)}x Sep-28E EBITDA`],
    ], source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, sub-sets, other windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (the stock's own 25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-35E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (ICDs and investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity 13.1% (beta 1.1); debt is small.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'GALLANTT' ? '**Gallantt Ispat**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : MID.includes(p.symbol) ? ' (sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. Gallantt at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
