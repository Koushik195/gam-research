// NSDL (544467) report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./544467.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, WIN, LISTED, price, HPE, HPElist, HPE11, HPEy, HEV, peNow, peSep, CM, drPe, sectorPe, sectorEv, sens, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (${ST.map(s => `${s.broker.replace(/ \(MOSL\)/, '')} ₹${n0(s.tp)}`).join(', ')}). **Our ₹{{dcf.tp|num}} sits with ICICI Securities at the bottom of the range.**` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = CM.map(s => `${shortName(s)} ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}; the de-rating of market-infrastructure stocks is most of the gap to the street`,
  blocks: [
    { h: 'How the street values NSDL' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values NSDL (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'A wide moat priced about right once the sector de-rating is applied to its own short history'] },
    ], source: 'MOSL result update (1-Aug-2026); Trendlyne and news summaries for ICICI Securities, Axis Capital, JM Financial; Equirus initiation (12-Sep-2025, older than 12 months, not in the median). * = secondary source only, low confidence. n.l. = target not legible; n.d. = not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (BSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${buyBelow}, SELL above ₹${sellAbove}). P/E includes NDML, the payments bank and the interest on the cash pile through EPS, so nothing is added for them.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history over the same period, then test the answer. **The history is short.** NSDL listed on ${shortDate(LISTED)}. We skip the listing weeks and the first results and use ${shortDate(WIN)} to ${ASOF_TXT}: ${HPE.n} weekly closes, 12 months, the minimum the rule accepts. Forward EPS is the next full year on our forecasts (FY27E until March 2026, FY28E after). The peers are the listed capital-market infrastructure companies: CDSL (the other depository), the registrars CAMS and KFin Technologies, and the exchanges BSE and MCX, each measured over the same 12 months. None has a loss or a P/E above 100x in the window, so none is excluded; NSDL itself is not in the set.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median ${n1(HPE.med)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Oct-Dec 2025: ${n1(HPEy('2025-10-01', '2025-12-31').med)}x; 2026: ${n1(HPEy('2026-01-01', '2026-09-30').med)}x; since listing ${n1(HPElist.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's median of the same 12 months: ${moveTxt}; median ${pc1(sectorPe)}. For reference: EV/EBITDA ${pc1(sectorEv)}`, `${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E) after two years of cost build-up`, `No premium: ${pem.base}x is a PEG of ~${n1(pem.base / epsCagr)}x`],
      ['4. Peers', `CDSL grows faster in accounts and earns higher margins; the exchanges' earnings jumped, which is why their P/Es fell most. See the peer table`, 'Used for the move, not the level'],
      ['5. Returns', `ROE ~${n0(A.roe[b])}% (FY26) on a balance sheet with ~₹2,100 cr of cash; much higher on the operating business. Cost of equity ${n1(V.ke)}%`, 'Supports a premium multiple, already in the own history'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, 'We are below MOSL and Axis; the next tables show what that is worth'],
      ['Bull and bear', `Bull: own median with no sector move (${n1(peBull)}x). Bear: own 25th percentile after the sector move (${n1(peBear)}x). With only 12 months, the middle half is too narrow for a 75th-percentile bull case`, `Bull ${pem.bull}x, bear ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; BSE close; broker notes; GAM Research` } },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      [`**Base: since ${shortDate(WIN)}, five peers, same window**`, `${n1(HPE.med)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it, all to **BUY**: ${flips.map(v => `${lc(v.name)} (₹${v.tp})`).join('; ')}. No case gives SELL: even the bear multiple, a payments bank that earns nothing or a 10% custody-fee cut leave the target near today's price. So the HOLD rests on one judgement: that the de-rating of market-infrastructure stocks over the past year (${pc1(sectorPe)}) applies to NSDL too. At ${n1(multForBuy)}x it would be a BUY, at ${n1(multForSell)}x or less a SELL; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(HPE.med)}x since Oct-2025, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and BSE prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Market-infrastructure peers de-rated over the same 12 months', unit: `Trailing P/E on ${ASOF_TXT} vs median since 1-Oct-2025 (%)`, x: CM.map(shortName), series: [{ name: 'Move', values: CM.map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM Research (NSDL itself not used)' },
    ] },
    ...require('./544467.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./544467.part5b').risks };
