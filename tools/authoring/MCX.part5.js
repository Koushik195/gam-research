// MCX report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./MCX.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEw, HPE23, HPE24, HPE12, HPEpre, HPEall, peNow, peSep, trailingPe, CM, drPe, MEDPE, sectorPe, sectorEv, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, minSt, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, UW, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, CHECK } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(minSt)}-${n0(Math.max(...ST.map(s => s.tp)))}). **Our ₹{{dcf.tp|num}} is below every one of them.** The street prices MCX on 38-45x FY28E, close to where it has traded since the options boom; our rule starts from five years of MCX's own forward multiple (a median of ${n1(FM.median)}x) and cuts it by how far the capital-market peers have de-rated. The valuation chapter shows the values we would underwrite.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = CM.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const l12 = UW[2];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}} on our rule; the value we would underwrite is ₹${n0(l12.tp)}, still a SELL`,
  blocks: [
    { h: 'How the street values MCX' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values MCX (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', `House rule: own five-year forward median (FY24 trough excluded) × peers' de-rating; we would underwrite ₹${n0(l12.tp)} (see below)`] },
    ], source: 'MOSL (5-Aug-2026), HSIE (6-Aug-2026), ICICI Securities (7-Aug-2026) notes read in full; * = secondary source only (press summaries, Business Today 12-Aug-2026 and others), low confidence. n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). EPS includes interest on MCX's own cash; nothing is added for the cash separately.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Own history:** price over the next full year's EPS (FY22 EPS until Mar-2021 results, and so on; FY27E/FY28E on our forecasts), sampled every fifth week from 1-Apr-2021 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). **FY24 is a trough year** (EPS ₹3.26, under half of FY21's ₹8.83, on the cost of the old software vendor) and is excluded by the rule; with it the median is ${n1(FM.medianAll)}x. **Sector move:** the capital-market set at the top of our NSDL work, without MCX: CDSL, CAMS and KFin Technologies (listed Dec-2022, from its first weeks), each as trailing P/E on ${ASOF_TXT} against its own median since 30-Sep-2021. **BSE is excluded** as distorted: its trailing P/E reached ${n1(CHECK.BSE.max)}x inside the window (our 100x test); NSDL listed in Aug-2025 and has no five-year history.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Five-year median ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Before Apr-2023 ${n1(HPEpre.med)}x; since Apr-2023 ${n1(HPE23.med)}x; since Apr-2024 ${n1(HPE24.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's five-year median: ${moveTxt}; median ${pc1(sectorPe)}. EV/EBITDA ${pc1(sectorEv)}. MCX itself: ${n1(MEDPE.MCX)}x → ${n1(trailingPe)}x, ${pc1(drPe.MCX)}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E) after +${Math.round((A.eps[b] / A.eps[b - 2] - 1) * 100)}% in two years`, `PEG ~${n1(pem.base / epsCagr)}x at ${pem.base}x`],
      ['4. Peers', 'CDSL is the closest market-infrastructure name and is near its own median; CAMS and KFin (registrars to mutual funds) trade well below their own medians. See the peer table', 'Used for the move, not the level'],
      ['5. Returns', `ROE ${n0(A.roe[b])}% (FY26), no debt. Cost of equity ${n1(V.ke)}%`, 'High, but at a cyclical peak'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are ~${Math.round(41.5 - pem.base)} turns below the street's middle`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**A regime break, flagged.** Since FY25 options have turned MCX into a different business, and the five-year history mixes two regimes: before Apr-2023 the stock traded at ${n1(HPEpre.med)}x next year's (depressed) EPS; since then at ${n1(HPE23.med)}x, because each year's EPS came in far above what the price had assumed (FY25 EPS ×6.7, FY26 ×2.4). The post-break windows therefore give lower values than the base, not higher: ₹${n0(UW[0].tp)} since Apr-2023 and ₹${n0(UW[1].tp)} since Apr-2024. **The value we would underwrite** is the last 12 months, the only window in which the forward EPS is a forecast, as it is for our target: ${n1(HPE12.med)}x × the peers' ${pc(X.sens.l12)} over the same window = ${l12.mult}x, **₹${n0(l12.tp)} (${pc(l12.up)}), still a SELL**. The lowest broker target is ₹${n0(minSt)} (MOSL); a HOLD needs ${n1(multForSell)}x or more on our EPS.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      [`**Base: five years from 1-Apr-2021 (FY24 excluded), CDSL / CAMS / KFin**`, `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 1-3 are the post-break windows (flagged sensitivities)' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it, all to **HOLD**: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)})`).join('; ')}. No case gives BUY. So the SELL rests on one judgement: that MCX will not hold ${n1(multForSell)}x Sep-28E EPS in a year (it trades at ${n1(peSep)}x today; the street uses 38-45x). Each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x (FY24 excluded), ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x); gap = FY24 trough window', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (split-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Capital-market peers de-rated; MCX and CDSL did not', unit: `Trailing P/E on ${ASOF_TXT} vs five-year median (%)`, x: ['MCX', ...X.WB].map(shortName), series: [{ name: 'Move', values: ['MCX', ...X.WB].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'MCX', source: 'Screener.in; GAM Research (BSE shown, excluded as distorted)' },
    ] },
    ...require('./MCX.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./MCX.part5b').risks };
