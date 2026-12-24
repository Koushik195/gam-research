// TD Power Systems report, part 5: street view and valuation (derivation, window and subset sensitivities, DCF, peers).
const X = require('./TDPOWERSYS.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ratingFor } = require('../../src/ratings');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNC, OWNW, OWNP, OWN12, OWNPRE, byFY, fwdNow, trailPe, P, dr5, drP, dr12, med5, SET, sector5, sectorP, sector12, sectorEv, subsets, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, minTp, maxTp, nBuy, nHold, nSell, epsCagr, PEERS, EE_EXCLUDED, qipShares, qipDil, shares } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const tpQip = Math.round(V.tp * shares / (shares + qipShares) + 600 / (shares + qipShares)); // dilution plus cash, before any extra treasury income

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `A thin street: ${nBuy} buy, ${nHold} hold, ${nSell} sell; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `We found ${latest.length} brokers with a note in the twelve months to 30-Sep-2026 (targets halved for the 2:1 split): Anand Rathi BUY ₹${n0(ST[0].tp)} (12-Aug-2026, DCF at an 11% WACC, upgraded from HOLD after Q1), MNCL HOLD ₹${n0(ST[1].tp)} (21-Jul-2026, 50x Mar-28E EPS, before Q1) and Ventura SELL ₹${n0(ST[2].tp)} (5-Dec-2025, method not available). Median ₹${n0(medTp)}, range ₹${n0(minTp)}-${n0(maxTp)}. At ₹${n0(price)} on 30-Sep the stock was above two of the three targets. Even the bull, Anand Rathi, called 62.3x FY27E and 50.2x FY28E P/E "demanding". ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  ['**Base: house forward-P/E median since Apr-2021 × five-year peer move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['EPS before exceptional gains (FY21-23), same grid (§4 check)', `${n1(OWNC.med)}x × ${k.toFixed(3)}`, `${ALT.core}x`, n0(altTp.core), up(altTp.core)],
  ['Every weekly close instead of every fifth', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.allWeekly}x`, n0(altTp.allWeekly), up(altTp.allWeekly)],
  ['**Post-break window: since Apr-2023 × same-window peer move (1-Dec rule: sensitivity, flagged)**', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  ['**Last twelve months (data-centre regime) × same-window peer move: the value we would underwrite**', `${n1(OWN12.med)}x × ${(1 + sector12 / 100).toFixed(3)}`, `${ALT.last12}x`, n0(altTp.last12), up(altTp.last12)],
  ['Pre-break window only (Apr-2021 to Mar-2023) × five-year move', `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, `${ALT.preBreak}x`, n0(altTp.preBreak), up(altTp.preBreak)],
  [`Closest peers only (CG Power, Cummins, Triveni Turbine): ${pc1(subsets.closest)}`, `${n1(OWN.med)}x × ${(1 + subsets.closest / 100).toFixed(3)}`, `${ALT.closest}x`, n0(altTp.closest), up(altTp.closest)],
  [`Peers without the two contractors (L&T, Kalpataru): ${pc1(subsets.exLtKpil)}`, `${n1(OWN.med)}x × ${(1 + subsets.exLtKpil / 100).toFixed(3)}`, `${ALT.exLtKpil}x`, n0(altTp.exLtKpil), up(altTp.exLtKpil)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Street multiple on our EPS: 50x (MNCL, Mar-28E) on Sep-28E', '', '50x', n0(X.tpAt(50)), up(X.tpAt(50))],
  [`QIP of ₹600 cr at the 30-Sep price (not in our base): +${n1(qipDil)}% shares, +₹600 cr cash`, 'base target, diluted', `${peMult}x`, n0(tpQip), up(tpQip)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; every window we test is below the price`,
  blocks: [
    ...streetBlocks('TDPOWERSYS', {
      rating,
      streetIntro: 'MNCL values TD Power on **P/E** (50x Mar-28E EPS in Jul-2026; 40x Sep-27E at its Oct-2025 initiation) with EV/EBITDA (36x) alongside; Anand Rathi sets its target on a **DCF** (11% WACC, FY28 the first discounted year) and frames the debate in P/E. Like the published capital-goods reports, we use P/E on Sep-28E EPS (half FY28E, half FY29E), with EV/EBITDA and DCF as cross-checks. Targets and EPS are post-split; the "At our EPS" column applies each P/E to our EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '') + (s.caveat ? ` [${s.caveat}]` : '')]),
      ourThesis: 'A real boom, but capped by capacity and customers; we pay the stock\'s own multiple plus the sector move',
      streetSource: 'Anand Rathi (12-Aug-2026 PDF), MNCL (21-Jul-2026 PDF), Trendlyne research list (Ventura); n.d. = method not disclosed; pre-split figures halved',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since Apr-2021 on the house grid (forwardMedian), adjust it by how far the capital-goods peers\' P/E sits against their own five-year medians at 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; other windows are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by forward year ${[2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Turnaround test (24-Nov rule)', 'Losses FY15-18 and the recovery (FY20-21) are before the window; forward EPS in the window grows from ₹2.27 (FY22) without a loss or near-zero year, so it is not a turnaround and the window stays at Apr-2021', 'No change'],
        ['3. One-offs', `Exceptional gains of ₹1-8 cr in FY21-23 (in Screener's other income); on EPS before them the median is ${n1(OWNC.med)}x`, 'No change'],
        ['4. Regime break (1-Dec rule)', `Median ${n1(OWNPRE.med)}x before Apr-2023, ${n1(OWNP.med)}x since, ${n1(OWN12.med)}x in the last twelve months; the rule keeps the whole window, the later windows are flagged sensitivities (₹${n0(altTp.postBreak)}, ₹${n0(altTp.last12)})`, 'Flagged'],
        ['5. Sector move (five-year)', `BHEL.ctx.js capital-goods set (TD Power is outside it, so all six) vs their own five-year median P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector5)} (sector-factor.js: −2.45%; the difference is rounding of the current multiples). TD Power itself ${pc1(dr5.TDPOWERSYS)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['6. Growth (check)', `EPS ₹${A.eps[b].toFixed(2)} in FY26 (₹5.59 in FY25); we forecast ~${Math.round(epsCagr)}% a year to FY29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth; the market pays ~${n1(fwdNow / epsCagr)}x`],
        ['7. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; TD Power ${n1(P.TDPOWERSYS.pe)}x (Screener) / ${n1(trailPe)}x (our quarters)`, 'The most expensive in the set'],
        ['8. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.1|pct}} in FY28E against a ${n1(V.ke)}% cost of equity`, 'High returns, already priced'],
      ],
      derivationSource: `Screener.in (prices, split-adjusted EPS and P/E history to ${ASOF_TXT}); Q1FY27 presentation (exceptional items); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is TD Power's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}). The DCF gives ₹${n0(Math.round(mv('dcf').value / 5) * 5)}: at a ${n1(V.ke)}% cost of equity, 6% terminal growth and a 19% margin, with working capital at ~${Math.round(F.owcPct)}% of revenue, free cash flow stays thin, so the cash flows support ~${Math.round(mv('dcf').value / price * 100)}% of the price. Anand Rathi's DCF reaches ₹876 (post-split) at an 11% WACC, with 85% of its value in the terminal value (₹23,307 cr of ₹27,303 cr in its table); ours has {{dcf.tvShare|pct}} of EV in the terminal value. The difference is the discount rate and the cash conversion assumed, not the earnings.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Rating flag (1-Dec regime-break rule).** The base gives {{dcf.upside|chg}}. The multiple depends on the window: ${n1(OWNPRE.med)}x before Apr-2023, ${n1(OWNP.med)}x since, ${n1(OWN12.med)}x in the last year. We publish on the rule (${peMult}x, {{dcf.tp|inr}}). The value we would underwrite is the last-twelve-month window, which accepts the data-centre re-rating: ${ALT.last12}x and ₹${n0(altTp.last12)} (${up(altTp.last12)}). That is still a SELL. Only the street's own 50x on our EPS gets near the price (₹${n0(X.tpAt(50))}, ${up(X.tpAt(50))}: ${ratingFor((X.tpAt(50) / price - 1) * 100)} on our bands), and 50x is above every window median the stock has had.` },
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
    { exhibit: { type: 'table', title: 'Capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'TDPOWERSYS' ? '**TD Power Systems**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; set per BHEL.ctx.js. Excluded: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${s} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
