// Groww report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple for a recent listing, sensitivities;
// cross-checks, DCF and peers in part5b).
const X = require('./GROWW.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEL, HPEJ, HPEW, peNow, peSep, trailingPe, drPe, MEDPE, sectorPe, peAfter, peBull, peBear, kpe,
  shortName, rating, ST, medAll, medFirm, minSt, maxSt, above, epsCagr, shortDate, VAR, VAR2, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, BASE, sens, all, weekly } = X;
const SN = D.street;
const crit = D.critiques.map(c => c.replace('{{peSep}}', n1(peSep)));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets standing on 30-Sep-2026 is ₹${n0(medAll)} (range ₹${n0(minSt)}-${n0(maxSt)}; ₹${n0(medFirm)} for MOSL, the one note we read in full). **Our {{dcf.tp|inr}} is below all ${above}.** About half the gap is earnings (our FY28E EPS is ${n0((1 - X.F.eps[1] / X.MO.FY28E.eps) * 100)}% under MOSL's) and half the multiple: MOSL pays 38x FY28E, we derive ${pem.base}x Sep-28E from the stock's own trading since May.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: crit.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : '') + (s.stale ? ' (not counted)' : ''), s.rating, s.tp ? n0(s.tp) : 'n.r.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc1(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${n1(X.PR[s].pe)}x (${pc1(drPe[s])})`).join(', ');
const ALLV = [...VAR, ...VAR2], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) && !/^(Angel|Motilal|MOSL|JM|Groww|Since|AMC)/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const [list, jan, wk, five] = VAR;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a ${rating}; longer windows give BUY`,
  blocks: [
    { h: 'How the street values Groww' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values Groww (latest view per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule for a recent listing: own forward median since 12-May-2026 × broking-and-wealth peers\' move over the same window'] },
    ], source: 'MOSL note (15-Jul-2026) read in full; * = press report or summary only, low confidence. UBS\'s January target is superseded and not counted. n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n1(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). Interest on the MTF and credit books is in EPS; clients' money is not counted as the company's cash. The AMC, credit and Fisdom stay inside group EPS, as every broker treats them.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved over the same window, then test the answer. **A short history.** Groww listed on 12-Nov-2025, so it has under 11 months of prices. Following the house practice for recent listings (Nuvama, KFin), the window starts six months after listing, on 12-May-2026, which is also when the pre-IPO lock-in ended. That leaves only **${HPEW.n} weekly closes** (${FM.series.length} on the house function's every-fifth-point sampling). The playbook sets no minimum; for histories this short the house uses **every daily close** (as for Lenskart and Tata Motors CV), so our base is ${HPE.n} daily closes: median **${n1(HPE.med)}x** (weekly ${n1(HPEW.med)}x; every fifth point ${n1(FM.median)}x). Forward = FY28E EPS for closes from April 2026 (our forecasts). **Sector move over the same window:** ${moveTxt}; median **${pc1(sectorPe)}**. Groww itself moved ${pc1(drPe.GROWW)}. ${n1(HPE.med)}x × ${kpe.toFixed(3)} = ${n1(peAfter)}x, rounded to **${pem.base}x**.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Every daily close since 12-May-2026 (${HPE.n}): median ${n1(HPE.med)}x, middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x, range ${n1(HPE.min)}-${n1(HPE.max)}x. Weekly (${HPEW.n}): ${n1(HPEW.med)}x. Since listing (${HPEL.n} closes): ${n1(HPEL.med)}x; since 1-Jan-2026: ${n1(HPEJ.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Broking and wealth set, trailing P/E on ${ASOF_TXT} vs each one's median since 12-May-2026: ${moveTxt}; median ${pc1(sectorPe)}. Excluded: Motilal Oswal (EPS swings with treasury gains; ${pc1(drPe.MOTILALOFS)}), Choice (P/E above 100x), 5paisa (trough earnings)`, `${n1(HPE.med)}x × ${kpe.toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E)`, `PEG ~${n1(pem.base / epsCagr)}x at ${pem.base}x`],
      ['4. Peers', `Angel One trades at ${n1(X.PR.ANGELONE.pe)}x trailing with slower growth; wealth managers at ${n1(X.PR.NUVAMA.pe)}-${n1(X.PR.ANANDRATHI.pe)}x. See the peer table`, 'Used for the move, not the level'],
      ['5. Returns', `ROE ${n0(A.roe[b])}% (FY26), {{F.roe.1|pct}} in FY28E. Cost of equity ${n1(V.ke)}%`, 'Well above the cost of equity'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, 'Our multiple is inside the street\'s range, at its low end'],
      ['Bull and bear', `Own 75th (${n1(HPE.p75)}x) and 25th (${n1(HPE.p25)}x) percentiles, each with the same sector move. The window is short and the stock traded in a narrow band, so the two are close`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in and NSE prices; Screener P/E series to ${ASOF_TXT}; broker notes; GAM Research` } },
    { exhibit: { type: 'table', title: 'Does the rating survive other windows and peer sets?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: every daily close since 12-May-2026; Angel One, Nuvama, 360 ONE, Anand Rathi, IIFL Capital**', `${n1(HPE.med)}x`, pc1(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 1-2 include the months straight after listing' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: VAR2.map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it, all to BUY: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)})`).join('; ')}. **The window matters most**: since listing or since January, when the peers had re-rated rather than de-rated, the multiple is ${list.mult}x and ${jan.mult}x. We publish on the six-months-after-listing rule. None of the cases gives SELL: that would need under ${n1(multForSell)}x. A BUY needs ${n1(multForBuy)}x. Each turn is worth ~₹${n1(epsSep28)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median since 12-May ${n1(HPE.med)}x, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x), daily', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', maxTicks: 6, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices; FY26 actual, FY27-28E GAM' },
      { type: 'hbar', title: 'Peers de-rated over the same window', unit: 'Trailing P/E on 30-Sep-26 vs median since 12-May-26 (%)', x: ['GROWW', ...BASE, 'MOTILALOFS', 'CDSL', 'CAMS', 'KFINTECH', 'HDFCAMC'].map(shortName), series: [{ name: 'Move', values: ['GROWW', ...BASE, 'MOTILALOFS', 'CDSL', 'CAMS', 'KFINTECH', 'HDFCAMC'].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Groww', source: 'Screener.in; GAM Research (Motilal Oswal and the capital-market and AMC names shown for comparison)' },
    ] },
    ...require('./GROWW.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./GROWW.part5b').risks };
