// Angel One report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./ANGELONE.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEw, HPEbrk, HPE12, HPEpre, peNow, peSep, trailingPe, drPe, MEDPE, sectorPe, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, medFirm, minSt, maxSt, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, UW, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, BASE, OUT, sens } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(minSt)}-${n0(maxSt)}; ₹${n0(medFirm)} counting only the notes we read in full or the firm's own disclosure). **Our {{dcf.tp|inr}} is below all ${ST.length}.** The gap is earnings, not the multiple: the street's 20-24x FY28E brackets our ${pem.base}x, but our EPS uses the July-August order data.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.r.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const [brk, l12] = UW;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a ${rating}; the rating depends on the peer set`,
  blocks: [
    { h: 'How the street values Angel One' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values Angel One (latest view per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own forward median since Apr-2021 × broking-and-wealth peers\' re-rating'] },
    ], source: 'MOSL (16-Jul-2026) and JM Financial (18-Apr-2026) notes read in full; * = secondary source only (Citi: ScanX summary; UBS: its public disclosure table), low confidence. n.d. = method not disclosed; n.r. = target not reported' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n1(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n1(price)} (NSE close, 30-Sep-2026). The rule gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). Interest on client funding is in EPS; client money is not counted as the company's cash.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Own history:** price over the next full year's EPS (split-adjusted; FY27E/FY28E on our forecasts), sampled every fifth week from 1-Apr-2021 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). No year is a trough under the rule (FY26 EPS fell 23%, to three-quarters of FY24's peak, not below half). **Sector move:** the broking and wealth set we set for this batch (see the peer table): ${moveTxt}; median **${pc1(sectorPe)}**. We exclude Motilal Oswal (reported EPS swings with mark-to-market treasury gains: ${pc1(drPe.MOTILALOFS)}), Choice (P/E above 100x), 5paisa (FY26 EPS under half of FY25's) and Groww (listed Nov-2025). ${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x, rounded to **${pem.base}x**.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median since Apr-2021 ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Before Dec-2024 ${n1(HPEpre.med)}x; since Dec-2024 ${n1(HPEbrk.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's five-year median: ${moveTxt}; median ${pc1(sectorPe)}. Angel One itself: ${n1(MEDPE.ANGELONE)}x → ${n1(trailingPe)}x, ${pc1(drPe.ANGELONE)}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E) after −${Math.round((1 - A.eps[b] / A.eps[b - 1]) * 100)}% in FY26`, `PEG ~${n1(pem.base / epsCagr)}x at ${pem.base}x`],
      ['4. Peers', 'Wealth managers (Nuvama, 360 ONE, Anand Rathi) trade at 28-76x on higher, steadier fee income; IIFL Capital, the closest listed broker, at ~19x. See the peer table', 'Used for the move, not the level'],
      ['5. Returns', `ROE ${n0(A.roe[b])}% (FY26), {{F.roe.1|pct}} in FY28E. Cost of equity ${n1(V.ke)}%`, 'Above the cost of equity'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, 'Inside the street\'s range'],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**A regime break, flagged.** SEBI's F&O rules (Nov-2024 to Apr-2025) split the history: before Dec-2024 the stock traded at a median ${n1(HPEpre.med)}x next year's EPS, since then at ${n1(HPEbrk.med)}x, because the market stopped paying for fast F&O growth only to find EPS fall. The post-break window gives a higher value than the base: ${n1(HPEbrk.med)}x × the peers' ${pc(sens.brk)} over the same window = ${brk.mult}x, **₹${n0(brk.tp)}**; the last 12 months give ₹${n0(l12.tp)}. We publish on the rule; both rows are flagged sensitivities. Since both are at or above the base, the regime break does not threaten the BUY; the peer set does.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      [`**Base: since 1-Apr-2021, Nuvama / 360 ONE / Anand Rathi / IIFL Capital**`, `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 1-2 are the post-break windows (flagged sensitivities)' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. **The peer set matters most**: the wealth managers alone or no sector move give HOLD, and the capital-market infrastructure set (CDSL, CAMS, KFin, which de-rated) gives SELL. IIFL Capital's +${n0(drPe.IIFLCAPS)}% re-rating lifts the base median; without it the median of the three wealth managers is ${pc1(sens.wealth)}. A BUY needs ${n1(multForBuy)}x; a SELL would need the market to pay under ${n1(multForSell)}x Sep-28E EPS (it pays ${n1(peSep)}x today). Each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (split-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Broking and wealth peers re-rated; infrastructure names did not', unit: `Trailing P/E on ${ASOF_TXT} vs five-year median (%)`, x: ['ANGELONE', ...BASE, 'MOTILALOFS', 'CDSL', 'CAMS', 'KFINTECH'].map(shortName), series: [{ name: 'Move', values: ['ANGELONE', ...BASE, 'MOTILALOFS', 'CDSL', 'CAMS', 'KFINTECH'].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: shortName('ANGELONE'), source: 'Screener.in; GAM Research (Motilal Oswal shown, excluded as distorted)' },
    ] },
    ...require('./ANGELONE.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./ANGELONE.part5b').risks };
