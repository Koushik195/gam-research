// NSE (544937) report, part 5: street view and valuation (P/E on Sep-28E at the peer set's forward multiple; sensitivities;
// cross-checks in part5b).
const X = require('./544937.ctx');
const { D, V, A, b, n0, n1, n2, pc, ASOF_TXT, LISTED, price, PM, FWD, CM, PR, fwdPe, medPe, trailMed, shortName, rating, ST, medAll, medPost, minSt, maxSt, below, epsCagr, shortDate,
  perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, epsSep28, pem, ownPe, peNow, peSep, peIssue, buyBelow, sellAbove, ttmEps, trailingPe } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} dated targets is ₹${n0(medAll)} (range ₹${n0(minSt)}-${n0(maxSt)}); of the four post-listing targets, ₹${n0(medPost)}. **Our {{dcf.tp|inr}} is below all four post-listing targets and above only Dolat's pre-IPO Sell.**` },
    { exhibit: { type: 'table', title: 'IPO notes (no targets)', head: ['Broker', 'Call', 'Date', 'What they said'], wide: [3], rows: SN.ipoNotes.map(n => [n.broker, n.rating, shortDate(n.date), n.note || '–']), source: SN.ipoNotesSrc } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes and press summaries, RHP; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, n0(s.tp), shortDate(s.date), s.method, s.multiple, s.on, s.thesis]);
