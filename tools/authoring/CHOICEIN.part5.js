// Choice International report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities;
// cross-checks, SOTP, DCF and peers in part5b). No broker target exists, so there is no street median.
const X = require('./CHOICEIN.ctx');
const { D, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEw, HPE24, HPE25, HPE12, peNow, peSep, trailingPe, drPe, MEDPE, sectorPe, peAfter, peBull, peBear,
  shortName, rating, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, PB, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, BASE, sens, byYear, V } = X;
const SN = D.street;
const P5b = require('./CHOICEIN.part5b');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} **Our {{dcf.tp|inr}} therefore has no street figure to compare with.** The only outside prices are the market's (₹${n1(price)}, ${n1(peSep)}x our Sep-28E EPS) and NH's for the broking arm (see the sum of the parts below).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Company filings and calls, sponsored research summaries and press to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker, s.rating, s.tp ? n0(s.tp) : 'n.r.', shortDate(s.date), s.method || 'n.d.', '–', '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const [b24, b25, l12] = PB, noMove = VAR[9], mkt = VAR2[0];
const yrTxt = byYear.map(y => `${y.fy} ${n1(y.med)}x`).join(', ');

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a ${rating}; the stock re-rated through our window`,
  blocks: [
    { h: 'How the street values Choice' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'Published research on Choice (to 30-Sep-2026)', head: ['Firm', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own forward median since Apr-2021 × broking-and-wealth peers\' re-rating'] },
    ], source: 'Stonegate Capital Partners press releases (6-Aug-2025, 11-Dec-2025). n.r. = no rating or target published; n.d. = not disclosed. Blog and AI-generated "targets" are not counted' } },
    { h: 'Our target price' },
    { p: `We use the method the market uses for Choice's listed peers. Sep-28E EPS (half FY28E, half FY29E; profit to owners) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n1(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n1(price)} (NSE close, 30-Sep-2026). The rule gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). The NBFC is inside EPS at its earnings; the street values lenders on book, so P/B and a sum of the parts (NBFC at book) are the cross-checks below.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Own history:** price over the next full year's EPS (on the 30-Sep-2026 share basis; FY27E-FY28E on our forecasts), sampled every fifth week from 1-Apr-2021 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). **Which rule applies.** Trough rule: no year qualifies (EPS rose every year from FY21 to FY26). Turnaround rule: not met (FY21 profit ₹17 cr was positive and normal for the company's size then). Distortion test (a P/E above 100x or a loss): Screener's trailing P/E for Choice passed 100x for four weeks in Dec-2025 and Jan-2026 (peak 104.5x), which is why other reports exclude Choice as a peer; it is a peer test and does not change Choice's own window. **Regime break: met** (below). **Sector move:** the broking and wealth set: ${moveTxt}; median **${pc1(sectorPe)}**. We exclude Motilal Oswal (reported EPS swings with mark-to-market treasury gains), 5paisa and Groww, as the published reports in this set do; Choice's own move (${pc1(drPe.CHOICEIN)}) is not used. ${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x, rounded to **${pem.base}x**.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median since Apr-2021 ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. By year: ${yrTxt}. Since Apr-2024 ${n1(HPE24.med)}x; since Apr-2025 ${n1(HPE25.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's five-year median: ${moveTxt}; median ${pc1(sectorPe)}. Choice itself: ${n1(MEDPE.CHOICEIN)}x → ${n1(X.peNowOf('CHOICEIN'))}x, ${pc1(drPe.CHOICEIN)}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS to owners +${Math.round(epsCagr)}% a year (FY26-29E); company-level PAT +${Math.round(X.patPreCagr)}%`, `PEG ~${n1(pem.base / epsCagr)}x at ${pem.base}x; ${n1(peSep / epsCagr)}x at today's price`],
      ['4. Peers', `Wealth managers trade at ${n0(X.PR.NUVAMA.pe)}-${n0(X.PR.ANANDRATHI.pe)}x trailing on larger, steadier fee income; the brokers at ${n0(X.PR.IIFLCAPS.pe)}-${n0(X.PR.ANGELONE.pe)}x. Choice at ${n1(trailingPe)}x trailing is above all of them`, 'Used for the move, not the level'],
      ['5. Returns', `ROE ${n0(A.roe[b])}% (FY26), {{F.roe.1|pct}} in FY28E (after the warrant money). Cost of equity ${n1(V.ke)}%`, 'Near the cost of equity: no case for a premium on returns'],
      ['6. Street and market', `No broker target. The price pays ${n1(peSep)}x Sep-28E`, `Today's multiple gives ₹${n0(mkt.tp)} (${mkt.rating})`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT} (on the 30-Sep-2026 share basis); NSE close; GAM Research` } },
    { callout: `**A regime break, flagged.** Choice re-rated continuously through the window: a forward P/E median of ${n1(byYear[0].med)}x in FY22, ${n1(byYear[4].med)}x in FY26, as profit grew thirteen-fold from FY21 and the shareholder base went from ~2,000 to ~25,000. The 2021-23 years, when it was a little-known small cap, pull the median down. The post-break windows, each with the peers' move over the same window, give: since Apr-2024 ${n1(HPE24.med)}x × ${pc(sens.b24)} = ${b24.mult}x, **₹${n0(b24.tp)}**; since Apr-2025 ₹${n0(b25.tp)}; last 12 months ₹${n0(l12.tp)}, all **BUY**. We publish on the rule as written, because the post-break windows simply assume today's rating persists: they are flagged sensitivities. **This is the single judgement that decides the rating.**` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: since 1-Apr-2021, Angel One / Nuvama / 360 ONE / Anand Rathi / IIFL Capital**', `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 1-3 are the post-break windows (flagged sensitivities)' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research. Management\'s guide is company-level PAT; we apply our minority share' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. Every other peer set and every earnings case, including management's own guide, stays SELL; with no sector move at all the target is ₹${n0(noMove.tp)}. A HOLD needs ${n1(multForSell)}x Sep-28E EPS and a BUY ${n1(multForBuy)}x (the price pays ${n1(peSep)}x). Each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (30-Sep-2026 share basis); GAM estimates FY27-28E' },
      { type: 'column', title: 'Forward P/E by financial year: a steady climb', unit: 'Median one-year-forward P/E in each year (x)', x: byYear.map(y => y.fy), series: [{ name: 'Median', values: byYear.map(y => Math.round(y.med * 10) / 10), fmt: 'x' }], labels: 'all', source: 'Screener.in and NSE prices; GAM Research (FY27 to 30-Sep-2026)' },
    ] },
    ...P5b.blocks,
  ],
};

module.exports = { street, valuation, risks: P5b.risks };
