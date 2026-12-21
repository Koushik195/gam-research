// GMR Airports report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and minorities;
// DCF cross-check; the street's SOTP as a cross-check; scenarios; peers). Own forward EV/EBITDA median from 11-Feb-2022 ×
// the infrastructure-asset set's move over the same window (set and rule at the top of ADANIPORTS.ctx.js; note in ctx.js).
const X = require('./GMRAIRPORT.ctx');
const { D, F, AS, n0, n1, pc, pc1, pc2, price, mv, OWN, OWN21, OWN_POST, OWN_PRE, POST_FROM, evByFy, evTroughFy, sectorMv, k, evMove, PEERS, SET, SENSMV, shortName,
  MULT, SP, ebSep, rating, ST, medTp, medPost, POSTQ1, ASOF_TXT, FROM_TXT, fwdEvNow, fwdEv27, shares, half, nd27, NCI, atMult, MULT_DIL, dilShares, dilTp, naiveDil, evSens, SH, C } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (s === 'GMRAIRPORT' ? '' : SET.includes(s) ? '' : ' (outside the set)');
const mm = mvPct => half(OWN.med * (1 + mvPct / 100));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; three Buys and one Hold, all on a sum of the parts`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)})${medPost ? `; median of the ${POSTQ1.length} views after the Q1FY27 results ₹${n0(medPost)}` : ''}. ${D.street.method} ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const byFy = Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x (${v.n} weeks)`).join(', ');
const deriv = [
  [`1. Own history from ${FROM_TXT}`, `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${byFy}. ${evTroughFy.length ? 'Troughs left out: ' + evTroughFy.join(', ') : 'No trough year: forward EBITDA never fell below half its prior three-year peak'}`, `Starting point ${n1(OWN.med)}x`],
  ['2. Sector move', `All 13 names of the infrastructure-asset set (GMR Airports is outside it; no other listed airport): trailing EV/EBITDA on ${ASOF_TXT} vs each name's median since ${FROM_TXT}: ${SET.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc2(sectorMv)}`, `× ${k.toFixed(4)}`],
  ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
  ['4. Bull / bear', `Bull: the own median, no sector move (${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(4)})`, `${MULT.bull}x / ${MULT.bear}x`],
  ['5. Street multiples', D.street.multiplesText, 'Close to ours; shown, not applied'],
  ['6. Growth and returns', `EBITDA CAGR FY26-29E ${n1((Math.pow(F.ebitda[2] / X.opBy[2026], 1 / 3) - 1) * 100)}% on our numbers; ROCE 4-7% in FY22-25, 12% in FY26 (Screener); regulated WACC 12.56% (Hyderabad CP4)`, 'Shown, not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives ₹${n0(X.V.tp)}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA, below its own median`,
  blocks: [
    { h: 'How the street values GMR Airports' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'Delhi and Hyderabad are monopolies with regulated returns; FY27 is soft, leverage and dilution are high; the price is a little below the stock\'s own history'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple, leave out trough years, then apply the sector's move. The street values GAL on EV/EBITDA, so we measure that: EV (market value + borrowings incl. leases and the ADP FCCB + minorities − cash − investments, at the latest published balance sheet) divided by the next full year's EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close from ${FROM_TXT} and the ${ASOF_TXT} close. The window starts at the demerger of the energy and urban-infrastructure businesses: before it the price carried businesses that are no longer in the company. We use the post-merger share count (${n1(X.SH0)} cr; ${n1(SH.asOf)} cr after 29-Sep-2026) for every date, because the 2024 merger only moved ADP's minority stake in the airports subsidiary into listed shares: EBITDA and debt were fully consolidated throughout. The rule as written on the shares outstanding at each date is a sensitivity row. The remaining OCRPS and the FCCB are left out of history and target alike; their fully diluted construction is also a sensitivity row.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: deriv, source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close; set at the top of tools/authoring/ADANIPORTS.ctx.js, applied over our window (sector-factor.js --from 2022-02-11)` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : 'Mar-26 book', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. One consolidated multiple on every segment. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E: borrowings incl. leases and the ADP FCCB, less cash and investments (JVs at book). Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['DCF', 'Cross-check', `FCFF FY28-37E, WACC {{dcf.wacc|n1}}%, g ${AS.dcf.terminalGrowth}%`, '–', '{{dcf.blend.methods.1.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['Street SOTP (JM Financial / ICICI Securities)', 'Cross-check', 'Airports by multiple or DCF, plus land', '21.2x / DCF', '115 / 99', `${pc((115 / X.V.tp - 1) * 100)} / ${pc((99 / X.V.tp - 1) * 100)}`, '–', '–'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research; JM Financial (28-May-2026); ICICI Securities (27-Aug-2026)' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Feb-2022: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM. 2022-23 points are high because FY23-24 EBITDA was still recovering from Covid.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'Fully diluted construction', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), dilTp, Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** The street's sums of the parts (₹99-135) bracket our target. The fully diluted construction (history and target both on ${n1(dilShares)} cr shares, the FCCB moved from debt to equity) gives ${MULT_DIL}x and ₹${dilTp}: the market already prices the dilution, so our basic-share target is not inflated by leaving it out. The DCF (₹${n0(mv('dcf').value)}) is far lower: at a {{dcf.wacc|n1}}% WACC, ten years of capex and a combined tax-and-minorities rate of ${AS.taxRate[2]}% leave little free cash, and equity is a thin slice of the enterprise, so small changes in cash flow move it a lot. It tells us the price assumes the airports keep earning regulated returns on new capex for decades, which is the regulatory model, not a given.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, atMult(half(OWN.med))],
      ['Five-year sector move (from 30-Sep-2021)', `${pc1(SENSMV.five)} → ${mm(SENSMV.five)}x`, atMult(mm(SENSMV.five))],
      ['Natural sub-set only (Adani Ports, Gujarat Pipavav, Concor)', `${pc1(SENSMV.nat)} → ${mm(SENSMV.nat)}x`, atMult(mm(SENSMV.nat))],
      ['Power names only', `${pc1(SENSMV.power)} → ${mm(SENSMV.power)}x`, atMult(mm(SENSMV.power))],
      ['Flagged: after the merger (own window from Apr-2024, the set\'s same-window move)', `${n1(OWN_POST)}x × (1 ${pc1(SENSMV.post)}) → ${half(OWN_POST * (1 + SENSMV.post / 100))}x (before: ${n1(OWN_PRE)}x)`, atMult(half(OWN_POST * (1 + SENSMV.post / 100)))],
      ['Window from Apr-2021 (incl. the pre-demerger months)', `${n1(OWN21)}x × (1 ${pc1(SENSMV.y21)}) → ${half(OWN21 * (1 + SENSMV.y21 / 100))}x`, atMult(half(OWN21 * (1 + SENSMV.y21 / 100)))],
      ['Rule as written: shares outstanding at each date', `${n1(OWN.unadj)}x × ${k.toFixed(4)} → ${half(OWN.unadj * k)}x`, atMult(half(OWN.unadj * k))],
      ['Fully diluted construction (OCRPS + FCCB in history and target)', `${n1(OWN.dil)}x × ${k.toFixed(4)} → ${MULT_DIL}x on ${n1(dilShares)} cr shares`, dilTp],
      ['Our equity value spread over diluted shares (double counts: not a valuation)', `${n1(dilShares)} cr shares, FCCB still in debt`, naiveDil],
      ['JM Financial\'s 21.2x on all our EBITDA', '21.2x', atMult(21.2)],
      ['EV ±10% (multiple ±2x)', 'Leverage: equity is ~' + n0(X.equityShare) + '% of EV', `${evSens(-10)} / ${evSens(10)}`],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target. The post-merger window is flagged as a possible regime break (merger, Delhi CP4) but not used.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Delhi revenue +${AS.segments[0].growth.join('% / +')}%, Hyderabad ${AS.segments[1].growth.join('% / ')}%; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Beta ${AS.dcf.beta} (a regulated airport); risk-free ${AS.dcf.rf}%, equity premium ${AS.dcf.erp}%. The engine applies the last forecast year's tax line, which here also carries the minorities' share (${AS.taxRate[2]}%), so the DCF is after minorities and understates the airports' pre-minority cash flow.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Infrastructure-asset peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', `vs median since ${FROM_TXT}`, 'ROE'], rows: PEERS.map(p => [p.symbol === 'GMRAIRPORT' ? '**GMR Airports**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.symbol === 'GMRAIRPORT' ? 'n.m.' : p.pe ? n1(p.pe) : '–', p.evEbitda ? n1(p.evEbitda) : '–', evMove[p.symbol] != null ? pc1(evMove[p.symbol]) : '–', p.symbol === 'GMRAIRPORT' ? 'n.m.' : p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. GMR Airports: P/E and ROE not meaningful (EPS ₹0.16, negative book equity); on our forecasts it trades at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA. JSW Infrastructure listed in Oct-2023.` } },
  ],
};

module.exports = { street, valuation };
