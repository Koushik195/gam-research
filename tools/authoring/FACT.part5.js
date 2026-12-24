// FACT report, part B-5: valuation (street table, multiple derivation with trough and loss years left out,
// sensitivities incl. the post-re-rating window, the "what you would have to believe" value, cross-checks,
// scenarios, DCF, peers).
const X = require('./FACT.ctx');
const fs = require('fs'), path = require('path');
const { streetBlocks, forwardMedian } = require('./valuation-blend');
const { F, V, AS, SC, A, M, b, n0, n1, n2, pc, pc1, price, sh, mcap, mv, epsSep28, peMult, evMult, ebitdaSep28, FM, kept23, kept28, medOf, evAll, evMed, evMedAll, evTroughYears, evNow,
  FERT, PEER_SYMS, PEERS, sectorDrPe, sectorDrEv, sectorDrPePsu, derivedPe, derivedEv, derivedPePsu, shortName, rating, ASOF, ASOF_TXT, tpRaw, upRaw, tpAt, ndSep28, bvps26, pbNow,
  goiInt, epsUpliftRestr, epsRestr, landPs, landValTop, landValAvg, holdPe, ROOT, BS } = X;

const k = 1 + sectorDrPe / 100;
// Post-re-rating window (1-Dec regime-break rule): own dates and peer medians from 1-Apr-2023
const BREAK = '2023-04-01';
const FMB = forwardMedian('FACT', M, { from: BREAK });
const medWin = (sym, from) => { const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); return medOf((S.charts.pe['Price to Earning'] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1])); };
const drB = medOf(FERT.map(s => (PEERS[s].pe / medWin(s, BREAK) - 1) * 100));
const peB = FMB.median * (1 + drB / 100);
const restrTp = epsRestr * peMult, bestTp = restrTp + landPs(landValTop);
const sens = [
  ['**Rule as written** (trough years FY24-25 out; loss years FY26-27E have no P/E; eight peers)', `${n1(FM.median)}x`, pc1(sectorDrPe), `${n2(derivedPe)}x → ${peMult}x`, n0(tpAt(peMult)), 'SELL'],
  ['Own median, no sector adjustment', `${n1(FM.median)}x`, '–', `${n1(FM.median)}x`, n0(tpAt(FM.median)), 'SELL'],
  ['Government-company sub-set as peers (RCF, NFL, GSFC, GNFC)', `${n1(FM.median)}x`, pc1(sectorDrPePsu), `${n1(derivedPePsu)}x`, n0(tpAt(derivedPePsu)), 'SELL'],
  ['All dates, no trough years left out', `${n1(FM.medianAll)}x`, pc1(sectorDrPe), `${n1(FM.medianAll * k)}x`, n0(tpAt(FM.medianAll * k)), 'SELL'],
  [`Post-re-rating window from 1-Apr-2023 (flagged: only ${FMB.series.length} kept dates, all ahead of FY28E)`, `${n1(FMB.median)}x`, pc1(drB), `${n0(peB)}x`, n0(tpAt(peB)), tpAt(peB) / price - 1 >= 0.15 ? 'BUY' : tpAt(peB) / price - 1 >= -0.05 ? 'HOLD' : 'SELL'],
  [`Government loan restructured (interest stops: +₹${n2(epsUpliftRestr)} EPS)`, '', '', `${peMult}x on ₹${n2(epsRestr)}`, n0(restrTp), 'SELL'],
  [`…plus all ${n0(X.acres)} acres at the 2019 top rate, after tax`, '', '', '', n0(bestTp), 'SELL'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('FACT', {
      rating, noOurEps: true,
      streetIntro: 'No broker covers FACT, so there is no street majority to follow. We use the method of the published GAM Research fertiliser reports (Chambal, GNFC, Paradeep, Coromandel, RCF): **P/E on Sep-28E EPS** (half FY28E, half FY29E). EV/EBITDA and a DCF are cross-checks. Because FACT\'s earnings are close to zero, we also show what the stock would be worth if the Government restructured its loan and the land were sold.',
      street: [['No broker coverage found', '–', null, '–', '–', '–', 'Trendlyne lists no reports; no dated broker note to 30-Sep-2026']],
      ourThesis: 'A thin-margin, Government-run fertiliser maker whose profit is eaten by Government-loan interest; the price discounts a rescue',
      streetSource: 'Trendlyne, Alphaspread, web search (results dated to 30-Sep-2026)',
      derivationIntro: 'House rule: start from the stock\'s own one-year-forward P/E since April 2021, leave out trough years (forward EPS at or below zero, or under half the best EPS of the previous three years), then adjust for how far comparable stocks had moved against their own five-year medians by 30-Sep-2026. For FACT the rule keeps two groups of dates that have nothing in common, so we show every reading.',
      derivation: [
        ['1. Its own history', `Median ${n1(FM.median)}x since Apr-2021. Left out: trough years ${FM.troughYears.join(', ')} (forward EPS ₹1.98 and ₹0.64 against ₹9.47 in FY23) and the loss years FY26 and FY27E, which have no P/E. Kept: ${kept23.length} dates from Apr-2021 to Mar-2022 at ~${n1(medOf(kept23))}x (ahead of FY23 EPS of ₹9.47, price ₹110-160) and ${kept28.length} dates from Apr-2026 at ~${n0(medOf(kept28))}x (ahead of our FY28E EPS of ₹${n2(F.eps[1])})`, `Starting point: ${n1(FM.median)}x`],
        ['2. Why the median is what it is', `More kept dates sit in the first group, so the median lands there. All dates: ${n1(FM.medianAll)}x. At the ${ASOF_TXT} close FACT is on ${n0(X.fwdNow)}x FY28E EPS`, 'A wide range; see the sensitivity table. Every reading but one is a SELL'],
        ['3. Sector move', `Trailing P/E at ${ASOF_TXT} vs five-year median: ${FERT.map(s => `${shortName(s)} ${pc(PEERS[s].peVs)}`).join(', ')}. Median ${pc1(sectorDrPe)}`, `${n1(FM.median)}x × ${k.toFixed(4)} = ${n2(derivedPe)}x → **${peMult}x**`],
        ['4. Growth', `EPS from a loss (FY26-27E) to ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} in FY28-29E: fast growth off nothing, below FY21-23 (₹5.4-9.5)`, 'No premium'],
        ['5. Returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E against an 11% cost of equity; ${peMult}x gives ${n2(V.tp / F.bvps[1])}x FY28E book of ₹${n2(F.bvps[1])}`, 'A discount to book is consistent with ROE well below the cost of equity'],
        ['6. Peers', `Chambal ${n1(PEERS.CHAMBLFERT.pe)}x, RCF ${n1(PEERS.RCF.pe)}x, Paradeep ${n1(PEERS.PARADEEP.pe)}x, Coromandel ${n1(PEERS.COROMANDEL.pe)}x trailing; FACT's own trailing EPS is negative`, `${peMult}x is in line with the Government-owned peers`],
      ],
      derivationSource: `Screener.in (weekly prices, reported EPS, peer multiples to ${ASOF_TXT}), GAM Research estimates`,
      history: { field: 'eps', from: '2021-04-01', median: Math.round(FM.median), label: `Median since 2021 (ex-trough): ${n1(FM.median)}x`, title: `One-year-forward P/E: our ${peMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA of ₹${n0(ebitdaSep28)} cr, less Sep-28E net debt of ₹${n0(ndSep28)} cr including the Government loan and its accrued interest) gives ₹${n0(mv('ev').value)} a share: ${evMult}x is FACT's own ${n1(evMed)}x median forward EV/EBITDA since April 2021 leaving out ${evTroughYears.join(', ')} (${n0(evNow)}x now), cut by the peers' ${pc1(sectorDrEv)} move. It is near zero because the debt is about as large as the business is worth on that multiple. The DCF gives a **negative** equity value (₹${n0(mv('dcf').value)} a share): at 11% a business earning 4-5% EBITDA margins cannot carry ₹${n0(ndSep28)} cr of net debt. Both say the same as the P/E: as things stand, the equity is worth very little.`,
    }),
    { h: 'How sensitive is the answer? Everything we can build is far below the price' },
    { exhibit: { type: 'table', title: 'The value under different readings of the rule, and if the Government steps in', head: ['Reading', 'Own median', 'Sector move', 'Multiple', 'Value (₹)', 'Rating'], wide: [0], rows: [
      { hl: true, cells: sens[0] }, ...sens.slice(1),
      ['Book value per share (Mar-26)', '', '', '1.0x book', n0(bvps26), 'SELL'],
      ['What a HOLD would need at today\'s price', '', '', `${n0(holdPe)}x`, n0(price * 0.95), 'HOLD'],
    ], source: `GAM Research. Values on Sep-28E EPS of ₹${n2(epsSep28)}, unrounded. Restructuring: ₹${goiInt} cr a year of 13.5% interest removed, taxed at 25%. Land: 2019 Kerala price applied to every acre, including land under plants. The post-re-rating row is the house regime-break check: it only restates the price over near-zero EPS and is not a value` } },
    { callout: `**The value we would underwrite.** On the rule the target is ₹${n2(tpRaw)} (${pc1(upRaw)}), rounded to {{dcf.tp|inr}}. We accept that a price this far below the market is unlikely to be reached within a year in a stock 99% held by the Government. The point is that nothing we can build gets near ₹${n0(price)}: even with the loan restructured and every acre sold at the 2019 top rate, FACT is worth ~₹${n0(bestTp)} a share. A HOLD would need ${n0(holdPe)}x Sep-28E EPS.` },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n0(evNow)}x now, ${n1(evMed)}x median ex-trough`, unit: 'EV ÷ next full-year EBITDA (x)', x: evAll.filter((_, i) => i % 2 === 0).map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evAll.filter((_, i) => i % 2 === 0).map(x => (x[1] > 0 ? x[1] : null)), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in; EV = market value + borrowings − cash − investments; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Peers vs their five-year medians (P/E)', unit: `Trailing P/E at ${ASOF_TXT} vs five-year median (%)`, x: FERT.map(shortName), series: [{ name: 'vs median', values: FERT.map(s => Math.round(PEERS[s].peVs)), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', '{{as.scenarios.bull.narrative}} EPS ₹{{scen.bull.eps.1|n2}} (FY28E) / ₹{{scen.bull.eps.2|n2}} (FY29E).'],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue ${AS.revenueGrowth.map(v => v + '%').join(' / ')}, EBITDA margin ${AS.ebitdaMargin.map(v => v + '%').join(' / ')}, interest ₹${AS.interest.join(' / ')} cr; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', '{{as.scenarios.bear.narrative}} EPS ₹{{scen.bear.eps.1|n2}} / ₹{{scen.bear.eps.2|n2}}.'],
    ], source: 'GAM Research. Scenarios move operations only; a loan restructuring is shown in the sensitivity table above' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27E (borrowings incl. Government loan and accrued interest, less cash; shown as a negative)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] },
    ], source: 'GAM Research; cost of equity 11.0% (6.5% + 0.75 × 6%), terminal growth 5%, EBITDA margin fading to 5%, capex to 2.5% of revenue' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research. Negative values mean enterprise value is below net debt' } },
    { exhibit: { type: 'table', title: 'Listed peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'EV/EBITDA (x)', '5-yr median EV/EBITDA', 'ROE'], rows: PEER_SYMS.map(s => { const p = PEERS[s]; return s === 'FACT' ? ['**FACT**', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', 'n.m.', 'n.m.', n0(p.evEbitda), n1(p.ev5), p.roe + '%'] : [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(p.pe5), n1(p.evEbitda), n1(p.ev5), p.roe + '%']; }), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. FACT's trailing EPS (last four quarters) is negative, so its P/E is not meaningful (n.m.)` } },
  ],
};

module.exports = { valuation, FMB, drB, peB, restrTp, bestTp };
