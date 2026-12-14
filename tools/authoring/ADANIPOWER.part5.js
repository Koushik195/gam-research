// Adani Power report, part 5: the street and the valuation (EV/EBITDA on Sep-28E as a one-part SOTP less net debt;
// P/E and DCF cross-checks; sensitivities; scenarios; peers). Own forward EV/EBITDA from 1-Apr-2024 (turnaround
// window) × the ten Power peers' move over the same window (PLAYBOOK §4, §7c).
const X = require('./ADANIPOWER.ctx');
const { D, F, n0, n1, n2, pc1, price, mv, OWN, OWN21, evByFy, sectorMv, k, EVMV, EVMV5, PEMV, PEERS, SET, SENSMV, shortName, MULT, PEMULT, PEOWN, kPe,
  SP, ebSep, ndSep, tpAt, SENS, STREETX, rating, buyBelow, sellAbove, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, fwdEvSep, JPVL, JPADJ, NCI, shares, evRows21, FROM, sep } = X;
const { ruleText } = require('../../src/ratings');
const { peersAsOf } = require('./asof-peers');
const dt = s => s.split('-').reverse().join('-');
const MO = ST.find(s => s.broker === 'Motilal Oswal'), moSep = (MO.ebitda.FY28E + MO.ebitda.FY29E) / 2;
const SELF = peersAsOf(['ADANIPOWER'], '2026-09-30')[0];
const r0 = v => n0(Math.round(v));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: eleven positive notes, ₹220-282, median ₹${n0(medTp)}; most value it at 16-18x forward EV/EBITDA`,
  blocks: [
    { p: `Eleven targets stood on ${ASOF_TXT} (latest note per broker): ${ST.map(s => `${s.broker} ${s.rating === 'n.d.' ? '' : s.rating + ' '}₹${n0(s.tp)}`).join(', ')}. The Bloomberg consensus was ₹252.30 on 8-Sep-2026. Five brokers disclose a method and all five use EV/EBITDA on forward EBITDA: JM Financial and PL Capital 18x Sep-28E, Motilal Oswal 16x FY29E, IIFL an implied 20x FY28E and Morgan Stanley 14x FY32E discounted back. So EV/EBITDA is our primary method. The common thesis: a contracted 23.7 GW pipeline at higher capacity charges doubles EBITDA by FY32, and acquired plants show the company can run what it builds. Four brokers initiated in 2026 (JM in January, IIFL in July, Motilal Oswal and PL in September); earlier targets were ₹173-187 (Morgan Stanley before Jun-2026, Antique in Dec-2025, JM in Jan-2026); they now sit at ₹220-282.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { callout: `**Where we part company:** we agree on the method and roughly on FY27-28E EBITDA. We do not agree that the stock should be valued at 16-18x Sep-28E or FY29E EBITDA when its own forward multiple since the turnaround has a median of ${n1(OWN.med)}x and power peers have de-rated over the same window. At 16-18x, the market pays today for capacity due in FY30-FY32 (IIFL: ~60% of its fair value is unexecuted projects).` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Adani Power' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Right method; the multiple the stock and its peers have earned, not one that prepays the pipeline'] },
    ], source: 'Motilal Oswal PDF (investmentguruindia.com); other brokers via Business Today coverage as cited in deep.json. n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple, then apply the sector's move. **Window:** Adani Power's earnings broke upward inside the five-year window: continuing EBITDA was ₹6,900-8,500 cr in FY21-FY23 and ₹18,789 cr in FY24 once Godda started (Apr/Jun-2023); profit before one-offs went from near zero to ~₹11,000 cr. Under the turnaround rule (FORCEMOT/LTF precedent) the window starts on 1-Apr-2024, after FY24, the first full year at the new level, and is paired with the ten Power peers' move over the same window. **Measure:** EV = market value + borrowings + perpetual securities (debt-like, promoter-held) + minorities − cash − investments at the latest published balance sheet, over next year's continuing operating EBITDA (our FY27E/FY28E for recent dates). No forward year in the window is a trough (EBITDA below half the best of the prior three years).` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history from 1-Apr-2024', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). By forward year: ${['FY26', 'FY27', 'FY28'].map(f => `${f} ${n1(evByFy[f].med)}x`).join(', ')}`, `${n1(OWN.med)}x`],
      ['2. Peer move, same window', `Ten Power peers, EV/EBITDA at the ${ASOF_TXT} close vs their median since 1-Apr-2024 (Screener): ${SET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ')}`, `Median ${pc1(sectorMv)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th percentile ${n1(OWN.p25)}x, each × ${k.toFixed(3)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Five-year view (sensitivity)', `Since Apr-2021 median ${n1(OWN21.med)}x (pre-Godda years ${n1(evByFy.FY23.med)}x on FY23, ${n1(evByFy.FY24.med)}x on FY24) × the five-year peer move ${pc1(SENSMV.ev5)}`, `${n1(OWN21.med * (1 + SENSMV.ev5 / 100))}x → ${X.half(OWN21.med * (1 + SENSMV.ev5 / 100))}x`],
      ['6. Street multiples', 'JM and PL 18x Sep-28E; MOFSL 16x FY29E; IIFL ~20x FY28E; MS 14x FY32E', 'Shown, not applied: they price growth beyond FY29'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; company continuing EBITDA; GAM FY27-28E; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Peer moves (EV/EBITDA, x)', head: ['Peer', 'Now', `Median since Apr-2024`, 'Move', 'Five-year median', 'Five-year move', 'P/E move since Apr-2024'], rows: [
      ...SET.map(s => [shortName(s), n1(EVMV[s].cur), n1(EVMV[s].md), pc1(EVMV[s].mv), n1(EVMV5[s].md), pc1(EVMV5[s].mv), PEMV[s] ? pc1(PEMV[s].mv) : '–']),
      { hl: true, cells: ['**Median of ten**', '', '', `**${pc1(sectorMv)}**`, '', `**${pc1(SENSMV.ev5)}**`, `**${pc1(SENSMV.pe)}**`] },
    ], source: 'Screener.in EV/EBITDA and P/E charts (positive values), NSE close 30-Sep-2026; tools/authoring/sector-factor.js gives the same medians' } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : (/net debt/i.test(p.name) ? `₹${n0(-p.metric)} cr` : '–'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. JPVL: ${n2(JPVL.sh)} cr shares × ₹${JPVL.px.toFixed(2)} less 20%. Minorities ₹${n0(NCI)} cr at Mar-26 book. ${n1(shares)} cr shares.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA (SOTP)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(ndSep)} cr + JPVL − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021; window from Apr-2024 (median ${n1(OWN.med)}x)`, unit: 'EV ÷ next year\'s continuing operating EBITDA (x)', x: evRows21.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows21.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our ${MULT.base}x`, color: '#b4232a' }], source: 'Screener.in; company; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', source: 'GAM Research; street as cited' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E from Apr-2024 on EPS before one-offs has a median of ${n1(PEOWN.med)}x; × the peers' same-window P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}, close to the target. The DCF (₹${n0(mv('dcf').value)}) is a floor rather than a fair value: capex of ~45% of revenue in FY29E fades in a straight line while the revenue it buys arrives later, but it makes the point that at a ~12% cost of capital the cash flows do not support ₹${n0(price)} unless the whole pipeline is delivered on time at the new tariffs. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: [
      ...SENS.slice(1).map(s => [s.label, `${n1(s.med)}x × ${(1 + s.mvp / 100).toFixed(3)} → ${s.mult}x`, r0(s.tp)]),
      ...STREETX.map(s => [`Street-style multiple ${s.x}x Sep-28E (MS 14x, MOFSL 16x, JM/PL 18x)`, `${s.x}x`, r0(s.tp)]),
      ['MOFSL EBITDA (FY28-29E) at our multiple', `Sep-28E EBITDA ₹${n0(moSep)} cr vs our ₹${n0(ebSep)} cr`, r0((MULT.base * moSep - ndSep + JPADJ.base - NCI) / shares)],
      ['JPVL at market, no discount', `₹${n0(JPADJ.bull)} cr`, r0(tpAt(MULT.base) + (JPADJ.bull - JPADJ.base) / shares)],
      ['Growth uplift: none applied', 'PLAYBOOK §7c: no growth premium in the base; the street-multiple rows show what one would be worth', '–'],
    ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, reported-earnings medians and street views are shown, not used for the target. Reported EBITDA differs from continuing only before FY27, so that row equals the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `${n0(X.bld[0].mu)} / ${n0(X.bld[1].mu)} / ${n0(X.bld[2].mu)} MU at ₹${X.bld.map(b => n2(b.epk)).join(' / ')} EBITDA per kWh; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Each ₹1,000 cr of Sep-28E EBITDA is ~₹${n1(1000 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC 11.8% (beta set to 0.88 so the engine\'s rate equals our WACC; cost of equity ~13%). The JPVL stake and minorities are not in the DCF.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Power peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
      ...(SELF ? [['**Adani Power**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
      ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
    ], source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026. Adani Power\'s trailing figures include one-time income.' } },
  ],
};

module.exports = { street, valuation };
