// Aditya Birla Sun Life AMC report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities;
// cross-checks in part5b).
const X = require('./ABSLAMC.ctx');
const { SYM, D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, FMlist, HPE, HPEw, HPE23, HPE24, HPE12, HPEpre, HCORE, peNow, peSep, trailingPe, AMC, CM, drPe, dr5, MEDPE, sectorPe, sectorEv, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, epsCagr, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove, coreMult, sens, rebuilt, hdfcRawMove } = X;
const SN = D.street;
const NM = JSON.parse(require('fs').readFileSync(require('path').join(X.ROOT, 'data', 'models', 'NAM-INDIA.json'), 'utf8')).annual, HM = JSON.parse(require('fs').readFileSync(require('path').join(X.ROOT, 'data', 'models', 'HDFCAMC.json'), 'utf8')).annual;
const mg = a => n0(a.ebitdaMargin[a.labels.indexOf('FY26')]);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}). **Our ₹{{dcf.tp|num}} is below every one of them**: the street prices ABSL on the ~25-30x it has traded at for the last year, after a re-rating that took its forward P/E from a median of ${n1(HPEpre.med)}x before Apr-2024 to ${n1(HPE12.med)}x over the last 12 months; we start from its own history since 11-Apr-2022 (six months after listing), which includes the trough, and lift it only by how far the listed AMCs have re-rated over the same window (${pc(sectorPe)}). The valuation chapter shows that the post-break windows also give a SELL.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = AMC.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const list = VAR[0], w23 = VAR[2], w24 = VAR[3], l12 = VAR[4], selfV = VAR[9];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a ${rating}; only a permanent re-rating or the street's multiples change it`,
  blocks: [
    { h: 'How the street values Aditya Birla Sun Life AMC' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values Aditya Birla Sun Life AMC (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own forward median since 11-Apr-2022 lifted by the AMC sector re-rating over the same window'] },
    ], source: 'MOSL (21-Jul-2026), Emkay (22-Jul-2026), Centrum (22-Jan-2026) notes. * = low confidence (older note, or note not read). n.l. = not legible; n.d. = method not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). EPS includes treasury income (~17-26% of profit before tax), as Centrum's and Emkay's do; nothing is added for the ₹${n0(A.cashAndInvestments[b])} cr of investments and cash (Mar-2026). On core EPS (MOSL's basis) the same rule gives ${coreMult}x and ₹${n0(VAR2[0].tp)}, almost the same.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history, then test the answer. **Window:** ABSL listed on 11-Oct-2021, inside the usual five years, so under the recently-listed rule the window starts six months after listing, on 11-Apr-2022, and the sector move is measured over the same window. **Own history:** price over the next full year's EPS (FY23 EPS until Mar-2022 results, and so on; FY27E/FY28E on our forecasts), sampled every fifth week from 11-Apr-2022 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(FM.median)}x** (all ${HPEw.n} weeks: ${n1(HPEw.med)}x; since listing, IPO months kept: ${n1(FMlist.median)}x). No year is a trough to exclude (the house test flags none). **Sector move:** the AMC set, HDFC AMC, Nippon Life India AMC and UTI AMC, each measured as trailing P/E on ${ASOF_TXT} against its own median since 11-Apr-2022. Screener's HDFC AMC series is blank for many weeks in Oct-2021 to Apr-2023 (around its bonus restatement); we rebuild them as price ÷ trailing EPS (${rebuilt} weekly points), as in our Nippon report, which gives ${pc1(drPe.HDFCAMC)} against ${pc1(hdfcRawMove)} on Screener's gappy series. The median is UTI AMC's either way. ICICI Prudential AMC (listed Dec-2025) and Canara Robeco AMC (Oct-2025) have too little history; SBI Funds and Kotak AMC are unlisted. The capital-market set (CDSL, BSE, MCX, CAMS, KFin) is a sensitivity row.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median since 11-Apr-2022 ${n1(FM.median)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Before Apr-2024 ${n1(HPEpre.med)}x; since Apr-2023 ${n1(HPE23.med)}x; since Apr-2024 ${n1(HPE24.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(FM.median)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's median since 11-Apr-2022: ${moveTxt}; median ${pc1(sectorPe)}. EV/EBITDA ${pc1(sectorEv)}. ABSL itself: ${n1(MEDPE[SYM])}x → ${n1(trailingPe)}x, ${pc1(drPe[SYM])}`, `${n1(FM.median)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E); AUM +6-12% a year, yield down ~1 bp a year; still losing share`, `No premium: ${pem.base}x is a PEG of ~${n1(pem.base / epsCagr)}x`],
      ['4. Peers', `Nippon re-rated as much (${pc(drPe['NAM-INDIA'])}) on share gains; HDFC AMC de-rated (${pc(drPe.HDFCAMC)}). ABSL's FY26 EBITDA margin ${mg(A)}% is below HDFC AMC's ${mg(HM)}% and Nippon's ${mg(NM)}%; ICICI Prudential AMC trades at ~58x trailing. See the peer table`, 'Used for the move, not the level'],
      ['5. Returns', `ROE ~${n0(A.roe[b])}% (FY26), no debt, ~75% payout. Cost of equity ${n1(V.ke)}%`, 'Supports a market multiple, already in the own history'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are below the street by ~${Math.round(29 - pem.base)} turns on reported EPS (Emkay)`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**A stock-specific re-rating, like Nippon's.** Since Apr-2022 the AMC set moved ${pc1(sectorPe)} while ABSL's own trailing P/E rose ${pc1(drPe[SYM])} (over five years ${pc1(dr5[SYM])} against the set's ${pc1(sens.five)}): the market now pays for a recovery that has not yet shown in market share. The window holds a regime break (forward P/E ${n1(HPEpre.med)}x before Apr-2024, ${n1(HPE24.med)}x since). We publish on the rule and test the break both ways. **Post-break windows** (each with the AMC move over the same window): since Apr-2023 ${w23.mult}x (₹${n0(w23.tp)}), since Apr-2024 ${w24.mult}x (₹${n0(w24.tp)}), last 12 months ${l12.mult}x (₹${n0(l12.tp)}): all still a ${rating}, because the AMCs' move over those windows is small or negative. **Since listing** with the five-year move: ${list.mult}x (₹${n0(list.tp)}). **ABSL's own move instead of the sector's** (treating the re-rating as permanent): ${selfV.mult}x and ₹${n0(selfV.tp)}, a ${selfV.rating}. Nothing in the house set of choices reaches a BUY; only the street's own multiples do.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: from 11-Apr-2022 (six months after listing), three AMCs (HDFC AMC rebuilt), same window**', `${n1(FM.median)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. Rows 3-5 are the post-break windows (flagged sensitivities); row 10 is the stock-specific re-rating case' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: `GAM Research; street multiples as in the broker table, put on our Sep-28E EPS (core EPS where the broker uses core). Core P/E: own forward core median ${n1(HCORE.med)}x × AMC move = ${coreMult}x on Sep-28E core EPS` } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. The SELL rests on one judgement: that in a year ABSL trades at no more than ${n1(multForSell)}x Sep-28E EPS (SELL threshold), against ${n1(peSep)}x today and a median of ${n1(FM.median)}x since Apr-2022. A BUY needs ${n1(multForBuy)}x. Each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(FM.median)}x from Apr-2022, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'ABSL re-rated more than any AMC peer', unit: `Trailing P/E on ${ASOF_TXT} vs median since 11-Apr-2022 (%)`, x: [SYM, ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: [SYM, ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Aditya Birla Sun Life AMC', source: 'Screener.in; GAM Research (AMCs used, HDFC AMC rebuilt; ABSL and capital-market set shown for comparison)' },
    ] },
    ...require('./ABSLAMC.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./ABSLAMC.part5b').risks, sens };
