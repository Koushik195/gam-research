// UTI AMC report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in
// part5b).
const X = require('./UTIAMC.ctx');
const { SYM, D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEw, HPE23, HPE24, HPE12, HPEX, HNORM, HCORE, HXCORE, peNow, peSep, trailingPe, AMC, drPe, MEDPE, sectorPe, sectorEv, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, coreSep28, cashSep28, coreEps, pem, fwdPeChart, buyBelow, sellAbove, coreMult, xcoreMult, sens, hdfcRawMove, half, mk, FY26 } = X;
const SN = D.street;
const preX = mk('pre', HPEX.med, sectorPe);
const coreCagr = (Math.pow(coreEps[2] / (FY26.normCorePat / A.shares[b]), 1 / 3) - 1) * 100;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}). **Our ₹{{dcf.tp|num}} is above every one of them**, and not because our earnings are higher (they are lower: see the forecasts chapter). The house rule lifts UTI's own five-year median by the listed AMCs' re-rating (${pc(sectorPe)}); the street, like the market, has not given UTI that re-rating because it keeps losing share. We publish on the rule and say below which value we would underwrite.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = AMC.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const w23 = VAR[0], w24 = VAR[1], l12 = VAR[2], selfV = VAR[7], noMove = VAR[8], cc = VAR2[0], ccOwn = VAR2[1];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a ${rating}; on UTI's own re-rating ₹${n0(selfV.tp)}, still a ${selfV.rating}`,
  blocks: [
    { h: 'How the street values UTI AMC' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values UTI AMC (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own five-year forward median lifted by the AMC sector re-rating'] },
    ], source: 'Emkay (24-Jul-2026) and Prabhudas Lilladher (24-Jul-2026) notes; MOSL 24-Apr-2026 note for its method; Trendlyne listings for the rest. * = secondary source only, low confidence. n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the AMC set's published method (HDFC AMC, Nippon Life India AMC): P/E on reported EPS. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). For UTI the choice of reported EPS matters more than for its peers: ~₹${n1(epsSep28 - coreSep28)} of the ₹${n1(epsSep28)} is a 7.5% return on the ~₹${n0(cashSep28)}-a-share investment book, so a reported P/E pays ${pem.base}x for that income. The brokers' form, core EPS times a multiple plus the book, is our first sensitivity: with the same rule (own ex-cash core median ${n1(HXCORE.med)}x × the AMC move = ${xcoreMult}x on core EPS of ₹${n1(coreSep28)}, plus ₹${n0(cashSep28)}) it gives ₹${n0(cc.tp)}; with UTI's own move ₹${n0(ccOwn.tp)}.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Own history:** price over the next full year's EPS (FY22 EPS until the Mar-2021 results, and so on; FY27E-FY28E on our forecasts), sampled every fifth week from 1-Apr-2021 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). No year is a trough under the house test, though FY26 comes close (EPS ₹31.4 against a trough line of ₹30.1, half of FY24's ₹60.2): that year's treasury loss and VRS pushed the forward P/E to 30-43x through FY25, which raises the 75th percentile but barely moves the median. On EPS before FY26's exceptional items the median is ${n1(HPEX.med)}x (${preX.mult}x and ₹${n0(preX.tp)} after the move). **Sector move:** the AMC set, HDFC AMC, Nippon Life India AMC and Aditya Birla Sun Life AMC (listed Oct-2021, from its first weeks), each as trailing P/E on ${ASOF_TXT} against its own median since 30-Sep-2021. Screener's HDFC AMC series is blank for 82 of 261 weeks (Oct-2021 to Apr-2023); we rebuild those weeks as price ÷ trailing EPS, as in the Nippon report, which gives ${pc1(drPe.HDFCAMC)} against ${pc1(hdfcRawMove)} on Screener's gappy series. The median is Nippon's either way. ICICI Prudential AMC (listed Dec-2025) and Canara Robeco AMC (Oct-2025) have too little history; SBI Funds and Kotak AMC are unlisted. The capital-market set (CDSL, BSE, MCX, CAMS, KFin) is a sensitivity row.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Five-year median ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Since Apr-2023 ${n1(HPE23.med)}x; since Apr-2024 ${n1(HPE24.med)}x; last 12 months ${n1(HPE12.med)}x. On normalised EPS (core plus 7.5% on the book) ${n1(HNORM.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's five-year median: ${moveTxt}; median ${pc1(sectorPe)}. EV/EBITDA ${pc1(sectorEv)}. UTI itself: ${n1(MEDPE[SYM])}x → ${n1(trailingPe)}x, ${pc1(drPe[SYM])}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `Core EPS +${Math.round(coreCagr)}% a year (FY26-29E, from the company's normalised FY26 core profit); reported EPS doubles in FY27E off a weak base`, 'No premium; the AMC move already lifts the multiple'],
      ['4. Peers', 'Nippon and ABSL re-rated ~30% on share gains and recovery; HDFC AMC de-rated; UTI barely moved. UTI has the lowest margin and the largest investment book relative to value. See the peer table', 'Used for the move, not the level'],
      ['5. Returns', `ROE ${n1(A.roe[b])}% in FY26 (16-19% in FY24-25), held down by the book; no debt; ~95% of standalone profit paid out. Cost of equity ${n1(V.ke)}%`, 'Supports no more than the own history'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are above the street by ~${Math.round(pem.base - 18)} turns on reported EPS (Emkay ~18x)`],
      ['Bull and bear', `The reported series' spread is treasury noise (75th percentile ${n1(HPE.p75)}x), so we scale ${n1(peAfter)}x by the normalised series' 75th and 25th percentiles over its median (${n1(HNORM.p75)}x and ${n1(HNORM.p25)}x on ${n1(HNORM.med)}x)`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**A stock-specific de-rating, the mirror of Nippon.** Over five years the AMC set moved ${pc1(sectorPe)} while UTI's own trailing P/E moved ${pc1(drPe[SYM])}: the market has not paid UTI for the AMC re-rating because UTI kept losing share. The rule gives ${pem.base}x and {{dcf.tp|inr}}, above every broker. **What we would underwrite: UTI's own move, ${selfV.mult}x and ₹${n0(selfV.tp)} (${pc(selfV.up)}, ${selfV.rating}).** No move at all gives ${noMove.mult}x and ₹${n0(noMove.tp)} (${noMove.rating}); the last-12-month window ${l12.mult}x and ₹${n0(l12.tp)} (${l12.rating}). Post-break windows: since Apr-2023 ${w23.mult}x (₹${n0(w23.tp)}), since Apr-2024 ${w24.mult}x (₹${n0(w24.tp)}). The rating is a BUY on most choices; it falls to HOLD only if today's multiple holds or the market values UTI the way PL does.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: five years from 1-Apr-2021, three AMCs (HDFC AMC rebuilt)**', `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 1-3 are the post-break windows; row 8 is the de-rating case we would underwrite' } },
    { exhibit: { type: 'table', title: 'What other multiples, earnings bases and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: `GAM Research; street multiples as in the broker table, put on our Sep-28E EPS (core EPS where the broker uses core; plus investments per share of ₹${n0(cashSep28)} where it adds the book). Core P/E with cash inside: own forward core median ${n1(HCORE.med)}x × AMC move = ${coreMult}x` } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. A BUY needs UTI to trade at ${n1(multForBuy)}x Sep-28E EPS in a year, against ${n1(peSep)}x today and a five-year median of ${n1(FM.median)}x; below ${n1(multForSell)}x it would be a SELL. Each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'UTI barely re-rated; its AMC peers did', unit: `Trailing P/E on ${ASOF_TXT} vs five-year median (%)`, x: [SYM, ...AMC, ...X.CM].map(shortName), series: [{ name: 'Move', values: [SYM, ...AMC, ...X.CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'UTI AMC', source: 'Screener.in; GAM Research (AMCs used, HDFC AMC rebuilt; UTI and capital-market set shown for comparison)' },
    ] },
    ...require('./UTIAMC.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./UTIAMC.part5b').risks, sens };
