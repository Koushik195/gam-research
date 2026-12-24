// CAMS report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./CAMS.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEw, HPE23, HPE24, HPE12, HPEpre, peNow, peSep, trailingPe, BASE, CM, AMC, drPe, MEDPE, CHECK, sectorPe, sectorEv, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}). **Our ₹{{dcf.tp|num}} is above every one of them**: the street prices CAMS at 34-36x, about its own five-year median, while our rule adds the re-rating of its peer set. The valuation chapter shows why we would underwrite less, and that the rating does not depend on it.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const cmTxt = CM.map(s => `${shortName(s)} ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const l12 = VAR[1], lead = VAR[2], noMove = VAR[8];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}} on our rule; we would underwrite ₹${n0(l12.tp)}-${n0(noMove.tp)}, still a BUY`,
  blocks: [
    { h: 'How the street values CAMS' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values CAMS (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own five-year forward median lifted by the peer set\'s re-rating; we would underwrite less (see below)'] },
    ], source: 'MOSL (4-Aug-2026) and Emkay (5-Aug-2026) notes; Trendlyne listing (Geojit); Business Today summaries (Nuvama, Axis Capital). * = secondary source only, low confidence. n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n0(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). EPS includes other income (~8% of profit before tax); nothing is added separately for the ~₹850 cr of cash.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Own history:** price over the next full year's EPS (FY22 EPS until the Mar-2021 results, and so on; FY27E/FY28E on our forecasts), every fifth week from 1-Apr-2021 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). EPS rose in every year but FY23 (−1%), so no year is a trough to exclude. **Sector move:** the capital-market set (CDSL, BSE, MCX, KFin; CAMS excluded) fails the distortion test: BSE's P/E was above 100x for ${CHECK.BSE.over100} weeks (max ${n1(CHECK.BSE.max)}x) and MCX's for ${CHECK.MCX.over100} weeks (max ${n1(CHECK.MCX.max)}x, when its earnings collapsed in FY24), and KFin listed only in Dec-2022. That leaves one usable name, CDSL, so under the thin-set rule we widen to the next-closest group: the listed fund houses that are CAMS's clients, Nippon Life India AMC, UTI AMC and Aditya Birla Sun Life AMC (HDFC AMC's P/E series is blank for Oct-2021 to Apr-2023, so it is a sensitivity row).` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Five-year median ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Before Apr-2023 ${n1(HPEpre.med)}x; since Apr-2023 ${n1(HPE23.med)}x; since Apr-2024 ${n1(HPE24.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's five-year median: ${moveTxt}; median ${pc1(sectorPe)}. EV/EBITDA ${pc1(sectorEv)}. Capital-market set for comparison: ${cmTxt}. CAMS itself: ${n1(MEDPE.CAMS)}x → ${n1(trailingPe)}x, ${pc1(drPe.CAMS)}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Is the borrowed move another industry\'s news?', 'Partly. The fund houses re-rated on equity flows and AUM growth, which drive CAMS\'s volumes too; but they did not suffer CAMS\'s FY25-26 price resets. UTI AMC moved only ' + pc1(drPe.UTIAMC) + '. CDSL, the one clean capital-market name, did not move', 'The move overstates what applies to CAMS: see the underwriting note'],
      ['4. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E); revenue grows with AUM less a 2-3% yield drift a year`, `${pem.base}x is a PEG of ~${n1(pem.base / epsCagr)}x`],
      ['5. Returns', `ROE ~${n0(A.roe[b])}% (FY26), no debt, 65% payout. Cost of equity ${n1(V.ke)}%`, 'Supports a premium multiple, already in the own history'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are above the street by ~${Math.round(pem.base - 35)} turns`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**A stock-specific de-rating, not a sector one.** Over five years the widened set re-rated ${pc1(sectorPe)} while CAMS's own trailing P/E fell ${pc1(drPe.CAMS)}. Applying the set's move to CAMS's median assumes the market closes that gap within a year. We publish on the rule, but the break has a cause: the FY25-26 price resets cut the fee per rupee ~10% and showed the large clients' bargaining power. **The value we would underwrite** leaves the borrowed re-rating out: the last 12 months with the same set over the same window (${l12.mult}x, ₹${n0(l12.tp)}), the lead's capital-market set (${lead.mult}x, ₹${n0(lead.tp)}) or the own median with no sector move (${noMove.mult}x, ₹${n0(noMove.tp)}). All three are still a BUY, and the top of the range is close to the street median of ₹${n0(medAll)}.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: five years from 1-Apr-2021, CDSL + three AMCs**', `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. The lead\'s set and the clean pair give the same median because CDSL and KFin are the middle two of the four' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it, all to **HOLD**: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)})`).join('; ')}. No case gives SELL. So the BUY rests on one judgement: that CAMS trades at least ${n1(multForBuy)}x Sep-28E EPS in a year, against ${n1(peSep)}x today and a five-year median of ${n1(FM.median)}x. At ${n1(multForSell)}x or less it would be a SELL; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (split-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'The fund houses re-rated; CAMS and the registrars did not', unit: `Trailing P/E on ${ASOF_TXT} vs five-year median (%)`, x: ['CAMS', ...new Set([...BASE, ...CM])].map(shortName), series: [{ name: 'Move', values: ['CAMS', ...new Set([...BASE, ...CM])].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'CAMS', source: 'Screener.in; GAM Research (base = CDSL + three AMCs; BSE, MCX, KFin shown for comparison)' },
    ] },
    ...require('./CAMS.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./CAMS.part5b').risks };
