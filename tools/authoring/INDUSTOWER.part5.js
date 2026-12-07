// Indus Towers report, part 5: the street and the valuation (EV/EBITDA on Sep-28E plus net cash incl. leases at Sep-28E;
// P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the telecom move (§4, §7c).
const X = require('./INDUSTOWER.ctx');
const { D, F, n0, n1, pc, pc1, price, mv, OWN, OWN_POST, OWN_PRE, OWN_12M, evByFy, sectorMv, k, evMove, peMove, PEERS, SET, SENSMV, shortName,
  MULT, PEMULT, PEOWN, FM, ebSep, tSep, epsSep, rating, ST, medTp, medPost, POSTQ1, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, atMult } = X;
const dt = s => s.split('-').reverse().join('-');
const MV_POST = -21.1, MV_12M = -13.0; // telecom set's EV/EBITDA move vs its own median since 1-Apr-2024 / 30-Sep-2025 (sector-factor.js --from)
const tag = s => (s === 'IDEA' ? ' (excluded)' : s === 'BHARTIHEXA' ? ' (sensitivity only)' : '');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; split between Buy and Sell on the same annuity`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)})${medPost ? `; post-Q1 median ₹${n0(medPost)} (${POSTQ1.length} notes)` : ''}. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Indus Towers' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA incl. leases**', `**${MULT.base}x**`, '**Sep-28E**', 'A steady annuity whose growth now needs capex; fair value near the price'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values Indus on EV/EBITDA, so we measure that: EV (market value + borrowings incl. lease liabilities − cash − investments, at the latest published year-end balance sheet; 269.5 cr shares before the Aug-2024 buyback, 263.8 cr after) divided by the next full year's EBITDA before Vi provisions and write-backs (realised for past years, our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. No year is a trough: even FY23's reported EBITDA (₹9,669 cr) was above half of FY22's. On reported EBITDA the median would be ${n1(OWN.rep)}x (FY25's write-back makes the stock look cheaper in FY24, FY23's provision dearer in FY22).` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Telecom set (set by the Bharti Airtel report): ${SET.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. RailTel added under the thin-peer rule; Vodafone Idea (${pc1(evMove.IDEA)}) excluded as distorted (losses, AGR relief); Bharti Hexacom (listed Apr-2024) sensitivity only; Indus itself (${pc1(evMove.INDUSTOWER)}) not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime check (1-Dec decision)', `The stock re-rated when Vi raised money and Vodafone sold out in 2024: median ${n1(OWN_PRE)}x before Apr-2024, ${n1(OWN_POST)}x since. Since-Apr-2024 window × the same peers' move over that window (${pc1(MV_POST)}) = ${n1(OWN_POST * (1 + MV_POST / 100))}x; last 12 months ${n1(OWN_12M)}x × ${pc1(MV_12M)} = ${n1(OWN_12M * (1 + MV_12M / 100))}x`, 'Sensitivity rows (below); the rule as written stands'],
      ['6. Street multiples', D.street.multiplesText, 'Shown, not applied'],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs an ~11.6% cost of equity; pre-tax ROCE 20.2% in FY26 (company)`, 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', '₹ crore', '₹ / share'], wide: [1], rows: [
      [`EBITDA × ${MULT.base}x`, `Sep-28E EBITDA ₹${n0(ebSep)} cr (½ FY28E + ½ FY29E)`, n0(ebSep * MULT.base), n1(ebSep * MULT.base / shares)],
      ['Net cash / (debt) incl. lease liabilities at Sep-28E', '½ Mar-28E + ½ Mar-29E (lease liabilities ~₹20,200 cr held flat; cash after dividends)', n0(tSep), n1(tSep / shares)],
      { hl: true, cells: ['**Equity value / target (rounded)**', `${n1(shares)} cr shares`, `**${n0(ebSep * MULT.base + tSep)}**`, '**{{dcf.tp|num}}**'] },
    ], source: 'GAM Research (engine EV/EBITDA method). No minorities; no listed stakes.' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr + net cash incl. leases`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `FCFF FY28-37E (capex incl. lease additions), WACC {{dcf.ke|n1}}%, g ${X.AS.dcf.terminalGrowth}%`, '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; re-rated after 2024`, unit: 'EV incl. leases ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS before Vi provisions/write-backs has a median of ${n1(PEOWN.med)}x (the house function on reported EPS gives ${n1(FM.median)}x, with ${FM.troughYears.join(', ') || 'no year'} left out as a trough); × the telecom P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}: lower than EV/EBITDA because our EPS barely grows as depreciation rises. The DCF (₹${n0(mv('dcf').value)}) at {{dcf.ke|n1}}% and ${X.AS.dcf.terminalGrowth}% terminal growth says the price already pays for steady, capex-funded growth. All three are at or below the price; none suggests a bargain.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['Own median on reported EBITDA (incl. Vi provisions/write-backs)', `${n1(OWN.rep)}x × ${k.toFixed(3)} → ${half(OWN.rep * k)}x`, n0(atMult(half(OWN.rep * k)))],
      ['Post-break window since Apr-2024 × same-window peer move', `${n1(OWN_POST)}x × ${(1 + MV_POST / 100).toFixed(3)} → ${half(OWN_POST * (1 + MV_POST / 100))}x`, n0(atMult(half(OWN_POST * (1 + MV_POST / 100))))],
      ['Last 12 months × same-window peer move', `${n1(OWN_12M)}x × ${(1 + MV_12M / 100).toFixed(3)} → ${half(OWN_12M * (1 + MV_12M / 100))}x`, n0(atMult(half(OWN_12M * (1 + MV_12M / 100))))],
      ['Operators only (Airtel, Tata Comm), no RailTel', `${pc1(SENSMV.telcos)} → ${half(OWN.med * (1 + SENSMV.telcos / 100))}x`, n0(atMult(half(OWN.med * (1 + SENSMV.telcos / 100))))],
      ['Set incl. Vodafone Idea', `${pc1(SENSMV.withIdea)} → ${half(OWN.med * (1 + SENSMV.withIdea / 100))}x`, n0(atMult(half(OWN.med * (1 + SENSMV.withIdea / 100))))],
      ['Indus\'s own move instead of the sector\'s (not house practice)', `${pc1(evMove.INDUSTOWER)} → ${half(OWN.med * (1 + evMove.INDUSTOWER / 100))}x`, n0(atMult(half(OWN.med * (1 + evMove.INDUSTOWER / 100))))],
      [`Street-like multiple (Nomura): ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['HDFC Securities\' FY28E/FY29E-like EBITDA (+5%)', `${MULT.base}x on ₹${n0(ebSep * 1.05)} cr`, n0(atMult(MULT.base, ebSep * 1.05))],
    ], source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, sub-sets, alternative windows and street views are shown, not used for the target. Same-window peer moves from sector-factor.js on the telecom set.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +${X.AS.revenueGrowth.join(' / ')}%, margin ${X.AS.ebitdaMargin.join(' / ')}%; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt incl. lease liabilities', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity (no debt beyond leases, which are deducted as debt). Capex includes new leases (right-of-use additions), so existing lease liabilities are the only lease deduction.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Telecom peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'INDUSTOWER' ? '**Indus Towers**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.pe > 0 ? n1(p.pe) : 'n.m.', peMove[p.symbol] != null ? pc1(peMove[p.symbol]) : 'n.m.', n1(p.evEbitda), evMove[p.symbol] != null ? pc1(evMove[p.symbol]) : '–', p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021 (Bharti Hexacom since listing). Indus at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA (EV incl. leases) on our numbers.` } },
  ],
};

module.exports = { street, valuation };
