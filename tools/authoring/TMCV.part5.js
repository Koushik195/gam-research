// Tata Motors Ltd (TMCV) report, part 5: the street and the valuation (SOTP: standalone EV/EBITDA on Sep-28E + Tata
// Capital stake + net cash; P/E and DCF cross-checks; scenarios; peers). Listed 12-Nov-2025: own window since listing.
const X = require('./TMCV.ctx');
const { D, F, V, n0, n1, pc, pc1, rup, price, shares, mvv, EVS, PES, MULT, IMPL, PEM, ALT, secEv, secEvAll, secEvCv, secEv5, secPe, k, kPe, k5, drEv, drEv5, P, PEERS, USED, EXCL, CVS, shortName,
  ebSep, treasSep, valAt, epsSep, rating, ST, medTp, shortDate, ASOF_TXT, TC_SH, TC_BOOK, TC_MV, TC_UPLIFT, GAP, evNow, medStreetMult } = X;
const drTxt = s => `${shortName(s)} ${pc(drEv[s])}`;
const ops = ebSep.base * MULT.base;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Buy, targets ₹434-700 (median ₹${n0(medTp)}), all on 12-14x EV/EBITDA`,
  blocks: [
    { p: `After the Q1FY27 results (12-13 Aug-2026) Business Today counted 18 brokerage targets from ₹434 (Motilal Oswal, Neutral) to ₹700 (Emkay, Buy). The nine we could document have a median of ₹${n0(medTp)}, ~${Math.round((medTp / price - 1) * 100)}% above the ${ASOF_TXT} close of ₹${n0(price)}. Every house that discloses a method uses a **sum of the parts: the standalone (or India CV) business on 12-14x FY28E or Sep-28E EV/EBITDA (median ${medStreetMult}x), plus the Tata Capital stake (₹15-20 a share) and net cash**. Most give Iveco nothing; Elara adds ₹11 and Emkay ₹70 (probability-weighted). Bulls point to replacement demand, share gains, exports and EVs; Motilal Oswal sees a fully valued stock at the top of the cycle with Iveco risk to come.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, news and call transcripts to 30-Sep-2026' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA plus Tata Capital and net cash gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values TMCV' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), rup(s.detail || s.method), rup(s.multiple || '–'), s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP: standalone EV/EBITDA + Tata Capital (market less 20%) + net cash; Iveco at cost**', `**${MULT.base}x**`, '**Sep-28E**', 'A great franchise late in its cycle; we pay the de-rated own multiple'] },
    ], source: 'JM Financial, Motilal Oswal, ICICI Direct, Arihant (PDFs); Emkay (May-2026 PDF; Aug TP via Business Today); CLSA, Nomura via Outlook Business; Elara, Nuvama via Business Today (13-Aug-2026)' } },
    { h: `Our operating multiple: ${MULT.base}x, and why` },
    { p: `TMCV listed on 12-Nov-2025, so it has ~10.5 months of history: too short for a five-year median but long enough for a meaningful one (${EVS.n} daily closes), and JM Financial already tracks it. Following the house rule for recent listings (Hyundai, Bajaj Housing Finance) we use the stock's own one-year-forward EV/EBITDA from the first full week after listing (17-Nov-2025; there was no listing pop to skip: the stock opened at ₹329 and rose to ₹505 by February) to ${ASOF_TXT}, and pair it with the auto-OEM peers' move against their own medians over the same window. EV is of the standalone operations: market value less company net cash (latest published), less strategic investments at book (₹${n0(GAP)} cr, the gap to Screener's treasury at Mar-26) and less the Tata Capital stake's market value above book.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since listing', `Forward EV/EBITDA of the operations on every close, 17-Nov-2025 to ${ASOF_TXT}: median ${n1(EVS.med)}x (25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; ${n1(evNow)}x at the as-of close). Forward = FY27E EBITDA to Mar-26, FY28E after. No trough years (EBITDA rising)`, `Starting point ${n1(EVS.med)}x`],
      ['2. Sector move (same window)', `Auto-OEM peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 17-Nov-2025: ${USED.map(drTxt).join(', ')}; median ${pc1(secEv)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${pc(drEv[s])})`).join(', ')}; with them ${pc1(secEvAll)}. TMCV, TMPV and Hyundai are not peers (no five-year history)`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(EVS.med)}x × ${k.toFixed(3)} = ${(EVS.med * k).toFixed(2)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: no sector move (${n1(EVS.med)}x). Bear: 25th percentile, de-rated (${n1(EVS.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Growth and returns', 'EBITDA CAGR ~7% FY26-29E; ROCE >60%: high, but the same through the window that set the median', 'No adjustment (§7c)'],
    ], source: `NSE closes via Screener.in; company net cash; Tata Capital closes; GAM EBITDA estimates FY27-28E` } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case, Sep-28E)', head: ['Part', 'Basis', '₹ crore', '₹ / share'], rows: [
      ['Standalone operations (incl. Tata Cummins)', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr × ${MULT.base}x`, n0(ops), n0(ops / shares)],
      ['Net cash and other investments at book (engine treasury)', 'Half Mar-28E + half Mar-29E; includes the ₹3,510 cr already in the Iveco vehicle', n0(treasSep), n0(treasSep / shares)],
      ['Tata Capital stake above book', `${n1(TC_SH * 10)} mn shares × ₹${X.closes.TATACAP} less 20% = ₹${n0(TC_MV * 0.8)} cr, less ₹${n0(TC_BOOK)} cr book already in treasury`, n0(TC_UPLIFT), n0(TC_UPLIFT / shares)],
      ['Iveco', 'At cost (not closed on 30-Sep-2026)', '0', '0'],
      { hl: true, cells: ['**Equity value / target (rounded)**', `Implied ${IMPL.base}x Sep-28E EBITDA incl. the stake`, n0(ops + treasSep + TC_UPLIFT), '**{{dcf.tp|num}}**'] },
    ], source: 'GAM Research. The engine carries the SOTP as an implied EV/EBITDA multiple (TMCV.mult.js).' } },
    { pair: [
      { type: 'line', title: 'Forward EV/EBITDA of the operations since listing (every close)', unit: 'x', x: X.own.map(x => x.d), series: [{ name: 'Forward EV/EBITDA', values: X.own.map(x => x.ev), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mvv('ev').value), Math.round(mvv('pe').value), Math.round(mvv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**SOTP (EV/EBITDA)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr + net cash + Tata Capital`, `${MULT.base}x ops (implied ${IMPL.base}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}; own median ${n1(PES.med)}x × ${kPe.toFixed(3)} (peers ${pc1(secPe)})`, `${PEM.base}x (bull ${PEM.bull}x, bear ${PEM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mvv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mvv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    ...require('./TMCV.part5b').blocks.slice(0, 1),
    { callout: `**What the cross-checks say.** Both sit below the target. On P/E (${PEM.base}x Sep-28E, ₹${n0(mvv('pe').value)}) the stake and the cash are only implicitly valued. The DCF (₹${n0(mvv('dcf').value)}) assumes margins fade to 12% and growth to 7%: a cash-rich cyclical at a 12.5% cost of equity is worth less than a multiple struck in a good year. Neither supports paying more than our target.` },
    ...require('./TMCV.part5b').blocks.slice(1),
  ],
};

module.exports = { street, valuation };
