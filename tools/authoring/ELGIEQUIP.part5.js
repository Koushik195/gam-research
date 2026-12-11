// Elgi Equipments report, part 5: street view and valuation (derivation, one-off and window flags, sensitivities, DCF, peers).
const X = require('./ELGIEQUIP.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNR, OWNW, OWNP, FM, byFY, fwd27, P, dr5, med5, SET, NAT, EE_SET, PUMPS, XCL, sector5, sectorP, sectorEv, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, nBuy, nHold, nSell, epsCagr, PEERS, epsCore, coreTroughs } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const EXC = D.peers.excluded;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nSell} negative; median target ₹${n0(medTp)}; P/E on FY28E`,
  blocks: [
    { p: `${latest.length} brokers had a standing, dated view with a disclosed method on 30-Sep-2026, both positive. ICICI Direct (Buy, ₹740, 16-Aug-2026, 40x FY28E EPS of ₹18.6; ₹765 in May) expects revenue and profit to grow 12.5% and 17% a year FY26-28E on volume growth and margin expansion from price corrections, cost reduction and in-house motors. Prabhudas Lilladher (Accumulate, ₹638, 15-Aug-2026, 35x Mar-28E EPS of ₹18.2) likes Demand=Match and the aftermarket, watches Europe, Australia and tariffs, and models a 15.8% / 16.2% EBITDA margin. Both use P/E on FY28E and their FY28E EPS agree within 2%, so the debate is the multiple (35x vs 40x). ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, filings and price data to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const sensRows = [
  ['**Base: own median since 1-Apr-2021 (EPS before one-offs) × five-year move of the compressor + capital-goods set**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Reported EPS (property gains left in; house forwardMedian) × the same move', `${n1(OWNR.med)}x × ${k.toFixed(3)}`, `${ALT.reported}x`, n0(altTp.reported), up(altTp.reported)],
  ['All weekly closes (not every 5th) × the same move', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.allWeekly}x`, n0(altTp.allWeekly), up(altTp.allWeekly)],
  ['Post-Apr-2023 window × same-window peer move', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postApr23}x`, n0(altTp.postApr23), up(altTp.postApr23)],
  [`Compressor makers only (Ingersoll-Rand, Kirloskar Pneumatic, ${pc1(subsets.compressors)})`, `${n1(OWN.med)}x × ${(1 + subsets.compressors / 100).toFixed(3)}`, `${ALT.compressors}x`, n0(altTp.compressors), up(altTp.compressors)],
  [`Capital-goods six only (BHEL.ctx.js set, ${pc1(subsets.capgoods)})`, `${n1(OWN.med)}x × ${(1 + subsets.capgoods / 100).toFixed(3)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  [`Base set plus pump makers KSB, Kirloskar Brothers (${pc1(subsets.withPumps)})`, `${n1(OWN.med)}x × ${(1 + subsets.withPumps / 100).toFixed(3)}`, `${ALT.withPumps}x`, n0(altTp.withPumps), up(altTp.withPumps)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Street multiples on our Sep-28E EPS: 40x (ICICI Direct) and 35x (PL)', '', '40x / 35x', `${n0(altTp.street40)} / ${n0(altTp.street35)}`, `${up(altTp.street40)} / ${up(altTp.street35)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a HOLD`,
  blocks: [
    ...streetBlocks('ELGIEQUIP', {
      rating,
      streetIntro: 'Brokers value Elgi on **P/E** on FY28E (ICICI Direct 40x; PL 35x Mar-28E). We use P/E on Sep-28E earnings (half FY28E, half FY29E). Net cash (~₹680 cr at Jun-2026, ~3.5% of market value) earns interest that is in EPS, so we add nothing for it.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'A good Indian compressor franchise whose overseas half has yet to earn; priced near its own history',
      streetSource: 'ICICI Direct (29-May-2026, 16-Aug-2026) and PL (01-Jun-2026, 15-Aug-2026) PDFs; earlier notes from each broker shown for reference',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021, adjust it by how far the peer set\'s P/E sits against its own five-year medians, and nothing else (§7c). Growth, peers and returns are checks; other windows and sub-sets are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid, every 5th weekly close): median ${n1(OWN.med)}x on EPS before one-offs (FY23 ₹${n1(epsCore[2023])}, FY26 ₹${n1(epsCore[2026])}), ${n1(OWNR.med)}x on reported EPS (house forwardMedian); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year of the date ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwd27)}x on ${ASOF_TXT} on our FY27E. Trough years: ${coreTroughs.length ? coreTroughs.join(', ') : 'none'} (no forward EPS from FY22 on falls below half of the previous three years' peak)`, `Starting point: ${n1(OWN.med)}x`],
        ['2. One-offs (A18 practice)', `FY23 EPS included ₹2.7 a share of gain on the Pattons US property (23% of profit); FY26 a net +₹0.4 (US property gain less labour-code charge and JV exit loss). Base uses EPS before them`, `Reported-EPS median ${n1(OWNR.med)}x is a sensitivity`],
        ['3. Sector move (five-year)', `Compressor + capital-goods set vs own five-year median P/E on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS before one-offs +${n1((epsCore[2026] / epsCore[2023] - 1) * 100)}% FY23-26; we forecast ~${Math.round(epsCagr)}% a year FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: full`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Elgi ${n1(P.ELGIEQUIP.pe)}x`, 'Below Ingersoll-Rand (48x), above Kirloskar Pneumatic (33x)'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26, {{F.roe.1|pct}} in FY28E, against an ${n1(V.ke)}% cost of equity`, 'A healthy spread; supports a premium, not an expansion'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}; Kirloskar Pneumatic from its standalone series); BHEL.ctx.js capital-goods set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is Elgi's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}), so it confirms the P/E answer. The DCF (₹${n0(dcfR)}) is far lower: at an ${n1(V.ke)}% cost of equity, 6% terminal growth and a margin that settles at 17%, free cash flow supports only about ${Math.round(dcfR / price * 100)}% of the price. Like most Indian industrial franchises, Elgi's value rests on the multiple the market pays for long-duration growth.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per deep.json and BHEL.ctx.js' } },
    { callout: `**Flags.** (1) **One-off EPS.** On reported EPS the median is ${n1(OWNR.med)}x and the target ₹${n0(altTp.reported)} (${up(altTp.reported)}): still a HOLD. (2) **Peer set.** Only two listed compressor makers are usable, so the set is widened to capital goods; the compressor pair gives ${ALT.compressors}x (₹${n0(altTp.compressors)}) and the capital-goods six ${ALT.capgoods}x (₹${n0(altTp.capgoods)}), both HOLD, but adding the pump makers gives ${ALT.withPumps}x (₹${n0(altTp.withPumps)}, a BUY). (3) **Window.** Elgi re-rated from ~24x in FY22 to ~48x in FY24-25 and back to ~33x; the post-Apr-2023 window gives ${ALT.postApr23}x (₹${n0(altTp.postApr23)}, a BUY), as does the own median with no sector move. So the HOLD rests on the rule as written; four sensitivity rows (post-2023 window, no move, pumps added, ICICI Direct's 40x) would make it a BUY, none a SELL.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Compressor, capital-goods and pump peers at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ELGIEQUIP' ? '**Elgi Equipments**' : shortName(p.symbol), p.symbol === 'ELGIEQUIP' ? '–' : NAT.includes(p.symbol) ? 'Base (compressors)' : EE_SET.includes(p.symbol) ? 'Base (capital goods)' : PUMPS.includes(p.symbol) ? 'Pumps (sensitivity)' : 'Excluded', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (Kirloskar Pneumatic: standalone; KSB: CY2025, December year-end). Excluded: ${XCL.map(s => `${shortName(s)} (${EXC[s]})`).join('; ')}; Atlas Copco India (unlisted).` } },
  ],
};
module.exports = { street, valuation };
