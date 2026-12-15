// Travel Food Services report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./TRAVELFOOD.ctx');
const { D, F, V, n0, n1, pc, pc1, ASOF_TXT, WIN, LISTED, price, sh, mv, HPE, HPElist, HPEy, HEV, peNow, peSep, PR, drPe, drEv, MEDPE, RET, QSR, qsrPe, sectorPe, sectorEv, sens, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, medFirm, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, KOTAK } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} targets we could date is ₹${n0(medAll)} (₹${n0(medFirm)} for the ${X.firm.length} we read in the broker's own document). **We are below every one of them, and nearest to Kotak.**` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.d.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = RET.map(s => `${shortName(s)} ${pc1(drPe[s])}`).join(', ');
const qsrTxt = QSR.map(s => `${shortName(s)} ${qsrPe[s].now ? `${n0(qsrPe[s].now)}x now` : 'loss'}${qsrPe[s].bad ? `, ${qsrPe[s].bad} of 53 weeks without a P/E` : `, up to ${n0(qsrPe[s].max)}x`}`).join('; ');
const flips = [...VAR, ...VAR2, ...VAR3].filter(v => v.rating !== rating);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${epsSep28.toFixed(2)} gives {{dcf.tp|inr}}, about today's price`,
  blocks: [
    { h: 'How the street values TFS' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values TFS (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'Strong operator; renewals and a 14% float argue against paying more than its own history less the sector move'] },
    ], source: 'Kotak Securities PCG summaries of KIE notes (10-Mar and 17-Aug-2026); ICICI Securities initiation (26-Nov-2025) and Trendlyne listing of its 14-Aug-2026 note; MNCL initiation; * = secondary source or search snippet only, low confidence. n.d. = not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${epsSep28.toFixed(2)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n1(price)}. The rule then gives **${rating}**. P/E includes the ventures and the interest on cash through EPS, so nothing is added for them.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history over the same period, then test the answer. **The history is thin, and we want to be plain about it.** TFS listed on ${shortDate(LISTED)}. We skip the listing weeks and the first results and use ${shortDate(WIN)} to ${ASOF_TXT}: ${HPE.n} weekly closes, 12 months, the minimum the rule accepts, with one season of results and a year in which air traffic did not grow. Forward EPS is the next full year on our forecasts (FY27E until March 2026, FY28E after). The natural peers are the QSR chains in our other reports (and in brokers' tables), but none has a usable P/E over the window (${qsrTxt}), so under the thin-peer rule we widen to the consumer retail set that our QSR reports already use for P/E (DMart, Trent, Metro Brands, Bata, Page), measured over the same 12 months.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median ${n1(HPE.med)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Oct-Dec 2025: ${n1(HPEy('2025-10-01', '2025-12-31').med)}x; 2026: ${n1(HPEy('2026-01-01', '2026-09-30').med)}x; since listing ${n1(HPElist.med)}x. No trough years. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each median of the same 12 months: ${moveTxt}; median ${pc1(sectorPe)}. For reference: QSR EV/EBITDA ${pc1(sectorEv)}; hotels' P/E ${pc1(sens.hotelsPe)}`, `${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E); brokers' 40-42x come with PEGs of ~2.5x`, 'No premium: 27x is a PEG of ~2x on our growth'],
      ['4. Peers', 'No listed Indian airport F&B peer. QSR chains trade at 15-29x trailing EV/EBITDA but their profits are thin; TFS earns ~27% net margins', 'Not used for the level'],
      ['5. Returns', `ROE ~35% (FY26), well above an ${n1(V.ke)}% cost of equity, on fixed-term contracts`, 'Supports a premium multiple, already in the own history'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, 'We are below every broker; the next table shows what that is worth'],
      ['Bull and bear', `Bull: own median with no sector move (${n1(peBull)}x). Bear: own 25th percentile after the sector move (${n1(peBear)}x). With only 12 months, the middle half (${n1(HPE.p25)}-${n1(HPE.p75)}x) is too narrow for a 75th-percentile bull case`, `Bull ${pem.bull}x, bear ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; RHP; broker notes; GAM Research` } },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      [`**Base: since ${shortDate(WIN)}, retail set, same window**`, `${n1(HPE.med)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [...VAR2, ...VAR3].map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS' } },
    { callout: `**What changes the rating.** None of the other windows or peer sets for the same 12 months moves it off ${rating}; the closest-business row (QSR EV/EBITDA move) gives ₹${VAR[2].tp}, still ${VAR[2].rating}. ${flips.length} of the ${VAR.length + VAR2.length + VAR3.length} cases do change it: **BUY** if no sector cut is made (own median ${n1(HPE.med)}x) or at any broker's multiple (33-42x); **SELL** if the retail set is measured against five-year medians (a longer window than our own history allows), if earnings land at Kotak's level, or if an airport worth 15% of revenue is lost. The HOLD is therefore a judgement that the market should keep paying about what it pays today (${n1(peSep)}x Sep-28E). At ${n1(multForBuy)}x it would be a BUY, at ${n1(multForSell)}x or less a SELL; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(HPE.med)}x since Oct-2025, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Retail peers de-rated over the same 12 months', unit: `Trailing P/E on ${ASOF_TXT} vs median since 1-Oct-2025 (%)`, x: ['TRAVELFOOD', ...RET].map(shortName), series: [{ name: 'Move', values: ['TRAVELFOOD', ...RET].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Travel Food Services', source: 'Screener.in; GAM Research (TFS itself not used)' },
    ] },
    ...require('./TRAVELFOOD.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./TRAVELFOOD.part5b').risks };
