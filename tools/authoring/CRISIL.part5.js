// CRISIL report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./CRISIL.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEw, HPE23, HPE12, yearMed, peNow, peSep, trailingPe, BASE, RA, CM, drPe, MEDPE, CHECK, sectorPe, sectorEv, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} **Our ₹{{dcf.tp|num}} is above Kotak's ₹${n0(ST[0].tp)}**: Kotak's ~30x is below Crisil's own five-year forward median (${n1(FM.median)}x), and our rule starts from that median. The valuation chapter shows how much of our target rests on that choice.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Company filings and calls to 30-Sep-2026; broker summaries; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^(Kotak|Crisil|IT|Today)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
const raV = VAR[0], l12 = VAR[5], self = VAR[7], mkt = VAR2[0], kot = VAR2[1];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}} on our rule; on the rating agencies' own de-rating it is a HOLD at ₹${n0(raV.tp)}`,
  blocks: [
    { h: 'How the street values Crisil' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values Crisil (dated notes to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own five-year forward median times the base peer set\'s five-year move (+0.4%)'] },
    ], source: 'Kotak notes via DSIJ, Investing.com and search summaries (the Kotak Neo PDFs refuse automated access). * = secondary source only, low confidence. The 22-Jul and 5-Jan rows are superseded and shown for the method' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (a quarter of CY27E plus three-quarters of CY28E) is ₹${n2(epsSep28)}: the twelve months the market will look ahead to in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n0(price)} (NSE close, ${ASOF_TXT}). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). EPS includes other income (~8% of profit before tax), so nothing is added for the cash.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Own history:** price over the next full calendar year's EPS (CY22 EPS through 2021, and so on; CY27E for 2026 dates), every fifth week from 1-Apr-2021 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). EPS rose every year, so no year is a trough. By calendar year the median was ${[2021, 2022, 2023, 2024, 2025, 2026].map(y => `${y} ${n1(yearMed[y])}x`).join(', ')}: the 2026 de-rating is the break. **Sector move:** the natural peers are ICRA and CARE Ratings, both usable but only two names, so the thin-peer rule widens to the capital-market set used for CAMS and KFin (CDSL, CAMS, Nippon Life, UTI and Aditya Birla Sun Life AMCs), keeping the two rating agencies in, as in ADANIPORTS, ATGL and COALINDIA. All seven pass the usability test (no loss points, no P/E above 100x; highest ${n1(Math.max(...BASE.map(s => CHECK[s].max)))}x).` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Five-year median ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Since Apr-2023 ${n1(HPE23.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x CY27E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's five-year median: ${moveTxt}; median ${pc1(sectorPe)}. EV/EBITDA ${pc1(sectorEv)}. Crisil itself: ${n1(MEDPE.CRISIL)}x → ${n1(trailingPe)}x, ${pc1(drPe.CRISIL)}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Is the borrowed move another industry\'s news?', `Partly. The two rating agencies moved ${pc1(X.sens.ra)} (median), almost exactly Crisil's own ${pc1(drPe.CRISIL)}; the fund houses re-rated on equity flows that do not drive Crisil. The base median is CDSL's ${pc1(drPe.CDSL)}, between the camps`, 'The base may overstate what applies to Crisil: see the flag below'],
      ['4. Growth', `EPS +${Math.round(epsCagr)}% a year (CY25-28E), +${Math.round(X.F.epsGrowth[0])}% in CY26E on H1 actuals`, `${pem.base}x is a PEG of ~${n1(pem.base / epsCagr)}x`],
      ['5. Returns', `ROE ~${n0(A.roe[b])}% (CY25), no debt, ~58% payout. Cost of equity ${n1(V.ke)}%`, 'Supports a premium multiple, already in the own history'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are ~${Math.round(pem.base - 30)} turns above Kotak`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker summaries; GAM Research` } },
    { callout: `**Flag: the rating agencies de-rated, and so did Crisil.** Over five years ICRA's P/E fell ${pc1(drPe.ICRA)} and CARE's ${pc1(drPe.CARERATING)}; Crisil's fell ${pc1(drPe.CRISIL)}. The base set's +0.4% says the market did not de-rate fee-based capital-market businesses as a group, and our rule assumes Crisil closes its gap within a year. We publish on the rule. **The value we would underwrite** takes the rating agencies' own move (${raV.mult}x, ₹${n0(raV.tp)}) or the last 12 months (${l12.mult}x, ₹${n0(l12.tp)}): both a **HOLD**, close to Kotak's ₹${n0(ST[0].tp)}. The BUY depends on the multiple returning to Crisil's five-year median.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: five years from 1-Apr-2021, seven-name set**', `${n1(FM.median)}x`, pc1(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Post-break rows (since Apr-2023, last 12 months) use the same set over the same window' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; earnings cases at our base multiple (drop-through: Ratings 45%, RAS 35%, currency 60%)' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. No earnings case on its own does. So the BUY rests on one judgement: that Crisil trades at ${n1(multForBuy)}x Sep-28E EPS or more in a year, against ${n1(peSep)}x today and a five-year median of ${n1(FM.median)}x. At ${n1(multForSell)}x or less it would be a SELL; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x, ${n1(peNow)}x now`, unit: 'Price ÷ next calendar year\'s EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: pem.base === FM.median ? [{ v: FM.median, text: `Median = target: ${n1(FM.median)}x` }] : [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices; GAM estimates CY26-27E' },
      { type: 'hbar', title: 'Rating agencies de-rated; fund houses re-rated', unit: `Trailing P/E on ${ASOF_TXT} vs five-year median (%)`, x: ['CRISIL', ...BASE].map(shortName), series: [{ name: 'Move', values: ['CRISIL', ...BASE].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Crisil', source: 'Screener.in; GAM Research (base = all seven peers; Crisil shown for comparison)' },
    ] },
    ...require('./CRISIL.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./CRISIL.part5b').risks };
