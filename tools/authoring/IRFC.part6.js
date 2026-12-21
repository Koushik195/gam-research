// IRFC report, part 6: valuation (street table, multiple derivation from IRFC.mult.js, own forward P/B chart,
// cross-checks, the regime-break and factor sensitivities, scenarios, peers). Risks, glossary and notes: part6b.
const X = require('./IRFC.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ratingFor } = require('../../src/ratings');
const { F, V, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, fwdPb, fwdPbNow, fwdPeNow, trailPb, MU, tpAt, rating, ST, shortDate, peerRow, shortName } = X;
const Y = X.X, H = Y.HPB, k = Y.k(Y.FPB);
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;

const histChart = { type: 'line', title: `One-year-forward P/B since Apr-2021: two regimes, our ${pbMult}x in the gap`, unit: 'Price ÷ next full-year book value per share (x)', x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0,
  lines: [{ v: Y.HPB_PRE.med, text: `Before Jul-2023: ${n2(Y.HPB_PRE.med)}x`, color: '#7a7a7a' }, { v: Y.HPB_RR.med, text: `Since Jul-2023: ${n2(Y.HPB_RR.med)}x`, color: '#7a7a7a' }, { v: pbMult, text: `Our target: ${pbMult}x`, color: '#cf8f1f' }],
  source: 'Screener.in weekly prices and the NSE close on 30-Sep-2026; book value per share (actual, then GAM estimates). Steps each April are the switch to the next year\'s book.' };
const withHist = blocks => blocks.map(bk => (bk.exhibit && bk.exhibit.type === 'hbar' && /cross-checks vs the share price/.test(bk.exhibit.title) ? { pair: [histChart, bk.exhibit] } : bk));
const sensRows = Y.SENS.map((s, i) => { const tp = tpAt(s.m), up = (tp / price - 1) * 100; return [i === 0 ? `**${s.k}**` : s.k, `${n2(s.med)}x`, pc1(s.f), `${s.m}x`, `₹${n0(tp)}`, pc(up), ratingFor(up)]; });
const houseM = Y.p05(Y.HOUSE.median * k), houseTp = tpAt(houseM);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the rule says BUY, every intrinsic check says less`,
  blocks: [
    ...withHist(streetBlocks('IRFC', {
      rating, noOurEps: true,
      streetIntro: 'No broker publishing a fundamental 12-month target on IRFC was found for the period up to 30-Sep-2026 (Street view). The table lists what exists. We value IRFC on **price to book value (P/B) on Sep-28E book**, the house default for lenders and the method brokers use for the closest comparables (PFC and REC, at ~1.0-1.15x FY28E book in Aug-2026 notes).',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'A safe, sovereign-backed book with ROE about equal to its cost of equity; growth now depends on corporate lending at ~1% spreads',
      streetSource: 'Trendlyne research list (IDBI Capital IPO note, 18-Jan-2021); BusinessToday (11-Sep-2026); ICICI Direct PFC note (10-Aug-2026) for the comparable method',
      derivationIntro: `We apply the house rule as written: IRFC's own one-year-forward P/B median since Apr-2021 times the sector's five-year P/B move. IRFC listed on 29-Jan-2021, so the window starts after listing (the recent-listing rule does not bite); book value never fell, so there is no trough test, and IRFC has always been profitable, so no turnaround rule. **The catch:** the window holds two regimes. Before Jul-2023 the stock traded at ${n2(Y.HPB_PRE.min)}-${n2(Y.HPB_PRE.max)}x forward book (median ${n2(Y.HPB_PRE.med)}x); the 2023-24 rail-PSU rally took it to ${n2(Y.HPB_RR.max)}x and it has since fallen to ${n2(fwdPbNow)}x. The median of ${n2(H.med)}x sits in the gap between them, where the stock spent little time. Following the 1-Dec decision we publish on the rule and show the post-break window as a flagged sensitivity.`,
      derivation: [
        ['1. Street method', 'No IRFC note with a disclosed method (fewer than two, in fact none); PFC and REC are valued on P/B (ICICI Direct ~1.15x FY28E, Emkay ~1.0x, Motilal Oswal 1x standalone)', 'P/B on Sep-28E book (½ FY28E + ½ FY29E)'],
        ['2. Own history', `Forward P/B at the house points since Apr-2021 (58 points, exact book): median **${n2(H.med)}x**, 25th/75th percentile ${n2(H.p25)}x / ${n2(H.p75)}x, range ${n2(H.min)}-${n2(H.max)}x. The house function rounds each point to 0.1x and gives ${n1(Y.HOUSE.median)}x`, `Starting point ${n2(H.med)}x`],
        ['3. Sector move', `Ten-lender set (brief): median trailing P/B at the ${ASOF_TXT} close vs own median since 30-Sep-2021, peer() logic on Screener series: **${pc1(Y.FPB)}** (reproduces the brief's −4.5%; exact-book version ${pc1(Y.T5.ex)})`, `× ${n2(k)}`],
        ['4. Multiple', `${n2(H.med)}x × ${n2(k)} = ${n2(H.med * k)}x, rounded to 0.05x`, `**${pbMult}x** × ₹${n2(bvSep28)} = ₹${n0(pbMult * bvSep28)} → **{{dcf.tp|inr}}**`],
        ['5. Bull / bear', `75th / 25th percentile × factor: ${n2(H.p75)}x × ${n2(k)}, ${n2(H.p25)}x × ${n2(k)}`, `${MU.bull}x / ${MU.bear}x on each scenario's book`],
        ['6. Returns check', `ROE {{F.roe.2|pct}}-{{F.roe.0|pct}} in FY27-29E (no tax) vs cost of equity ${n1(V.ke)}%; justified P/B (12 − 6) ÷ (12.5 − 6) = ${n2(V.justifiedPb)}x`, `Fundamentals support ~1x book (₹${n0(jpbV)}-${n0(riV)}), far below the rule`],
        ['Not used (shown below)', `House-rounded median (${n1(Y.HOUSE.median)}x → ${houseM}x, ₹${n0(houseTp)}); government-financier factor (${pc1(Y.G5.pb)} → ${Y.SENS[1].m}x); post-break window (${n2(Y.HPB_RR.med)}x)`, 'Sensitivity rows'],
      ],
      derivationSource: `Screener.in (prices; peers' P/B and P/E series to ${ASOF_TXT}, scaled to the NSE close), ICICI Direct PFC note (10-Aug-2026), GAM Research (IRFC.mult.js). The forward series uses next-full-year book (12-24 months ahead), as the house function does.`,
      crossNote: `**What the cross-checks tell us.** P/E, derived the same way (${n1(Y.HPE.med)}x median forward P/E since Apr-2021, no trough years, × the ten lenders' P/E move ${pc1(Y.FPE)} = ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}) gives ₹${n0(peV)}, below today's price. Justified P/B (₹${n0(jpbV)}) and residual income (₹${n0(riV)}) value IRFC at roughly 0.9x book, because a 12-13% ROE barely covers a ${n1(V.ke)}% cost of equity. The P/B target is a statement about what the market has paid for IRFC in the past, not about what the business earns. We publish it because it is the rule; we would not buy on it without the intrinsic value closing some of the gap.`,
    })),
    { h: 'How fragile the target is' },
    { exhibit: { type: 'table', title: 'Target multiple: the rule and its sensitivities (Sep-28E book ₹' + n2(bvSep28) + ')', head: ['Variant', 'Own median', 'Factor', 'Multiple', 'Target', 'vs CMP', 'Rating'], wide: [0], rows: [
      ...sensRows,
      [`House function (each point rounded to 0.1x) × ten-lender factor`, `${n1(Y.HOUSE.median)}x`, pc1(Y.FPB), `${houseM}x`, `₹${n0(houseTp)}`, pc((houseTp / price - 1) * 100), ratingFor((houseTp / price - 1) * 100)],
    ], source: 'GAM Research (IRFC.mult.js). FLAG = post-break windows under the 1-Dec decision (sensitivity only).' } },
    { p: `**Read this table before the rating.** The base case clears the BUY line (+15%) by about one rupee. Three defensible variants (rounding each history point to 0.1x as the house function does; using the government financiers, IRFC's closest peers, for the sector move; or IRFC's own five-year de-rating) give HOLD. The flagged post-break window (since Jul-2023) gives BUY with either peer set (+16% to +65%), because it drops the cheap pre-rally years. The pre-break window, when IRFC was a quiet bond-like stock, would give ~₹${n0(tpAt(Y.SENS[6].m))}. Each 0.1x on the multiple moves the target by ~₹${n0(bvSep28 * 0.1)}.` },
    { exhibit: { type: 'table', title: `Sector factor: lenders at the ${ASOF_TXT} close vs their own five-year medians`, head: ['Company', 'P/B', '5-yr median', 'P/B move', 'Exact P/B now / median', 'Exact move', 'P/E', '5-yr median', 'P/E move'], rows: [
      ...Y.T5.rows.map(peerRow),
      { hl: true, cells: ['**Ten lenders: median (base)**', '', '', `**${pc1(Y.T5.pb)}**`, '', pc1(Y.T5.ex), '', '', `**${pc1(Y.T5.pe)}**`] },
      ...Y.G5.rows.map(peerRow),
      { hl: true, cells: ['**PFC, REC, HUDCO: median (sensitivity)**', '', '', `**${pc1(Y.G5.pb)}**`, '', pc1(Y.G5.ex), '', '', `**${pc1(Y.G5.pe)}**`] },
      peerRow(Y.OWN5).map((c, i) => (i === 0 ? 'IRFC (shown, not used)' : c)),
    ], source: 'Screener.in P/B and P/E series (rounded to 0.1x) scaled to the NSE close; exact P/B = close ÷ Screener book value. ABCAPITAL and SBICARD standalone files, others consolidated, as in the brief.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MU.bull}x (75th percentile of its own history: the 2024-25 re-rating).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +{{F.aumGrowth.0|pct}} / +{{F.aumGrowth.1|pct}} / +{{F.aumGrowth.2|pct}}; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; no tax; multiple ${pbMult}x.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MU.bear}x (25th percentile: where IRFC traded before 2023).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'n2', colFmt: 'inr1', corner: 'P/B (x) \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research' },
    ] },
    { callout: `**Price check:** at ₹${n2(price)} IRFC trades at ${n2(trailPb)}x trailing book, ${n2(fwdPbNow)}x our FY28E book and ${n1(fwdPeNow)}x FY28E EPS, the lowest forward P/B since Sep-2023 but still ~1.7x what its returns justify.` },
  ],
};

module.exports = { valuation, ...require('./IRFC.part6b') };
