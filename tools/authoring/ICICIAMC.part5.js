// ICICI Prudential AMC report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple on the recently-listed
// window, sensitivities; cross-checks in part5b).
const X = require('./ICICIAMC.ctx');
const { SYM, D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, FMlist, HPE, HPElist, HPE26, HPEpre, HCORE, peNow, peSep, trailingPe, AMC, CM, drPe, drList, MEDPE, sectorPe, sectorEv, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, above, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, coreMult, sens, nPts, CHECK } = X;
const SN = D.street;
const NM = JSON.parse(require('fs').readFileSync(require('path').join(X.ROOT, 'data', 'models', 'NAM-INDIA.json'), 'utf8')).annual, HM = JSON.parse(require('fs').readFileSync(require('path').join(X.ROOT, 'data', 'models', 'HDFCAMC.json'), 'utf8')).annual;
const mg = a => n0(a.ebitdaMargin[a.labels.indexOf('FY26')]);
const peerPts = CHECK['HDFCAMC.w'].n;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}). **Our ₹{{dcf.tp|num}} is below all ${above} of them.** The gap is the multiple, not the earnings: our FY28E EPS is within ~5-8% of the brokers' (forecasts chapter), but they apply 40-47x (core or reported) where the house rule gives ${pem.base}x. That rule starts from what the market has paid for ICICI Prudential since 19-Jun-2026 (six months after listing) and adjusts it by how far the listed AMCs have moved over the same months (${pc(sectorPe)}).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = AMC.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const list = VAR[0], list5 = VAR[1], five = VAR[2], selfV = VAR[7], noMove = VAR[8];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a ${rating}; the window is short, and the five-year AMC move would give a BUY`,
  blocks: [
    { h: 'How the street values ICICI Prudential AMC' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values ICICI Prudential AMC (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own forward median since 19-Jun-2026 (six months after listing) adjusted by the AMC move over the same window'] },
    ], source: 'MOSL (13-Jul and 18-Aug-2026), Emkay (14-Jul-2026) and PL (14-Jul-2026) notes; the rest from Business Today and Trade Brains (14-Jul-2026). * = low confidence (press summary, note not read). n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). EPS includes treasury income (5-8% of profit before tax), as Emkay's and Equirus's do; nothing is added for the ₹${n0(A.cashAndInvestments[b])} cr of investments and cash (Mar-2026). On core EPS (MOSL's and PL's basis) the same rule gives ${coreMult}x and ₹${n0(VAR2[0].tp)}, almost the same.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Window:** ICICI Prudential AMC listed on 19-Dec-2025, so under the recently-listed rule the IPO months are skipped and the window starts six months after listing, on 19-Jun-2026; the sector move is measured over the same window. **That window is short: ${HPE.n} daily closes, about three and a half months.** Three things follow. (a) The own median is close to "the market price of the last quarter", not a history through a cycle. (b) The forward year is FY28E on every day of it, i.e. our own estimate, so the median is really what the market paid for our earnings. (c) The peers' move is measured on ${peerPts} weekly points each and is close to noise. We therefore show the since-listing window and the five-year AMC move as sensitivity rows, and read the target as provisional until a longer history exists. **Own history:** price ÷ FY28E EPS on each daily close from 19-Jun to ${ASOF_TXT}: median **${n1(HPE.med)}x** (the engine's weekly-thinned series: ${FM.series.length} points, ${n1(FM.median)}x; since listing, IPO months kept: ${n1(HPElist.med)}x on ${HPElist.n} closes). **Sector move:** the AMC set (HDFC AMC, Nippon, UTI AMC, ABSL), each as trailing P/E on ${ASOF_TXT} against its own median since 19-Jun-2026; none has a loss or a P/E above 100x in the window. Canara Robeco AMC (listed Oct-2025) is in the peer table only; SBI Funds and Kotak AMC are unlisted. The capital-market set (CDSL, BSE, MCX, CAMS, KFin) is a sensitivity row.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median since 19-Jun-2026 ${n1(HPE.med)}x (${HPE.n} daily closes); middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Since listing ${n1(HPElist.med)}x; listing to 18-Jun-2026 ${n1(HPEpre.med)}x; since 1-Apr-2026 ${n1(HPE26.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's median since 19-Jun-2026: ${moveTxt}; median ${pc1(sectorPe)}. EV/EBITDA ${pc1(sectorEv)}. ICICI Prudential itself: ${n1(MEDPE[SYM])}x → ${n1(trailingPe)}x, ${pc1(drPe[SYM])}`, `${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E); AUM +13-15% a year, yield down ~0.7 bp a year`, `PEG of ~${n1(pem.base / epsCagr)}x; HSBC's 1.4x PEG assumes 22% growth`],
      ['4. Peers', `FY26 EBITDA margin ${mg(A)}%, above HDFC AMC's ${mg(HM)}% and Nippon's ${mg(NM)}%; the AMCs de-rated ${pc(sectorPe)} over the window while ICICI held its multiple (${pc1(drPe[SYM])}). See the peer table`, 'Used for the move, not the level'],
      ['5. Returns', `ROE ~${n0(A.roe[b])}% (FY26), no debt, ~80% payout. Cost of equity ${n1(V.ke)}%`, 'Supports a premium multiple, already in the own history'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are ~${Math.round(40 - pem.base)}-${Math.round(44 - pem.base)} turns below the street on reported EPS`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move. The window is short, so the range is narrow`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices (daily) and P/E series (weekly) to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**Not a stock-specific de-rating.** Over the window the AMC set moved ${pc1(sectorPe)} while ICICI Prudential's own trailing P/E moved ${pc1(drPe[SYM])}: it held its multiple while the group fell, so using the sector's move (the rule) rather than its own (${selfV.mult}x, ₹${n0(selfV.tp)}) is the conservative choice. Since listing, ICICI's trailing P/E fell ${pc1(drList[SYM])} against the AMCs' ${pc1(sens.list)} (${list.mult}x, ₹${n0(list.tp)}). **The window is the swing factor.** Over five years the AMCs re-rated ${pc1(sens.five)} (HDFC AMC rebuilt for blank weeks); applied to the own median that gives ${five.mult}x and ₹${n0(five.tp)}, a ${five.rating}, but it pairs a three-month own history with a five-year sector move, which the rule exists to avoid. We publish on the rule and flag the dependence.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: from 19-Jun-2026 (six months after listing), four AMCs, same window**', `${n1(HPE.med)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 3-4 pair a short own history with the five-year AMC move (flagged)' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: `GAM Research; street multiples as in the broker table, put on our Sep-28E EPS (core EPS where the broker uses core). Core P/E: own forward core median ${n1(HCORE.med)}x × AMC move = ${coreMult}x on Sep-28E core EPS` } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. The HOLD rests on one judgement: that in a year ICICI Prudential trades between ${n1(multForSell)}x and ${n1(multForBuy)}x Sep-28E EPS, against ${n1(peSep)}x today. Each turn is worth ~₹${n0(perTurn)} a share; with no sector move the target is ₹${n0(noMove.tp)}.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(HPE.med)}x from 19-Jun-2026, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x; FY27E then FY28E, GAM)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (daily); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'The AMCs de-rated over the window; ICICI held', unit: `Trailing P/E on ${ASOF_TXT} vs median since 19-Jun-2026 (%)`, x: [SYM, ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: [SYM, ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: shortName(SYM), source: 'Screener.in; GAM Research (AMCs used; ICICI and capital-market set shown for comparison)' },
    ] },
    ...require('./ICICIAMC.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./ICICIAMC.part5b').risks, sens };
