// Ola Electric report, part 5: the street and the valuation (EV/Sales on Sep-28E revenue; EV/Sales at Ather's
// multiple and DCF cross-checks; scenarios; peers). Recently listed: 12-month window for the forward-multiple median.
const X = require('./OLAELEC.ctx');
const { D, F, V, n0, n1, pc, rup, price, shares, mv, EVS, EVSH1, EVSH2, sector12, sector12All, sector5, sectorTW, k, k5, kTW, dr12, P, PEERS, USED, EXCL, TW, shortName,
  MULT, ALT, salesSep, rating, ST, medTp, shortDate, ASOF_TXT, evNow, evSep, evTtm, ttmSales, atMult, impliedMult, netCashPF, evSalesOf, sep, DCFG, dcfNoWc, ATH } = X;
const drTxt = s => `${shortName(s)} ${pc(dr12[s])}`;
const n2 = v => (Math.round(v * 10) / 10).toFixed(1);
const nd = sep(F.treasury);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: no Buys; targets ₹20-40 (median ₹${n0(medTp)})`,
  blocks: [
    { p: `Six houses have targets we can date on or before ${ASOF_TXT}: Goldman Sachs Neutral ₹40, Emkay Sell ₹30, Citi Sell ₹26, Ambit Sell ₹24, HSBC Reduce ₹24 and Kotak Sell ₹20: median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}. Bloomberg's count after Q1FY27 (10-Aug-2026) was 6 Sell, 2 Hold, 0 Buy with an average target of ₹31.25. ${rup(D.street.methodsNote)} The bears' case is lost share in a booming market, cash burn and dilution, and a management that misses its own targets; the bulls (now only Neutral) point to the reset cost base and the cell plant. The stock fell from ₹53 (Oct-2025) to ₹22.66 (13-Mar-2026), recovered to ₹47 in June after the QIP, and closed at ₹${n1(price)} on ${ASOF_TXT} after the rights-issue approval and HSBC's Reduce note.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, news and call transcripts to 30-Sep-2026' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E revenue gives {{dcf.tp|inr}}; every cross-check is lower`,
  blocks: [
    { h: 'How the street values Ola Electric' },
    { p: `Ola has no earnings to put a P/E on: FY26 EPS was −₹4.16 and we forecast losses to FY29E (−₹${n1(-F.eps[2])}). The house P/E routine finds no valid point (every forward year is a loss). Emkay, the only broker that discloses its method, uses **EV/Sales** (3.5x on the vehicle business, 12-month target to Jun-2027). We do the same on consolidated revenue the market will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**), less net debt at that date (₹${n0(-nd)} cr on our numbers, as losses are funded).` },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'EV/Sales implied on our Sep-28E', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple ? `${s.multiple} (${s.on})` : '–', `${n2(impliedMult(s.tp))}x`, rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/Sales**', `**${MULT.base}x Sep-28E**`, `**${MULT.base}x**`, 'Cost reset is real; volumes, cash and governance are not fixed; the price already reflects the stock\'s own (generous) history'] },
    ], source: `Business Today (21-May, 10-11 Aug-2026), Free Press Journal (10-Aug-2026), Emkay report (9-Aug-2026), Business Upturn (29-Sep-2026). "Implied" = (target × ${n2(shares)} cr shares − our Sep-28E net debt) ÷ our Sep-28E revenue.` } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `Ola listed on 9-Aug-2024. As for Hyundai and Ather, we use its one-year-forward EV/Sales over the last 12 months (Oct-2025 to Sep-2026), which skips the post-listing months, and adjust it by how far auto peers trade below their own medians over the same 12 months, so the two windows match. One caution: the forward revenue in that series is ours (FY27E for Oct-25 to Mar-26, FY28E from April). In late 2025 the market still expected far more FY27 revenue than we now forecast, so the early points overstate the multiple investors thought they were paying; using only Apr-Sep 2026 gives ${ALT.h1}x (sensitivity below).` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history (12 months)', `Forward EV/Sales on every weekly close, 1-Oct-2025 to ${ASOF_TXT} (${EVS.n} points): median ${n2(EVS.med)}x (25th-75th percentile ${n2(EVS.p25)}-${n2(EVS.p75)}x; range ${n2(EVS.min)}-${n2(EVS.max)}x). Oct-25 to Mar-26 on FY27E revenue: ${n2(EVSH2)}x; Apr-26 to Sep-26 on FY28E: ${n2(EVSH1)}x. EV = price × shares − net cash (net debt ₹${n0(-X.netCash26)} cr before the QIP, ₹${n0(-netCashPF)} cr after)`, `Starting point ${n2(EVS.med)}x`],
      ['2. P/E history (shown)', 'Losses in every year: no valid forward P/E point since listing', 'Not usable'],
      ['3. Sector move (same window)', `Auto-OEM peers' trailing P/E on ${ASOF_TXT} vs their own 12-month medians: ${USED.map(drTxt).join(', ')}; median ${pc(sector12)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${pc(dr12[s])})`).join(', ')}; with them ${pc(sector12All)}. Ather, the only listed EV peer, is loss-making with no P/E history`, `× ${k.toFixed(3)}`],
      ['4. Result (nearest half-turn)', `${n2(EVS.med)}x × ${k.toFixed(3)} = ${n2(EVS.med * k)}x`, `**${MULT.base}x**`],
      ['5. Bull / bear', `Bull: no sector move (${n2(EVS.med)}x). Bear: 25th percentile, de-rated (${n2(EVS.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices to ${ASOF_TXT}; GAM estimates for FY27-28E revenue in the forward series; peers' P/E from their Screener files` } },
    { pair: [
      { type: 'line', title: 'Forward EV/Sales: 11-12x in Oct-2025, 5-7x since March', unit: 'EV ÷ next full-year revenue (x)', x: X.evs.map(x => x[0]), series: [{ name: 'Forward EV/Sales', values: X.evs.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates; the step in April is the roll from FY27E to FY28E revenue' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/Sales (target)', `EV/Sales at Ather's ${mv('ath').mult}x`, 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('evs').value), Math.round(mv('ath').value), Math.round(mv('dcf').value), medTp, Math.round(price * 10) / 10], fmt: 'inr' }], labels: 'all', highlight: 'EV/Sales (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/Sales**', '**Target**', `Sep-28E revenue ₹${n0(salesSep.base)} cr less net debt`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['EV/Sales at Ather\'s multiple', 'Cross-check', 'Same revenue and net debt', `${mv('ath').mult}x (our Ather report)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('ath').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, cost of capital {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|n1}}', 'negative', '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research. EV/EBITDA cannot be used: EBITDA is negative in every forecast year.' } },
    { callout: `**What the cross-checks tell us.** Both sit far below the target. Valued at the ${mv('ath').mult}x our house rule gives Ather (a rival growing faster and close to EBITDA breakeven), Ola is worth ₹${n0(mv('ath').value)}. The DCF, which assumes revenue grows to ~₹${n0(Math.round(X.lastR.sales / 100) * 100)} cr by FY37E with a 10% EBITDA margin by then, gives ₹${n1(mv('dcf').value)} a share: the cash burned before profits arrive outweighs the value of the later profits at a 14.9% cost of capital. Even if working capital did not grow with sales, the DCF would be ₹${n1(dcfNoWc)}. At ₹${n1(price)} the stock trades on ${n1(evNow)}x FY28E and ${n1(evTtm)}x trailing revenue (₹${n0(ttmSales)} cr to Jun-2026): the price, like our target, rests on the multiple the market has paid for Ola's shrinking sales, not on cash flows.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Only Apr-Sep 2026 (all on FY28E revenue)', `${n2(EVSH1)}x × ${k.toFixed(3)} = ${ALT.h1}x`, n1(atMult(ALT.h1))],
      ['Two-wheeler peers only for the sector move', `${TW.map(drTxt).join(', ')}: median ${pc(sectorTW)}; ${n2(EVS.med)}x × ${kTW.toFixed(3)} = ${ALT.tw}x`, n1(atMult(ALT.tw))],
      ['Five-year sector move instead of 12-month', `${n2(EVS.med)}x × ${k5.toFixed(3)} (peers vs five-year medians ${pc(sector5)}) = ${ALT.five}x`, n1(atMult(ALT.five))],
      ['Emkay\'s multiple (3.5x)', `3.5x on our consolidated Sep-28E revenue (Emkay applies it to the vehicle business only)`, n1(atMult(3.5))],
      ['No storage revenue', `Sep-28E revenue without cell / storage sales (₹${n0(sep(X.AS.build.storage))} cr) at ${MULT.base}x`, n1(atMult(MULT.base) - MULT.base * sep(X.AS.build.storage) / shares)],
      ['Rights issue (up to ₹1,000 cr; terms not set by 30-Sep)', 'New shares at a discount raise the share count and cut net debt; value-neutral for holders who subscribe, dilutive for those who do not', 'not modelled'],
    ], source: 'GAM Research. Per PLAYBOOK §7c, alternative views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Deliveries +{{as.volume.growth.0|n1}}% / +{{as.volume.growth.1|n1}}% / +{{as.volume.growth.2|n1}}%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E revenue.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, de-rated).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value**', `**₹${n1(mv('dcf').value)}**`] },
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ a share): cost of capital down the side, terminal growth across', head: ['WACC \\ g', ...DCFG.gs.map(g => `${n2(g)}%`)], rows: DCFG.waccs.map((w, i) => [`${n2(w)}%`, ...DCFG.grid[i].map(v => n0(v))]), source: 'GAM Research; recomputed from the model\'s cash flows at ₹1 steps (the engine\'s grid rounds to ₹10)' } },
    { exhibit: { type: 'table', title: 'Listed auto peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 12-month median', 'EV/EBITDA (x)', '≈ EV/Sales (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'OLAELEC' ? '**Ola Electric**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'ATHERENERG' ? ' (not in set)' : ''), n0(p.symbol === 'OLAELEC' ? price * shares : p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.pe ? n1(p.pe) : 'loss', dr12[p.symbol] != null ? pc(dr12[p.symbol]) : '–', p.evEbitda > 0 ? n1(p.evEbitda) : 'neg.', evSalesOf(p) ? n1(evSalesOf(p)) : p.symbol === 'OLAELEC' ? n1(evTtm) + ' (TTM)' : p.symbol === 'ATHERENERG' && ATH ? n1(ATH.now) + ' (FY28E)' : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. EV/Sales ≈ EV/EBITDA × FY26 EBITDA margin; Ather's is forward EV/Sales on our FY28E (our Ather report). Ola's market value on ${n2(shares)} cr post-QIP shares.` } },
  ],
};

module.exports = { street, valuation };
