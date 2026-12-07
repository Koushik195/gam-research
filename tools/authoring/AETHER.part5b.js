// Aether Industries report, part 5b: valuation (first half: method, multiple derivation, sector move, regime-break flag).
// P/E primary (the street's method) with the multiple from Aether's own forward P/E since 1-Oct-2022 x the same-window
// specialty-chemicals move. The second half (target, cross-checks, sensitivities, scenarios, DCF, peers) is part5d.
const X = require('./AETHER.val');
const { D, n0, n1, pc1, ASOF_TXT, price, MULT, epsU, epsSep28, HB, HREP, HALL, HBRK, HFY, FM, troughLine, epsEx, epsRep, sPe, PEER_SET, EXCL, CS, MW, MWEV, M5, sector, sectorEv, sector5, sectorBrk, sector9, sectorCS, k, shortName, P, ownMv, epsCagr, salesCagr, implPeAtPrice, fwdNow, trailEps, half } = X;
const P5d = require('./AETHER.part5d');
const sortDesc = (arr, o) => [...arr].sort((a, c) => o[c].mv - o[a].mv);
const brkMult = half(HBRK.med * (1 + sectorBrk / 100));

const blocksA = [
  { h: 'How the street values Aether' },
  { p: `The one broker whose numbers we could read on or before 30-Sep-2026, HSIE, sets targets that equal ~45x its FY28E EPS (₹1,429 on ₹31.8, 1-Jul-2026); Kotak valued Aether on a DCF in 2025 and quoted its P/E (46x / 36x FY26E / FY27E) to call it expensive. Indian specialty chemicals are generally valued on P/E on the second forward year. We therefore value on **P/E on Sep-28E EPS (half FY28E, half FY29E)**, with EV/EBITDA and a DCF as cross-checks.` },
  { h: `Our target multiple: ${MULT.base}x, and why` },
  { p: `Aether listed on 3-Jun-2022. It is a recent listing, so the window starts at listing rather than Apr-2021; following the batch rule we skip the IPO-premium months (the stock re-rated from a first weekly close of ₹774, already 21% above the ₹642 issue price, to ~₹1,000 by Sep-2022) and use its one-year-forward P/E **since 1-Oct-2022** on every weekly close plus the ${ASOF_TXT} close (${HB.n} points; the house function keeps only every fifth week). Forward EPS is FY24 for dates in FY23, FY25 for FY24, FY26 for FY25, our FY27E for FY26 and our FY28E for Apr-Sep 2026. The FY24 fire and the insurance that followed moved reported EPS in every year FY24-26, so the base uses EPS before fire-related items (₹${n1(epsEx(2024))} / ${n1(epsEx(2025))} / ${n1(epsEx(2026))} vs ₹${epsRep[2024]} / ${epsRep[2025]} / ${epsRep[2026]} reported; batch practice A18); our forecasts carry none. The reported-EPS median is ${n1(HREP.med)}x. Trough rule: reported FY24 EPS (₹${epsRep[2024]}) is above half the prior three-year peak (₹${n1(troughLine.line)}), so no year is left out. We multiply the median by the specialty-chemicals peers' move over the same window and round to the nearest half-turn. No blend with Aether's own move, no growth uplift (sensitivities below).` },
  { exhibit: { type: 'table', title: 'Deriving the target multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
    ['1. Its own history', `Forward P/E since 1-Oct-2022: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By forward year: FY24 EPS ${n1(HFY[2024].med)}x, FY25 ${n1(HFY[2025].med)}x, FY26 ${n1(HFY[2026].med)}x, FY27E ${n1(HFY[2027].med)}x, FY28E ${n1(HFY[2028].med)}x. Reported EPS ${n1(HREP.med)}x; incl. IPO months ${n1(HALL.med)}x; house forwardMedian ${n1(FM.median)}x`, `Starting point: ${n1(HB.med)}x`],
    ['2. Sector move, same window', `Seven specialty-chemical peers' trailing P/E at the ${ASOF_TXT} close vs each one's median since 1-Oct-2022: median **${pc1(sector)}** (table below); five-year version ${pc1(sector5)}`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${MULT.base}x**`],
    ['3. Growth', `EPS ~${Math.round(epsCagr)}% a year FY26-29E (revenue ~${Math.round(salesCagr)}%); HSIE ~32%`, 'No premium or discount (sensitivity below)'],
    ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Navin Fluorine ${n1(P.NAVINFLUOR.pe)}x, Clean Science ${n1(P.CLEAN.pe)}x, SRF ${n1(P.SRF.pe)}x, PI ${n1(P.PIIND.pe)}x, Anupam ${n1(P.ANURAS.pe)}x, Acutaas ${n1(P.ACUTAAS.pe)}x; Aether ${n1(P.AETHER.pe)}x`, `${MULT.base}x Sep-28E ≈ ${n1(MULT.base * epsSep28 / trailEps)}x trailing EPS: still at the top of the chemicals range`],
    ['5. Returns', 'ROE 9.4% in FY26, {{F.roe.0|pct}} / {{F.roe.2|pct}} in FY27E / FY29E vs a 12.5% cost of equity', 'No premium: returns below the cost of capital'],
    ['6. Street basis', `HSIE ~45x FY28E; the price is ${n1(implPeAtPrice)}x our Sep-28E EPS and ${n1(fwdNow)}x FY28E`, 'We sit well below the street'],
  ], source: `Screener.in weekly prices to ${ASOF_TXT}; AR FY24-26 (fire items); GAM estimates; peers' Screener files (asof-peers.js)` } },
  { exhibit: { type: 'table', title: `Specialty-chemicals move over Aether's window: trailing multiples at the ${ASOF_TXT} close vs medians since 1-Oct-2022`, head: ['Company', 'P/E (x)', 'Median since Oct-22 (x)', 'P/E vs median', 'EV/EBITDA vs median', 'P/E vs 5-yr median'], rows: [
    ...sortDesc(PEER_SET, MW).map(s => [shortName(s), n1(MW[s].cur), n1(MW[s].med), pc1(MW[s].mv), pc1(MWEV[s].mv), pc1(M5[s].mv)]),
    { hl: true, cells: ['**Median of the seven**', '', '', `**${pc1(sector)}**`, `**${pc1(sectorEv)}**`, pc1(sector5)] },
    ['Aether (own stock, not in the set)', n1(MW.AETHER.cur), n1(MW.AETHER.med), pc1(ownMv), pc1(MWEV.AETHER.mv), '–'],
    ...EXCL.map(s => [`${shortName(s)} (excluded)`, n1(MW[s].cur), n1(MW[s].med), pc1(MW[s].mv), pc1(MWEV[s].mv), D.peers.excluded[s]]),
    ['All nine names (sensitivity)', '', '', pc1(sector9), '', ''],
    [`Custom-synthesis sub-set: ${CS.map(shortName).join(', ')} (sensitivity)`, '', '', pc1(sectorCS), '', D.peers.customSynthesis.note],
  ], source: `Screener.in "Price to Earning" and "EV Multiple" series to ${ASOF_TXT}, scaled to the NSE close (asof-peers.js). Base list from the B50 brief; exclusions on evidence (deep.json)` } },
  { exhibit: { type: 'line', title: `Forward P/E since Oct-2022: median ${n1(HB.med)}x, our ${MULT.base}x, today ~${Math.round(fwdNow)}x FY28E`, unit: 'Price ÷ next full-year EPS (x)', x: sPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: sPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, max: 130, lines: [{ v: HB.med, text: `Median: ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; EPS before fire-related items; GAM estimates FY27-28E' } },
  { callout: `**Flag: a regime break in Aether's own history (house practice: value on the rule as written, show the post-break window, flag it).** Forward P/E was ${n1(HFY[2024].med)}x in FY23 (on the fire-hit FY24 EPS, which the market did not foresee), ${n1(HFY[2025].med)}x in FY24, ${n1(HFY[2026].med)}x in FY25 and ${n1(HFY[2027].med)}x in FY26, then rose to ${n1(HFY[2028].med)}x in Apr-Sep 2026. The base keeps the whole window. Starting after the fire-hit year (1-Apr-2025) with the peers' move over that window (${pc1(sectorBrk)}) gives ${brkMult}x, lower still. A second issue is the sector move itself: Aether's own P/E sits ${pc1(ownMv)} vs its median while the seven peers sit ${pc1(sector)} below theirs. The rule applies the peers' de-rating to a stock that has not de-rated; without any sector move the own median gives ${half(HB.med)}x (sensitivity table below).` },
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the price pays ~${Math.round(implPeAtPrice)}x, above Aether's own history and far above its de-rated sector`,
  blocks: [...blocksA, ...P5d.blocks],
};

module.exports = { valuation };
