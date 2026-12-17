// RCF report, part B-6: valuation (street table, multiple derivation with trough years left out and the
// fragile-median sensitivities, forward P/E and EV/EBITDA history, cross-checks, scenarios, DCF, peers).
const X = require('./RCF.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, SC, A, b, n0, n1, n2, pc, pc1, price, sh, mcap, mv, epsSep28, peMult, evMult, ebitdaSep28, FM, FMB, peByFy, fwdNow, kept23, kept27, medWith28, medEx23, troughLine, medOf,
  evAll, evMed, evMedAll, evTroughYears, evNow, FERT, PEER_SYMS, PEERS, sectorDrPe, sectorDrEv, sectorDrPeExNfl, sectorDrPeB, derivedPe, derivedEv, derivedPeB, derivedPeExNfl, shortName,
  rating, ASOF_TXT, tpRaw, upRaw, tpAt, ndSep28, netDebt26, netDebtExTfl26, bvps26, pbNow, ttmEps, half } = X;

const k = 1 + sectorDrPe / 100;
const evChart = evAll.filter((_, i) => i % 2 === 0);
const peerTxt = FERT.map(s => `${shortName(s)} ${pc(PEERS[s].peVs)}`).join(', ');
const holdPe = price * 0.95 / epsSep28;
const sens = [
  ['**Rule as written** (trough years out; seven peers)', `${n1(FM.median)}x`, pc1(sectorDrPe), `${n2(derivedPe)}x → ${peMult}x`, n0(tpAt(peMult)), 'SELL'],
  ['All dates, no trough years left out', `${n1(FM.medianAll)}x`, pc1(sectorDrPe), `${n1(FM.medianAll * k)}x`, n0(tpAt(FM.medianAll * k)), 'SELL'],
  ['Without the pre-boom dates (Apr-2021 to Mar-2022)', `${n1(medEx23)}x`, pc1(sectorDrPe), `${n1(medEx23 * k)}x`, n0(tpAt(medEx23 * k)), 'SELL'],
  ['If FY28E were not a trough year', `${n1(medWith28)}x`, pc1(sectorDrPe), `${n1(medWith28 * k)}x`, n0(tpAt(medWith28 * k)), 'SELL'],
  ['Post-re-rating window: dates and peer medians from 1-Apr-2023', `${n1(FMB.median)}x`, pc1(sectorDrPeB), `${n1(derivedPeB)}x`, n0(tpAt(derivedPeB)), 'SELL'],
  ['Rule as written, peers without National Fertilizers', `${n1(FM.median)}x`, pc1(sectorDrPeExNfl), `${n1(derivedPeExNfl)}x`, n0(tpAt(derivedPeExNfl)), 'SELL'],
  ['Own median, no sector adjustment', `${n1(FM.median)}x`, '–', `${n1(FM.median)}x`, n0(tpAt(FM.median)), 'SELL'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('RCF', {
      rating, noOurEps: true,
      streetIntro: 'No broker with a disclosed method covers RCF, so there is no street majority to follow. We use the method of the published GAM Research fertiliser reports (Chambal, GNFC, Paradeep, Coromandel): **P/E on Sep-28E EPS** (half FY28E, half FY29E), the earnings the market will be looking at a year from now. EV/EBITDA and a DCF are cross-checks.',
      street: [['IDBI Capital (Jan-2018; not standing)', 'Buy', 125, 'n.d.', '–', '–', 'Monthly note; eight years old, shown only to record what exists']],
      ourThesis: 'War-time chemicals profit fades; the norm cut is permanent; debt rises',
      streetSource: 'Trendlyne (IDBI Capital, Jan-2018); no broker note dated 2019 or later found',
      derivationIntro: 'House rule: start from the stock\'s own one-year-forward P/E since April 2021, leave out trough years (forward EPS at or below zero, or under half the best EPS of the previous three years), then adjust for how far comparable stocks had moved against their own five-year medians by 30-Sep-2026. We apply the rule as written and then show how sensitive the answer is, because for RCF it is unusually sensitive.',
      derivation: [
        ['1. Its own history', `Median ${n1(FM.median)}x since Apr-2021 after leaving out trough years ${FM.troughYears.join(', ')}E; ${n1(FM.medianAll)}x on all dates. By forward year: ${Object.entries(peByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}. ${n1(fwdNow)}x at the ${ASOF_TXT} close on our FY28E EPS`, `Starting point: ${n1(FM.median)}x`],
        ['2. Why that number is fragile', `The dates the rule keeps fall into two groups: ${kept23.length} at ~${n1(medOf(kept23))}x (Apr-2021 to Mar-2022, when the stock was ₹70-85 ahead of the record FY23 EPS of ₹17.5) and ${kept27.length} at ~${n1(medOf(kept27))}x (Apr-2025 to Mar-2026, ahead of FY27E). Nothing lies between; the median lands on the lowest point of the upper group. FY28E is a trough year by a hair: its EPS of ₹${n2(F.eps[1])} is under the ₹${n2(troughLine)} line (half of FY27E's ₹${n2(F.eps[0])})`, 'Treat as a range, 15.7-22.3x, not a point; see the sensitivity table'],
        ['3. Sector move', `Trailing P/E on ${ASOF_TXT} vs five-year median: ${peerTxt}. Median ${pc1(sectorDrPe)}. RCF itself ${pc(PEERS.RCF.peVs)} (${n1(PEERS.RCF.pe)}x vs ${n1(PEERS.RCF.pe5)}x)`, `${n1(FM.median)}x × ${k.toFixed(3)} = ${n2(derivedPe)}x → **${peMult}x**`],
        ['4. Growth', `Sep-28E EPS ₹${n2(epsSep28)} vs ₹${n1(A.eps[b])} reported and ~₹5.1 underlying in FY26: earnings fall. FY29E EPS growth {{F.epsGrowth.2|chg}} off a low base`, 'No premium'],
        ['5. Returns and balance sheet', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E against a 13% cost of equity; net debt ₹${n0(netDebtExTfl26)} cr and rising; ${peMult}x gives ${n2(V.tp / F.bvps[1])}x FY28E book of ₹${n0(F.bvps[1])}`, 'A discount to book is consistent with ROE of 4-7%'],
        ['6. Peers', `Trailing P/E: National Fertilizers ${n1(PEERS.NFL.pe)}x, GSFC ${n1(PEERS.GSFC.pe)}x, Chambal ${n1(PEERS.CHAMBLFERT.pe)}x, GNFC ${n1(PEERS.GNFC.pe)}x; RCF ${n1(PEERS.RCF.pe)}x on a trailing EPS that our Sep-28E figure halves`, `${peMult}x is above NFL, the closest peer; we do not cut further`],
      ],
      derivationSource: `Screener.in (weekly prices, reported EPS, peer multiples to ${ASOF_TXT}), GAM Research estimates. The chart's last point (30.2x) is the last sampled week, 18-Sep-2026; 30.5x is at the 30-Sep close`,
      history: { field: 'eps', from: '2016-04-01', median: Math.round(FM.median), label: `Median since 2021 (ex-trough): ${n1(FM.median)}x`, title: `One-year-forward P/E: our ${peMult}x vs history`, yearStep: 2, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA of ₹${n0(ebitdaSep28)} cr less Sep-28E net debt of ₹${n0(ndSep28)} cr on the model's basis) gives ₹${n0(mv('ev').value)}: ${evMult}x is RCF's own ${n1(evMed)}x median forward EV/EBITDA since April 2021 leaving out ${evTroughYears.join(', ')} (${n1(evMedAll)}x on all dates; ${n1(evNow)}x now), cut by the peers' ${pc1(sectorDrEv)} move. It is above the P/E target because it does not see the rise in depreciation and interest below EBITDA, and because the model's net debt leaves out the Talcher equity still to be paid (~₹19 a share). The DCF gives a **negative** equity value (₹${n0(mv('dcf').value)} a share): at a 10.4% discount rate, a business that earns ~6% on capital, needs working capital to grow and spends ₹900-1,300 cr a year on plants is worth less than its debt on paper. We do not read that literally (the Government stands behind the debt and the plants would cost far more to build today), but it says the same thing as the P/E: equity holders are last in line here.`,
    }),
    { h: 'How sensitive is the multiple? Every reading we tried is a SELL' },
    { exhibit: { type: 'table', title: 'The P/E multiple under different readings of the rule', head: ['Reading', 'Own median', 'Sector move', 'Multiple', 'Value (₹)', 'Rating'], wide: [0], rows: [
      { hl: true, cells: sens[0] }, ...sens.slice(1),
      ['What a HOLD would need at today\'s price', '', '', `${n1(holdPe)}x`, n0(price * 0.95), 'HOLD'],
    ], source: `GAM Research. Values on Sep-28E EPS of ₹${n2(epsSep28)}, unrounded. The post-re-rating row is the house's regime-break check: government-company shares re-rated in 2023-24 and RCF's forward P/E has mostly been above 20x since` } },
    { callout: `**Unrounded target and the rating.** ${peMult}x × ₹${n2(epsSep28)} = ₹${n2(tpRaw)}, ${pc1(upRaw)} against ₹${price}; the model rounds to {{dcf.tp|inr}} ({{dcf.upside|chg}}). The rating does not turn on the rounding, nor on which reading of the multiple is used: the range above is ₹${n0(tpAt(derivedPeExNfl))}-${n0(tpAt(FM.medianAll * k))}, all more than 30% below the price. The view rests on the earnings forecast, not the multiple.` },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(evNow)}x now, ${n1(evMed)}x median ex-trough`, unit: 'EV ÷ next full-year EBITDA (x)', x: evChart.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMed, text: `Median ex-trough: ${n1(evMed)}x` }], source: 'Screener.in; EV = market value + borrowings − cash − investments; GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Peers vs their five-year medians (P/E)', unit: `Trailing P/E at ${ASOF_TXT} vs five-year median (%)`, x: PEER_SYMS.map(shortName), series: [{ name: 'vs median', values: PEER_SYMS.map(s => Math.round(PEERS[s].peVs)), fmt: 'num' }], labels: 'all', highlight: 'RCF', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', '{{as.scenarios.bull.narrative}} EPS ₹{{scen.bull.eps.1|n1}} (FY28E) / ₹{{scen.bull.eps.2|n1}} (FY29E).'],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Chemicals margin 30% / 20% / 20% (FY27-29E), fertilisers 0.4% / 1.3% / 1.6%, trading 3%; interest ₹${AS.interest.join(' / ')} cr; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', '{{as.scenarios.bear.narrative}} EPS ₹{{scen.bear.eps.1|n1}} / ₹{{scen.bear.eps.2|n1}}. With earnings this thin the P/E loses meaning; in practice book value (₹93 a share) and government ownership would cushion the price well above this figure.'],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27E (borrowings less cash and investments, shown as a negative)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] },
    ], source: 'GAM Research; discount rate 10.4% (weighted cost of capital: equity 13.1%, post-tax debt ~5.5%), terminal growth 5%, EBITDA margin fading to 5.5%, capex to 2.5% of revenue. Free cash flow is negative until FY34E' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research. Negative values mean enterprise value is below net debt' } },
    { exhibit: { type: 'table', title: 'Listed peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'EV/EBITDA (x)', '5-yr median EV/EBITDA', 'ROE'], rows: PEER_SYMS.map(s => { const p = PEERS[s]; return [s === 'RCF' ? '**RCF**' : shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(p.pe5), n1(p.evEbitda), n1(p.ev5), p.roe + '%']; }), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. RCF's 14.6x uses Screener's EPS, which leaves out the ₹45 cr exceptional gain; on reported trailing EPS of ₹${n2(ttmEps)} it is ${n1(price / ttmEps)}x. FACT is left out (P/E above 3,000x)` } },
  ],
};

module.exports = { valuation };
