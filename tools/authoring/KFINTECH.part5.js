// KFin Technologies (KFINTECH) report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./KFINTECH.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, WIN, LISTED, price, HPE, HPElist, HPEy, peNow, peSep, BASE, drPe, sectorPe, sectorEv, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets standing on ${ASOF_TXT} is ₹${n0(medAll)} (${ST.map(s => `${s.broker.replace(/ \(MOSL\)/, '')} ₹${n0(s.tp)}`).join(', ')}); Anand Rathi's ₹1,572 (Oct-2025) is older than 12 months and not counted. **Our {{dcf.tp|inr}} is in the middle of the range.**` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Who', 'Argument'], wide: [1], rows: D.critiques.map(r => [r.who, r.what]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.stale ? ' (stale)' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const yr = (a, z) => n1(HPEy(a, z).med);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}; the rule leans on the AMCs' re-rating, so we state what we underwrite`,
  blocks: [
    { h: 'How the street values KFin' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values KFin (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'A durable registrar priced below its own history; our earnings are below the street'] },
    ], source: 'MOSL (27-Jul-2026) and Emkay (28-Jul-2026) result updates; Business Today (Axis Capital, 17-Apr-2026); Trendlyne (ICICI Securities, 16-Mar-2026). * = secondary source only, low confidence; stale = older than 12 months, not in the median' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${buyBelow}, SELL above ₹${sellAbove}). P/E is on consolidated EPS with Ascent at 100% (there is no minority interest under the anticipated-acquisition method); the ₹619 cr owed for Ascent's other 49% is not in EPS, so we show it as a sensitivity (−₹${n0(X.liabPerShare)} a share).` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history over the same period, then test the answer. **The history is short.** KFin listed on ${shortDate(LISTED)}; we skip the listing months and use ${shortDate(WIN)} to ${ASOF_TXT}: ${HPE.n} weekly closes, three and a half years. Forward EPS is the financial year after the current one (e.g. FY28E from April 2026): reported EPS where the year is over, our FY27E and FY28E from April 2025. **Peers** are the set CAMS's report uses (written first; KFin left out): we start from the capital-market set (CDSL, BSE, MCX, CAMS); over our window BSE (P/E above 100x in four weeks of 2024) and MCX (no P/E for 38 weeks of FY24 losses, up to 192x) fail the distortion test, which leaves two names, a thin set. As CAMS does, we widen to the listed AMCs, KFin's clients, whose fees are the base of its own: Nippon Life, UTI and Aditya Birla Sun Life AMC. HDFC AMC has negative P/E points in Screener's series inside our window, so it is a sensitivity only. CAMS is in our set because its series is clean over our window; KFin is not in CAMS's because KFin has no five-year history.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median ${n1(HPE.med)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. FY24 ${yr('2023-04-01', '2024-03-31')}x, FY25 ${yr('2024-04-01', '2025-03-31')}x, FY26 ${yr('2025-04-01', '2026-03-31')}x, FY27 to date ${yr('2026-04-01', '2026-09-30')}x; since listing ${n1(HPElist.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's median of the same window: ${moveTxt}; median ${pc1(sectorPe)}. KFin itself ${pc1(drPe.KFINTECH)} (not used). EV/EBITDA median ${pc1(sectorEv)}`, `${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E), held back in FY27E by Ascent and the yield`, `No premium: ${pem.base}x is a PEG of ~${n1(pem.base / epsCagr)}x`],
      ['4. Peers', 'The AMCs grow with AUM and kept their fee rates better; CDSL and CAMS de-rated with KFin. See the peer table', 'Used for the move, not the level'],
      ['5. Returns', `ROE ${n0(A.roe[b])}% in FY26 on equity that is mostly goodwill; cost of equity ${n1(V.ke)}%`, 'Supports a premium multiple, already in the own history'],
      ['6. Street and market', `MOSL 39x FY28E; Emkay's DCF implies 38.4x FY28E. The price pays ${n1(peSep)}x Sep-28E`, 'In line with the street on the multiple'],
      ['Bull and bear', `Bull: own 75th percentile after the sector move (${n1(peBull)}x). Bear: own 25th percentile after the move (${n1(peBear)}x)`, `Bull ${pem.bull}x, bear ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; broker notes; GAM Research` } },
    { callout: `**A stock-specific de-rating.** KFin's own trailing P/E is ${pc1(drPe.KFINTECH)} from its median while the base set moved ${pc1(sectorPe)}: the AMCs re-rated on AUM growth and flows, which reach KFin only after its falling yield, and they did not carry Ascent's dilution. The rule publishes the base set (as CAMS's report does). **What we underwrite:** the own median with no sector move gives ${VAR.at(-1).mult}x and ₹${n0(VAR.at(-1).tp)} (${VAR.at(-1).rating}); the BUY holds there, but on the capital-market names alone (₹${n0(VAR[4].tp)}-${VAR[5].tp}) or CAMS alone (₹${n0(VAR[8].tp)}) it would be a HOLD.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      [`**Base: since ${shortDate(WIN)}, five peers, same window**`, `${n1(HPE.med)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Flagged rows start after the re-rating of 2024 or cover only the last 12 months: sensitivity, not the rule' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it, all to **HOLD**: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)})`).join('; ')}. None gives SELL. At ${n1(multForBuy)}x Sep-28E it stays a BUY; below ${n1(multForSell)}x it would be a SELL; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(HPE.med)}x since Apr-2023, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Peers over the same window', unit: `Trailing P/E on ${ASOF_TXT} vs median since 1-Apr-2023 (%)`, x: [...BASE, 'BSE', 'MCX', 'HDFCAMC'].map(shortName), series: [{ name: 'Move', values: [...BASE, 'BSE', 'MCX', 'HDFCAMC'].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM Research (BSE, MCX and HDFC AMC excluded by the distortion test; shown for reference)' },
    ] },
    ...require('./KFINTECH.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./KFINTECH.part5b').risks };
