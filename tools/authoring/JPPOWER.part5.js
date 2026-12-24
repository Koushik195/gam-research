// Jaiprakash Power Ventures report, part 5: the street (none) and the valuation (EV/EBITDA on Sep-28E as a one-part SOTP
// less net debt, the CCCP claim and the NARCL settlement; P/E and DCF cross-checks; sensitivities; scenarios; peers).
const X = require('./JPPOWER.ctx');
const { D, F, n0, n1, n2, pc1, price, mv, OWN, OWN21, PEOWN, evByFy, FAC, k, EVMV, EVMV5, PEMV, SET, shortName, MULT, PEMULT, MULT21, peTroughs,
  SP, ebSep, ndSep, tpAt, SENS, SENS2, rating, buyBelow, sellAbove, ASOF_TXT, fwdEvNow, fwdEvSep, shares, evRows21, sep, CCCP, APL_PX, PEERS } = X;
const { ruleText } = require('../../src/ratings');
const { peersAsOf } = require('./asof-peers');
const SELF = peersAsOf(['JPPOWER'], '2026-09-30')[0];
const r1 = v => n1(v);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker has covered JPVL since February 2015',
  blocks: [
    { p: `${D.street._note} The only recent price reference from a buyer is Adani Power's: ₹${n2(APL_PX)} a share for JAL's 24% (₹2,993.59 cr for 164.48 cr shares), agreed under the JAL resolution plan; a strategic block bought with influence over a stressed company is not a fair-value estimate for minorities, but it is a marker.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Company filings as cited; GAM Research' } },
    { callout: '**Where that leaves us:** with no street, the method is ours (the house method for private thermal producers) and so is every estimate. Treat the forecasts as one view with wide error bars.' },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt, CCCPs and the NARCL payment gives {{dcf.tp|inr}}; the claims decide the rest`,
  blocks: [
    { h: 'Method' },
    { p: `No broker discloses a method, so we use the house method for private power producers (Adani Power, Nava, Tata Power, JSW Energy): EV/EBITDA on Sep-28E (½ FY28E + ½ FY29E) operating EBITDA, less net debt at Sep-27E. Two further deductions: the **CCCPs** (₹3,805.53 cr), because they convert into as many shares as their face value buys at the market price, so they are a fixed-rupee claim ahead of today's shareholders; and the **₹511 cr NARCL settlement**, agreed on 19-Sep-2026 and not in our forecasts. The historical EV we use for the multiple includes the CCCPs in the same way.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): the stock's own one-year-forward multiple, times the sector's move. **Window:** JPVL's earnings broke upward inside the five-year window: EPS was ₹0.16 in FY22 and ₹0.08 in FY23, then ₹2.05 before exceptional items in FY24 as finance cost fell and merchant prices rose. Under the turnaround rule (ADANIPOWER precedent) the window starts on 1-Apr-2024, after FY24, the first full year at the new level, and pairs with the ten Power names' move over the same window. JPVL is outside the settled Power set (P/E up to 227x in the window), so it takes the median of all ten. **Measure:** EV = price × 685.35 cr shares + borrowings + CCCPs − cash − investments at the latest published March balance sheet, over the next full year's operating EBITDA (our FY27E/FY28E for recent dates). No forward year is a trough on EBITDA.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history from 1-Apr-2024', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${r1(OWN.med)}x (25th-75th ${r1(OWN.p25)}-${r1(OWN.p75)}x; range ${r1(OWN.min)}-${r1(OWN.max)}x). By forward year: ${['FY26', 'FY27', 'FY28'].map(f => `${f} ${r1(evByFy[f].med)}x`).join(', ')}`, `${r1(OWN.med)}x`],
      ['2. Peer move, same window', `Ten Power names, EV/EBITDA at the ${ASOF_TXT} close vs their median since 1-Apr-2024: ${SET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ')}`, `Median ${pc1(FAC.ev)}`],
      ['3. Result (nearest half-turn)', `${r1(OWN.med)}x × ${k.toFixed(3)} = ${r1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${r1(OWN.p75)}x and 25th ${r1(OWN.p25)}x, each × ${k.toFixed(3)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Five-year view (sensitivity)', `Since Apr-2021 median ${r1(OWN21.med)}x (FY23 forward ${r1(evByFy.FY23.med)}x, FY24 ${r1(evByFy.FY24.med)}x) × five-year move ${pc1(FAC.ev5)}`, `${MULT21}x`],
      ['6. Returns and growth', `No growth capex; ROE ~6% on our FY28E; growth in EBITDA none after FY27E`, 'No premium; none applied (§7c)'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR FY26 (CCCPs); GAM FY27-28E; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Peer moves (EV/EBITDA, x)', head: ['Peer', 'Now', 'Median since Apr-2024', 'Move', 'Five-year median', 'Five-year move', 'P/E move since Apr-2024'], rows: [
      ...SET.map(s => [shortName(s), r1(EVMV[s].cur), r1(EVMV[s].md), pc1(EVMV[s].mv), r1(EVMV5[s].md), pc1(EVMV5[s].mv), PEMV[s] ? pc1(PEMV[s].mv) : '–']),
      { hl: true, cells: ['**Median of ten**', '', '', `**${pc1(FAC.ev)}**`, '', `**${pc1(FAC.ev5)}**`, `**${pc1(FAC.pe)}**`] },
    ], source: 'Screener.in EV/EBITDA and P/E charts (positive values), NSE close 30-Sep-2026' } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : (/net debt/i.test(p.name) ? `net cash ₹${n0(p.value)} cr` : '–'), p.mult ? `${p.mult}x` : '–', n0(p.value), n2(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n2(shares)} cr shares. The target is rounded to whole rupees; the unrounded value is ₹${n2(mv('sotp').value)}.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA (SOTP)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr + net cash ₹${n0(-ndSep)} cr − CCCPs − NARCL`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, discount rate {{dcf.ke|n1}}%, g 2%', '–', '{{dcf.blend.methods.2.value|n1}}', '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}** ({{dcf.upside|chg}})', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021; window from Apr-2024 (median ${r1(OWN.med)}x)`, unit: 'EV incl. CCCPs ÷ next year\'s EBITDA (x)', x: evRows21.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows21.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${r1(OWN.med)}x` }, { v: MULT.base, text: `Our ${MULT.base}x`, color: '#b4232a' }], source: 'Screener.in; AR FY26; GAM' },
      { type: 'hbar', title: 'Target, cross-checks, Adani Power\'s price and the share price', unit: '₹ per share', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Adani Power paid (May-2026)', 'Share price'], series: [{ name: 'Value', values: [mv('sotp').value, mv('pe').value, mv('dcf').value, APL_PX, price].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'GAM Research; ianslive (21-May-2026)' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E from Apr-2024 on EPS before exceptional items (trough forward years ${peTroughs.join(' and ')} left out) has a median of ${r1(PEOWN.med)}x; × the peers' same-window P/E move (${pc1(FAC.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n1(mv('pe').value)}. The DCF gives ₹${n1(mv('dcf').value)} at 12.5% with 2% terminal growth for ageing plants. Both sit below the target. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n1(buyBelow)}, SELL above ₹${n1(sellAbove)}).` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: [
      ...SENS.slice(1).map(s => [s.label, `${r1(s.med)}x × ${(1 + s.mvp / 100).toFixed(3)} → ${s.mult}x`, n1(s.tp)]),
      ...SENS2.map(s => [s[0], s[1], n1(s[2])]),
      ['Current trading multiple', `${r1(fwdEvNow)}x FY28E / ${r1(fwdEvSep)}x Sep-28E EBITDA (EV incl. CCCPs)`, n1(price)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows and claim outcomes are shown, not used for the target.' } },
    { callout: '**The claims are the swing factor.** Paying the lenders\' recompense claim in full would take value to ~₹9.6 a share (SELL); half of it to ~₹13.7 (SELL). Our base follows the accounts, which provide nothing. If we had to underwrite one number, it would be nearer the half-claim case: on the evidence we have, the rule\'s BUY is thin and depends on the claims going away.' },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `${n0(X.bld[0].mu)} / ${n0(X.bld[1].mu)} / ${n0(X.bld[2].mu)} MU at ₹${X.bld.map(b => n2(b.epk)).join(' / ')} EBITDA per kWh; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Claims not included; each ₹1,000 cr of claims paid is ~₹${n1(1000 / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash (debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n1(mv('dcf').value)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate 12.5% (beta 1.0; debt is small). The CCCPs and the NARCL payment are not deducted inside the engine\'s DCF.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research. The engine rounds this grid to the nearest ₹10 for low-priced stocks, so it shows only the direction; base value ₹' + n1(mv('dcf').value) + '.' } },
    { exhibit: { type: 'table', title: 'Power peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
      ...(SELF ? [['**Jaiprakash Power**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
      ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
    ], source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026. Screener\'s EV for JPVL excludes the CCCPs.' } },
  ],
};

module.exports = { street, valuation };
