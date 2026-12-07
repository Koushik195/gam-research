// Bharti Hexacom report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt incl. leases at Sep-27E;
// P/E and DCF cross-checks; scenarios; peers). Recently listed: own forward EV/EBITDA median from 1-Oct-2024 × the telecom
// set's move against its own medians over the same window (§4, §7c; HYUNDAI, HDBFS, JSWCEMENT).
const X = require('./BHARTIHEXA.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_L, OWN_12, sectorMv, k, evMove, evMove12, evMove5, peMove, PEERS, USED, SENSMV, shortName,
  MULT, PEMULT, PEOWN, PEOWN_12, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, WIN_TXT, fwdEvNow, fwdEv27, half, nd27, atMult, evRows, EVMED, R24 } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (s === 'IDEA' ? ' (excluded)' : s === 'BHARTIHEXA' ? '' : '');
const withMv = (m, base = OWN.med) => `${n1(base)}x × ${(1 + m / 100).toFixed(3)} → ${half(base * (1 + m / 100))}x`;
const ipoRows = evRows.filter(r => r.d < R24);
const mosl = 13.9, emkay = 13;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; three Buys and a Reduce, all on 13-15x forward EV/EBITDA`,
  blocks: [
    { p: `${D.street.consensus} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). The debate is the same in every note: how much ARPU growth is left (MOSL assumes a ~15% hike in Q3FY27; Emkay thinks the street's ARPU is optimistic), and what premium a two-circle Airtel subsidiary deserves over Airtel itself. ${D.street.hexaVsBharti} The stock listed at ₹813 (weekly close) against the ₹570 IPO price, reached ₹1,504 by Sep-2024 and ₹1,960 in Jun-2025, and has drifted to ₹${n0(price)}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Bharti Hexacom' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.year, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt incl. leases**', `**${MULT.base}x**`, '**Sep-28E**', 'Strong operator at a multiple below its own history; needs one more tariff round; TCIL overhang'] },
    ], source: 'Motilal Oswal and Emkay Q1FY27 notes (5-Aug-2026); Elara initiation (8-Jun-2026, press summary); Jefferies (press report, 14-May-2026)' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple, leave out trough years, then apply the sector's move against its own history. Hexacom listed on 12-Apr-2024, so under the recently-listed rule (HYUNDAI, HDBFS, JSW Cement precedents) we skip the IPO re-rating months: in its first six months the stock went from ₹813 to ₹1,504 as the market priced the Jul-2024 tariff round. Our window is ${WIN_TXT} (two years, ${OWN.n} points), and we pair it with the telecom peers' move against their own medians over the same two years. The street values Hexacom on EV/EBITDA, so we measure that: EV = 50 cr shares × the weekly close + net debt including leases at the latest quarter-end published by that date, divided by the next full fiscal year's Screener-basis EBITDA (FY26 actual for Oct-2024 to Mar-2025; our FY27E and FY28E after). No forward year is a trough (EBITDA has risen every year since FY20).` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history, from 1-Oct-2024', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). Since listing incl. the IPO months: ${n1(OWN_L.med)}x; last 12 months: ${n1(OWN_12.med)}x`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move, same window', `Telecom peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 1-Oct-2024: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Set as fixed in the Bharti Airtel report (RailTel added under the thin-peer rule); Vodafone Idea (${pc1(evMove.IDEA)}) excluded as distorted by government dues relief. Hexacom itself: ${pc1(evMove.BHARTIHEXA)} (trailing)`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', `MOSL ${mosl}x Sep-28E (DCF-implied, ~20% above its Bharti India multiple); Emkay ${emkay}x Jun-28E TTM; Elara 15x FY28E`, 'Close to ours; shown, not applied'],
      ['6. Growth and returns', `EBITDA CAGR FY26-29E ${n1((Math.pow(F.ebitda[2] / X.A.ebitda[X.A.labels.length - 1], 1 / 3) - 1) * 100)}% (ours); ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} vs a {{dcf.ke|n1}}% cost of equity`, 'Returns well above the cost of capital support a premium to Bharti, not to its own history'],
    ], source: 'Screener.in prices; company net debt (quarterly reports); FY26 and GAM FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E` : `₹${n0(-p.metric)} cr net debt`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Sep-28E EBITDA (Screener basis) ₹${n0(ebSep)} cr. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (DPL + leases − cash and investments). Shares 50 cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, discount rate {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: median ${n1(OWN.med)}x over our window, ${n1(fwdEvNow)}x on 30-Sep`, unit: 'EV ÷ next fiscal year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: `Screener.in; company net debt; GAM. The first ${ipoRows.length} weeks (IPO months) are shown but not in the median.` },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: the own forward P/E since Oct-2024 has a median of ${n1(PEOWN.med)}x (house function on every fifth week: ${n1(FM.median)}x) and the telecom P/E move is ${pc1(SENSMV.pe)}, giving ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. We discount it: EPS tripled from FY24 to FY26, so the P/E history mostly reflects a re-rating of earnings that were still recovering; over the last 12 months the median is only ${n1(PEOWN_12.med)}x. The DCF (₹${n0(mv('dcf').value)}) at {{dcf.ke|n1}}%, ${X.AS.dcf.terminalGrowth}% terminal growth and a ${X.AS.dcf.fadeMarginTo}% long-run margin sits ${X.pc(mv('dcf').vsTarget)} below the target: the market multiple assumes more ARPU growth after FY29 than our fade does.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['12-month window (from 1-Oct-2025) with the 12-month move', withMv(SENSMV.m12, OWN_12.med), n0(atMult(half(OWN_12.med * (1 + SENSMV.m12 / 100))))],
      ['Since listing incl. the IPO months', withMv(sectorMv, OWN_L.med), n0(atMult(half(OWN_L.med * k)))],
      ['Five-year sector move instead of the same-window move', withMv(SENSMV.five), n0(atMult(half(OWN.med * (1 + SENSMV.five / 100))))],
      ['Set without Bharti Airtel (parent)', withMv(SENSMV.exBharti), n0(atMult(half(OWN.med * (1 + SENSMV.exBharti / 100))))],
      ['Set incl. Vodafone Idea', withMv(SENSMV.withIdea), n0(atMult(half(OWN.med * (1 + SENSMV.withIdea / 100))))],
      ['P/E-based sector move applied to EV/EBITDA', withMv(SENSMV.pe), n0(atMult(half(OWN.med * (1 + SENSMV.pe / 100))))],
      [`MOSL multiple ${mosl}x`, `${mosl}x`, n0(atMult(mosl))],
      [`Emkay multiple ${emkay}x`, `${emkay}x`, n0(atMult(emkay))],
      ['MOSL-like EBITDA (+5% on Sep-28E), our multiple', '+5% EBITDA', n0(atMult(MULT.base, ebSep * 1.05))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `ARPU ₹${X.bld.map(r => r.arpu).join(' / ')} (one ~10% round late in FY27); EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt incl. leases (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. The engine discounts free cash flow at the cost of equity; with net debt ~0.8x EBITDA, WACC is close to it.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Telecom peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs own median', 'EV/EBITDA (x)', 'Median since Oct-24', 'vs median', 'vs 5-yr'], rows: PEERS.map(p => [p.symbol === 'BHARTIHEXA' ? '**Bharti Hexacom**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.pe ? n1(p.pe) : 'n.m.', peMove[p.symbol] == null ? 'n.m.' : pc1(peMove[p.symbol]), n1(p.evEbitda), n1(EVMED[p.symbol]), pc1(evMove[p.symbol]), evMove5[p.symbol] == null ? '–' : pc1(evMove5[p.symbol])]), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians since 1-Oct-2024 and over five years from 30-Sep-2021 (Hexacom's five-year column covers only its time since listing). Hexacom at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