const vr = v => [v.name, `${n1(v.raw)}x`, `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const ALLV = [...VAR, ...VAR2, ...VAR3], flips = ALLV.filter(v => v.rating !== rating);
const up = flips.filter(v => v.rating === 'BUY'), down = flips.filter(v => v.rating === 'SELL');
const lc = s => (/^(The|Peers|Options|Bull|Bear|Treasury|Today|Without|Registrars|Six)\b/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const fwdTxt = FWD.map(s => `${shortName(s)} ${n1(PM[s].pe)}x`).join(', ');

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} gives {{dcf.tp|inr}}, the market-infrastructure set's own forward multiple; thin own history`,
  blocks: [
    { h: 'How the street values NSE' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values NSE (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**P/E**', `**${pem.base}x**`, '**Sep-28E**', 'The best franchise in the set, priced in line with it; options share is the swing factor'] },
    ], source: 'Business Today and Goodreturns (24-Sep-2026), IANS (17-Jul-2026). * = press summary only, not the note itself (low confidence). Dolat\'s note predates the IPO pricing. n.d. = not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep28)}: the forward year the market will look at in September 2027. At ${pem.base}x it gives ₹${n0(pem.base * epsSep28)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n2(price)} (BSE close, 30-Sep-2026). The rule then gives **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). **The result sits just inside HOLD:** the SELL line is −5%, and the target is {{dcf.upside|chg}}.` },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own one-year-forward P/E since April 2021 (or since listing), adjust for the sector's move, then test the answer. **NSE listed on ${shortDate(LISTED)}: five closes by ${ASOF_TXT}.** Its own forward P/E on our FY28E ranged ${n1(Math.min(...ownPe.map(x => x[1])))}-${n1(Math.max(...ownPe.map(x => x[1])))}x in those five days, which is not a history. GAM Research's rule for listings less than three months old is to use the relevant peer set's own multiple: **the median one-year-forward P/E of the set at the 30-Sep close**. The set is the listed capital-market infrastructure group used in our MCX report (BSE, MCX, CDSL, CAMS, KFin) plus NSDL. One-year-forward at 30-Sep-2026 means FY28E, and to keep one basis we use GAM's published FY28E EPS for each name: ${fwdTxt}; **median ${n1(medPe)}x → ${pem.base}x**. BSE and CDSL have no GAM forecast, so they cannot enter on the same basis; they are in the trailing cross-check (six-name trailing median ${n1(trailMed)}x vs NSE's ${n1(trailingPe)}x). No separate sector move is applied: today's peer multiples already include it.` },
    { exhibit: { type: 'table', title: 'Deriving the P/E multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Five closes since listing: ${ownPe.map(([d, v]) => `${shortDate(d)} ${n1(v)}x`).join(', ')} (FY28E). The IPO price was ${n1(peIssue)}x Sep-28E`, 'Too short to use (thin own history)'],
      ['2. Peer set\'s forward P/E (base)', `${fwdTxt}; trailing check (all six): ${CM.map(s => `${shortName(s)} ${n1(PR[s].pe)}x`).join(', ')}`, `Median ${n1(medPe)}x → **${pem.base}x**`],
      ['3. Growth', `EPS +${Math.round(epsCagr)}% a year (normalised FY26 to FY29E); the peers' FY26-28E EPS growth ranges from ~10% (CAMS) to ~20% (MCX) on our published numbers`, `No premium: ${pem.base}x is a PEG of ~${n1(pem.base / epsCagr)}x`],
      ['4. Peers', 'NSE has the widest moat in the set, but also the most exposure to one regulated product (weekly index options); MCX, the other exchange, trades highest', 'Supports the median, not the top'],
      ['5. Returns', `ROE ${n0(A.roe[b])}% (FY26), no debt; cost of equity ${n1(V.ke)}%`, 'Returns far above the cost of capital, as for every name in the set'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(peSep)}x Sep-28E`, 'We are below every post-listing note'],
      ['Bull and bear', `Highest and lowest forward P/E in the set: MCX ${n1(fwdPe.at(-1))}x, CAMS ${n1(fwdPe[0])}x`, `Bull ${pem.bull}x, bear ${pem.bear}x`],
    ], source: `GAM published models (MCX, CAMS, KFINTECH, NSDL, all at the ${ASOF_TXT} close); Screener.in trailing P/E; broker notes; GAM Research` } },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of peers and basis?', head: ['Choice', 'Raw multiple', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: four-name forward median (FY28E)**', `${n1(medPe)}x`, `${pem.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E EPS, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5' } },
    { exhibit: { type: 'table', title: 'What other multiples and earnings would give', head: ['Case', 'Raw multiple', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: ALLV.slice(VAR.length).map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EPS' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${up.length} to BUY (${up.map(v => `${lc(v.name)} ₹${n0(v.tp)}`).join('; ')}) and ${down.length} to SELL (${down.map(v => `${lc(v.name)} ₹${n0(v.tp)}`).join('; ')}). The HOLD is fragile on the downside: at ${n1(multForSell)}x or less it is a SELL, and at ${n1(multForBuy)}x a BUY; each turn is worth ~₹${n0(perTurn)} a share. We would underwrite the base: the peers on their own Sep-28E EPS and a further 10% loss of options volume both point lower, the street's 35-40x points higher.` },
    { pair: [
      { type: 'hbar', title: `Forward P/E of the set at the 30-Sep close: median ${n1(medPe)}x`, unit: 'Price ÷ GAM FY28E EPS (x)', x: [...FWD.map(shortName), 'NSE (30-Sep price)'], series: [{ name: 'Forward P/E', values: [...FWD.map(s => Math.round(PM[s].pe * 10) / 10), Math.round(peNow * 10) / 10], fmt: 'x' }], labels: 'all', highlight: 'NSE (30-Sep price)', lines: [{ v: medPe, axis: 'x', text: `Median ${n1(medPe)}x`, color: '#cf8f1f' }], source: 'GAM published models; BSE close for NSE and NSDL' },
      { type: 'hbar', title: 'Trailing P/E at the 30-Sep close: NSE in the middle of the set', unit: 'Price ÷ trailing EPS (x)', x: [...CM.map(shortName), 'NSE'], series: [{ name: 'Trailing P/E', values: [...CM.map(s => PR[s].pe), Math.round(trailingPe * 10) / 10], fmt: 'x' }], labels: 'all', highlight: 'NSE', source: `Screener.in; NSE on FY26 + Q1FY27 − Q1FY26 EPS (₹${n2(ttmEps)})` },
    ] },
    ...require('./544937.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./544937.part5b').risks };
