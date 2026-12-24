// HDFC AMC report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./HDFCAMC.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEw, HPE23, HPE24, HPE12, HPEpre, HCORE, peNow, peSep, trailingPe, ttmEps, AMC, CM, drPe, MEDPE, sectorPe, sectorEv, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, coreMult } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}). **Our ₹{{dcf.tp|num}} is above every one of them**: the street prices HDFC AMC on the multiple it has traded at since 2024, we start from five years of its own history and lift it by how far the listed AMCs have re-rated. The valuation chapter shows why we would underwrite less.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = AMC.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const w24 = VAR[1], l12 = VAR[2];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}} on our rule; we would underwrite ₹${n0(l12.tp)}-${n0(w24.tp)}, still a BUY`,
  blocks: [
    { h: 'How the street values HDFC AMC' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values HDFC AMC (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own five-year forward median lifted by the AMC sector re-rating; we would underwrite less (see below)'] },
    ], source: 'MOSL (15-Jul-2026 note; 8-Sep-2026 update), ICICI Direct (16-Jul-2026); Trendlyne listings and press summaries for the rest. * = secondary source only, low confidence. n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). EPS includes treasury income (~13-16% of profit before tax), as the reported-EPS brokers do; nothing is added for the ₹9,400 cr investment book.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Own history:** price over the next full year's EPS (FY22 EPS until Mar-2021 results, and so on; FY27E/FY28E on our forecasts), sampled every fifth week from 1-Apr-2021 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). No year is a trough to exclude. **Sector move:** the listed AMCs with five years of history, Nippon Life India AMC, UTI AMC and Aditya Birla Sun Life AMC (listed Oct-2021, from its first weeks), each measured as trailing P/E on ${ASOF_TXT} against its own median since 30-Sep-2021. None has a loss or a P/E above 100x, so none is excluded. ICICI Prudential AMC (listed Dec-2025) and Canara Robeco AMC (listed Oct-2025) have too little history; SBI Funds and Kotak AMC are unlisted.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Five-year median ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Before Apr-2023 ${n1(HPEpre.med)}x; since Apr-2023 ${n1(HPE23.med)}x; since Apr-2024 ${n1(HPE24.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's five-year median: ${moveTxt}; median ${pc1(sectorPe)}. EV/EBITDA ${pc1(sectorEv)}. HDFC AMC itself: ${n1(MEDPE.HDFCAMC)}x → ${n1(trailingPe)}x, ${pc1(drPe.HDFCAMC)}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E); revenue grows with AUM less ~0.7 bps of yield a year`, `No premium: ${pem.base}x is a PEG of ~${n1(pem.base / epsCagr)}x`],
      ['4. Peers', 'Nippon and ABSL re-rated on faster flows from a low base; ICICI Prudential AMC trades at ~58x trailing. HDFC AMC has the highest margins and ROE of the listed AMCs. See the peer table', 'Used for the move, not the level'],
      ['5. Returns', `ROE ~${n0(A.roe[b])}% (FY26), no debt, ~80% payout. Cost of equity ${n1(V.ke)}%`, 'Supports a premium multiple, already in the own history'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are above the street by ~${Math.round(pem.base - 36.5)} turns`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**A stock-specific de-rating, not a sector one.** Over the five years the listed AMCs have re-rated by ${pc1(sectorPe)} while HDFC AMC's own trailing P/E has fallen ${pc1(drPe.HDFCAMC)}. Applying the sector's move to its own median assumes the market will close that gap within a year. We publish on the rule, but the break is real: its market share has slipped (11.5% to 11.2% of QAAUM in the year to Jun-2026), debt AUM fell, and a larger listed rival (ICICI Prudential AMC) now sets the benchmark. **The value we would underwrite** uses only the post-break history: since Apr-2024 (${w24.mult}x, ₹${n0(w24.tp)}) or the last 12 months (${l12.mult}x, ₹${n0(l12.tp)}), each with the AMC move over the same window. Both are still a BUY and close to the street median of ₹${n0(medAll)}.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      [`**Base: five years from 1-Apr-2021, three AMCs**`, `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 1-3 are the post-break windows (flagged sensitivities)' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: `GAM Research; street multiples as in the broker table, put on our Sep-28E EPS. Core P/E: own forward core median ${n1(HCORE.med)}x × AMC move = ${coreMult}x on Sep-28E core EPS, plus the investment book` } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it, all to **HOLD**: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)})`).join('; ')}. No case gives SELL. So the BUY rests on one judgement: that HDFC AMC trades at least ${n1(multForBuy)}x Sep-28E EPS in a year, against ${n1(peSep)}x today and a five-year median of ${n1(FM.median)}x. At ${n1(multForSell)}x or less it would be a SELL; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'The AMCs re-rated; HDFC AMC and the capital-market set did not', unit: `Trailing P/E on ${ASOF_TXT} vs five-year median (%)`, x: ['HDFCAMC', ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: ['HDFCAMC', ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM Research (AMCs used; HDFC AMC and capital-market set shown for comparison)' },
    ] },
    ...require('./HDFCAMC.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./HDFCAMC.part5b').risks };
