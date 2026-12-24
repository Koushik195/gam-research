// IEX report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./IEX.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEw, HPEbrk, HPEpreBrk, HPE24, HPE12, HPE21, peNow, peSep, trailingPe, PW, CM, CMC, drPe, drBrk, MEDPE, CHECK, sectorPe, sectorEv, sens,
  peAfter, peBull, peBear, shortName, rating, ST, medAll, medFirm, above, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, underwrite } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}; ₹${n0(medFirm)} on the two notes we read in full). **Our ₹{{dcf.tp|num}} is above every one of them.** The street prices IEX on what it has traded at since the coupling order; our rule starts from five years of its own history, most of them before the order. The valuation chapter explains why we would underwrite much less.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = PW.map(s => `${shortName(s)} ${pc(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const cnt = r => flips.filter(v => v.rating === r).length;
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const u = underwrite;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}} on our rule; we would underwrite ₹${n0(u.tp)}, a ${u.rating}`,
  blocks: [
    { h: 'How the street values IEX' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values IEX (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', `House rule: own five-year forward median, adjusted by the power set's move. We would underwrite ₹${n0(u.tp)} (see below)`] },
    ], source: 'PL (25-Jul-2026) and JM Financial (6-Jan-2026) notes; Business Today (Nuvama, 8-Jul-2026) and Trendlyne (MOSL, 26-Apr-2026) listings. * = secondary source only, low confidence. n.d. = not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). EPS includes treasury income and the IGX share, as every broker's does; nothing extra is added for the cash.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Own history:** price over the next full year's EPS (FY22 EPS until the Mar-2021 results, and so on; FY27E/FY28E on our forecasts), sampled every fifth week from 1-Apr-2021 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x). No year is a trough to exclude. **Sector move:** brokers file IEX with power and utilities (JM under Utilities; Nuvama in its power preview), so we use the settled power set: ${PW.map(shortName).join(', ')}. Each is measured as trailing P/E on ${ASOF_TXT} against its own median since 30-Sep-2021; none has a loss or a P/E above 100x in the window. The capital-market set (CDSL, BSE, MCX, CAMS, KFin), where NSE classifies IEX, is a sensitivity row. There is no listed direct peer: ${D.peers.direct.replace(/^No listed direct peer: /, '')}` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Five-year median ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. FY22 alone ${n1(HPE21.med)}x. Apr-2024 to the order ${n1(HPEpreBrk.med)}x; since the order (24-Jul-2025) ${n1(HPEbrk.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Power set, trailing P/E vs five-year median: ${moveTxt}; median ${pc1(sectorPe)}. EV/EBITDA ${pc1(sectorEv)}. Capital-market set ${pc1(sens.cm)}. IEX itself: ${n1(MEDPE.IEX)}x → ${n1(trailingPe)}x, ${pc1(drPe.IEX)}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E), flat in FY29E on coupling`, `No premium: ${pem.base}x is a PEG of ~${n1(pem.base / epsCagr)}x, far above the market's`],
      ['4. Peers', 'No listed power exchange. The power names are asset-heavy utilities growing 8-15%; the capital-market names are exchanges and registrars without a regulatory overhang of this kind', 'Used for the move, not the level'],
      ['5. Returns', `ROE ~${n0(A.roe[b])}% (FY26), no debt, ~65% payout. Cost of equity ${n1(V.ke)}%`, 'Supports a high multiple only if the share holds'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are ~${Math.round(pem.base - 22.5)} turns above the street`],
      ['Bull and bear', `Bull: own median with no sector move (${n1(peBull)}x). Bear: own 25th percentile since the order (${n1(HPEbrk.p25)}x) × the power set's move over that window (${pc1(sens.brk)})`, `Bull ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**A regime break, not a sector de-rating.** On 24-Jul-2025, the day after CERC ordered the Day-Ahead Market to be coupled, the stock fell ~30%; its forward P/E has not been above ~${Math.round(HPEbrk.max)}x since. Over the five years the power set moved ${pc1(sectorPe)} and IEX ${pc1(drPe.IEX)}. Applying the power set's move to a median set mostly in the monopoly years assumes the market will forget the order within a year. We publish on the rule, but we do not believe it. **The value we would underwrite** uses only the history since the order: ${n1(HPEbrk.med)}x × the power set's move over the same window (${pc1(sens.brk)}) = ${u.mult}x, **₹${n0(u.tp)}, a ${u.rating}** (${pc(u.up)}), below the street median of ₹${n0(medAll)}. That is our working view until the coupling regulations are final.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      [`**Base: five years from 1-Apr-2021, power set**`, `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 1-3 are the post-break windows (flagged sensitivities); row 1 is the value we would underwrite' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS; earnings cases at our 30x' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it (${cnt('HOLD')} to HOLD, ${cnt('SELL')} to SELL): ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. The BUY rests on one judgement: that IEX trades at least ${n1(multForBuy)}x Sep-28E EPS in a year, against ${n1(peSep)}x today. At ${n1(multForSell)}x or less it would be a SELL; each turn is worth ~₹${n0(perTurn)} a share. No broker's target (${above} of ${ST.length}) is at or above ours.` },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }, { v: HPEbrk.med, text: `Since order: ${n1(HPEbrk.med)}x`, color: '#a33' }], source: 'Screener.in and NSE prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'IEX de-rated far more than either peer set', unit: `Trailing P/E on ${ASOF_TXT} vs five-year median (%)`, x: ['IEX', ...PW, ...CMC].map(shortName), series: [{ name: 'Move', values: ['IEX', ...PW, ...CMC].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM Research (power set used; CDSL, CAMS, KFin shown for comparison)' },
    ] },
    ...require('./IEX.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./IEX.part5b').risks };
