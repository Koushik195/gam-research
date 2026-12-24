// Capri Global Capital report, part 6: valuation (street table, multiple derivation on the share-issue-neutral
// forward P/B, sensitivities, cross-checks, what the price assumes, scenarios, peers). Risks, glossary and statement
// notes are in part6b.
const X = require('./CGCL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, fin, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PBN, PBR, PBpost, fmPb, PE21, PE25, pbChart,
  fwdPbNow, trailPb, PEERS, P, DR_SYMS, DR_PE_SYMS, GOLD_SYMS, SMALL_SYMS, sectorPbDr, sectorPeDr, goldPbDr, smallPbDr, shortName, SENS, tpAt, rating, ST, shortDate, onSep28, MU } = X;

const drTxt = s => `${shortName(s)} ${pc(P[s].pbVs)}`;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const trailAtTarget = V.tp / F.bvps[0];
const histChart = { type: 'line', title: `One-year-forward P/B: our ${pbMult}x vs history`, unit: `Price ÷ next full-year book per share (x); share-issue-neutral (base) and unadjusted; median since Apr-2021 ${PBN.med.toFixed(2)}x neutral, ${PBR.med.toFixed(2)}x unadjusted`, x: pbChart.x, series: [{ name: 'Neutral', values: pbChart.neutral, fmt: 'x', thin: true }, { name: 'Unadjusted', values: pbChart.raw, fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(PBN.med * 100) / 100, text: `Neutral median: ${PBN.med.toFixed(2)}x` }, { v: pbMult, text: `Our target: ${pbMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; book per share; GAM estimates FY27-28E; last point = 30-Sep-2026 close; CGCL.mult.js' };
const withHist = blocks => blocks.map(bk => (bk.exhibit && bk.exhibit.type === 'hbar' && /cross-checks vs the share price/.test(bk.exhibit.title) ? { pair: [histChart, bk.exhibit] } : bk));
const mPb = AS.valuation.blend.methods[0].multiple;
const iss = MU.ISSUES;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; a HOLD that sits close to the BUY line`,
  blocks: [
    ...withHist(streetBlocks('CGCL', {
      rating, noOurEps: true,
      streetIntro: 'The broker note we could read values Capri on **price to book value (P/B)** on FY28E book: ICICI Securities 2.5x (₹270, 30-Jul-2026), 2.4x in May. P/B is the standard yardstick for a lender and the right one here: profit has tripled in two years as ROE moved from ~7.5% to ~17-19%, so P/E history mostly measures the build-out years. We use the same method on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Targets are as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'Execution is strong and returns are now above the cost of equity, but the price already pays for most of FY28',
      streetSource: 'ICICI Securities retail research result updates (5-May-2026 and 30-Jul-2026). Other brokers\' notes standing on 30-Sep-2026 could not be found in this run (gap).',
      derivationIntro: `We start from the stock's own one-year-forward P/B since April 2021, computed on every weekly close and exact book. Two share issues fall in the window, both priced far above book: the ${iss[0].name.replace(/^Rights/, "rights")} (₹${n0(iss[0].proceeds)} cr) and the ${iss[1].name} (₹${n0(iss[1].proceeds)} cr). New money enters book at 1.0x, so the ratio of a pre-issue price to a post-issue book is understated, and pre-issue P/Bs on a smaller capital base are not comparable with today's. Following the batch rule (GODREJPROP, MANAPPURAM), the base adds each issue's proceeds to market value for dates before it, and to book where the forward book is still pre-issue. P/B has no trough years. Then we apply how far listed lenders had moved against their five-year medians by ${ASOF_TXT}.`,
      derivation: [
        ['1. Its own history', `Forward P/B median since Apr-2021: **${PBN.med.toFixed(2)}x share-issue-neutral** (25th-75th percentile ${PBN.p25.toFixed(2)}-${PBN.p75.toFixed(2)}x; ${PBN.n} weekly points); ${PBR.med.toFixed(2)}x unadjusted (the house forwardSeries, every 5th point to 0.1x: ${fmPb.median}x); ${PBpost.med.toFixed(2)}x since the June-2025 QIP; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${PBN.med.toFixed(2)}x`],
        ['2. Sector move', `Trailing P/B vs five-year median on ${ASOF_TXT}, ten listed lenders (Capri is outside the set): ${DR_SYMS.map(drTxt).join(', ')}; median ${pc1(sectorPbDr)}. Left out: HDB Financial and Bajaj Housing Finance (no five-year history). Capri itself ${pc(P.CGCL.pbVs)}`, `${PBN.med.toFixed(2)}x × ${(1 + sectorPbDr / 100).toFixed(4)} = ${X.pbRaw.toFixed(3)}x → **${pbMult}x** (to 0.05x)`],
        ['3. Growth and returns', `The window priced 35-60% loan growth and ROE that rose from ~7.5% (FY23-24) to 16.5% (FY26). We forecast ${n0(F.aumGrowth[2])}-${n0(F.aumGrowth[0])}% growth and ROE of ${n1(F.roe[0])}-${n1(F.roe[2])}%: better returns than most of the window. Per the house rule we add no uplift; it is why our cross-checks sit near the target rather than below it`, 'No adjustment (§7c)'],
        ['4. Peers', `Trailing P/B: Muthoot ${n1(P.MUTHOOTFIN.pb)}x (ROE ${n1(P.MUTHOOTFIN.roe)}%), Manappuram ${n1(P.MANAPPURAM.pb)}x (${n1(P.MANAPPURAM.roe)}%), IIFL ${n1(P.IIFL.pb)}x (${n1(P.IIFL.roe)}%), Cholamandalam ${n1(P.CHOLAFIN.pb)}x (${n1(P.CHOLAFIN.roe)}%), Aptus ${n1(P.APTUS.pb)}x (${n1(P.APTUS.roe)}%), Five-Star ${n1(P.FIVESTAR.pb)}x (${n1(P.FIVESTAR.roe)}%); Capri ${n1(trailPb)}x (${n1(P.CGCL.roe)}%)`, `${pbMult}x Sep-28E = ${n1(trailAtTarget)}x Mar-27E book at the target date: in line with gold and small-business peers of similar ROE`],
        ['5. Returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B = (${AS.valuation.sustainableRoe} − ${AS.valuation.g}) ÷ (${n1(V.ke)} − ${AS.valuation.g}) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)}); residual income ₹${n0(riV)}`, 'Fundamentals support a value a little below the target'],
        ['6. Street', `ICICI Securities 2.5x FY28E book (≈${n1(onSep28(2.5))}x our Sep-28E book) for ₹270`, `Our ${pbMult}x is close to the street's multiple on a later book`],
      ],
      derivationSource: `Screener.in (prices and P/B history to ${ASOF_TXT}), Annual Reports FY23 and FY26 (issues), broker notes, GAM Research. The forward series uses next-full-year book (~12-23 months ahead).`,
      crossNote: `**What the cross-checks tell us.** Justified P/B (₹${n0(jpbV)}) and residual income (₹${n0(riV)}) are close to or below the price: at ₹${n1(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income), around our FY28E and inside management's 19-21% target. P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}, derived the same way: ${PE21.med}x median forward P/E since 2021 × the lenders' P/E move ${pc1(sectorPeDr)}) gives ₹${n0(peV)}, which we ignore: the window is dominated by FY22-FY24, when ROE was 7-11% and the market priced book, not earnings. Since Apr-2025 the forward P/E median is ${PE25.med}x, which with the same move gives ~${SENS.pe25}x and ~₹${n0(SENS.pe25 * epsSep28)}.`,
    })),
    { h: 'Sensitivity: the issue adjustment and the peer set decide the rating' },
    { exhibit: { type: 'table', title: 'Target under other readings of the rule (Sep-28E book ₹' + n0(bvSep28) + ')', head: ['Reading', 'Multiple', 'Target (₹)', 'Rating at ₹' + n1(price)], wide: [0], rows: [
      { hl: true, cells: ['**Base: share-issue-neutral median × ten-lender move**', `**${pbMult}x**`, `**${n0(V.tp)}**`, `**${rating}**`] },
      ['Rule as written (no issue adjustment) × ten-lender move (flagged)', `${SENS.rule}x`, n0(tpAt(SENS.rule)), tpAt(SENS.rule) / price - 1 >= 0.15 ? 'BUY' : 'HOLD'],
      ['Neutral median, no sector move', `${SENS.noSector}x`, n0(tpAt(SENS.noSector)), tpAt(SENS.noSector) / price - 1 >= 0.15 ? 'BUY' : 'HOLD'],
      [`Gold sub-set move (${GOLD_SYMS.map(shortName).join(', ')}: ${pc1(goldPbDr)})`, `${SENS.gold}x`, n0(tpAt(SENS.gold)), tpAt(SENS.gold) / price - 1 >= 0.15 ? 'BUY' : 'HOLD'],
      [`Small-business / housing sub-set (${SMALL_SYMS.map(shortName).join(', ')}: ${pc1(smallPbDr)})`, `${SENS.small}x`, n0(tpAt(SENS.small)), tpAt(SENS.small) / price - 1 < -0.05 ? 'SELL' : 'HOLD'],
      ['Window since the Jun-2025 QIP only (× five-year move)', `${SENS.post}x`, n0(tpAt(SENS.post)), tpAt(SENS.post) / price - 1 < -0.05 ? 'SELL' : 'HOLD'],
      ['ICICI Securities\' 2.5x on FY28E book', '2.5x FY28E', n0(Math.round(2.5 * F.bvps[1] / 10) * 10), Math.round(2.5 * F.bvps[1] / 10) * 10 / price - 1 >= 0.15 ? 'BUY' : 'HOLD'],
    ], source: 'GAM Research. Rating column applies the house rule (BUY ≥ +15%, SELL < −5%) to each value.' } },
    { p: `**Read this right:** the base target is ₹${n0(V.tp)}, ₹${n0(price * 1.15 - V.tp)} below the BUY line (₹${n1(price * 1.15)}). Two judgement calls move the rating. (1) The share-issue adjustment: on the unadjusted history the multiple is ${SENS.rule}x and the target ~₹${n0(tpAt(SENS.rule))} (BUY); we follow the batch rule because pre-issue prices on a much smaller capital base overstate what the market paid per rupee of today's book. (2) The peer set: Capri's closest small-business and housing peers de-rated ${pc(smallPbDr)} against their five-year medians, the broad lender set only ${pc(sectorPbDr)}. Each 0.1x of multiple is ~₹${n0(bvSep28 * 0.1)} a share.` },
    { h: 'What the price already assumes' },
    { exhibit: { type: 'table', title: 'Long-run ROE: what the price implies vs what is forecast', head: ['Measure', 'ROE (%)', 'Basis'], wide: [2], rows: [
      { hl: true, cells: ['**Implied by the 30-Sep price (residual income)**', '**{{dcf.impliedRoe|pct}}**', `₹${n1(price)}; ${n1(V.ke)}% cost of equity; our FY27-29E then a fade`] },
      ['Implied by the price (Gordon P/B on Mar-26 book)', '{{dcf.impliedRoeJpb|pct}}', `${n2(V.currentPb)}x Mar-26 book; g = ${AS.valuation.g}%`],
      ['Management target, FY28', '19-21', 'Q1FY27 call (raised from 16-18% in May)'],
      ['ICICI Securities FY27E / FY28E', '18.3 / 19.7', 'Result update, 30-Jul-2026'],
      ['GAM FY27E / FY28E / FY29E', `${n1(F.roe[0])} / ${n1(F.roe[1])} / ${n1(F.roe[2])}`, 'This report (no new equity)'],
      ['GAM long-run (residual income, justified P/B)', String(AS.valuation.sustainableRoe), 'Below the target: leverage cannot rise for ever without equity'],
    ], source: 'GAM Research; ICICI Securities; Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${mPb.bull}x (75th percentile of the neutral series × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Loans +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE {{F.roe.0|pct0}} → {{F.roe.2|pct0}}; no equity raise; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${mPb.bear}x (25th percentile × the sector move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${AS.valuation.g}%, book at Sep-27E` },
    ] },
    { exhibit: { type: 'table', title: 'Listed lenders at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'P/B (x)', 'vs 5-yr median P/B', 'P/E (x)', 'vs 5-yr median P/E', 'ROE FY26', 'ROA FY26'], rows: PEERS.map(p => [p.symbol === 'CGCL' ? '**Capri Global**' : shortName(p.symbol), n0(p.mcapCr), p.pb != null ? n1(p.pb) : 'n.a.', p.pbVs != null ? pc(p.pbVs) : 'n.m.', p.pe != null ? n1(p.pe) : 'n.a.', p.peVs != null ? pc(p.peVs) : 'n.m.', p.roe != null ? `${n1(p.roe)}%` : 'n.a.', p.roa != null ? `${n2(p.roa)}%` : 'n.a.']), source: `Screener.in (consolidated; SBI Cards, Aditya Birla Capital, Five-Star, Home First, HDB Financial and Bajaj Housing Finance standalone), trailing multiples scaled to the NSE close on ${ASOF_TXT}; ROA on total assets. Five-Star (Nov-2022), Bajaj Housing Finance (Sep-2024) and HDB Financial (Jul-2025) have no five-year history (n.m.). P/E move set excludes Manappuram and Poonawalla (trough earnings): ${DR_PE_SYMS.length} names, ${pc1(sectorPeDr)}.` } },
  ],
};

module.exports = { valuation, ...require('./CGCL.part6b') };
