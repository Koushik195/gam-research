// Cera Sanitaryware report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple from the stock's own forward P/E
// since Apr-2021 × the building-materials peers' five-year move, excluding Cera and distorted peers; EV/EBITDA and DCF
// cross-checks; sensitivities incl. the later windows and peer sub-sets; scenarios; peers).
const X = require('./CERA.ctx2');
const { D, F, V, n0, n1, n2, pc, pc1, half, price, mv, HA, FM, POST12, POST25, PRE25, DR12, DR25, sector, sectorEv, SUB, k, dr5, P, PEERS, USED, EXCL, EXTRA, shortName, MED5,
  MULT, ALT, epsSep, tpAt, upAt, tpRaw, evMed, evMULT, evNow, ebitdaSep28, coreEpsSep, cashPerShareSep, oiSep, rating, ST, latest, medTp, ASOF_TXT, medByFy, own5, ownMed5, hi52, lo52, tpUnrounded, upUnrounded, house, stat, W25 } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); return m ? tpAt(+m[1]) : '–'; };
const tps = latest.map(s => s.tp).sort((a, c) => a - c);
// own median without the Apr-2023 to Mar-2025 dates (forward years FY25-FY26, whose realised EPS disappointed)
const EXH = stat(house.filter(([d]) => d < '2023-04-01' || d >= W25)), exHigh = half(EXH.med * k);
const exTreasury = Math.round((coreEpsSep * MULT.base + cashPerShareSep) / 5) * 5;
const rt = m => X.ratingFor(upAt(m));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four Buys after Q1, all near 30x FY28E; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Four houses published on Cera after the Q1FY27 results (8-10 August 2026) and all four rate it Buy, with targets of ₹${n0(tps[0])}-${n0(tps.at(-1))} (median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}). The three that disclose a method use the same one: 30x earnings for FY28E or the 12 months to March or June 2028 (PL Capital, Motilal Oswal, BOB Capital). All three cut FY27E EPS after the Q1 margin miss (PL by 5%, Motilal Oswal by ~4%) and kept the multiple. Their FY28E EPS is ₹220-246 against our ₹${n2(F.eps[1])}. An S&P poll of 16 analysts on 24-Jul-2026, before the results, had an average target of ₹6,958. The stock fell about 4% on the day of the results and traded between ₹${n0(lo52)} and ₹${n0(hi52)} in the year to 30-Sep (weekly closes); at ₹${n0(price)} it is below every published target we found.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Company filings and calls; PL Capital, Motilal Oswal and BOB Capital notes (Jun-Aug 2026); GAM Research' } },
  ],
};

const sens = [
  ['Last 12 months only (from 1-Oct-2025)', `Own forward median ${n1(POST12.med)}x × peers' move vs their 12-month medians (${pc1(DR12.med)}) → ${ALT.post12}x`, `${tpAt(ALT.post12)} (${rt(ALT.post12)})`],
  ['Since 1-Apr-2025 (after the de-rating)', `Own forward median ${n1(POST25.med)}x × peers' move over the same window (${pc1(DR25.med)}) → ${ALT.post25}x`, `${tpAt(ALT.post25)} (${rt(ALT.post25)})`],
  ['Since Apr-2021 without the Apr-2023 to Mar-2025 dates', `Median ${n1(EXH.med)}x (those dates were priced on FY25-FY26 EPS that came in flat and then down 17%) × ${k.toFixed(3)} → ${exHigh}x`, `${tpAt(exHigh)} (${rt(exHigh)})`],
  ['Before Apr-2025 only', `Median ${n1(PRE25.med)}x × ${k.toFixed(3)} → ${ALT.pre25}x`, `${tpAt(ALT.pre25)} (${rt(ALT.pre25)})`],
  ['Street multiple on our Sep-28E EPS', '30x (PL Capital, Motilal Oswal, BOB Capital)', `${tpAt(30)} (${rt(30)})`],
  ['Treasury income valued as cash, not at the P/E', `${MULT.base}x Sep-28E EPS before other income (₹${n1(coreEpsSep)}) plus net cash of ₹${n0(cashPerShareSep)} a share`, `${n0(exTreasury)} (${X.ratingFor((exTreasury / price - 1) * 100)})`],
  ['Tile peers only (Kajaria, Somany)', `${pc1(SUB.tiles)} → ${ALT.tiles}x`, `${tpAt(ALT.tiles)} (${rt(ALT.tiles)})`],
  ['Pipes peers only (Astral, Supreme)', `${pc1(SUB.pipes)} → ${ALT.pipes}x`, `${tpAt(ALT.pipes)} (${rt(ALT.pipes)})`],
  ['Wood-panel peers only (Century Ply, Stylam)', `${pc1(SUB.panels)} → ${ALT.panels}x`, `${tpAt(ALT.panels)} (${rt(ALT.panels)})`],
  ['Without Century Ply (FY25 trough inside its window)', `${pc1(SUB.exCentury)} → ${ALT.exCentury}x`, `${tpAt(ALT.exCentury)} (${rt(ALT.exCentury)})`],
  ['All nine names, distorted ones included', `${pc1(SUB.all9)} → ${ALT.all9}x`, `${tpAt(ALT.all9)} (${rt(ALT.all9)})`],
  ['Cera\'s own de-rating instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.CERA.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, `${tpAt(ALT.ownMove)} (${rt(ALT.ownMove)})`],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(FM.median)}x → ${MULT.bull}x`, `${tpAt(MULT.bull)} (${rt(MULT.bull)})`],
];

const derivation = [
  ['1. Own forward P/E since Apr-2021', `Price ÷ next full-year EPS (reported to FY26, ours for FY27-28E), every fifth weekly close: house forwardMedian ${n1(FM.median)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x). No trough years: FY26 EPS ₹158.32 is 83% of FY25's ₹191.11. By forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
  ['2. One-offs, buyback, treasury (§4)', 'Exceptional items are small (FY26 ₹7.8 cr, 2.8% of profit before tax; FY22-23 ₹4-5 cr) and are left in. The Aug-2024 buyback cut the share count by 0.8%. Treasury income is 15-20% of profit before tax and sits inside EPS in every year of the history and the forecast, so the multiple and the EPS are on the same basis', 'No adjustment; treasury shown as a sensitivity row'],
  ['3. Sector move (five years)', `Building-materials peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: Cera itself (${pc1(dr5.CERA)}) and, as distorted, ${EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(':')[0]})`).join(', ')}`, `× ${k.toFixed(3)}`],
  ['4. Growth vs the street', `Street FY28E EPS ₹220-246 vs our ₹${n2(F.eps[1])}; the street applies 30x`, 'No adjustment (§7c); see sensitivities'],
  ['5. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Kajaria ${n1(P.KAJARIACER.pe)}x, Somany ${n1(P.SOMANYCERA.pe)}x; Cera ${n1(P.CERA.pe)}x trailing (Screener)`, 'Cera trades below the group median'],
  ['6. Returns', 'ROE 14.5-19% in FY22-FY26 and 16-17% in our forecasts vs an 11.9% cost of equity; ROE is held down by cash', 'Supports a premium to book, not a higher P/E'],
  ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n1(FM.median * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
  ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x). Bear: 25th-percentile forward P/E with the move (${n1(HA.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
];

module.exports = { street, sens, derivation, sd, ourAt, EXH, exHigh, exTreasury, rt };
