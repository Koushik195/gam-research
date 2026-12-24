// Anand Rathi Wealth report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks
// in part5b).
const X = require('./ANANDRATHI.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, FMlist, HPE, HPEw, HPE23, HPE24, HPE12, HPEpre, peNow, peSep, trailingPe, BASE, AMC, CM, drPe, MEDPE, CHECK, sectorPe, sens,
  peAfter, peBull, peBear, shortName, rating, ST, medAll, above, epsCagr, patPreCagr, shortDate, perTurn, VAR, VAR2, dil, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated third-party targets is ₹${n0(medAll)} (₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}), but only MOSL's is current. ${SN.consensus.note}. **Our ₹{{dcf.tp|num}} is below MOSL's ₹1,700 and above Bernstein's stale ₹1,290**: like MOSL we think the price runs ahead of the earnings; we start from the stock's own forward P/E since mid-2022 (${n1(FM.median)}x) and lift it by how far listed wealth and broking peers have re-rated (${pc(sectorPe)}).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}${CHECK[s].first > '2022-07-31' ? ` (from listing, ${shortDate(CHECK[s].first)})` : ''}`).join(', ');
const ALLV = [...VAR, ...VAR2, dil], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const w24 = VAR[3], l12 = VAR[4], wealth = VAR[5], noMove = VAR[11], mkt = VAR2[1];
const SETS = ['ANANDRATHI', ...BASE, 'MOTILALOFS', ...AMC, ...CM];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}; even the post-re-rating window (${w24.mult}x, ₹${n0(w24.tp)}) is a SELL`,
  blocks: [
    { h: 'How the street values Anand Rathi Wealth' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values Anand Rathi Wealth (latest third-party note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own forward median since six months after listing, lifted by the broking and wealth set\'s move over the same window'] },
    ], source: 'MOSL 1QFY27 result update (10-Jul-2026); Business Standard summary of Bernstein\'s initiation (24-Jul-2025). Targets after the Jun-2026 1:1 bonus. * = secondary source only, stale, low confidence. Group-company research (Anand Rathi Share and Stock Brokers) excluded' } },
    { h: 'Our target price' },
    { p: `We use the street's method on reported EPS. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027, after the ESOP charge and with no fair-value gains. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n0(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). The share count is post-bonus (16.6 cr); the ESOP options are a diluted row below.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved, then test the answer. **Own history:** the stock listed on 14-Dec-2021, so under the recently-listed rule the window starts six months later, on 14-Jun-2022. Price over the next full fiscal year's EPS (FY24 EPS from Apr-2022 to Mar-2023, and so on; FY27E and FY28E on our forecasts), sampled every fifth week to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). EPS rose every year to FY26 and our FY27E dip is far above half of FY26, so no year is a trough. **Sector move:** the peer set below, each measured as trailing P/E on ${ASOF_TXT} against its own median over the same window. ${D.peers.setNote}. Excluded: ${Object.entries(D.peers.excluded).map(([k, v]) => `${shortName(k)} (${v})`).join('; ')}.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median since 14-Jun-2022 ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Before Apr-2024 ${n1(HPEpre.med)}x; since Apr-2023 ${n1(HPE23.med)}x; since Apr-2024 ${n1(HPE24.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's median since 14-Jun-2022: ${moveTxt}; median ${pc1(sectorPe)}. Anand Rathi itself: ${n1(MEDPE.ANANDRATHI)}x → ${n1(trailingPe)}x, ${pc1(drPe.ANANDRATHI)}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `Reported EPS +${Math.round(epsCagr)}% a year (FY26-29E), +${Math.round(patPreCagr)}% before ESOP; revenue ~19% a year`, `PEG ~${n1(pem.base / patPreCagr)}x on pre-ESOP growth: a full multiple`],
      ['4. Peers', `Other sets (rows below): AMCs ${pc(sens.amc)}, capital-market infrastructure ${pc(sens.cm)}, wealth managers only ${pc(sens.wealth)}`, 'Used for sensitivity, not the base'],
      ['5. Returns', `ROE ${n1(A.roe[b])}% (FY26, Screener); cost of equity ${n1(V.ke)}%`, 'Supports a large premium to the market'],
      ['6. Street and market', `MOSL 50x FY28E. The price pays ${n1(peSep)}x Sep-28E (${n1(peNow)}x FY28E)`, `We are ${n1(50 - pem.base)} turns below MOSL`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; MOSL; GAM Research` } },
    { callout: `**Flag: a regime break in the stock's own history.** Anand Rathi Wealth re-rated from ~${n1(HPEpre.med)}x forward before Apr-2024 to ${n1(HPE24.med)}x since and ${n1(HPE12.med)}x over the last 12 months, so the window median (${n1(FM.median)}x) mixes two regimes, and the bear multiple (${pem.bear}x) comes from the earlier one. We publish on the rule. **The value we would underwrite** is the post-re-rating row: since 1-Apr-2024, ${w24.mult}x and ₹${n0(w24.tp)} (${pc(w24.up)}, still SELL), close to MOSL's ₹1,700. Only if the last year's ~${Math.round(HPE12.med)}x holds (₹${n0(l12.tp)}, ${l12.rating}) or the price's own ${mkt.mult}x does (₹${n0(mkt.tp)}) is the stock fairly priced.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: from 14-Jun-2022, four peers**', `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 4-5 are the post-re-rating windows (flagged sensitivities)' } },
    { exhibit: { type: 'table', title: 'What other multiples, earnings and share counts would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [...VAR2, dil].map(vr), source: 'GAM Research; MOSL multiple and EPS from its 10-Jul-2026 note, put on Sep-28E. Company basis: our profit before the after-tax ESOP charge. Diluted: (target × shares + exercise proceeds) ÷ (shares + option shares)' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. None gives a BUY. The SELL rests on one judgement: that the stock trades below ${n1(multForSell)}x Sep-28E EPS in a year, against ${n1(peSep)}x today and a median of ${n1(FM.median)}x since mid-2022. It would take ${n1(multForBuy)}x for a BUY; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(FM.median)}x from Jun-2022, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (bonus-adjusted); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Anand Rathi re-rated more than its set', unit: `Trailing P/E on ${ASOF_TXT} vs median since 14-Jun-2022 (%)`, x: SETS.map(shortName), series: [{ name: 'Move', values: SETS.map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM Research (four names after Anand Rathi = base set; others = sensitivities)' },
    ] },
    ...require('./ANANDRATHI.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./ANANDRATHI.part5b').risks };
