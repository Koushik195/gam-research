// Nuvama Wealth report, part 5: street view and valuation (P/E on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./NUVAMA.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, FM, HPE, HPEL, HPE12, peNow, peSep, trailingPe, BASE, AMC, CM, drPe, MEDPE, sectorPe, sens, peAfter, peBull, peBear,
  shortName, rating, ST, medAll, above, epsCagr, shortDate, VAR, VAR2, multForBuy, multForSell, epsSep28, pem, fwdPeChart, buyBelow, sellAbove } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}); ${SN.consensus.note}. **Our ₹{{dcf.tp|num}} is below ${above} of the ${ST.length}**: MOSL pays ~23x FY28E on higher earnings (EPS ₹${X.MO.FY28E.eps} against our ₹{{F.eps.1|n2}}); we start from Nuvama's own forward P/E since Apr-2024 (${n1(HPE.med)}x) and lift it by the peers' move over the same window (${pc(sectorPe)}).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, s.tp ? n0(s.tp) : 'n.l.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}`).join(', ');
const ALLV = [...VAR, ...VAR2], flips = ALLV.filter(v => v.rating !== rating);
const lc = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const list = VAR[0], l12 = VAR[1], self = VAR[8], noMove = VAR[9], perTurn = epsSep28;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, a thin BUY; half a turn less makes it a HOLD`,
  blocks: [
    { h: 'How the street values Nuvama' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values Nuvama (latest note per third-party broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'House rule: own forward median since Apr-2024 lifted by the broking and wealth set\'s move over the same window'] },
    ], source: 'MOSL (1-Aug-2026 results note, read in full); press summaries for UBS and Investec. * = secondary source only, low confidence. n.d. = method not disclosed. Nuvama\'s own research desk is not counted' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (NSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). We value the group as one, as MOSL's sum of the parts comes to a single P/E: no broker values the loan book separately (it is inside wealth revenue and EPS), and we do not strip trading gains because the street does not.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E, adjust for how far its sector has moved from its own history over the same window, then test the answer. **Window:** Nuvama listed on 26-Sep-2023 after the demerger from Edelweiss, so there is no five-year history. Under the recently-listed rule its window starts on 1-Apr-2024, six months after listing, which leaves out the listing-weeks price discovery (the forward P/E ran from ~9x to ~17x in the first six months), and the peers are measured over the same window. **Own history:** price over the next full year's EPS (FY25 EPS until Mar-2024 results, and so on; FY27E-FY29E on our forecasts), every weekly close from 1-Apr-2024 to ${ASOF_TXT}: ${HPE.n} points, median **${n1(HPE.med)}x** (every fifth week, the house sampling for five-year windows: ${FM.series.length} points, ${n1(FM.median)}x, the same ${pem.base}x after the move). EPS rose every year, so no year is a trough to exclude. **Sector move:** the broking and wealth set written by the Angel One report, with Nuvama excluding itself: Angel One, 360 ONE, Anand Rathi Wealth and IIFL Capital, each measured as trailing P/E on ${ASOF_TXT} against its own median since 1-Apr-2024. Excluded: ${Object.entries(D.peers.excluded).map(([k, v]) => `${shortName(k)} (${v})`).join('; ')}.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median since 1-Apr-2024 ${n1(HPE.med)}x; middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x; range ${n1(HPE.min)}-${n1(HPE.max)}x. Since listing ${n1(HPEL.med)}x; last 12 months ${n1(HPE12.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Trailing P/E on ${ASOF_TXT} vs each one's median since 1-Apr-2024: ${moveTxt}; median ${pc1(sectorPe)}. Nuvama itself: ${n1(MEDPE.NUVAMA)}x → ${n1(trailingPe)}x, ${pc1(drPe.NUVAMA)}`, `${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(peAfter)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (FY26-29E), about half of it from businesses that move with markets`, `PEG ~${n1(pem.base / epsCagr)}x: no growth uplift`],
      ['4. Peers', `Other sets (rows below): AMCs ${pc(sens.amc)}, capital-market infrastructure ${pc(sens.cm)}, wealth managers only ${pc(sens.wealth)}`, 'Used for sensitivity, not the base'],
      ['5. Returns', `ROE ${n1(A.roe[b])}% (FY26, Screener); cost of equity ${n1(V.ke)}%`, 'Supports a premium to the market'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, `We are ~1 turn below MOSL's multiple and ~9% below its EPS`],
      ['Bull and bear', `Own 75th percentile (${n1(HPE.p75)}x) and 25th percentile (${n1(HPE.p25)}x), each with the same sector move`, `Bull ${n1(peBull)}x → ${pem.bull}x; bear ${n1(peBear)}x → ${pem.bear}x`],
    ], source: `Screener.in prices and P/E series to ${ASOF_TXT}; NSE close; broker notes; GAM Research` } },
    { callout: `**Flag: a thin BUY, and no regime break.** Nuvama trades at its own median (${n1(peNow)}x FY28E vs ${n1(HPE.med)}x), so the upside comes from earnings growth and a modest peer move (${pc1(sectorPe)}). The peers split: IIFL Capital +${Math.round(drPe.IIFLCAPS)}% and Anand Rathi +${Math.round(drPe.ANANDRATHI)}% re-rated, 360 ONE ${pc(drPe['360ONE'])} de-rated. ${n1(peAfter)}x rounds to ${pem.base}x; ${pem.base - 0.5}x (Nuvama's own move, ₹${n0(self.tp)}) would be a HOLD. Over the last 12 months the peers de-rated (${pc(sens.l12)}: ₹${n0(l12.tp)}, ${l12.rating}). We publish on the rule and **underwrite the base ₹{{dcf.tp|num}}**, which is below the street median (₹${n0(medAll)}) because our earnings are lower, not our multiple.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of window and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: since 1-Apr-2024, four peers, same window**', `${n1(HPE.med)}x`, pc(sectorPe), `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5. The five-year row pairs our short own window with the peers\' longer one (not like for like)' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: VAR2.map(vr), source: 'GAM Research; MOSL multiple and EPS from its 1-Aug-2026 note, put on our Sep-28E basis' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${lc(v.name)} (₹${n0(v.tp)}, ${v.rating})`).join('; ')}. The BUY rests on Nuvama trading at least ${n1(multForBuy)}x Sep-28E EPS in a year, against ${n1(peSep)}x today and an own median of ${n1(HPE.med)}x. At ${n1(multForSell)}x or less it would be a SELL; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(HPE.med)}x since Apr-2024, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (post-split); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Peer moves since 1-Apr-2024', unit: `Trailing P/E on ${ASOF_TXT} vs median since 1-Apr-2024 (%)`, x: ['NUVAMA', ...BASE, 'MOTILALOFS', ...AMC, ...CM].map(shortName), series: [{ name: 'Move', values: ['NUVAMA', ...BASE, 'MOTILALOFS', ...AMC, ...CM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM Research (four names after Nuvama = base set; others = sensitivities)' },
    ] },
    ...require('./NUVAMA.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./NUVAMA.part5b').risks };
