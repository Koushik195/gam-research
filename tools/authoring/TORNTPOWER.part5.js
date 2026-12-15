// Torrent Power report, part 5: the street and the valuation (SOTP of the reported segments at Torrent's own forward
// EV/EBITDA × the sector factor, less net debt; P/E and DCF cross-checks; sensitivities; scenarios; peers).
const X = require('./TORNTPOWER.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, mv, OWN, OWNRR, OWNHP, FAC, MULT, PEMULT, PEOWN, PEREP, PBOWN, FACPB, PBMULT, SP, ebSep, ndSep, segSep, unSep, tpAt, SENS, geo, geoTp, STREETX, pbTp, peRepTp, noCwTp,
  rating, buyBelow, sellAbove, ST, medTp, ASOF_TXT, PEERS, SELF, SET, shortName, shares, CW, NCI, sep, X: MX } = X;
const { ruleText } = require('../../src/ratings');
const dt = s => s.split('-').reverse().join('-');
const r0 = v => n0(Math.round(v));
const mvRow = s => MX.MV5.find(r => r.s === s), rrRow = s => MX.MVRR.find(r => r.s === s);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: five targets from ₹1,270 to ₹1,780, median ₹${n0(medTp)}; four of five use a sum of the parts`,
  blocks: [
    { p: `Five brokers had a current note on ${ASOF_TXT}: ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${dt(s.date)})`).join(', ')}. Consensus across eleven analysts was ~₹1,477 in June 2026. Four value Torrent as a sum of the parts: Elara and Motilal Oswal put the licensed distribution business and the cost-plus plants at 2.0-2.5x estimated regulated equity and the rest (franchises, DGEN, Nabha, renewables) at 9-14x EBITDA; Geojit uses EV/PBDIT by segment (7x / 9x / 12x) and adds DCFs for Raigad, transmission and Anuppur; JM does not disclose its parts. Jefferies applies one 15x Sep-28E EV/EBITDA. ${D.street.majority}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { callout: `**Where we part company:** we use the street's method and broadly its EBITDA. We do not pay 12-15x for the renewables or add option value for projects that earn after FY29, and we deduct the net debt that pays for them. The Buy cases (Jefferies 15x, Geojit's project DCFs) need the whole ₹80,000 cr plan built on time at the contracted returns; the Reduce/Neutral cases (Elara, MOSL, JM: ₹1,270-1,385) are closer to us.` },
  ],
};

const sensRows = [
  ...SENS.slice(1).map(s => [s.label, `${n1(s.med)}x × ${(1 + s.f / 100).toFixed(3)} → ${s.mult}x`, r0(s.tp)]),
  ['Geojit\'s segment multiples on our Sep-28E PBDIT (no project DCFs)', `Gen ${geo.gen}x, T&D ${geo.td}x, RE ${geo.re}x; unallocated 9x`, r0(geoTp)],
  ...STREETX.map(s => [`${s.who} on our EBITDA`, `${s.x}x`, r0(s.tp)]),
  ['Raigad and Anuppur at zero instead of cost', `−₹${n0(CW.total)} cr`, r0(noCwTp)],
  ['P/B on exact book (own forward median × peers\' P/B move)', `${n2(PBOWN.med)}x × ${(1 + FACPB / 100).toFixed(3)} → ${PBMULT}x Sep-28E book ₹${n0(sep(F.bvps))}`, r0(pbTp)],
  ['P/E on reported EPS (FY25 incl. the ₹637 cr tax one-off)', `${n1(PEREP.med)}x × ${(1 + FAC.pe / 100).toFixed(3)} → ${X.half(PEREP.med * (1 + FAC.pe / 100))}x`, r0(peRepTp)],
  ['Growth uplift: none applied', 'PLAYBOOK §7c; the street-multiple rows show what one would be worth', '–'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}}; the stock trades at ${n1(MX.fwdEvNow)}x FY28E`,
  blocks: [
    { h: 'How the street values Torrent Power' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [5, 7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP (EV/EBITDA by segment)**', `**${MULT.base}x all parts**`, '**Sep-28E**', 'Street method; the multiple the stock has earned since 2021; projects at cost until they earn'] },
    ], source: 'Broker PDFs (Motilal Oswal, Elara, Geojit) and press coverage (Jefferies 17-Sep-2026, JM via Business Today 11-Feb-2026) as cited in deep.json' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `**Method:** the street's sum of the parts. **Parts:** the three reported segments (Generation incl. Nabha, T&D, Renewables) on Sep-28E PBDIT, less the unallocated line (corporate cost and the other income inside segment results), less net debt at Sep-27E and minorities at book, plus Raigad and Anuppur at the cost spent by Sep-27E. **Multiple:** no part has a listed history of its own, so each uses Torrent's own one-year-forward EV/EBITDA × the sector factor (house rule). The street's P/BV-on-regulated-equity for licensed distribution cannot be copied because Torrent does not disclose regulated equity or a separate licensed-distribution profit; the P/B row below shows the house P/B rule for the whole company instead. **Window:** since 1-Apr-2021: no forward year is a trough (EBITDA never fell below half the best of the prior three years) and there was no turnaround (FY22's low profit was a non-cash impairment). **Measure:** EV = market value + borrowings + minorities − cash − investments at the latest published balance sheet, over next year's operating EBITDA before other income; Nabha is excluded on both sides until a published balance sheet includes it.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly closes: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). By year: ${MX.evByFy.map(r => `${r.fy} ${n1(r.med)}x`).join(', ')}`, `${n1(OWN.med)}x`],
      ['2. Sector factor (five years)', `Nine other Power names, EV/EBITDA at the ${ASOF_TXT} close vs their five-year medians: ${MX.MV5.map(r => `${shortName(r.s)} ${pc1(r.mvEv)}`).join(', ')}`, `Median ${pc1(FAC.ev)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${(1 + FAC.ev / 100).toFixed(3)} = ${n1(OWN.med * (1 + FAC.ev / 100))}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th ${n1(OWN.p25)}x × ${(1 + FAC.ev / 100).toFixed(3)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime break (sensitivity, 1-Dec rule)', `The stock re-rated in 2023-24 (forward EV/EBITDA ~6-8x to 12-15x). Since Apr-2024: median ${n1(OWNRR.med)}x × the peers' same-window move ${pc1(FAC.evRR)}`, `${SENS[2].mult}x → ₹${r0(SENS[2].tp)} (not used)`],
      ['6. Street multiples', 'Jefferies 15x Sep-28E; Elara/MOSL RE 12-14x, franchise 4-12x, Nabha 9-10x; Geojit 7x / 9x / 12x', 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM FY27-28E (ex-Nabha); sector-factor.js gives the same ${pc1(FAC.ev)} (EV/EBITDA) and ${pc1(FAC.pe)} (P/E)` } },
    { exhibit: { type: 'table', title: 'Sector factor: the nine other Power names', head: ['Peer', 'EV/EBITDA now', 'Five-year median', 'Move', 'Move since Apr-2024', 'P/E now', 'P/E five-year median', 'P/E move'], rows: [
      ...SET.map(s => { const a = mvRow(s), b = rrRow(s); return [shortName(s), n1(a.ev), n1(a.medEv), pc1(a.mvEv), pc1(b.mvEv), n1(a.pe), n1(a.medPe), pc1(a.mvPe)]; }),
      { hl: true, cells: ['**Median of nine**', '', '', `**${pc1(FAC.ev)}**`, `**${pc1(FAC.evRR)}**`, '', '', `**${pc1(FAC.pe)}**`] },
    ], source: 'Screener.in EV/EBITDA and P/E charts (positive values), NSE close 30-Sep-2026. Torrent itself (excluded): P/E +20.5%, EV/EBITDA −1.5% vs five-year medians.' } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `${p.metric < 0 ? '−' : ''}₹${n0(Math.abs(p.metric))} cr Sep-28E` : (/net debt/i.test(p.name) ? `₹${n0(-p.metric)} cr` : (p.metricLabel || '–').replace(/ \(capexBuild\)/, '')), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr = segments ₹${n0(segSep('gen') + segSep('td') + segSep('re'))} cr less unallocated ₹${n0(-unSep)} cr. Minorities ₹${n0(NCI)} cr at Mar-26 book. ${n2(shares)} cr shares.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**SOTP (EV/EBITDA)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(ndSep)} cr + projects at cost − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, WACC 9.75%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS before the FY25 tax one-off has a median of ${n1(PEOWN.med)}x; × the peers' five-year P/E move (${pc1(FAC.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}, below the target because our EPS does not grow. The DCF (₹${n0(mv('dcf').value)}) says the same in cash: at a 9.75% WACC, ~₹46,000 cr of FY27-29E spending and its slow payback do not support ₹${n0(price)} unless Raigad, Anuppur and the renewables earn well above their cost of capital. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, alternative windows, street views and reported-earnings medians are shown, not used. EBITDA carries no material one-offs in FY23-FY26 (the FY25 one-off is a tax item), so a reported-EBITDA row equals the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; Bhiwandi renewed; renewables 1.0 / 1.3 / 1.5 GWp a year; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (the pre-re-rating level). Each ₹1,000 cr of Sep-28E EBITDA is ~₹${n0(1000 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC 9.75% (beta set to 0.54 so the engine\'s rate equals our WACC; cost of equity 11.75%). Explicit free cash flow is negative through the build-out, so the terminal value exceeds 100% of EV.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Power peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
      ...(SELF ? [['**Torrent Power**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
      ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
    ], source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026' } },
  ],
};

module.exports = { street, valuation };
