// VAML report, part 5: the street and the valuation (proportionate EV/EBITDA sum of the parts on Sep-28E; P/E and DCF
// cross-checks in part 5b).
const X = require('./VAML.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, SP, MULT, OWN, OWNPE, PEMULT, now, k, kPe, sectorMv, peMv, SET, EVL, EVMEDL, P, shortName, vaSep, balSep, unSep, ownSep, netSep, MI_ADJ, tpAt, rating, ST, medTp, buys, sells, medMult, own, exJun, preQ1, postQ1, juneAvg, laterAvg, LISTED, ASOF_TXT, impliedNow, ND } = X;
const val = re => SP.find(p => re.test(p.name)).value;
const sd = d => `${+d.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+d.slice(5, 7) - 1]}`;
const ourAt = s => (parseFloat(s.multiple) > 0 ? n0(tpAt(parseFloat(s.multiple))) : '–');
const thin = own.filter((_, i) => i % 2 === 0 || i === own.length - 1);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${buys} of ${ST.length} positive, median target ₹${n0(medTp)}, mostly 6-7.5x FY28E EV/EBITDA`,
  blocks: [
    { p: `${ST.length} houses had a view standing on ${ASOF_TXT}, all published after listing: ${buys} BUY or OUTPERFORM and ${sells} SELL (Ambit, ₹370). Targets run from ₹370 to ₹600; the median is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} from the ${ASOF_TXT} close of ₹${n1(price)}. Everyone who discloses a method uses **EV/EBITDA on FY28E** (Kotak on Mar-28E): 6x (CLSA, Emkay), 6.5x (Nuvama), 7x (Kotak, Investec, ICICI Direct), 7.5x (Motilal Oswal, standalone with BALCO attributable). Citi and Investec cut targets after Q1 (to ₹525 and ₹585). The stock went the other way from its listing: discovered at ₹522, ₹495.90 on day one, ₹${n1(price)} on 30-Sep. At market prices, the brokers' own notes put VAML at 4.1-5.4x FY28E EBITDA, below Hindalco (6.2-6.7x) and NALCO (5.5-5.6x).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and the Q1FY27 call to 30-Sep-2026; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA (BALCO at 51%) gives {{dcf.tp|inr}}; the street's 7x has no history behind it`,
  blocks: [
    { h: 'How the street values VAML' },
    { p: 'We use the street\'s method so our target is comparable: EV/EBITDA on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), less net debt at the target date (Sep-27E). We count BALCO at VAML\'s 51%, as Motilal Oswal and ICICI Direct do. The "At our numbers" column applies each broker\'s multiple to our Sep-28E EBITDA and net debt.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on, ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA SOTP**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Multiple derived from VAML\'s own forward history since listing, moved with the peers'] },
    ], source: 'Emkay (1-Jul-2026), Motilal Oswal (9-Jul-2026) and ICICI Direct (23-Jul-2026) PDFs; others via Business Today, Upstox, AlCircle, Kotak Neo and Trendlyne (dates as shown)' } },
    { h: `Our sum of the parts: ${MULT.base}x Sep-28E EBITDA` },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ crore unless stated)', head: ['Part', 'Metric', 'Multiple (bull / bear)', 'Value', '₹ / share', 'Basis'], wide: [5], rows: [
      ['**Vedanta Aluminium (100%)**', `Sep-28E EBITDA ${n0(vaSep)}`, `${MULT.base}x (${MULT.bull}x / ${MULT.bear}x)`, n0(val(/^Vedanta/)), n0(val(/^Vedanta/) / shares), 'Jharsuguda, Lanjigarh, mines'],
      ['**BALCO (VAML\'s 51%)**', `Sep-28E EBITDA ${n0(balSep)} × 51%`, `${MULT.base}x`, n0(val(/^BALCO \(/)), n0(val(/^BALCO \(/) / shares), 'Government of India owns 49%'],
      ['Less: company vs Screener EBITDA gap', `Sep-28E ${n0(unSep)}`, `${MULT.base}x`, `(${n0(-val(/Unallocated/))})`, `(${n0(-val(/Unallocated/) / shares)})`, 'Keeps the model on Screener\'s EBITDA'],
      ['Less: net debt at Sep-27E', 'Model', '', `(${n0(-netSep)})`, `(${n0(-netSep / shares)})`, 'Screener basis: borrowings less cash and investments, ½ Mar-27E + ½ Mar-28E'],
      ['Add: minorities\' 49% of BALCO\'s net debt', '49% × ₹897 cr (Mar-26)', '', n0(MI_ADJ), n0(MI_ADJ / shares), 'Our net debt is consolidated'],
      { hl: true, cells: ['**Equity value / target**', `Owners' Sep-28E EBITDA ${n0(ownSep)}`, '', `**${n0(V.sotp.equity)}**`, '**{{dcf.tp|inr}}**', 'vs CMP ₹{{P.last|n1}}: {{dcf.upside|chg}}'] },
      ['Bull / bear', '', `${MULT.bull}x / ${MULT.bear}x`, '', '{{scen.bull.tp|inr}} / {{scen.bear.tp|inr}}', 'Scenario earnings and multiples'],
    ], source: 'GAM Research (assumptions.json valuation.parts; multiples written by VAML.val.js)' } },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. VAML\'s own forward EV/EBITDA since listing', `Every daily close from ${sd(LISTED)}-2026 to ${ASOF_TXT} (${OWN.n} closes; forwardSeries' weekly sampling would leave too few). Owners' EV = price × 391.04 cr shares + company net debt less 49% of BALCO's (${ND.map(x => `${x.lbl} from ${sd(x.from)}`).join(', ')}); ÷ FY28E EBITDA less 49% of BALCO's (₹${n0(X.ownE[1])} cr; next full fiscal year from Apr-2026). Median ${n2(OWN.med)}x (25th-75th ${n2(OWN.p25)}-${n2(OWN.p75)}x; range ${n2(OWN.min)}-${n2(OWN.max)}x); ${n2(now.m)}x on ${ASOF_TXT}. No trough year (FY28E EBITDA is above half the best of FY25-27)`, `Starting point: ${n2(OWN.med)}x`],
      ['2. Why every day since listing', `A 3.5-month window is short, but it is all there is (§7c recently listed rule; TENNIND, LENSKART precedent). This was a demerger listing, not an IPO: there was no allotment premium to skip. June closes (median ₹${n0(juneAvg)}) were ~${pc((juneAvg / laterAvg - 1) * 100)} above July-September (₹${n0(laterAvg)}); without June the median is ${n2(exJun.med)}x. Before the Q1 results ${n2(preQ1.med)}x, after ${n2(postQ1.med)}x`, 'Window kept whole'],
      ['3. Sector move, same window', `Trailing EV/EBITDA on ${ASOF_TXT} vs each peer's own median since ${sd(LISTED)}-2026: ${SET.map(s => `${shortName(s)} ${n1(P[s]?.evEbitda)}x vs ${n1(EVMEDL[s])}x (${pc1(EVL[s])})`).join(', ')}; median ${pc1(sectorMv)}. VAML itself excluded`, `× ${k.toFixed(3)}`],
      ['4. Result (nearest half-turn)', `${n2(OWN.med)}x × ${k.toFixed(3)} = ${n2(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['5. Bull / bear', `Bull: no move (${n2(OWN.med)}x). Bear: 25th percentile ${n2(OWN.p25)}x × move = ${n2(OWN.p25 * k)}x (the window is so narrow that it rounds to the base)`, `${MULT.bull}x / ${MULT.bear}x`],
      ['6. Against the street', `Street 6-7.5x FY28E (median ${medMult}x). VAML has never traded above ${n2(OWN.max)}x our FY28E EBITDA; brokers' own notes put it at 4.1-5.4x at market`, 'Ours sits inside the range the stock has actually traded'],
    ], source: `NSE prices (Screener.in) to ${ASOF_TXT}; company net debt (Q4FY26 and Q1FY27 presentations); Screener EV/EBITDA for peers; GAM FY28E EBITDA` } },
    { pair: [
      { type: 'line', title: `VAML's forward EV/EBITDA since listing: ${n2(now.m)}x now, ${n2(OWN.med)}x median`, unit: 'Owners\' EV ÷ FY28E owners\' EBITDA (x)', x: thin.map(o => o.d), series: [{ name: 'Forward EV/EBITDA', values: thin.map(o => Math.round(o.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'NSE prices (Screener.in); company net debt; GAM FY28E EBITDA' },
      { type: 'hbar', title: 'Peers\' EV/EBITDA on 30-Sep vs their medians since 15-Jun', unit: 'Change (%)', x: SET.map(shortName), series: [{ name: 'Move', values: SET.map(s => Math.round(EVL[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in (trailing EV/EBITDA, consolidated)' },
    ] },
    ...require('./VAML.part5b')(X, ourAt),
  ],
};

module.exports = { street, valuation };
