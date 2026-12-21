// Nava report, part 5: the street (none current) and the valuation (SOTP of Zambia, India and ferro alloys at Nava's own
// forward EV/EBITDA × the sector factor; agribusiness at cost; less net debt and ZCCM-IH's 35%; P/E and DCF cross-checks).
const X = require('./NAVA.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, mv, OWN, OWNRR, FAC, MULT, PEMULT, PEOWN, PEREP, PERR, SP, ebParts, zS, iS, fS, nd, agri, nci, ZND, SENS, SENS2, sepEps, peRepX, peRRX,
  impliedX, rating, buyBelow, sellAbove, ASOF_TXT, PEERS, SELF, SET, shortName, shares, X: MX } = X;
const { ruleText } = require('../../src/ratings');
const dt = s => (s.length === 10 ? s.split('-').reverse().join('-') : s);
const r0 = v => n0(Math.round(v));
const mvRow = s => MX.MV5.find(r => r.s === s), rrRow = s => MX.MVRR.find(r => r.s === s);
const ST = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker covers Nava; the last research note with a target is from 2023',
  blocks: [
    { p: `No institutional broker had a note on Nava within the twelve months to ${ASOF_TXT}. The notes we found are old: Eastern Financiers (Jun-2023, Buy, ₹480 on the pre-split share, ₹240 today), IDBI Capital (2016-2018, Buy, ₹161-196 pre-split) and Karvy (2015, Buy). None of them discloses a valuation method we could read: fewer than two brokers disclose a method, so there is no street method to follow and the method is ours (PLAYBOOK §1). A chart-based call from Jainam (Jan-2026, ₹701 over 1-1.5 months) and an advisory blog quoting an unsourced "consensus" of ₹790 (Aug-2026) are not valuations; we list them and do not use them.` },
    { exhibit: { type: 'table', title: 'Every research note we found', head: ['Who', 'Date', 'Call', 'Target (₹, today\'s share)', 'Method', 'Note'], wide: [5], rows: [
      ...ST.older.map(s => [s.broker, dt(s.date), s.rating, `${n1(s.tp)} (${s.tpOriginal})`, s.method, s.note || s.horizon]),
      ...ST.nonBroker.map(s => [s.who, dt(s.date), s.call, '–', 'Not a valuation', s.note]),
    ], source: 'Broker and advisory sites as cited in deep.json; Trendlyne copies of broker PDFs require a login (not read).' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Company filings as cited; GAM Research' } },
    { callout: `**What the missing coverage means:** the price is set by individual investors (promoters 50%, public 39%, Indian institutions <1%) who have watched the stock go from ₹37 (Apr-2021) to ₹${n0(price)}. Without broker estimates there is no consensus to beat or miss; the risk is that the market's ${n1(MX.fwdEvNow)}x FY28E EV/EBITDA (our numbers) is not anchored by anyone's cash-flow work.` },
  ],
};

const sensRows = [
  ...SENS.slice(1).map(s => [s.label, `${n2(s.med)}x × ${(1 + s.f / 100).toFixed(3)} → ${s.mult}x`, r0(s.tp)]),
  ...SENS2.map(s => [s[0], s[1], r0(s[2])]),
  ['P/E on reported EPS (incl. ECL write-backs, kwacha tax items)', `${n1(PEREP.med)}x × ${(1 + FAC.pe / 100).toFixed(3)} → ${peRepX}x Sep-28E EPS ₹${n2(sepEps)}`, r0(peRepX * sepEps)],
  ['P/E since Apr-2024 × peers\' same-window P/E move', `${n1(PERR.med)}x × ${(1 + FAC.peRR / 100).toFixed(3)} → ${peRRX}x`, r0(peRRX * sepEps)],
  ['What the price implies', `${n2(impliedX)}x Sep-28E EBITDA on our parts`, n0(price)],
  ['Growth uplift: none applied', 'PLAYBOOK §7c; Phase II is in the EBITDA already', '–'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA, less net debt and ZCCM-IH's 35%, gives {{dcf.tp|inr}}; the stock trades at ${n1(impliedX)}x`,
  blocks: [
    { h: 'Method: ours, because there is no street' },
    { p: `**Method:** a sum of the parts on EV/EBITDA, the house method for private power producers with several businesses (Tata Power, JSW Energy, Torrent Power, Adani Power). It suits Nava for three reasons: P/E is distorted by ECL write-backs, kwacha deferred tax and the end of Maamba's tax holiday; the parts have different owners (Zambia 65%, the rest 100%); and the agribusiness earns nothing yet. **Parts:** Zambia at 100% (Phase I, mine, Phase II, solar), India power with services and corporate cost, and ferro alloys, each on Sep-28E EBITDA (½ FY28E + ½ FY29E) before other income; avocado and sugar at cost; less net debt at Sep-27E; less ZCCM-IH's 35% of Zambia at the same multiple, deducted once. **Multiple:** no part has a listed history, so each uses Nava's own one-year-forward EV/EBITDA × the sector factor (house rule). **Window:** since 1-Apr-2021; no forward year is a trough. **Turnaround rule:** does not apply: EPS was never a loss or near zero (FY21 ₹13.5, FY22 ₹17.8 reported, ₹25.8 before one-offs). **Regime break:** the multiple re-rated from ~3-4x (FY22-23, ZESCO arrears and Maamba's debt) to ~8-10x (FY25-26, after the award and the debt prepayment). Per the 1-Dec decision we publish on the full window as written and show the post-Apr-2024 window as a sensitivity: ${SENS[1].mult}x → ₹${r0(SENS[1].tp)}.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA (before other income and ECL), ${OWN.n} weekly closes: median ${n2(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). By year traded (on the next year's EBITDA): ${MX.evByFy.map(r => `${r.fy} ${n1(r.med)}x`).join(', ')}`, `${n2(OWN.med)}x`],
      ['2. Sector factor (five years)', `Nine other Power names, EV/EBITDA at the ${ASOF_TXT} close vs their five-year medians: ${MX.MV5.map(r => `${shortName(r.s)} ${pc1(r.mvEv)}`).join(', ')}`, `Median ${pc1(FAC.ev)}`],
      ['3. Result (nearest half-turn)', `${n2(OWN.med)}x × ${(1 + FAC.ev / 100).toFixed(3)} = ${n2(OWN.med * (1 + FAC.ev / 100))}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th ${n1(OWN.p25)}x × ${(1 + FAC.ev / 100).toFixed(3)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime break (sensitivity, 1-Dec rule)', `Since Apr-2024: median ${n2(OWNRR.med)}x × the peers' same-window move ${pc1(FAC.evRR)}`, `${SENS[1].mult}x → ₹${r0(SENS[1].tp)} (not used)`],
    ], source: `Screener.in prices and March balance sheets to ${ASOF_TXT}; GAM FY27-28E; sector-factor.js gives the same ${pc1(FAC.ev)} (EV/EBITDA) and ${pc1(FAC.pe)} (P/E)` } },
    { exhibit: { type: 'table', title: 'Sector factor: the nine other Power names', head: ['Peer', 'EV/EBITDA now', 'Five-year median', 'Move', 'Move since Apr-2024', 'P/E now', 'P/E five-year median', 'P/E move'], rows: [
      ...SET.map(s => { const a = mvRow(s), b = rrRow(s); return [shortName(s), n1(a.ev), n1(a.medEv), pc1(a.mvEv), pc1(b.mvEv), n1(a.pe), n1(a.medPe), pc1(a.mvPe)]; }),
      { hl: true, cells: ['**Median of nine**', '', '', `**${pc1(FAC.ev)}**`, `**${pc1(FAC.evRR)}**`, '', '', `**${pc1(FAC.pe)}**`] },
    ], source: `Screener.in EV/EBITDA and P/E charts (positive values), NSE close ${ASOF_TXT}. Nava itself (excluded): EV/EBITDA ${n1(MX.SELF5.ev)}x vs ${n1(MX.SELF5.medEv)}x (${pc1(MX.SELF5.mvEv)}), P/E ${n1(MX.SELF5.pe)}x vs ${n1(MX.SELF5.medPe)}x (${pc1(MX.SELF5.mvPe)}).` } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : (/net debt/i.test(p.name) ? `₹${n0(-p.metric)} cr` : p.name.startsWith('Less: ZCCM') ? `35% × (₹${n0(zS)} cr × ${MULT.base}x − ₹${n0(ZND)} cr)` : 'Cost to Sep-27E'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Sep-28E EBITDA in the parts ₹${n0(ebParts)} cr (Zambia ₹${n0(zS)} cr, India ₹${n0(iS)} cr, ferro ₹${n0(fS)} cr). ${n2(shares)} cr shares.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**SOTP (EV/EBITDA)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebParts)} cr − net debt ₹${n0(nd)} cr + agribusiness at cost − ZCCM-IH ₹${n0(nci)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(sepEps)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-30E + terminal value, WACC 14.25%, g 3%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS before one-offs has a median of ${n1(PEOWN.med)}x (the stock traded at 2-5x earnings until 2023); × the peers' five-year P/E move (${pc1(FAC.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${r0(mv('pe').value)}, below the SOTP because P/E has no room for the agribusiness at cost and charges the full minority and tax drag. The DCF (₹${r0(mv('dcf').value)}) at a 14.25% WACC says the same in cash: Phase II's contracted dollars do not support ₹${n0(price)} once Zambian risk is priced. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, alternative windows and reported-earnings medians are shown, not used.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; Phase II from mid-2027; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x; agribusiness at half of cost. Each 1x on the multiple is ~₹${n0((ebParts - 0.35 * zS) / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-30E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash (Mar-27E; negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC 14.25% (beta set to 1.29 so the engine\'s rate equals our WACC). Tax rate includes ZCCM-IH\'s share, so the value is to Nava\'s owners. Two explicit years and one normalised year: FY29E growth is a one-time step.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Power peers at the ${ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
      ...(SELF ? [['**Nava**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
      ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
    ], source: `Screener.in (trailing, as reported; Nava's P/E on profit before minorities), NSE close ${ASOF_TXT}` } },
  ],
};

module.exports = { street, valuation };
