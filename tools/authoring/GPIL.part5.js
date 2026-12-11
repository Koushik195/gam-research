// Godawari Power & Ispat report, part 5: the street and the valuation (EV/EBITDA on Sep-28E plus net cash at Sep-27E;
// P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the steel set's move vs
// five-year medians (§4, §7c); mid-cap peers, the last-two-years window and the economic share count are sensitivity rows.
const X = require('./GPIL.ctx');
const { D, F, n0, n1, pc, pc1, price, mv, OWN, L2, L2MULT, evByFy, sectorMv, k, evMove, peMove, evMoveL2, PEERS, USED, MID, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nc27, MINOR, atMult, segSep, ECON_SH, SHPATH } = X;
const dt = s => s.split('-').reverse().join('-');
const mvList = (list, m = evMove) => list.map(s => `${shortName(s)} ${pc1(m[s])}`).join(', ');
const at = (m, eb, nc, sh) => n0(atMult(m, eb, nc, sh));
const H = ST[0];
const mMid = half(OWN.med * (1 + SENSMV.withMid / 100));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two dated targets, ₹${ST.map(s => n0(s.tp)).join(' and ₹')}; both on EV/EBITDA, both on higher EBITDA than ours`,
  blocks: [
    { p: `Two fundamental targets stood on ${ASOF_TXT} that we could date and verify. **MNCL** (Monarch Networth Capital, 11-Aug-2026, after the Q1 results): Buy, ₹${n0(H.tp)}, 8x Jun-28E EV/EBITDA (cut from 9x for "repeated delays"), on Jun-28E EBITDA of ₹2,556 cr including BESS and the CRM, and dividing by 61.5 cr shares (net of treasury and subsidiary-held shares). **YES Securities** (19-Dec-2025, reported by Business Standard): Add, ₹${n0(ST[1].tp)}, 7x FY28E EV/EBITDA, written before the Q4FY26 and Q1FY27 results and before the steel plant was deferred. The median of the two is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} against the ${ASOF_TXT} close of ₹${n1(price)}). ${D.street.notCounted.join(' ')} Two notes are not a consensus.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Company filings and calls as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Godawari Power' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'A good captive-ore core at a fair multiple; the new businesses valued on our lower numbers'] },
    ], source: 'MNCL note (broker\'s own PDF); YES Securities via Business Standard (19-Dec-2025); GAM Research' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street uses EV/EBITDA, so we measure that: EV (price × issued shares, ${SHPATH.map(([, s]) => s).join(' → ')} cr across the two buybacks and later allotments, + borrowings − cash − investments at the latest published book, with buyback cash taken out until the next book shows it) divided by the next full year's consolidated EBITDA (Screener; our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. No year is a trough (forward EBITDA never fell below half the best of the previous three). The range is wide: ~2-4x in 2022-23, when the market priced FY22's peak earnings as a one-off, and 9-12x in 2025-26, when it priced the pellet and mine expansions before they earned. The full-window median is ${n1(OWN.med)}x.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). No trough years. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `The steel set of our JSW Steel report. Trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${mvList(USED)}; median ${pc1(sectorMv)}. Excluded as distorted (as in JSW Steel): Jindal Steel (${pc1(evMove.JINDALSTEL)}) and Lloyds Metals (${pc1(evMove.LLOYDSME)}). GPIL itself (${pc1(evMove.GPIL)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median. Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)}), from the 2022-23 years`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Mid-cap peers (sensitivity)', `With Shyam Metalics and Sarda Energy added: ${mvList(MID)}; median of six ${pc1(SENSMV.withMid)}`, `${mMid}x → ₹${at(mMid)}`],
      ['6. Last two years (sensitivity)', `Since 1-Oct-2024: median ${n1(L2.med)}x × the steel set's move vs its own two-year medians (${mvList(USED, evMoveL2)}; median ${pc1(SENSMV.l2)})`, `${L2MULT}x → ₹${at(L2MULT)}`],
      ['7. Street multiples', '8x Jun-28E (MNCL), 7x FY28E (YES)', 'Close to ours; the gap with MNCL is EBITDA and share count'],
      ['8. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~13% cost of equity`, 'Does not argue for a premium; shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(Math.abs(p.metric))} cr Sep-28E` : p.adj ? 'Book value, Mar-2026' : `₹${n0(p.metric)} cr`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', `Consolidated EBITDA ₹${n0(ebSep)} cr`, '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. One multiple on every line = ${MULT.base}x consolidated EBITDA. Net cash at Sep-27E = ½ Mar-27E + ½ Mar-28E (negative = net debt). Shares ${n1(shares)} cr (issued).` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr; net debt ₹${n0(-nc27)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-31E, discount rate {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; ${n1(L2.med)}x in the last two years`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Last-two-years window', 'Broker median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), atMult(L2MULT), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks say.** **P/E:** own forward P/E since Apr-2021 has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the steel set's P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. **DCF:** ₹${n0(mv('dcf').value)} at a {{dcf.ke|n1}}% discount rate, with revenue reaching ~₹23,000 cr by FY31E (close to the company's Vision 2030) at a 14.5% margin. All three land within ~10% of each other and of the price: the market is not mispricing GPIL on our numbers. The upside case needs management's BESS volumes and margins, not a higher multiple.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Last two years since Oct-2024 × same-window steel move', `${n1(L2.med)}x × ${(1 + SENSMV.l2 / 100).toFixed(3)} → ${L2MULT}x`, at(L2MULT)],
      ['Mid-cap peers added to the sector move', `${pc1(SENSMV.withMid)} → ${mMid}x`, at(mMid)],
      ['Economic share count (61.5 cr, as MNCL)', 'Trust and subsidiary-held shares treated as treasury; same EV', at(MULT.base, ebSep, nc27, ECON_SH)],
      ['Street multiple 8x (MNCL) on our EBITDA', '8x Sep-28E', at(8)],
      ['Management\'s BESS volumes (6 / 13 GWh at ₹80 lakh, 7.5%)', `Sep-28E EBITDA about +₹${n0((6 * 800 * 0.075 + 13 * 800 * 0.075) / 2 - segSep.bess)} cr`, at(MULT.base, ebSep + (6 * 800 * 0.075 + 13 * 800 * 0.075) / 2 - segSep.bess)],
      ['No value for BESS and CRM (core only)', `Sep-28E EBITDA ₹${n0(segSep.core)} cr`, at(MULT.base, segSep.core)],
      ['Warrants converted (1.9 cr at ₹245)', '+₹350 cr cash, +1.9 cr shares', at(MULT.base, ebSep, nc27 + 350, shares + 1.904)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr (core ${F.seg.core.adjEbitda.map(n0).join(' / ')} cr); ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (the stock's own 25th percentile, from 2022-23, when the market treated pellet profits as cyclical).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-31E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity 13.1% (beta 1.1); net debt is small.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'GPIL' ? '**Godawari Power**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : MID.includes(p.symbol) ? ' (mid-cap, sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. GPIL at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
