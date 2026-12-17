// K.P.R. Mill report, part 5: the street and the valuation tables (P/E on Sep-28E EPS; multiple from the stock's own forward
// P/E since Apr-2021 × the textile peers' five-year move, excluding KPR Mill and distorted peers; EV/EBITDA and DCF
// cross-checks; sensitivities incl. the later windows and peer sub-sets).
const X = require('./KPRMILL.ctx2');
const { D, F, n0, n1, n2, pc, pc1, price, HA, FM, POST12, POST25, POSTRE, PRERE, DR12, DR25, DRRE, sector, SUB, k, dr5, P, USED, EXCL, shortName, MED5,
  MULT, ALT, epsSep, tpAt, upAt, coreEpsSep, cashPerShareSep, ST, latest, medTp, ASOF_TXT, medByFy, own5, ownMed5, multUnrounded, trailPe, sepNow } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(MED5[s])}x)`;
const peOf = s => s.peMultiple || (s.method === 'P/E' ? +String(s.multiple).replace('x', '') : null);
const ourAt = s => (peOf(s) ? tpAt(peOf(s)) : '–');
const tps = latest.map(s => s.tp).sort((a, c) => a - c);
const exTreasury = Math.round((coreEpsSep * MULT.base + cashPerShareSep) / 5) * 5;
const rt = m => X.ratingFor(upAt(m));
const winTxt = o => USED.map(s => `${shortName(s)} ${pc1(o.by[s])}`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: targets of ₹${n0(tps[0])}-${n0(tps.at(-1))}, median ₹${n0(medTp)}; the one house that wrote right after Q1 is Neutral`,
  blocks: [
    { p: `We read four current notes: PL Capital (9-Sep-2026, Accumulate, ₹1,259), Motilal Oswal (10-Aug-2026, Neutral, ₹1,200), HDFC Sky (25-Jul-2026, base case ₹1,174) and ICICI Direct (27-May-2026, Buy, ₹1,200, written when the share was ₹937). The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}. Three older notes (JM Financial, Antique, Sharekhan) pre-date the FY26 results. ${D.street.methodCount} We use P/E as the primary method because most brokers that disclose a method do, and show EV/EBITDA as the first cross-check because the two most recent notes use it.` },
    { p: 'What the street agrees on: KPR Mill is the best-placed Indian garment maker for the UK and EU agreements; capacity goes to about 252 million pieces by FY29; margins stay near 20-21%. Where it differs is price. Motilal Oswal says the valuation "already factors in low- to mid-teen growth"; PL Capital\'s target implies 37x Sep-28E earnings, above the stock\'s median forward multiple in any year since 2021.' },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Company filings and presentations; Screener.in; PL Capital, Motilal Oswal and ICICI Direct notes (May-Sep 2026); press reports cited in "Who owns it"; GAM Research' } },
  ],
};

