// Timken India report, part 5: street view and valuation (derivation, one-off and window flags, sensitivities, DCF, peers).
const X = require('./TIMKEN.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNR, OWNP, FM, byFY, fwd27, P, dr5, drP, med5, SET, EE_SET, AUTO, BEAR_X, sector5, sectorP, sectorEv, cg5, auto5, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, nBuy, nHold, nSell, epsCagr, PEERS, ONE } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const EXC = D.peers.excluded;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nSell} Reduce; median target ₹${n0(medTp)}; P/E on FY28E`,
  blocks: [
    { p: `${latest.length} brokers had a standing, dated view on 30-Sep-2026: ${nBuy} positive, ${nHold} neutral, ${nSell} negative. ICICI Direct (Buy, ₹4,560, 06-Aug-2026, 55x FY28E EPS of ₹82.9) sees Bharuch and the rail line starting "a multi-year growth phase" and the EBITDA margin rising to 21%. Geojit upgraded to Buy (₹4,207) on 19-Jun-2026 on steady demand and the new capacity; we could not see its method. MNCL re-initiated at Reduce (₹3,293, 25-May-2026, 40x FY28E EPS of ₹82.3): Bharuch is slow and mostly replaces imports, export margins have peaked, and the stock trades well above its ten-year average forward P/E of 38x. The two brokers that disclose a method use P/E on FY28E; their FY28E EPS agree (₹82-83), so the whole debate is the multiple. ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, filings and price data to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const sensRows = [
  ['**Base: own median since 1-Apr-2021 (EPS before the FY25 one-off) × five-year move of the bearing + capital-goods set**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Reported EPS (FY25 one-off left in) × the same move', `${n1(OWNR.med)}x × ${k.toFixed(3)}`, `${ALT.reported}x`, n0(altTp.reported), up(altTp.reported)],
  ['Post-Apr-2023 window × same-window peer move', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postApr23}x`, n0(altTp.postApr23), up(altTp.postApr23)],
  [`Capital-goods six only (BHEL.ctx.js set, ${pc1(cg5)})`, `${n1(OWN.med)}x × ${(1 + cg5 / 100).toFixed(3)}`, `${ALT.capGoodsOnly}x`, n0(altTp.capGoodsOnly), up(altTp.capGoodsOnly)],
  [`Auto-components set (MOTHERSON.ctx.js names, ${pc1(auto5)})`, `${n1(OWN.med)}x × ${(1 + auto5 / 100).toFixed(3)}`, `${ALT.autoSet}x`, n0(altTp.autoSet), up(altTp.autoSet)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Street multiples on our Sep-28E EPS: 55x (ICICI Direct) and 40x (MNCL)', '', '55x / 40x', `${n0(altTp.street55)} / ${n0(altTp.street40)}`, `${up(altTp.street55)} / ${up(altTp.street40)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a BUY on the rule, but only just`,
  blocks: [
    ...streetBlocks('TIMKEN', {
      rating,
      streetIntro: 'Brokers value Timken on **P/E** on FY28E (ICICI Direct 55x, MNCL 40x; Geojit not disclosed). We use P/E on Sep-28E earnings (half FY28E, half FY29E). Net cash is small (~₹310 cr at Mar-2026, ~1% of market value) and its interest is in EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'A quality bearing franchise whose new capacity has yet to earn; priced near the middle of its five-year range',
      streetSource: 'ICICI Direct (06-Aug-2026) and MNCL (25-May-2026) PDFs; Trendlyne for Geojit (19-Jun-2026); n.d. = not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021, adjust it by how far the peer set\'s P/E sits against its own five-year medians, and nothing else (§7c). Growth, peers and returns are checks; other windows and sub-sets are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid, every 5th weekly close): median ${n1(OWN.med)}x on EPS before FY25's ₹${n1(ONE.epsImpact)} one-off (${n1(OWNR.med)}x on reported EPS); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year of the date ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwd27)}x on ${ASOF_TXT} on our FY27E. Trough years: none (FY21's ₹19.0 lies outside the window)`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Data fix (flag)', `Screener labels Timken's pre-FY25 years "Mar 2024 (S)" (standalone, before the GGB pooling), which the house forwardMedian cannot parse: it returns only ${FM.series.length} post-Apr-2023 points (median ${n1(FM.median)}x). We compute the same series on the same grid with the label handled`, 'Engine gap, worked around in our files'],
        ['3. Sector move (five-year)', `Bearing + capital-goods set vs own five-year median P/E on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `Core EPS ~flat FY24-26; we forecast ~${Math.round(epsCagr)}% a year FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: full, not cheap`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Timken ${n1(P.TIMKEN.pe)}x`, 'Close to Cummins (54x), above Schaeffler (49x)'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26, {{F.roe.1|pct}} in FY28E, against an ${n1(V.ke)}% cost of equity`, 'A modest spread; does not by itself justify ~50x'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}; Schaeffler from its standalone series); BHEL.ctx.js capital-goods set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is Timken's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}), so it repeats the P/E answer. The DCF (₹${n0(dcfR)}) is far lower: at an ${n1(V.ke)}% cost of equity, 6% terminal growth and capex of 5-9% of revenue, free cash flow is too small to support the price. Like most Indian industrial MNC subsidiaries, Timken's value rests on the multiple the market pays for scarce quality.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js and MOTHERSON.ctx.js' } },
    { callout: `**Two flags.** (1) **One-off EPS.** FY25 EPS carried ₹${n1(ONE.epsImpact)} of APA revenue and a tax reversal; following batch practice the base median uses EPS before it (${n1(OWN.med)}x). On reported EPS the median is ${n1(OWNR.med)}x and the target ₹${n0(altTp.reported)} (${up(altTp.reported)}, a HOLD). (2) **Peer set.** Only one listed bearing maker is usable, so the set is widened to capital goods; the capital-goods six alone give ${ALT.capGoodsOnly}x (₹${n0(altTp.capGoodsOnly)}), the auto-components set ${ALT.autoSet}x (₹${n0(altTp.autoSet)}). Our BUY therefore sits within a few per cent of the HOLD line; we would not chase it.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n0(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n0(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n0(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Bearing, capital-goods and auto-component peers at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'TIMKEN' ? '**Timken India**' : shortName(p.symbol), p.symbol === 'TIMKEN' ? '–' : p.symbol === 'SCHAEFFLER' ? 'Base (bearings)' : EE_SET.includes(p.symbol) ? 'Base (capital goods)' : AUTO.includes(p.symbol) ? 'Auto (sensitivity)' : 'Excluded', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (Schaeffler: five-year median from its standalone series; revenue, margin and ROE for CY2025, December year-end). Excluded: ${BEAR_X.map(s => `${shortName(s)} (${EXC[s]})`).join('; ')}; SKF India Industrial (${EXC.SKFINDUS}); Timken's own five-year median is not shown because Screener's consolidated P/E series starts Feb-2026.` } },
  ],
};
module.exports = { street, valuation };
