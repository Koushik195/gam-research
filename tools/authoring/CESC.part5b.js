// CESC report, part 5b: the sum of the parts, cross-checks, sensitivities, scenarios, DCF and peers.
const X = require('./CESC.ctx');
const { F, n0, n1, n2, pc, price, mv, MULT, HPE, FAC, SP, pPb, pRe, pNd, pIdle, pNci, bookSep, reBook, coreSep, reSep, ndSep, reEq, sotpRaw, SENS, PEV, rating, buyBelow, sellAbove, PEERS, SELF, shortName, shares, sep, RB, RS, V } = X;
const { ruleText } = require('../../src/ratings');
const r0 = v => n0(Math.round(v));
const P5 = require('./CESC.part5');

const blocks = [
  { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
    [pPb.name, `Sep-28E owners' book ₹${n0(bookSep)} cr (½ FY28E + ½ FY29E; already net of the Noida, Crescent and Purvah minorities) less the renewables' share of it at Sep-27E ₹${n0(reBook)} cr = ₹${n0(coreSep)} cr`, `${MULT.pb.base}x`, n0(pPb.value), n1(pPb.perShare)],
    [pRe.name, `Sep-28E EBITDA ₹${n0(reSep)} cr (½ FY28E + ½ FY29E): Bhadla, the Kolkata hybrid, ReNew's 1.4 GWp, the Noida hybrid and half a year of REMCL and SECI wind in FY29E`, `${MULT.ev.base}x`, n0(pRe.value), n1(pRe.perShare)],
    [pNd.name, `Project debt in Purvah and the ReNew SPVs, ½ Mar-27E + ½ Mar-28E (GAM estimate from ~₹${n0(RB.mar26.extNetDebt)} cr at Mar-26)`, '–', n0(pNd.value), n1(pNd.perShare)],
    [pIdle.name, `Spend to Sep-27E on the SECI 300 MW solar + storage, SECI 175 MW wind and SECI 70 MW round-the-clock projects (all FY30 COD)`, 'At cost', n0(pIdle.value), n1(pIdle.perShare)],
    [pNci.name, 'Purvah is 96.14% owned; outside holders\' book ₹35.51 cr at 31-Mar-2026', '1x', n0(pNci.value), n1(pNci.perShare)],
    { hl: true, cells: ['**Equity value / target (rounded to ₹1)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, `**${n2(sotpRaw)} → {{dcf.tp|num}}**`] },
  ], source: `GAM Research. ${n2(shares)} cr shares. Renewables equity at our value: ₹${n0(reEq)} cr (₹${n1(reEq / shares)} a share) vs ₹${n0(reBook)} cr of group money and kept profit in them at Sep-27E: at ${MULT.ev.base}x Sep-28E EBITDA the portfolio is worth less than its book, because ₹${n0(RS.cwSep27 - RS.idleSep27)} cr of projects that are still being built at Sep-27E earn only part of a year (or nothing) in Sep-28E.` } },
  { exhibit: { type: 'table', title: 'Which part follows which rule (minorities counted once)', head: ['Part', 'Rule', 'Why'], wide: [1, 2], rows: [
    ['Kolkata, thermal, Noida, Chandigarh, franchises', 'No listed history: CESC\'s own forward P/B since Apr-2021 × the peers\' P/B move on exact book', 'PL and HDFC Securities value these on book / regulated equity (I-Sec\'s DCF is ~2.7x regulated equity). Owners\' book already excludes Noida\'s 27.27% and Crescent\'s 32.17% outside holders'],
    ['Renewables (Purvah + ReNew SPVs, 100%)', 'No listed history: CESC\'s own forward EV/EBITDA since Apr-2021 × the peers\' EV/EBITDA move', 'All three readable brokers use EV/EBITDA; their multiples (8.5x, 10x, 13x) differ too much to say the street "clearly does otherwise", so the house rule applies'],
    ['Renewables\' share of book', 'Taken out of Part 1 at Sep-27E (group equity, loans and kept profit)', 'Otherwise the same rupee is valued twice: once at P/B inside book and again inside renewables EV. Sep-27E matches the debt and work-in-progress date, so spending after the target date moves neither side'],
    ['Renewables project debt', 'Net debt at Sep-27E (house date)', 'Estimated: Purvah does not publish its debt. Mar-26 from AR note 41 (assets ₹4,671 cr less group money and other liabilities) + ReNew\'s debt + 80% of spend − cash the projects earn'],
    ['Projects with no Sep-28E earnings', 'At cost (TORNTPOWER precedent)', 'Funded by Sep-27E but in service only in FY30: zero value at 9x on Sep-28E EBITDA otherwise'],
    ['Cell plant (CESC Green, 3 GW)', 'At cost (nets to zero)', 'Its assets are in book and its funding in group debt; no earnings modelled until the lines run (2027)'],
    ['Purvah minorities', 'Mar-26 book', '3.86% outside holders (not named in the annual report); the only minority not already out of owners\' book'],
  ], source: 'PLAYBOOK §4 (SOTP rules); GAM Research' } },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**SOTP**', '**Target**', 'Core book × P/B + renewables EV − their debt + idle projects − minorities', `${MULT.pb.base}x book, ${MULT.ev.base}x EBITDA (bull ${MULT.pb.bull}x / ${MULT.ev.bull}x, bear ${MULT.pb.bear}x / ${MULT.ev.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(sep(F.eps))}`, `${MULT.pe.base}x (bull ${MULT.pe.bull}x, bear ${MULT.pe.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-39E, WACC {{dcf.wacc|n1}}%, g {{dcf.terminalGrowth|n1}}%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research. Bull and bear apply their multiples to their own Sep-28E book (base book + the extra profit each scenario keeps) and their own renewables EBITDA.' } },
  { callout: `**What the cross-checks tell us.** P/E sits above the target and the DCF close to it. P/E: own forward P/E on reported EPS has a median of ${n1(HPE.med)}x since Apr-2021; × the peers' move (${FAC.pe.toFixed(2)}%) gives ${MULT.pe.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. P/E credits CESC with all its earnings, including the regulatory income that the SOTP takes inside book (P/B), and it charges nothing for the ₹${n0(RS.cwSep27)} cr of renewables that are still being built. The DCF (₹${n0(mv('dcf').value)}) charges for every rupee of the ₹${n0(F.capex.reduce((a, b) => a + b, 0))} cr of FY27-29E capex and gets {{dcf.tvShare|pct}} of its value from the terminal year: free cash flow is negative until ${(V.rows.find(r => r.fcff > 0) || {}).year || 'after FY39E'}. It is too sensitive to be more than a check (₹{{dcf.sens.grid.4.0|num}} to ₹{{dcf.sens.grid.0.4|num}} across ±1 point of WACC and growth). The SOTP is the street's method and our target. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: [
    ...SENS.map(s => [s[0], s[1], r0(s[2])]),
    ...PEV.slice(1).map(p => [p.k, `${n2(p.med)}x → ${p.m}x Sep-28E EPS`, r0(p.tp)]),
    ['Growth uplift: none applied', 'PLAYBOOK §7c; the street-multiple rows show what one would be worth', '–'],
  ], source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, alternative windows, street views and adjusted-earnings medians are shown, not used.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.ev.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Company EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr (Screener basis); ~${n1(RS.rows[2].mwpEnd / 1000)} GWp of renewables in service at Mar-29E (the FY30 projects not yet earning); Dhariwal held through FY28E and modestly re-priced in FY29E; Kolkata\'s standalone regulatory income ₹200 / 180 / 160 cr; ${MULT.pb.base}x book, ${MULT.ev.base}x EBITDA.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.ev.bear}x. Each 0.1x of P/B is ~₹${n0(0.1 * bookSep / shares)} a share; each turn of renewables EV/EBITDA ~₹${n0(reSep / shares)}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. WACC ~9.0%: cost of equity ~11.9% (beta ~0.9), post-tax debt ~5.4%, ~47% debt at market value; the engine discounts at rf + beta × ERP, so beta is set to 0.42 to give 9.0%. Margin fades to 30%, capex to 12% of sales, growth to 6%. Engine limit: minorities (₹659 cr of book at Mar-26, ~₹5 a share) are not deducted, so the DCF is slightly generous.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Power peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...(SELF ? [['**CESC**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
    ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
  ], source: 'Screener.in (trailing, as reported; CESC\'s P/E on profit before minorities), NSE close 30-Sep-2026' } },
];

const valuation = { id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.pb.base}x book for the licensed and thermal businesses plus renewables at ${MULT.ev.base}x EBITDA, net of their debt, gives {{dcf.tp|inr}}: ${rating}`, blocks: [...P5.deriv, ...blocks] };

module.exports = { valuation };