const sens = [
  ['No sector move', `Own forward median ${n1(FM.median)}x alone → ${ALT.noMove}x. Not the house rule (§7c always applies the move); shown because the move is upward here`, `${tpAt(ALT.noMove)} (${rt(ALT.noMove)})`],
  ['Before the re-rating only (dates to Jun-2023)', `Own forward median ${n1(PRERE.med)}x × ${k.toFixed(3)} → ${ALT.preRe}x: what the stock is worth if the 2023-25 re-rating fully reverses`, `${tpAt(ALT.preRe)} (${rt(ALT.preRe)})`],
  ['Since the re-rating (from 1-Jul-2023) — flagged', `Own forward median ${n1(POSTRE.med)}x × peers' move over the same window (${pc1(DRRE.med)}) → ${ALT.postRe}x`, `${tpAt(ALT.postRe)} (${rt(ALT.postRe)})`],
  ['Since 1-Apr-2025 — flagged', `Own forward median ${n1(POST25.med)}x × peers' move over the same window (${pc1(DR25.med)}: ${winTxt(DR25)}) → ${ALT.post25}x`, `${tpAt(ALT.post25)} (${rt(ALT.post25)})`],
  ['Last 12 months only (from 1-Oct-2025) — flagged', `Own forward median ${n1(POST12.med)}x × peers' move vs their 12-month medians (${pc1(DR12.med)}: ${winTxt(DR12)}) → ${ALT.post12}x`, `${tpAt(ALT.post12)} (${rt(ALT.post12)})`],
  ['All five textile peers (with Welspun Living)', `${pc1(SUB.all5)} → ${ALT.all5}x`, `${tpAt(ALT.all5)} (${rt(ALT.all5)})`],
  ['Four peers plus Page Industries', `${pc1(SUB.withPage)} → ${ALT.withPage}x`, `${tpAt(ALT.withPage)} (${rt(ALT.withPage)})`],
  ['Four peers plus RSWM and Indo Rama (loss years in the window)', `${pc1(SUB.withLoss)} → ${ALT.withLoss}x`, `${tpAt(ALT.withLoss)} (${rt(ALT.withLoss)})`],
  ['Gokaldas Exports alone (garment exporter; tariff-hit FY26 earnings)', `${pc1(SUB.gokex)} → ${ALT.gokex}x`, `${tpAt(ALT.gokex)} (${rt(ALT.gokex)})`],
  ['KPR Mill\'s own move instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(P.KPRMILL.pe)}x vs ${n1(ownMed5)}x five-year median (${pc1(own5)}) → ${ALT.ownMove}x`, `${tpAt(ALT.ownMove)} (${rt(ALT.ownMove)})`],
  ['Street P/E multiples on our Sep-28E EPS', 'HDFC Sky 31.5x; JM Financial 32x; ICICI Direct 34x; PL Capital\'s target implies 37.1x', `${tpAt(31.5)} / ${tpAt(32)} / ${tpAt(34)} / ${tpAt(37.1)}`],
  ['Treasury income valued as cash, not at the P/E', `${MULT.base}x Sep-28E EPS before other income (₹${n1(coreEpsSep)}) plus net cash of ₹${n0(cashPerShareSep)} a share`, `${n0(exTreasury)} (${X.ratingFor((exTreasury / price - 1) * 100)})`],
];

const derivation = [
  ['1. Own forward P/E since Apr-2021', `Price ÷ next full-year EPS (reported to FY26, ours for FY27-28E), every fifth weekly close: house forwardMedian ${n1(FM.median)}x (25th-75th percentile ${n1(HA.p25)}-${n1(HA.p75)}x; range ${n1(HA.min)}-${n1(HA.max)}x). No trough years: EPS was ₹23.56-25.35 in every year from FY22 to FY26. By forward year: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}`, `**Start: ${n1(FM.median)}x**`],
  ['2. One-offs (§4)', 'No exceptional items in the accounts. Screener classes ₹23-34 cr a year of other income as exceptional (2-3% of profit before tax; in FY26 mainly the ₹13.7 cr gain on plant and subsidies). Too small to change the median. The last buyback was in FY22; the share count has not changed since', 'No adjustment'],
  ['3. Sector move (five years)', `Textile peers' trailing P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Excluded: KPR Mill itself (${pc1(dr5.KPRMILL)}) and, as distorted, ${EXCL.map(s => `${shortName(s)} ${pc1(dr5[s])} (${D.peers.excluded[s].split(':')[0]}: FY26 EPS ₹2.13 against ₹7.01 in FY24)`).join(', ')}`, `× ${k.toFixed(3)}`],
  ['4. Growth vs the street', `Street FY28E EPS ₹31.2-36.6 vs our ₹${n2(F.eps[1])}; the P/E brokers apply 31.5-34x`, 'No adjustment (§7c); see sensitivities'],
  ['5. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; KPR Mill ${n1(P.KPRMILL.pe)}x on Screener's series (${n1(trailPe)}x on the last four quarters' EPS at the 30-Sep close)`, 'KPR Mill trades well above the group'],
  ['6. Returns', 'ROE 16-17% in FY25-FY26 and ~15-16% in our forecasts vs an 11.9% cost of equity; ROCE 20%', 'Supports a premium to peers, not a higher multiple than its own history'],
  ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${k.toFixed(3)} = ${n2(multUnrounded)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
  ['8. Bull / bear', `Bull: 75th-percentile forward P/E with the move (${n1(HA.p75)}x × ${k.toFixed(3)}). Bear: 25th percentile with the move (${n1(HA.p25)}x × ${k.toFixed(3)}). The usual bull case, "no sector move", would be below the base here`, `${MULT.bull}x / ${MULT.bear}x`],
];

module.exports = { street, sens, derivation, sd, ourAt, exTreasury, rt };
