// Graphite India report, part 5: the street and the valuation (EV/EBITDA on Sep-28E plus net cash at Sep-27E and the
// GrafTech stake at market less 20%; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median from
// 1-Apr-2021 on EBITDA before inventory write-downs × the steel set's move vs five-year medians (§4, §7c).
const X = require('./GRAPHITE.ctx');
const { D, F, n0, n1, pc, pc1, price, mv, OWN, REP, BRK, evByFy, evTroughFy, sectorMv, k, evMove, peMove, evMoveB, PEERS, USED, CLOSE, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nc27, GTADJ, atMult, r5 } = X;
const dt = s => s.split('-').reverse().join('-');
const mvList = (list, m = evMove) => list.map(s => `${shortName(s)} ${pc1(m[s])}`).join(', ');
const at = (m, eb, nc) => n0(atMult(m, eb, nc));
const mAt = mvv => half(OWN.med * (1 + mvv / 100));
const E = D.street.emkayEstimates;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys we can date; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Coverage is thin. Two targets stood on ${ASOF_TXT} that we could date: Emkay Global (Buy, ₹1,050, 15-Sep-2026, raised from ₹900 after a non-deal roadshow with the chairman) and Jefferies (Buy, ₹805, 9-Jun-2026, known only from consensus aggregators). The median is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Emkay, the only broker whose method we can read, uses EV/EBITDA: 13.5x Sep-27E EBITDA (~₹1,232 cr), plus ₹3,544 cr of net cash and the GrafTech stake. Trendlyne lists no other dated broker report since Jun-2023 (ICICI Direct); an undated three-analyst consensus of ~₹854-875 on aggregator pages is not counted.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Company filings and broker notes as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA plus net cash gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Graphite India' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA + net cash + GrafTech at market less 20%**', `**${MULT.base}x**`, '**Sep-28E**', 'A recovery is under way and largely in the price'] },
    ], source: 'Emkay notes (PDF, 4-Aug and 15-Sep-2026); Jefferies via StockAnalysis/MarketScreener consensus listings; GAM Research' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple since Apr-2021, leave out trough years, then apply the sector's move against its five-year medians. The street uses EV/EBITDA, so we measure that: EV (price × 19.54 cr shares + borrowings − cash − investments at the latest published March book; the ~₹790 cr land-sale cash netted until the Mar-24 book showed it) divided by the next full year's operating EBITDA. Because GIL's reported EBITDA in FY24-FY26 is moved by inventory write-downs (−₹292 cr) and their release (+₹215 cr, +₹66 cr), we use EBITDA before those entries (PLAYBOOK §4 one-offs). On that basis ${evTroughFy.join(', ')} are trough years (forward EBITDA below half the best of the previous three), leaving ${OWN.n} weekly points: the forward years FY23, FY27E and FY28E.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history from Apr-2021', `Forward EV/EBITDA median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year (EBITDA before write-downs): ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${v.trough ? 'trough' : n1(v.med) + 'x'} (₹${n0(v.eb)} cr)`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Steel set of our JSW Steel report (HEG, the only electrode peer, is below the three-name minimum, so the set is widened to the EAF-steel customers). Trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${mvList(USED)}; median ${pc1(sectorMv)}. Excluded as distorted: Jindal Steel (${pc1(evMove.JINDALSTEL)}) and Lloyds Metals (${pc1(evMove.LLOYDSME)}); the full set gives ${pc1(SENSMV.all)}. GIL itself: ${pc1(evMove.GRAPHITE)}`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median. Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiple', 'Emkay 13.5x Sep-27E', 'Close to ours; shown, not applied'],
      ['6. Growth and returns', `EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr; ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} vs a ~13.1% cost of equity`, 'Returns below the cost of equity do not argue for a premium; not applied (§7c)'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR FY24-FY26 write-down notes; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(Math.abs(p.metric))} cr Sep-28E` : p.adj ? '9.79% at Emkay\'s 15-Sep value less 20%, less book' : `₹${n0(p.metric)} cr`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', `Consolidated EBITDA ₹${n0(ebSep)} cr`, '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net cash at Sep-27E = ½ Mar-27E + ½ Mar-28E, investments at book. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-35E, discount rate {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA (before write-downs), non-trough weeks: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evKept.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evKept.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; AR FY24-26; GAM. Weeks with a trough forward year (FY24-26) are left out.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks say.** **P/E:** own forward P/E since Apr-2021 on EPS before exceptional items, leaving out ${peTroughFy.join(', ')} as trough years, has a median of ${n1(PEOWN.med)}x (the house function on reported EPS gives ${n1(FM.median)}x); × the steel set's P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. **DCF:** ₹${n0(mv('dcf').value)}: on a mid-cycle 19% margin and heavy working capital (inventory ~300 days), free cash flow stays thin; it values the business well below the market and is the cautious end of our range.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Reported EBITDA (no write-down strip): only FY24 a trough', `Own median ${n1(REP.med)}x (${REP.n} weeks) × ${k.toFixed(3)} → ${half(REP.med * k)}x: high multiples of FY25-26's flattered EBITDA applied to recovered EBITDA`, at(half(REP.med * k))],
      ['Recovery window only (since Apr-2025) × same-window steel move', `${n1(BRK.med)}x × ${(1 + SENSMV.brk / 100).toFixed(3)} (${mvList(USED, evMoveB)}) → ${half(BRK.med * (1 + SENSMV.brk / 100))}x`, at(half(BRK.med * (1 + SENSMV.brk / 100)))],
      ['HEG alone as the sector move', `${pc1(SENSMV.heg)}: HEG's trailing multiple is on trough EBITDA, so its "move" measures the cycle, not a re-rating`, at(mAt(SENSMV.heg))],
      ['Steel set plus HEG', `${pc1(SENSMV.withHeg)} → ${mAt(SENSMV.withHeg)}x`, at(mAt(SENSMV.withHeg))],
      ['Emkay multiple on our EBITDA: 13.5x', 'Street multiple', at(13.5)],
      ['Emkay EBITDA (Sep-28E ~₹1,232 cr) at our multiple', `₹${n0((E.ebitda[1] + E.ebitda[2]) / 2)} cr`, at(MULT.base, (E.ebitda[1] + E.ebitda[2]) / 2)],
      ['Anode plan funded from cash (₹34.5 bn, valued at nil until it earns)', 'Net cash −₹3,450 cr', at(MULT.base, ebSep, nc27 - 3450)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, other windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x; GrafTech at market.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (own 25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-35E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity 13.1% (beta 1.1; net cash).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: steel set and HEG', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'GRAPHITE' ? '**Graphite India**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : CLOSE.includes(p.symbol) ? ' (sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. HEG's market value uses its current share count. GIL at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
