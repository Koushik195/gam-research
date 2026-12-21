// Adani Ports report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and minorities;
// P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the infrastructure-asset set's
// move vs five-year medians (§4, §7c; set at the top of ADANIPORTS.ctx.js).
const X = require('./ADANIPORTS.ctx');
const { D, F, AS, n0, n1, pc, pc1, pc2, price, mv, OWN, OWN_POST, OWN_PRE, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, medPost, POSTQ1, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nd27, NCI, atMult, crash, OT } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (s === 'ADANIPORTS' ? '' : USED.includes(s) ? '' : ' (outside the set)');
const at = m => `${m}x`;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; eight of nine are positive, on 16-17x FY28E EBITDA`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)})${medPost ? `; median of the ${POSTQ1.length} notes after the Q1FY27 results ₹${n0(medPost)}` : ''}. ${D.street.notCounted.join(' ')} ${D.street.earlier}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const deriv = [
  ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
  ['2. Sector move', `Infrastructure-asset set (ports and rail-container names widened with the settled power set, thin-peer rule): trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc2(sectorMv)}. Adani Ports itself (${pc1(evMove.ADANIPORTS)}) is not in the set; JSW Infrastructure (listed Oct-2023) and GMR Airports (loss years, merger) are excluded`, `× ${k.toFixed(4)}`],
  ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
  ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(4)})`, `${MULT.bull}x / ${MULT.bear}x`],
  ['5. Street multiples', D.street.multiplesText, 'Higher than ours; shown, not applied'],
  ['6. Growth and returns', `EBITDA CAGR FY26-29E ${n1((Math.pow(F.ebitda[2] / X.opBy[2026], 1 / 3) - 1) * 100)}% on our numbers; ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} vs a ~12.5% cost of equity; ROCE 10-15% in FY21-26 (Screener)`, 'Shown, not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values APSEZ' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'Wide moat in Indian ports, growth bought at lower returns; the stock already trades above its own forward median'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values APSEZ on EV/EBITDA, so we measure that: EV (market value + borrowings incl. leases + minorities − cash − investments, at the latest published balance sheet) divided by the next full year's consolidated EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. ${evTroughFy.length ? `Trough years left out: ${evTroughFy.join(', ')}.` : 'No year is a trough under the rule: EBITDA rose every year from FY20 to FY26.'} NQXT is in FY27 EBITDA but entered the balance sheet only at Mar-2026, so for dates from Apr-2025 until the Mar-26 balance sheet was public we add its 14.38 cr shares (before they were issued) and its ~₹${n0(X.NQXT_DEBT)} cr of debt to EV; without that adjustment the median is ${n1(OWN.unadj)}x. Our multiple is below the street's 16-17x because the stock's own forward median since Apr-2021 is ${n1(OWN.med)}x: the street's multiples are above the stock's own history, not below it.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: deriv, source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close; set and exclusions at the top of tools/authoring/ADANIPORTS.ctx.js` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : 'Mar-26 book', p.mult ? at(p.mult) : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. One consolidated multiple on every segment. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E, incl. leases, less cash, the ₹${n0(OT)} cr of deposits over 12 months, liquid funds and JVs at book. Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ${AS.dcf.terminalGrowth}%`, '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as troughs' : 'no trough year'}) has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the set's P/E move (${pc2(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. The DCF (₹${n0(mv('dcf').value)}) at a {{dcf.ke|n1}}% WACC and ${AS.dcf.terminalGrowth}% terminal growth is lowest because APSEZ keeps reinvesting heavily: capex of ₹13,500-19,000 cr a year against EBITDA of ₹26,000-34,000 cr leaves little free cash until growth slows. All three say the price already pays for the growth we forecast.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, atMult(half(OWN.med))],
      ['Natural sub-set only (Gujarat Pipavav, Concor)', `${pc1(SENSMV.nat)} → ${half(OWN.med * (1 + SENSMV.nat / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.nat / 100)))],
      ['Set incl. GMR Airports', `${pc1(SENSMV.withGmr)} → ${half(OWN.med * (1 + SENSMV.withGmr / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withGmr / 100)))],
      ['Power names only', `${pc1(SENSMV.power)} → ${half(OWN.med * (1 + SENSMV.power / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.power / 100)))],
      ['Flagged: regime break: own window after the short-seller crash (from 3-Feb-2023), with the set\'s same-window move', `${n1(OWN_POST)}x × (1 ${pc1(SENSMV.post)}) → ${half(OWN_POST * (1 + SENSMV.post / 100))}x (pre-crash median ${n1(OWN_PRE)}x)`, atMult(half(OWN_POST * (1 + SENSMV.post / 100)))],
      ['NQXT not adjusted (rule as written on raw EV)', `${n1(OWN.unadj)}x × ${k.toFixed(4)} → ${half(OWN.unadj * k)}x`, atMult(half(OWN.unadj * k))],
      ['P/E-based sector move applied to EV/EBITDA', `${pc1(SENSMV.pe)} → ${half(OWN.med * (1 + SENSMV.pe / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.pe / 100)))],
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, atMult(D.street.streetLike)],
      ['Vizhinjam: 49% sold at the MSC deal value (US$1.397 bn) if completed', 'Cash in, 49% of Vizhinjam EBITDA becomes minority; not in the base (needs Kerala approval)', 'Not quantified'],
    ], source: `GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target. The short-seller report of 24-Jan-2023 cut the price from ₹${n1(crash.pre[1])} to ₹${n1(crash.post[1])} in two weeks: a regime break we flag but do not use.` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Domestic ports revenue +${AS.segments[0].growth.join('% / +')}%; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate = WACC (beta ${AS.dcf.beta} so the engine's rate equals our ~12.5% WACC: cost of equity ~13.1%, post-tax cost of debt ~6.8%, debt ~10% of capital at market). The DCF does not deduct minorities (~₹${n0(NCI / shares)} a share).` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Infrastructure-asset peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ADANIPORTS' ? '**Adani Ports**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.pe ? n1(p.pe) : '–', peMove[p.symbol] != null ? pc1(peMove[p.symbol]) : '–', p.evEbitda ? n1(p.evEbitda) : '–', evMove[p.symbol] != null ? pc1(evMove[p.symbol]) : '–', p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021 (JSW Infrastructure since listing). Adani Ports at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
