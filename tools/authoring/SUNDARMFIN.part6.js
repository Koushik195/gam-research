// Sundaram Finance report, part 6: valuation (street table, multiple derivation on the core lender, SOTP, cross-checks,
// sensitivities, scenarios, peers). Risks, glossary and statement notes are in part6b.
const X = require('./SUNDARMFIN.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ratingFor } = require('../../src/ratings');
const { F, V, AS, OWN, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, bvSep28, peMult, epsSep28, CORE21, CORE5, CORE16, CORE24, PB21, fmPb, fmPe, fwdPbNow, trailPb, coreNow, fSubs,
  P, DR_SYMS, VEH, sectorPbDr, sectorPeDr, vehPbDr, shortName, coreRaw, coreMult, coreBull, coreBear, SOTP, subsNet, subsGross, HOLD, tpAt, sens, rating, ST, shortDate, SUB, dOf, fac } = X;

const drTxt = s => `${shortName(s)} ${pc(P[s].pbVs)}`;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const f1 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n1(v));
const sensRow = (label, how, tp, flag) => { const up = (tp / price - 1) * 100; return [label, how, `₹${n0(tp)}`, pc(up), ratingFor(up) + (flag ? ' ⚑' : '')]; };
const chartF = OWN.fwd.filter(x => x[0] >= '2016-04-01').filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
const chartC = OWN.core.filter(x => x[0] >= '2016-04-01').filter((_, i, a) => i % 2 === 0 || i === a.length - 1);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: lender at ${coreMult}x Sep-28E book plus the subsidiaries gives {{dcf.tp|inr}}; fair value, not a bargain`,
  blocks: [
    ...streetBlocks('SUNDARMFIN', {
      rating, noOurEps: true,
      streetIntro: 'The brokers who show their method value Sundaram Finance as a **sum of the parts**: the standalone lender on a multiple of adjusted book (P/ABV) for Mar-28E, plus the subsidiaries. Prabhudas Lilladher uses 2.7x for the lender and adds ₹1,152 of subsidiaries less 20%; HDFC Securities 3.3x for the lender (a 16% discount to Cholamandalam) plus subsidiaries; IDBI Capital states 3.0x FY28E P/B. We follow the street: the lender on our house P/B rule, applied to Sep-28E standalone book (half FY28E, half FY29E), plus the subsidiaries at the street\'s values less the street\'s 20% holding discount. The engine values lenders on one multiple, so the SOTP is carried as its equivalent multiple of standalone book (the "SOTP" row below). Targets are as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'The best-run vehicle lender, fairly priced; subsidiaries worth ~a fifth of the price',
      streetSource: 'Prabhudas Lilladher, IDBI Capital and HDFC Securities result notes (4-Aug-2026); Nirmal Bang via Business Today (10-Jun-2026). Older Axis Securities and Centrum SOTP targets (2022-2025) are stale and not shown',
      derivationTitle: `The lender's multiple: ${coreMult}x Sep-28E book, and why`,
      derivationIntro: `House rule: the stock's own one-year-forward P/B median since April 2021 × how far listed lenders had re-rated or de-rated by ${ASOF_TXT}. Because we add the subsidiaries separately, the own median must be on the **core lender**, or they would be counted twice (the convention of our HDFC Bank and ICICI Bank reports). All the subsidiaries are unlisted, so, as our ICICI Bank report did for its unlisted ones, we hold them at their ${ASOF_TXT} share of the price (₹${n0(subsNet)} ÷ ₹${n0(price)} = ${n1(fSubs * 100)}%) through the window and divide the rest of the price by standalone book. There were no share issues in the window, and P/B has no trough years.`,
      derivation: [
        ['1. Own history (core lender)', `Forward P/B on the price net of subsidiaries: median ${n2(CORE21.med)}x since Apr-2021 (25th-75th percentile ${n2(CORE21.p25)}-${n2(CORE21.p75)}x; low ${n2(CORE21.min)}x on ${shortDate(dOf(OWN.core, CORE21.min))}, high ${n2(CORE21.max)}x on ${shortDate(dOf(OWN.core, CORE21.max))}). As traded (whole price) ${n2(PB21.med)}x; ${n2(CORE16.med)}x since 2016; ${n2(CORE24.med)}x since Apr-2024. ${n2(coreNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${n2(CORE21.med)}x`],
        ['2. Sector move', `Trailing P/B vs five-year median on ${ASOF_TXT}, the ten-lender set of our HDB Financial and Tata Capital reports: ${DR_SYMS.map(drTxt).join(', ')} (median ${pc1(sectorPbDr)}). Left out: Sundaram Finance itself (${pc(P.SUNDARMFIN.pbVs)}), HDB Financial and Bajaj Housing Finance (no five-year history). Vehicle-finance names alone (${VEH.map(shortName).join(', ')}): ${pc1(vehPbDr)} (sensitivity)`, `${n2(CORE21.med)}x × ${fac.toFixed(3)} = ${n2(coreRaw)}x ≈ **${coreMult}x Sep-28E book**`],
        ['3. Growth and returns', 'The window covers standalone ROE of 13.8-16.9% (FY22-FY26); we forecast ~16%, inside the band. No further adjustment (house rule)', 'No change'],
        ['4. Peers', `Trailing P/B on ${ASOF_TXT}: Cholamandalam ${f1(P.CHOLAFIN.pb)}x, Bajaj Finance ${f1(P.BAJFINANCE.pb)}x, Shriram ${f1(P.SHRIRAMFIN.pb)}x, M&M Financial ${f1(P['M&MFIN'].pb)}x; Sundaram ${n1(trailPb)}x Mar-2026 standalone book (whole price)`, 'Sundaram trades between Shriram and Cholamandalam, as its returns would suggest'],
        ['5. Returns', `ROE ~16% vs an ${n1(V.ke)}% cost of equity. Justified P/B = (16 − 9) ÷ (${n1(V.ke)} − 9) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)}, lender only)`, `Fundamentals support ~${n1(V.justifiedPb)}x for the lender; our ${coreMult}x is a little above`],
        ['6. Street', 'Lender at 2.7x (PL), 3.3x (HSIE) Mar-28E ABV; IDBI 3.0x FY28E', `Our ${coreMult}x on Sep-28E book is at the low end, as Sep-28E book is ~6% above Mar-28E`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; standalone book per share from the model (exact, every close; the rounded house series gives ${n2(fmPb.median)}x as traded); subsidiaries per PL (4-Aug-2026); GAM Research`,
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: ${n1(fmPe.median)}x median forward P/E since 2021, no trough years, × the lenders' P/E move of ${pc1(sectorPeDr)}) gives ₹${n0(peV)} for the whole company, ${pc(peV / V.tp * 100 - 100)} vs our target. Justified P/B (₹${n0(jpbV)}) and residual income (₹${n0(riV)}) value the lender only; adding the subsidiaries' ₹${n0(subsNet)} gives ₹${n0(jpbV + subsNet)} and ₹${n0(riV + subsNet)}, ${pc((jpbV + subsNet) / V.tp * 100 - 100)} and ${pc((riV + subsNet) / V.tp * 100 - 100)} vs target. The fundamental methods say the lender alone is worth ~2.3-2.4x book at a ~16% ROE: the market (and our rule) pays a premium for the predictability of that ROE.`,
    }),
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ per share, base case)', head: ['Part', 'Basis', 'Base', 'Bull', 'Bear'], wide: [1], rows: [
      ['Standalone lender', `${coreMult}x Sep-28E book ₹${n1(bvSep28)} (bull ${coreBull}x, bear ${coreBear}x on scenario book)`, n0(SOTP.base.core), n0(SOTP.bull.core), n0(SOTP.bear.core)],
      ['Subsidiaries (street, gross)', `Home Finance ₹${SUB.shf.ps}, AMC ₹${SUB.amc.ps}, Royal Sundaram ₹${SUB.rsgi.ps}, others ₹${SUB.others.ps}`, n0(subsGross), n0(subsGross), n0(subsGross)],
      [`Less ${HOLD}% holding discount`, 'Prabhudas Lilladher; house practice', `−${n0(subsGross - subsNet)}`, `−${n0(subsGross - subsNet)}`, `−${n0(subsGross - subsNet)}`],
      { hl: true, cells: ['**Value per share**', 'Rounded to ₹10', '**{{dcf.tp|inr}}**', '**{{scen.bull.tp|inr}}**', '**{{scen.bear.tp|inr}}**'] },
      ['Equivalent multiple of standalone Sep-28E book', 'carried into the engine and Excel', `${n2(SOTP.base.implied)}x`, `${n2(SOTP.bull.implied)}x`, `${n2(SOTP.bear.implied)}x`],
    ], source: 'GAM Research; Prabhudas Lilladher (4-Aug-2026) for the subsidiary values' } },
    { exhibit: { type: 'line', title: `One-year-forward P/B: core lender ${n2(CORE21.med)}x median since 2021, ${n2(coreNow)}x on 30-Sep`, unit: 'Price ÷ next year-end standalone book (x)', x: chartF.map(x => x[0]), series: [
      { name: 'Core lender (price net of subsidiaries)', values: chartC.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true },
      { name: 'As traded (whole price)', values: chartF.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true, dash: [4, 3] },
    ], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(CORE21.med * 100) / 100, text: `Core median since 2021: ${n2(CORE21.med)}x` }, { v: coreMult, text: `Our lender multiple: ${coreMult}x`, color: '#cf8f1f' }], source: `Screener.in prices; standalone book from the model; GAM estimates for FY27-28E; subsidiaries held at ${n1(fSubs * 100)}% of the price` } },
    { exhibit: { type: 'table', title: `Target under other choices (Sep-28E book ₹${n1(bvSep28)})`, head: ['Choice', 'How', 'Target', 'vs CMP', 'Rating'], wide: [1], rows: [
      { hl: true, cells: sensRow('**Base (published)**', `Core ${n2(CORE21.med)}x × lenders' move = ${coreMult}x, + subsidiaries ₹${n0(subsNet)}`, V.tp) },
      sensRow('Rule as written on the whole price (no SOTP)', `${n2(PB21.med)}x as traded × lenders' move = ${sens.asTraded}x`, Math.round(sens.asTraded * bvSep28 / 10) * 10),
      sensRow('Five-year window (from 30-Sep-21)', `${n2(CORE5.med)}x × move = ${sens.five}x`, tpAt(sens.five)),
      sensRow('Vehicle-finance sub-set move', `${n2(CORE21.med)}x × (1 ${pc1(vehPbDr)}) = ${sens.veh}x`, tpAt(sens.veh)),
      sensRow('No sector move', `${sens.noSector}x`, tpAt(sens.noSector)),
      sensRow('Since Apr-2024 window', `${n2(CORE24.med)}x × move = ${sens.since24}x`, tpAt(sens.since24), true),
      sensRow('No holding discount', `${coreMult}x + ₹${n0(subsGross)}`, tpAt(coreMult, subsGross)),
      sensRow('30% holding discount', `${coreMult}x + ₹${n0(subsGross * 0.7)}`, tpAt(coreMult, subsGross * 0.7)),
      sensRow('Street lender multiple (HSIE 3.3x)', '3.3x + subsidiaries', tpAt(3.3)),
    ], source: 'GAM Research. ⚑ a later-window view (not a regime break we can date), shown for information' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Lender at ${coreBull}x (75th percentile of the core forward P/B since 2021 × the sector move); subsidiaries unchanged.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; credit cost {{F.creditCost.0|pct}}; ROE {{F.roe.0|pct}}-{{F.roe.2|pct}}; lender ${coreMult}x Sep-28E book + ₹${n0(subsNet)} of subsidiaries.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Lender at ${coreBear}x (25th percentile × the sector move); subsidiaries unchanged.`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: SOTP-equivalent multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'n2', colFmt: 'inr1', corner: 'Multiple (x) \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value of the lender (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 9%, book at Sep-27E; excludes subsidiaries' },
    ] },
    { exhibit: { type: 'table', title: `Listed lenders at the ${ASOF_TXT} close`, head: ['Company', 'Basis', 'P/B (x)', 'vs 5-yr median P/B', 'P/E (x)', 'vs 5-yr median P/E'], rows: [...DR_SYMS, 'HDBFS', 'BAJAJHFL', 'SUNDARMFIN'].map(s => { const p = P[s], nm = ['HDBFS', 'BAJAJHFL'].includes(s); return [s === 'SUNDARMFIN' ? '**Sundaram Finance**' : shortName(s), p.basis, f1(p.pb), nm ? 'n.m.' : pc(p.pbVs), f1(p.pe), nm ? 'n.m.' : pc(p.peVs)]; }), source: `Screener.in trailing multiples scaled to the NSE close on ${ASOF_TXT}; five-year medians since 30-Sep-2021. HDB Financial (listed Jul-2025) and Bajaj Housing Finance (Sep-2024): n.m. Sundaram Finance is shown on standalone book and earnings` } },
  ],
};

module.exports = { valuation, ...require('./SUNDARMFIN.part6b') };
