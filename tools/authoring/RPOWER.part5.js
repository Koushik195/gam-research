// Reliance Power report, part 5: the street (none) and the valuation (EV/EBITDA on Sep-28E as a one-part SOTP less net
// debt; P/B and DCF cross-checks; regime-break sensitivities; scenarios; peers). PLAYBOOK §4, §7c; 1-Dec decision.
const X = require('./RPOWER.ctx');
const { D, F, n0, n1, n2, pc1, price, mv, OWN, OWNALL, evByFy, troughFys, FAC, MV5, PEERS, SET, shortName, MULT, PBMULT, PBOWN, SP, ebSep, ndSep, SENS, SENS2, UNDER, underRating,
  rating, buyBelow, sellAbove, ASOF_TXT, fwdEvNow, fwdEv27, impliedX, shares, evAll, SELF, sep } = X;
const { ruleText } = require('../../src/ratings');
const r1 = v => n1(v);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker covers Reliance Power; the stock trades on news',
  blocks: [
    { p: `No sell-side analyst had a current fundamental note on ${ASOF_TXT}. The last notes we can find are from 2017-2018 (Emkay Buy ₹59 in Apr-2017; HDFC Securities result comments to Nov-2018, via Trendlyne). Price "targets" quoted in the press in 2026 are technical trading calls (for example a 'buy on dips' range of ₹31-35 in Apr-2026), not valuations, and we leave them out. So there is no street method to follow: we use GAM's method for private power producers, EV/EBITDA on forward EBITDA (as for Adani Power and Nava), and no consensus to compare our forecasts with.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule (${MULT.base}x Sep-28E EBITDA) gives {{dcf.tp|inr}}; the last twelve months' ${UNDER.mult}x gives ₹${n0(UNDER.tp)}; the price implies ${n1(impliedX)}x`,
  blocks: [
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple since Apr-2021, then apply the sector's move. **Measure:** EV = market value (on the shares outstanding at each date: 280.5 cr before Jul-2021, 413.58 cr since May-2025) + borrowings + minorities − cash − investments at the latest published March balance sheet, over next year's reported operating EBITDA (our FY27E/FY28E for recent dates); VIPL's ₹2,794 cr of debt is taken out once its EBITDA leaves the forward year. **Trough rule:** forward EBITDA below half the best of the previous three years is a trough; ${troughFys.join(', ')} (₹1,160 cr vs ₹3,575 cr in FY21) qualifies, so the ${evAll.filter(r => r.t).length} weekly points that look forward to it are left out. **Turnaround rule:** not applied: EBITDA never fell to a loss or near zero (the losses were below EBITDA), and a dip is not a turnaround. **Sector move:** Reliance Power is outside the settled ten-name power set (excluded as distorted), so the move is the median of all ten names' EV/EBITDA against their five-year medians: ${pc1(FAC.ev)}.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points (FY24 trough out): median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${evByFy.map(r => `${r.fwd} ${n1(r.med)}x${r.trough ? ' (trough, out)' : ''}`).join(', ')}`, `${n1(OWN.med)}x`],
      ['2. Sector move (five-year)', `Ten power names, EV/EBITDA at the ${ASOF_TXT} close vs their median since 30-Sep-2021: ${MV5.map(r => `${shortName(r.s)} ${pc1(r.mvEv)}`).join(', ')}`, `Median ${pc1(FAC.ev)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${(1 + FAC.ev / 100).toFixed(4)} = ${n2(OWN.med * (1 + FAC.ev / 100))}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th percentile ${n1(OWN.p25)}x, each × the move`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Growth vs what the multiple assumes', 'No growth in our forecasts (no funded projects); the history also had none', 'No adjustment (PLAYBOOK §7c)'],
      ['6. Returns vs cost of capital', 'ROCE 1-7% (Screener, FY22-FY26) vs a ~11% WACC', 'Argues for a lower multiple: shown in the regime-break rows, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR FY26 share history and note 43(a); GAM FY27-28E; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Regime breaks and other windows (1-Dec decision: shown, flagged, not used for the target)', head: ['View', 'Own median × move', 'Multiple', 'Value / share (₹)'], wide: [0], rows: [
      ...SENS.map((s, i) => (i === 0 ? { hl: true, cells: [`**${s.label}**`, `${n2(s.med)}x × ${pc1(s.f)}`, `**${s.mult}x**`, `**${r1(s.tp)}**`] } : [s.flag ? `⚑ ${s.label}` : s.label, `${n2(s.med)}x × ${pc1(s.f)}`, `${s.mult}x`, r1(s.tp)])),
      ...SENS2.map(s => [s[0], '–', s[1], r1(s[2])]),
    ], source: 'GAM Research. Same-window moves: the ten power names against their medians over the same window (Screener EV/EBITDA charts).' } },
    { callout: `**Why we flag the break, and what we would underwrite.** From FY21 to FY24 net debt was 7-15x EBITDA, much of it in projects that had failed (VIPL, Samalkot, the CSP plant) and that lenders later settled below face (the FY25 VIPL gain was ₹3,230 cr). The market was not paying ${n1(OWN.med)}x for Sasan and Rosa; it was valuing an option on equity behind distressed debt at face value. Since the deleveraging (Apr-2024) the median is ${n1(X.W24.med)}x, and over the last twelve months, with the enforcement actions, ${n1(UNDER.med)}x. The rule as written gives {{dcf.tp|inr}} (${rating}); **the value we would underwrite is ₹${n0(UNDER.tp)}** (${UNDER.mult}x, last twelve months × the same-window move), still ${underRating} on the rule's thresholds, and we would not pay more while the Samalkot guarantee and the enforcement cases are open.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : `₹${n0(-p.value)} cr`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n2(shares)} cr shares. Net debt includes the defaulted SMPL (₹1,750 cr) and RSTEPL (₹1,815 cr) loans; overdue interest (₹981 cr) is not in it (sensitivity row above).` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(ndSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['P/B', 'Cross-check', `Sep-28E book ₹${n1(sep(F.bvps))}/share`, `${PBMULT.base}x (bull ${PBMULT.bull}x, bear ${PBMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', X.pc(mv('pb').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', '10-year FCFF, WACC {{dcf.ke|n1}}%, g 2%', '–', '{{dcf.blend.methods.2.value|n1}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021 (median ${n1(OWN.med)}x; ${n1(OWNALL.med)}x with the trough)`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evAll.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evAll.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Rule ${MULT.base}x`, color: '#b4232a' }, { v: UNDER.mult, text: `Underwrite ${UNDER.mult}x`, color: '#7a6a8e' }], source: 'Screener.in; AR FY26; GAM' },
      { type: 'hbar', title: 'Target, underwrite value and cross-checks vs the price', unit: '₹ per share (base case)', x: ['EV/EBITDA (rule target)', 'Last 12 months (underwrite)', 'P/B', 'DCF', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(UNDER.tp), Math.round(mv('pb').value), Math.round(mv('dcf').value), price], fmt: 'inr' }], labels: 'all', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/B: own P/B on forward book since Apr-2021 has a median of ${n2(PBOWN.med)}x; × the power names' P/B move (${pc1(FAC.pb)}) gives ${PBMULT.base}x Sep-28E book = ₹${n1(mv('pb').value)}. The DCF (₹${n1(mv('dcf').value)}) discounts flat cash flows from two plants at ~11% with 2% terminal growth: roughly the price. Both say the market is paying for the plants about what they are worth to equity after debt; the rule's ${MULT.base}x says the stock has historically traded much richer. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (rule)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `${n0(X.bld[0].mu)} MU a year; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Each 1x of multiple is ~₹${n1(ebSep / shares)} a share; each ₹1,000 cr of net debt ~₹${n1(1000 / shares)}.`],
    ], source: 'GAM Research. Even the bear case sits above the price because the rule\'s 25th percentile (12.5x) is above today\'s 8.4x: the regime-break rows are the better guide to the downside.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (Mar-27E; the SOTP uses Sep-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value**', '**₹' + n1(mv('dcf').value) + '**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC ~10.8% (beta set to 0.72 so the engine\'s rate equals our WACC; cost of equity ~15.5%, debt ~60% of capital). The DCF value is the per-share value rolled forward six months at the ~10.8% discount rate (the value used in the cross-check table), shown to one decimal; the engine\'s own rounding to ₹10 (which would show ₹20) is too coarse for a ₹20 stock, so its sensitivity grid is not shown.' } },
    { exhibit: { type: 'table', title: 'Power peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
      ...(SELF ? [['**Reliance Power**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', 'n.m.', n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
      ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
    ], source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026. Reliance Power\'s P/E is not meaningful (Screener\'s peer table shows 38x, which we cannot reconcile; reported trailing profit is a loss).' } },
  ],
};

module.exports = { street, valuation };
