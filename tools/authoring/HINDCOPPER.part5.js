// Hindustan Copper report, part 5: the street and the valuation (EV/EBITDA on Sep-28E; multiple derived from the stock's own
// forward EV/EBITDA since Apr-2021 and the non-ferrous peers' move vs five-year medians; P/E and DCF cross-checks; scenarios;
// sensitivities incl. the 1-Dec regime-break window; peers).
const X = require('./HINDCOPPER.ctx');
const { lineAt } = require('./HINDCOPPER.build');
const { D, F, V, BL, n0, n1, n2, pc, pc1, price, mv, MULT, peMULT, OWN, OWN_H, OWN_POST, FM, evByFy, evTroughs, evSeries, evMove, peMove, kEv, kPe, sens, evMv, peMv, P, PEERS, USED, EXCL, EXTRA, shortName,
  ebitdaSep, ncSep, epsSep, evAt, rating, ST, STALE, medTp, half, ASOF_TXT, evNowFy28, AR, shares } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const ourAt = s => { const m = String(s.multiple || '').match(/^(\d+(?:\.\d+)?)x/); return s.method === 'EV/EBITDA' && m ? n0(evAt(+m[1])) : '–'; };
const at = mv0 => half(OWN.med * (1 + mv0 / 100));
const spotB = { ...BL, lmeUsd: [14416, 14416, 14416], realPctLme: [103, 103, 103] };
const spotSep = (lineAt(spotB, 1).ebitda + lineAt(spotB, 2).ebitda) / 2;
const valAtEb = (eb, m) => Math.round((m * eb + ncSep) / shares);
const arSep = AR.ebitda.FY28E; // Anand Rathi gives no FY29E: FY28E used as a proxy for Sep-28E

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three Buys, median target ₹${n0(medTp)}, built on higher copper and volume`,
  blocks: [
    { p: `Coverage is thin. Three houses had a standing view on ${ASOF_TXT}: Anand Rathi (Buy, ₹715, DCF; updated after Q1FY27 on 17-Aug), SBI Securities (Buy, ₹636, May-2026) and BP Wealth (Buy, ₹587, Apr-2026, a target the stock passed in May). The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}. The only multiple we could see is HDFC Securities' 12x FY28E EV/EBITDA (Nov-2025, a 2-3 quarter view long overtaken by the price). Anand Rathi's DCF assumes revenue rising from ₹4,873 cr (FY27E) to ₹13,700 cr (FY36E) and LME of $13,517 / $12,800 for FY27-28E; it points to global copper miners at 13-15x forward EV/EBITDA.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['View', 'Argument'], wide: [1], rows: D.critiques, source: 'Broker notes and press as cited (Nov-2025 to Sep-2026); GAM Research' } },
  ],
};

