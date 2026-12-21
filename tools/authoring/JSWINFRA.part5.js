// JSW Infrastructure report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E, plus the
// QIP cash, less minorities; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median from 1-Jun-2024 x the
// infrastructure-asset set's move over the same window (§4, §7c; set at the top of ADANIPORTS.ctx.js).
const X = require('./JSWINFRA.ctx');
const { D, F, AS, n0, n1, pc, pc1, pc2, price, mv, OWN, OWN_LIST, OWN_12, evByFy, evTroughFy, sectorMv, k, evMove, peMove, evMove5, PEERS, USED, SENSMV, shortName,
  MULT, PEMULT, PEOWN, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nd27, nd27Qip, NCI, atMult, OT, QIP_CASH } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (s === 'JSWINFRA' ? '' : USED.includes(s) ? '' : ' (outside the set)');
const at = m => `${m}x`;
const row = (label, mult) => [label, `${n1(mult)}x → ${half(mult)}x`, atMult(half(mult))];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; five of six say Buy, on 18-23x FY28E EBITDA`,
  blocks: [
    { p: `Six dated views stood on ${ASOF_TXT}, all after the Q1FY27 results: ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)}`).join(', ')}. Median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). ${D.street.multiplesText} ${D.street.srcNote} ${D.street.notCounted}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const deriv = [
  ['1. Own history from 1-Jun-2024', `Forward EV/EBITDA, ${OWN.n} weekly points (listed Oct-2023; the IPO months to May-2024 skipped): median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
  ['2. Sector move, same window', `Infrastructure-asset set (Adani Ports, Gujarat Pipavav, Concor + ten power names; set at the top of the Adani Ports report, all 13 as JSW Infrastructure is outside it): trailing EV/EBITDA on ${ASOF_TXT} vs medians since 1-Jun-2024: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc2(sectorMv)}. GMR Airports excluded (loss years, 2024 merger)`, `× ${k.toFixed(4)}`],
  ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
  ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(4)})`, `${MULT.bull}x / ${MULT.bear}x`],
  ['5. Street multiples', D.street.multiplesText, 'Same range; shown, not applied'],
  ['6. Growth and returns', `EBITDA CAGR FY26-29E ${n1((Math.pow(F.ebitda[2] / X.opBy[2026], 1 / 3) - 1) * 100)}% on our numbers (most of it in FY28E); ROE ~12% on all equity incl. the QIP by FY29E vs a ~12% cost of equity`, 'Shown, not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values JSW Infrastructure' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'Group-anchored growth is real and visible; the price already pays for it'] },
    ], source: 'Broker notes (MOSL, PL, ICICI Direct, BOBCAPS, SBI Securities read as PDFs); Jefferies per Business Today (7-Sep-2026)' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple, leave out trough years, then apply the sector's move over the same window. JSW Infrastructure listed on 3-Oct-2023, so it has no five-year history: our window starts on 1-Jun-2024, the first date with a published post-IPO annual balance sheet (the IPO months are skipped, as for other recent listings), and the peers' move is measured from the same date. EV = market value + borrowings incl. leases + minorities − cash − investments, at the latest published March balance sheet; forward EBITDA = the next full year's (FY26 actual, our FY27E-FY28E for recent dates). From the 26-Jun-2026 QIP allotment the 23.0 cr new shares are in market value and the ₹${n0(QIP_CASH)} cr received is in cash. ${evTroughFy.length ? `Trough years left out: ${evTroughFy.join(', ')}.` : 'No year is a trough: EBITDA rose every year.'} The forward multiple fell from ~25x (FY26 EBITDA) to ~17x (FY28E) as the market began to look at the FY28 step-up; the median sits in between. The street's 18-23x is the same range.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: deriv, source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close; set and exclusions at the top of tools/authoring/ADANIPORTS.ctx.js and JSWINFRA.ctx.js` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt (model, excl. QIP)` : /QIP/.test(p.name) ? 'Received Jun-2026' : 'Mar-26 book', p.mult ? at(p.mult) : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. One consolidated multiple on both segments. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E from the model (borrowings incl. leases less cash, the ₹${n0(OT)} cr of deposits and investments); with the QIP cash it is ₹${n0(nd27Qip)} cr. Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27Qip)} cr − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `FCFF FY28-37E, rate {{dcf.ke|n1}}%, g ${AS.dcf.terminalGrowth}% (before the QIP cash)`, '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Jun-2024: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF (+QIP cash)', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value + QIP_CASH / shares), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E from 1-Jun-2024 (market value over next year's profit to owners, QIP-neutral) has a median of ${n1(PEOWN.med)}x (the house function on Screener's reported EPS gives ${n1(FM.median)}x); × the set's P/E move (${pc2(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}: lower, because depreciation and interest on the new assets hold EPS back more than EBITDA. The DCF (₹${n0(mv('dcf').value)}, ~₹${n0(mv('dcf').value + QIP_CASH / shares)} with the QIP cash the engine cannot see) is lowest: capex of ₹6,000-8,500 cr a year against EBITDA of ₹2,900-5,400 cr leaves negative free cash flow until FY30. All three say the price already reflects the FY28 step-up.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      row('No sector move (own median only; our bull multiple)', OWN.med),
      row(`Window from listing (6-Oct-2023; Mar-24 balance sheet used for the first months), set move ${pc1(SENSMV.list)}`, OWN_LIST.med * (1 + SENSMV.list / 100)),
      row(`Last 12 months only (from 1-Oct-2025), set move ${pc1(SENSMV.r12)}`, OWN_12.med * (1 + SENSMV.r12 / 100)),
      row(`Natural sub-set only (Adani Ports, Gujarat Pipavav, Concor): ${pc1(SENSMV.nat)}`, OWN.med * (1 + SENSMV.nat / 100)),
      row(`Set incl. GMR Airports: ${pc1(SENSMV.withGmr)}`, OWN.med * (1 + SENSMV.withGmr / 100)),
      row(`Power names only: ${pc1(SENSMV.power)}`, OWN.med * (1 + SENSMV.power / 100)),
      row(`Five-year set move (${pc1(SENSMV.five)}) on our window's median (mismatched windows)`, OWN.med * (1 + SENSMV.five / 100)),
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, atMult(D.street.streetLike)],
      ['Today\'s multiple held (FY28E)', `${n1(fwdEvNow)}x on Sep-28E`, atMult(fwdEvNow)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Port revenue +${AS.segments[0].growth.join('% / +')}%; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (Mar-26 basis, before the QIP)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ~12.2% (beta ${AS.dcf.beta}; the company is close to net cash, so cost of equity ≈ WACC). Not deducted/added: minorities (~₹${n0(NCI / shares)} a share) and the QIP cash (~₹${n0(QIP_CASH / shares)} a share).` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Infrastructure-asset peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median*', 'EV/EBITDA (x)', 'vs median*', 'vs 5-yr EV/EBITDA'], rows: PEERS.map(p => [p.symbol === 'JSWINFRA' ? '**JSW Infrastructure**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.pe ? n1(p.pe) : '–', peMove[p.symbol] != null ? pc1(peMove[p.symbol]) : '–', p.evEbitda ? n1(p.evEbitda) : '–', evMove[p.symbol] != null ? pc1(evMove[p.symbol]) : '–', evMove5[p.symbol] != null ? pc1(evMove5[p.symbol]) : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. *vs each name's own median since 1-Jun-2024 (our window). JSW Infrastructure's Screener row uses Screener's market value and pre-QIP balance sheet; on our basis it trades at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA.` } },
  ],
};

module.exports = { street, valuation };
