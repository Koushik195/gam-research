// HINDALCO report, part 5: the street and the valuation (SOTP: Novelis + India segments on EV/EBITDA, listed group
// stakes at market less 20%, less net debt; consolidated EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./HINDALCO.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, mv, SP, MULT, NAL, NOV, CONS, CONSX, NOVX, now, k, sectorMv, SENS, evMove, peMove, EVMED5, PEERS, USED, EXCL, EXTRA, WIDE, shortName,
  novSep, indSep, unSep, cuSep, netSep, listedMv, listedBook, STK, sotpAt, rating, ST, medTp, shortDate, ASOF_TXT, nalRows, kept, nalByFy, ownByFy, own, nalTroughs, ownTroughs } = X;
const ourAt = s => (s.mNov ? sotpAt(s.mNov, s.mInd, /Motilal/.test(s.broker) ? 10 : 20) : null);
const val = re => SP.find(p => re.test(p.name)).value;
const thin = own.filter((_, i) => i % 2 === 0 || i === own.length - 1);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: nine of ten post-results notes positive, targets ₹1,140-1,240, all at 6-7.5x EBITDA`,
  blocks: [
    { p: `Ten houses published after the Q1FY27 results (7-Aug-2026): ICICI Direct Buy ₹1,240, CLSA Outperform ₹1,240, Motilal Oswal Buy ₹1,220, ICICI Securities Buy ₹1,200, Kotak Buy ₹1,200, PL Accumulate ₹1,162, Keynote Buy ₹1,160, BOB Capital Hold ₹1,158, Emkay Add ₹1,150 and Jefferies Hold ₹1,140: median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} from the ${ASOF_TXT} close of ₹${n1(price)}. Every house that discloses a method uses **EV/EBITDA on FY28E**, most as a sum of the parts: India 6.0-7.5x, Novelis 6.5-7.5x (JM, May: copper 5.5x), plus investments. Bloomberg counted 14 Buy, 12 Hold and 7 Sell among 33 analysts in July. The stock fell from ~₹1,060 on results day to ₹${n1(price)} as LME aluminium slid to a two-month low; the street's targets were not cut in that window.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and the Q1FY27 call to 30-Sep-2026; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: a sum of the parts gives {{dcf.tp|inr}}; the street's 6-7.5x is above what Hindalco has usually paid on realised forward EBITDA`,
  blocks: [
    { h: 'How the street values Hindalco' },
    { p: 'We use the street\'s method so our target is comparable: Novelis and the India businesses separately on EV/EBITDA, on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), group-company shares at market, less net debt at the target date (Sep-27E). The "At our numbers" column applies each broker\'s multiples to our Sep-28E EBITDA and net debt.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple, s.on, ourAt(s) ? n0(ourAt(s)) : '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP EV/EBITDA**', `**Novelis ${MULT.nov.base}x, India ${MULT.ind.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Multiples derived from Hindalco\'s and NALCO\'s own forward history, de-rated'] },
    ], source: 'Broker PDFs: Motilal Oswal, PL, BOB Capital, Emkay (7-8 Aug-2026), ICICI Direct (11-Aug-2026), Kotak (10-Aug-2026); ICICI Securities and Keynote via Trendlyne; CLSA via goodreturns (6-Aug-2026); Jefferies via Business Today (26-Aug-2026)' } },
    { h: `Our sum of the parts: Novelis ${MULT.nov.base}x, India ${MULT.ind.base}x` },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ crore unless stated)', head: ['Part', 'Metric', 'Multiple (bull / bear)', 'Value', '₹ / share', 'Basis'], wide: [5], rows: [
      ['**Novelis**', `Sep-28E EBITDA ${n0(novSep)}`, `${MULT.nov.base}x (${MULT.nov.bull}x / ${MULT.nov.bear}x)`, n0(val(/^Novelis/)), n0(val(/^Novelis/) / shares), 'US GAAP adjusted EBITDA at ₹94.5/US$'],
      ['**Aluminium Upstream**', `Sep-28E EBITDA ${n0(X.upSep)}`, `${MULT.ind.base}x (${MULT.ind.bull}x / ${MULT.ind.bear}x)`, n0(val(/Upstream/)), n0(val(/Upstream/) / shares), 'LME ~US$3,000; captive coal from FY28'],
      ['Aluminium Downstream', `Sep-28E EBITDA ${n0(X.dnSep)}`, `${MULT.ind.base}x`, n0(val(/Downstream/)), n0(val(/Downstream/) / shares), ''],
      ['Copper', `Sep-28E EBITDA ${n0(cuSep)}`, `${MULT.ind.base}x`, n0(val(/Copper/)), n0(val(/Copper/) / shares), 'JM: 5.5x (sensitivity below)'],
      ['Less: eliminations, corporate, GAAP adjustments', `Sep-28E ${n0(unSep)}`, `${MULT.ind.base}x`, `(${n0(-val(/eliminations/))})`, `(${n0(-val(/eliminations/) / shares)})`, 'Segment EBITDA less Screener operating profit'],
      ['Listed group shares', `₹${n0(listedMv)} cr at market`, 'less 20%', n0(val(/Listed/)), n0(val(/Listed/) / shares), `Less Mar-26 book ₹${n0(listedBook)} cr already in net debt`],
      ['Less: net debt at Sep-27E', 'Model', '', `(${n0(-netSep)})`, `(${n0(-netSep / shares)})`, 'Screener basis: borrowings incl. leases less cash and all investments'],
      { hl: true, cells: ['**Equity value / target**', '', '', `**${n0(V.sotp.equity)}**`, '**{{dcf.tp|inr}}**', 'vs CMP ₹{{P.last|n1}}: {{dcf.upside|chg}}'] },
      ['Bull / bear', '', '', '', '{{scen.bull.tp|inr}} / {{scen.bear.tp|inr}}', 'Scenario earnings and multiples; stakes at market / less 30%'],
    ], source: 'GAM Research (assumptions.json valuation.parts; multiples and stakes written by HINDALCO.val.js)' } },
    { exhibit: { type: 'table', title: 'Deriving the multiples (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. India proxy: NALCO', `NALCO's one-year-forward EV/EBITDA (market value less net cash, on the EBITDA it reported the next full year) on ${nalRows.length} weekly closes, Apr-2021 to Mar-2025, so every forward year (FY23-FY26) is reported: median ${n2(NAL.med)}x (25th-75th ${n2(NAL.p25)}-${n2(NAL.p75)}x); by forward year ${Object.entries(nalByFy).map(([y, o]) => `${y} ${n1(o.med)}x`).join(', ')}. ${nalTroughs.length ? 'Trough years out: ' + nalTroughs.join(', ') : 'No trough years (forward EBITDA never below half the prior three-year high)'}`, `Starting point for India: ${n2(NAL.med)}x`],
      ['2. Novelis: what Hindalco\'s price implied', `Each week since Apr-2021 (${kept.length} closes): price × 221.98 cr shares + borrowings − cash − all investments (last published year-end) − India forward EBITDA net of the unallocated line × ${n2(NAL.med)}x, ÷ Novelis forward EBITDA (reported FY23-FY26; our FY27E-28E for dates from Apr-2025). Median ${n2(NOV.med)}x (25th-75th ${n2(NOV.p25)}-${n2(NOV.p75)}x); ${n2(now.nov)}x on ${ASOF_TXT}. ${ownTroughs.length ? 'Trough years out: ' + ownTroughs.join(', ') : 'No trough years'}`, `Starting point for Novelis: ${n2(NOV.med)}x`],
      ['3. Sector move (non-ferrous)', `Trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Vedanta Aluminium excluded (listed Jun-2026, no history); Hindalco itself ${pc1(evMove.HINDALCO)} (not used)`, `× ${k.toFixed(3)}`],
      ['4. Result (nearest half-turn)', `Novelis ${n2(NOV.med)}x × ${k.toFixed(3)} = ${n2(NOV.med * k)}x; India ${n2(NAL.med)}x × ${k.toFixed(3)} = ${n2(NAL.med * k)}x`, `**Novelis ${MULT.nov.base}x; India ${MULT.ind.base}x**`],
      ['5. Bull / bear', 'Bull: no move. Bear: 25th percentile × move', `Novelis ${MULT.nov.bull}x / ${MULT.nov.bear}x; India ${MULT.ind.bull}x / ${MULT.ind.bear}x`],
      ['6. Against the street', 'Street India 6.0-7.5x, Novelis 6.5-7.5x on FY28E', `Ours are below: on the EBITDA they went on to earn, NALCO traded above 5x only a quarter of the time and Hindalco above ${n1(CONS.p75)}x only a quarter of the time`],
    ], source: `Screener.in prices and annual accounts to ${ASOF_TXT}; GAM estimates for Hindalco's FY27E-28E segment EBITDA` } },
    { pair: [
      { type: 'line', title: `Hindalco's forward EV/EBITDA: ${n1(now.cons)}x now, ${n1(CONS.med)}x median`, unit: 'Core EV ÷ next-year EBITDA (x)', x: thin.map(o => o.d), series: [{ name: 'Consolidated', values: thin.map(o => Math.round(o.cons * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.ev.base, text: `Cross-check multiple: ${MULT.ev.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM forward EBITDA for FY27E-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'EV/EBITDA (consolidated)', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    ...require('./HINDALCO.part5b')(X, ourAt),
  ],
};

module.exports = { street, valuation };
