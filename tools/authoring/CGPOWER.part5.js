// CG Power report, part 5: street view and valuation (derivation, turnaround window, sensitivities, semiconductor check, DCF, peers).
const X = require('./CGPOWER.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNF, OWNREP, OWNP, byFY, fwdNow, trailPe, P, drB, dr5, medB, med5, SET, sector, sector5, sectorP, sectorEv, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, SEMI, mv, rating, ST, latest, medTp, medTpPost, nBuy, nHold, coreFY26, epsCagr, PEERS, EE_EXCLUDED, thermaxOnly } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; P/E on FY28E or Jun-28E`,
  blocks: [
    { p: `Of the ${latest.length} brokers whose latest note before 30-Sep-2026 we found, ${nBuy} are positive (Buy, Add or Outperform) and ${nHold} says Hold (Jefferies, ₹855). Targets run from ₹${n0(Math.min(...latest.map(s => s.tp)))} to ₹${n0(Math.max(...latest.map(s => s.tp)))}; the median is ₹${n0(medTp)} (₹${n0(medTpPost)} for the post-Q1 notes). The two notes that disclose a method value CG Power on P/E by segment: MOSL 58x Power and 55x Industrial PAT plus an OSAT DCF (₹67 a share); Emkay 55x Jun-28E core EPS plus ₹55 for OSAT. Every broker that published after Q1 trimmed FY27 EPS (3-5%) but kept its target, citing the order book. ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(drB[s])}`;
const sensRows = [
  ['**Base: own median (core EPS) since 1-Apr-2022 × same-window peer move (turnaround rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Since-2021 window, core EPS × five-year peer move (sensitivity per the turnaround rule)', `${n1(OWNF.med)}x × ${(1 + sector5 / 100).toFixed(3)}`, `${ALT.since21core}x`, n0(altTp.since21core), up(altTp.since21core)],
  ['Since-2021 window, reported EPS × five-year move (house forwardMedian, every 5th week)', `${n1(FM.median)}x × ${(1 + sector5 / 100).toFixed(3)}`, `${ALT.house}x`, n0(altTp.house), up(altTp.house)],
  ['Post-re-rating window: own median since 1-Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postRerating}x`, n0(altTp.postRerating), up(altTp.postRerating)],
  ['Base window × five-year peer move instead of the same-window move', `${n1(OWN.med)}x × ${(1 + sector5 / 100).toFixed(3)}`, `${ALT.fiveYearMove}x`, n0(altTp.fiveYearMove), up(altTp.fiveYearMove)],
  [`Electrical-only sub-set (Thermax ${pc1(thermaxOnly)}, same window)`, `${n1(OWN.med)}x × ${(1 + thermaxOnly / 100).toFixed(3)}`, `${ALT.electricalOnly}x`, n0(altTp.electricalOnly), up(altTp.electricalOnly)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Semiconductors at minus the PV of losses to breakeven (§7c), rest at the base multiple', `${peMult}x × ₹${n1(SEMI.epsExSemi)} ${SEMI.pvLossPs < 0 ? '−' : '+'} ₹${n1(Math.abs(SEMI.pvLossPs))}`, `${peMult}x`, n0(SEMI.value), up(SEMI.value)],
  ['Street method on our EPS: 55x Sep-28E (Emkay/MOSL core multiple)', '', '55x', n0(X.tpAt(55)), up(X.tpAt(55))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the window chosen decides HOLD or SELL`,
  blocks: [
    ...streetBlocks('CGPOWER', {
      rating,
      streetIntro: 'Brokers value CG Power on **P/E**, on FY28E or Jun-28E earnings, often by segment with the OSAT valued separately. We use consolidated P/E on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column is left blank where the multiple applies to a segment rather than group EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', (s.thesis || '') + (s.caveat ? ` [${s.caveat}]` : '')]),
      ourThesis: 'A good turnaround in a hot market, priced for the margins to last',
      streetSource: 'Broker notes and press reports to 30-Sep-2026 (Trendlyne, BusinessToday, investmentguruindia, stockanalysis, Univest); n.d. = method not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E on EPS before exceptional items, over the window that begins after the turnaround (1-Apr-2022, the 24-Nov rule), adjust it by how far the peer set\'s P/E moved against its own medians over the same window, and nothing else (house rule §7c). Growth, peers and returns are checks; other windows are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E on core EPS since 1-Apr-2022: median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year ${[2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E. Trough years: none`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Why from Apr-2022', `FY21 was a core loss (PBT before exceptional items −₹117 cr); FY22 was the first full year of core profit under TII. FY22's forward P/E (${n1(byFY(2022).med)}x) priced survival, not earnings. Since-2021 median: ${n1(OWNF.med)}x core, ${n1(OWNREP.med)}x reported (house: ${n1(FM.median)}x)`, 'Turnaround rule; since-2021 = sensitivity'],
        ['3. Sector move (same window)', `Peers (BHEL.ctx.js set, CG Power excluded) vs their own median P/E since 1-Apr-2022 on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector)} (five-year: ${pc1(sector5)}). CG Power itself ${pc1(drB.CGPOWER)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS before one-offs grew from ₹3.4 (FY22) to ₹${n1(coreFY26)} (FY26), ~23% a year; we forecast ~${Math.round(epsCagr)}% for FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: expensive`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; CG Power ${n1(P.CGPOWER.pe)}x`, 'The highest P/E in the set by a wide margin'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 (after the QIP) and {{F.roe.1|pct}} in FY28E against a ${n1(V.ke)}% cost of equity`, 'Good, not exceptional, returns'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); annual reports (one-offs); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury) gives ₹${n0(mv('ev').value)}: ${evMult}x is CG Power's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2022 times the peers' same-window EV/EBITDA move (${pc1(sectorEv)}). The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is far lower: at a ${n1(V.ke)}% cost of equity, 6% terminal growth and a margin fading to 15%, the cash flows support under half of today's price. Like most Indian power-equipment stocks, CG Power's price rests on the multiple, not on cash flows we can see.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Window flag.** The base uses the turnaround window (since Apr-2022) as GAM Research decided on 24-Nov for turnarounds; it gives HOLD. The since-2021 window that the plain rule would use gives ${ALT.since21core}x and ₹${n0(altTp.since21core)} (${up(altTp.since21core)}), a SELL, because it includes FY22, when the market still doubted the rescue. The stock then re-rated again in 2023-24 (45x in FY23 to 88x in FY25); on the post-2024 window alone the method gives ₹${n0(altTp.postRerating)} (${up(altTp.postRerating)}). All three sit far below the street's ₹${n0(medTp)} because our EPS is lower and the peers trade below their own histories.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2022 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Electrical-equipment / capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Apr-22', 'vs median', '5-yr median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'CGPOWER' ? '**CG Power**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), medB[p.symbol] ? n1(medB[p.symbol]) : '–', drB[p.symbol] == null ? '–' : pc1(drB[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–', n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; set per BHEL.ctx.js. Excluded from the electrical list: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${s} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
