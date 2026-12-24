// Sterlite Technologies report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA, built as an engine SOTP;
// multiple from the stock's own forward EV/EBITDA since 1-Apr-2026 and the same-window move of the telecom + cables peers).
// Cross-checks, sensitivities, scenarios, DCF and peers are in STLTECH.part5b.js.
const X = require('./STLTECH.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, EVB, PEB, EVD, FM, MV, sector, sectorPe, k, kPe, USED, EXCL, shortName, MULT, peMULT, ALT,
  ebSep, epsSep, tpAt, rating, ST, medTp, ASOF_TXT, ADJ, ndSep, epsBy } = X;
const B5 = require('./STLTECH.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc1(MV.evb[s].mv)} (${n1(MV.evb[s].cur)}x vs ${n1(MV.evb[s].med)}x)`;
const cur = ST.filter(s => s.current);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two positive views standing on 30-Sep; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Two brokers had a view standing on ${ASOF_TXT} that post-dates the Q1FY27 results: CLSA (Outperform, ₹1,400, 21-Sep-2026; method not disclosed in the reports we found) and Nuvama (Buy, ₹1,100, 5-Sep-2026; EV/EBITDA, 15x Mar-28E EBITDA in its May note). The median is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); the range ₹1,100-1,400. Both raised targets three or four times in five months (CLSA ₹405 → 655 → 950 → 1,400; Nuvama ₹280 → 440 → 770 → 1,100) as the stock rose. Nirmal Bang (5-Oct) and Nomura (6-Oct) published after the as-of date and are excluded. We could not read the broker notes themselves; figures are from dated press reports.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes (via dated press reports) and company filings as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Method', 'The street\'s disclosed method is EV/EBITDA (Nuvama); we use it on Sep-28E operating EBITDA (½ FY28E + ½ FY29E), one multiple for all segments', 'EV/EBITDA primary; P/E and DCF cross-checks'],
  ['2. Window', `STL lost money in FY24 (EPS ₹${n2(epsBy[2024])}) and FY25 (₹${n2(epsBy[2025])}); FY26 (₹1.15) was the first full profit year. Turnaround rule (24-Nov) and settled practice (PAYTM, DELHIVERY): the window starts on 1 April after the first full recovery year, 1-Apr-2026`, '1-Apr-2026 to 30-Sep-2026, every weekly close'],
  ['3. Own forward EV/EBITDA', `EV (price × diluted shares + dated net debt) ÷ next full-year operating EBITDA: ${EVB.n} weeks, median ${n1(EVB.med)}x; 25th-75th percentile ${n1(EVB.p25)}-${n1(EVB.p75)}x; range ${n1(EVB.min)}-${n1(EVB.max)}x`, `**Starting point: ${n1(EVB.med)}x**`],
  ['4. Longer windows', `Since the demerger (25-Apr-2025) the median is ${n1(EVD.med)}x, mostly at prices before anyone knew of the 2026 earnings; the house forwardMedian P/E since Apr-2021 is ${n1(FM.median)}x with trough years ${FM.troughYears.join(', ')}, meaningless across losses and a demerger`, 'Sensitivity rows only'],
  ['5. One-offs (§4)', 'FY26 exceptional +₹16 cr (impairment reversal less labour-code charges): forecasts carry none', 'Operating EBITDA used'],
  ['6. Sector move (same window)', `Telecom-equipment and fibre peers are mostly loss-makers or distorted (${EXCL.map(s => `${shortName(s)} ${rup(D.peers.excluded[s].split(/[:(]/)[0].trim())}`).join('; ')}), so the set is Vindhya Telelinks plus the cable makers brokers group the fibre names with (HFCL and Tejas Networks precedent): ${USED.map(mvTxt).join('; ')}; median ${pc1(sector)}`, `× ${k.toFixed(3)}`],
  ['7. Growth vs the street', `Nuvama's 15x Mar-28E EBITDA is ${n1(15 / EVB.med)}x our own-window median; on our EBITDA it gives ~₹${n0(tpAt(15))}`, 'No adjustment (§7c); sensitivity row'],
  ['8. Returns', 'ROE 2.5% in FY26 on reported profit; {{F.roe.1|pct}} forecast for FY28E (overstated: the book excludes the new equity) vs a 13.7% cost of equity', 'No premium added (§7c)'],
  ['9. Result (nearest half-turn)', `${n1(EVB.med)}x × ${k.toFixed(3)} = ${n1(EVB.med * k)}x`, `**${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr**`],
  ['10. Equity bridge', `+ ₹${n0(ADJ)} cr of new equity cash (₹1,500 cr QIP on 3-Jul-2026 and ₹373.7 cr due on the warrants) − engine net debt at Sep-27E (₹${n0(-ndSep)} cr) ÷ 56.07 cr diluted shares`, '{{dcf.tp|inr}} (rounded)'],
  ['11. Bull / bear', `Bull: the higher of the base and the own median (${MULT.bull}x) on bull EBITDA. Bear: 25th percentile with the move (${n1(EVB.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
  ['12. P/E cross-check', `Own forward P/E median since 1-Apr-2026 ${n1(PEB.med)}x × the peers' same-window P/E move (${pc1(sectorPe)}, × ${kPe.toFixed(3)})`, `${peMULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the market pays ${n1(ALT.current)}x`,
  blocks: [
    { h: 'How the street values STL' },
    { p: 'We use EV/EBITDA on the operating EBITDA the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), the method Nuvama discloses. Because the ₹1,874 cr of QIP and warrant cash arrived after the FY26 balance sheet and the engine has no equity-issue line, we build it as a sum of the parts with one multiple for every segment and the new cash as a separate, cited line.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...cur.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, superseded)`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${MULT.base}x**`, '**Sep-28E**', 'Order book real; margin partly cyclical; the market already pays more than the stock has sustained since its turnaround'] },
    ], source: 'Press reports of broker notes as dated (Business Today, Outlook Business, Trade Brains, stockgro, multibagg.ai). n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; turnaround rule of 24-Nov)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices to ${ASOF_TXT}; EV on diluted shares and dated net debt (Screener balance sheets, QIP and warrant filings); peers' weekly EV/EBITDA from Screener.in scaled to the 30-Sep close; GAM estimates` } },
    { callout: `**Flag: the rule gives a value far below every broker (HAVELLS / KEC pattern).** Since 1-Apr-2026 the stock's forward EV/EBITDA has run from ${n1(EVB.min)}x to ${n1(EVB.max)}x as the market learned of the hyperscaler contract and the Q1 results; the median, ${n1(EVB.med)}x, mixes prices before and after that news. We publish the rule's ${MULT.base}x. The value we would underwrite is the post-results window (since 24-Jul-2026, ${ALT.postQ1}x with the same move): ~₹${n0(tpAt(ALT.postQ1))}, still ${pc((tpAt(ALT.postQ1) / price - 1) * 100)} and still SELL. To reach the street's ₹1,100-1,400 on our EBITDA would need ${n1((1100 * X.shares - ADJ - ndSep) / ebSep.base)}-${n1((1400 * X.shares - ADJ - ndSep) / ebSep.base)}x Sep-28E EBITDA, above the highest weekly reading since the turnaround (${n1(EVB.max)}x), or EBITDA far above ours.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