const sensRows = [
  ['Own median, forward years all reported (Apr-2021 to Mar-2025)', `${n2(OWN_H.med)}x × ${kEv.toFixed(3)} → ${half(OWN_H.med * kEv)}x`, n0(evAt(half(OWN_H.med * kEv)))],
  ['Own median after the 2024 re-rating (from Apr-2024; regime-break view, 1-Dec decision)', `${n2(OWN_POST.med)}x × ${kEv.toFixed(3)} → ${half(OWN_POST.med * kEv)}x`, n0(evAt(half(OWN_POST.med * kEv)))],
  ['Set plus Vedanta (distorted history)', `move ${pc1(sens.withVedl)} → ${at(sens.withVedl)}x`, n0(evAt(at(sens.withVedl)))],
  ['Widened: non-ferrous + steel set + NMDC + Coal India', `move ${pc1(sens.wide)} → ${at(sens.wide)}x`, n0(evAt(at(sens.wide)))],
  ['Steel and mining only (no non-ferrous)', `move ${pc1(sens.wideNoVedl)} → ${at(sens.wideNoVedl)}x`, n0(evAt(at(sens.wideNoVedl)))],
  ['No sector move (own median only = bull multiple)', `${n2(OWN.med)}x → ${half(OWN.med)}x`, n0(evAt(half(OWN.med)))],
  [`Copper stays at the 30-Sep price ($14,416, 103% of LME) through FY29`, `Sep-28E EBITDA ₹${n0(spotSep)} cr at ${MULT.base}x`, n0(valAtEb(spotSep, MULT.base))],
  ['Anand Rathi\'s FY28E EBITDA at our multiple', `₹${n0(arSep)} cr at ${MULT.base}x`, n0(valAtEb(arSep, MULT.base))],
  ['HDFC Securities\' 12x (Nov-2025) on our EBITDA', 'On our Sep-28E EBITDA and net cash', n0(evAt(12))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EV/EBITDA plus net cash gives {{dcf.tp|inr}}; the price needs record copper to last`,
  blocks: [
    { h: 'How we value HCL' },
    { p: 'The street is too thin and too mixed (one DCF, one stale EV/EBITDA, two undisclosed) to set a method, so we use the non-ferrous house method set in our Hindalco initiation and used for NALCO and Hindustan Zinc: EV/EBITDA on the EBITDA the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), plus net cash at that date. EV/EBITDA suits a miner whose depreciation is rising with an expansion; HDFC Securities used it too.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      ...STALE.map(s => [`${s.broker} (${sd(s.date)}; not standing)`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Scarce resource, price-taker; FY26-27 profit is price; the expansion is slower than the plan'] },
    ], source: 'Anand Rathi notes (13-Mar and 17-Aug-2026, PDF); Business Today (SBI Securities, 19-May-2026); Trendlyne (BP Wealth, 3-Apr-2026); HDFC Securities (26-Nov-2025, PDF). n.d. = not disclosed in our sources.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA (used)', `Every weekly close since Apr-2021: market value + borrowings − cash − investments (last March balance sheet published by then) ÷ next full-year EBITDA (Screener; our FY27E/FY28E for dates from Apr-2025). The construction our Hindalco initiation used for NALCO. Median ${n2(OWN.med)}x (25th-75th ${n2(OWN.p25)}-${n2(OWN.p75)}x, ${OWN.n} weeks). Trough years (forward EBITDA below half the best of the previous three): ${evTroughs.length ? evTroughs.join(', ') : 'none'}. By forward year: ${Object.entries(evByFy).map(([f, v]) => `${f} ${n1(X.medOf(v))}x`).join(', ')}`, `**Starting point: ${n2(OWN.med)}x**`],
      ['2. Sector move (five years)', `Non-ferrous peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMv[s])}`).join(', ')}; median ${pc1(evMove)}. Excluded: ${EXCL.map(s => `${shortName(s)} (listed Jun-2026, no history)`).join('; ')}; ${EXTRA.map(s => `${shortName(s)} (old multi-metal history, sensitivity only)`).join('; ')}. HCL itself (${pc1(evMv.HINDCOPPER)}) is not used. Three usable names: no widening in the base`, `× ${kEv.toFixed(3)}`],
      ['3. Regime breaks (1-Dec decision)', `HCL's trailing P/E had medians of 52x, 85x and 57x in FY24-26 (peaks above 100x) on a scarcity and theme premium (Screener). On forward EV/EBITDA the history is steadier; the window after the 2024 re-rating has a ${n2(OWN_POST.med)}x median, close to the full window. No loss or near-zero year inside the window, so the turnaround rule does not apply. Shown as a sensitivity row`, 'No change to the base'],
      ['4. Growth vs the street', 'Our EBITDA is flat at ~₹2,000 cr in FY28-29E (lower LME offsets volume); the street\'s higher targets come from higher copper and volume, not a different multiple', 'No adjustment (§7c)'],
      ['5. Peers', `Trailing EV/EBITDA: ${USED.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ')}; HCL ${n1(P.HINDCOPPER.evEbitda)}x. Global copper miners 13-15x forward (Anand Rathi)`, 'HCL already trades at 2-4x its Indian peers'],
      ['6. Returns', 'ROE ~31% in FY26 (PAT ÷ average net worth) at record prices, {{F.roe.0|pct}} / {{F.roe.2|pct}} in FY27E / FY29E vs a {{dcf.ke|n1}}% cost of equity; ROCE was 6-18% in FY21-24', 'No adjustment'],
      ['7. Result (nearest half-turn)', `${n2(OWN.med)}x × ${kEv.toFixed(3)} = ${n2(OWN.med * kEv)}x`, `**${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr + ₹${n0(ncSep)} cr net cash**`],
      ['8. Bull / bear', `Bull = own median without the move (${n2(OWN.med)}x); bear = 25th percentile × move (${n2(OWN.p25)}x × ${kEv.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices, balance sheets and EBITDA to ${ASOF_TXT}; GAM estimates for FY27-28E EBITDA in the forward series; peers from Screener at the NSE close` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since 2021: ${n1(evNowFy28)}x FY28E now`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr, net cash ₹${n0(ncSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E (${peMULT.base}x: the house one-year-forward P/E median since 2021, ${n2(FM.median)}x with ${FM.troughYears.join(', ') || 'no year'} left out as a trough, moved by the peers' P/E change of ${pc1(peMove)}) gives ₹${n0(mv('pe').value)}, close to the target. The DCF gives only ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity: on our copper deck the expansion capex (~₹2,000 cr a year) absorbs the cash for years, and we credit only about half of the plan's growth. Put the other way, today's price needs copper near the record, the full 12.2 Mtpa plan on time, or a much lower discount rate. History supports the multiple; cash flows do not.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, sub-sets, price decks and street multiples are shown, not added to the base. The 2024 re-rating is a regime-break sensitivity (1-Dec house rule); the turnaround rule does not apply (no loss or near-zero year in the window).' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EBITDA plus net cash at Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF excludes treasury income; cost of equity used as the discount rate (no debt). 10-year explicit period; growth rises to 10% by FY37 to credit part of the expansion.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: non-ferrous (set), Vedanta and steel/mining (sensitivity)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median*', 'EV/EBITDA (x)', 'EV/EBITDA vs median*', 'ROE'], rows: PEERS.filter(p => p.symbol !== 'VAML').map(p => [p.symbol === 'HINDCOPPER' ? '**Hindustan Copper**' : shortName(p.symbol) + (USED.includes(p.symbol) ? ' (set)' : ' (sensitivity)'), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), peMv[p.symbol] != null ? pc(peMv[p.symbol]) : '–', n1(p.evEbitda), evMv[p.symbol] != null ? pc(evMv[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. *Five-year median (30-Sep-2021 to 30-Sep-2026). Vedanta Aluminium (VAML, listed Jun-2026) is left out: no history.` } },
  ],
};

module.exports = { street, valuation };
