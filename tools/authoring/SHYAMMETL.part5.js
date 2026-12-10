// Shyam Metalics and Energy report, part 5: the street and the valuation (EV/EBITDA on Sep-28E plus net cash at Sep-27E,
// less minorities; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median from 1-Oct-2021 × the steel
// set's move vs five-year medians (§4, §7c; set of JSWSTEEL.ctx.js).
const X = require('./SHYAMMETL.ctx');
const { D, F, n0, n1, pc, pc1, price, mv, OWN, SINCE_LIST, L2, evByFy, sectorMv, k, evMove, peMove, PEERS, USED, MID, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, medPost, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nc27, MINOR, atMult, r5 } = X;
const dt = s => s.split('-').reverse().join('-');
const mvList = (list, m = evMove) => list.map(s => `${shortName(s)} ${pc1(m[s])}`).join(', ');
const at = (m, eb, nc) => n0(atMult(m, eb, nc));
const mAt = mvv => half(OWN.med * (1 + mvv / 100));
const coNetCash = 378 - 683; // company definition (liquid investments only) vs balance sheet at Mar-26

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all Buy but one; median target ₹${n0(medTp)}, ₹${n0(medPost)} for the post-Q1 notes`,
  blocks: [
    { p: `Seven targets stood on ${ASOF_TXT} that we could date: five issued after the Q1FY27 results (23-Jul-2026), one from Apr-2026 (Geojit) and one from Dec-2025 (ICICI Securities, already reached). Six are Buy and one Hold (Nuvama). The median is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); the post-Q1 median is ₹${n0(medPost)}. Every broker that discloses a method uses EV/EBITDA: JM Financial 7.5x FY28E plus 30% of capital work in progress, ICICI Securities 7.0x FY28E, Nuvama 6.5x FY27E (Jul-2025) and Jefferies ~10x FY27E (initiation, Nov-2025). ${D.street.notCounted.join(' ')} The stock ran from ~₹956 (JM's note, 17-Jun) to ₹1,100 by mid-September, so several targets were close to being met by the as-of date.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Company filings and calls as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt and minorities gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Shyam Metalics' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'A good operator; the price already pays for growth that needs ₹9,580 cr of capex'] },
    ], source: 'Broker notes (JM Financial and Nuvama PDFs) and press reports of the notes (23-Jul-2026 summary; Nov-2025 and Dec-2025 reports); GAM Research' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street uses EV/EBITDA, so we measure that: EV (price × shares, 25.51 cr until the Jan-2024 QIP and 27.91 cr after, + borrowings − cash − investments + minorities at the latest published book; IPO and QIP cash netted until the next book showed it) divided by the next full year's operating EBITDA (Screener; our FY27E-28E for recent dates). Shyam listed on 24-Jun-2021, so we skip the IPO months and start on 1-Oct-2021, which is also the window of the peers' five-year medians. ${OWN.n} weekly points; no trough years.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history from Oct-2021', `Forward EV/EBITDA median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Steel set of our JSW Steel report. Trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${mvList(USED)}; median ${pc1(sectorMv)}. Excluded as distorted: Jindal Steel (${pc1(evMove.JINDALSTEL)}) and Lloyds Metals (${pc1(evMove.LLOYDSME)}); the full six-name set gives ${pc1(SENSMV.all)}. Shyam itself: ${pc1(evMove.SHYAMMETL)}`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median. Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', '6.5-7.5x (Nuvama, ICICI Securities, JM Financial); ~10x (Jefferies)', 'Our multiple sits inside the range; shown, not applied'],
      ['6. Growth and returns', `EBITDA CAGR FY26-29E ${n0((Math.pow(F.ebitda[2] / F.ebitda[0] * F.ebitda[0] / X.A.ebitda[X.b], 1 / 3) - 1) * 100)}%; ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} vs a ~12.8% cost of equity`, 'Returns near the cost of capital do not argue for a premium; not applied (§7c)'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR FY24-FY26 for minorities; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(Math.abs(p.metric))} cr Sep-28E` : p.adj ? 'Book value, Mar-2026' : `₹${n0(p.metric)} cr`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', `Consolidated EBITDA ₹${n0(ebSep)} cr`, '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. One multiple on every product line = ${MULT.base}x consolidated EBITDA. Net cash at Sep-27E = ½ Mar-27E + ½ Mar-28E (negative = net debt). Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-35E, discount rate {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA from Oct-2021: median ${n1(OWN.med)}x; ${n1(L2.med)}x over the last two years`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; AR FY24-26; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks say.** **P/E:** own forward P/E from Oct-2021, leaving out ${peTroughFy.join(' and ')} as trough years (forward EPS below half the FY22 peak), has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the steel set's P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. **DCF:** ₹${n0(mv('dcf').value)}, a little above the price: it credits the FY29-35 growth from the projects being paid for now (revenue growth fading to 9%, margins to 15%), which our 12-month multiple only partly sees. We treat it as the bull end of fair value, not the base.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Since listing (24-Jun-2021) × same-window peer move', `${n1(SINCE_LIST.med)}x × ${(1 + SENSMV.list / 100).toFixed(3)} → ${half(SINCE_LIST.med * (1 + SENSMV.list / 100))}x`, at(half(SINCE_LIST.med * (1 + SENSMV.list / 100)))],
      ['Last two years only (since Oct-2024), no move', `${n1(L2.med)}x → ${half(L2.med)}x`, at(half(L2.med))],
      ['Steel set plus mid-cap integrated peers (Sarda, Godawari)', `${pc1(SENSMV.withMid)} → ${mAt(SENSMV.withMid)}x (mid-caps alone ${pc1(SENSMV.mid)}: ${mvList(MID)})`, at(mAt(SENSMV.withMid))],
      ['Street multiples on our EBITDA: 7.5x / ~10x', 'JM Financial / Jefferies', `${at(7.5)} / ${at(10)}`],
      ['JM Financial-style: 7.5x + 30% of Mar-26 CWIP (₹2,792 cr)', 'Adds ₹838 cr', n0(r5((ebSep * 7.5 + nc27 - MINOR + 838) / shares))],
      ['Company definition of net cash (liquid investments only)', `${n0(coNetCash)} cr vs our balance-sheet figure`, at(MULT.base, ebSep, nc27 + coNetCash)],
      ['EBITDA 10% above ours (nearer JM Financial)', `₹${n0(ebSep * 1.1)} cr`, at(MULT.base, ebSep * 1.1)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, other windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (the stock's own 25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-35E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity 12.8% (beta 1.05). Minorities are not deducted in the engine\'s DCF (₹30 a share).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SHYAMMETL' ? '**Shyam Metalics**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : MID.includes(p.symbol) ? ' (sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. Shyam at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
