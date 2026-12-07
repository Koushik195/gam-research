// Ashok Leyland (ASHOKLEY) report, part 5: the street and the valuation (SOTP: standalone EV/EBITDA on Sep-28E + HLF at
// its listed proxy + net cash and other subsidiaries at cost − Switch UK debt − OHM losses; P/E and DCF cross-checks).
const X = require('./ASHOKLEY.ctx');
const { D, n0, n1, pc, pc1, rup, price, shares, mvv, EVS, EVS21, PES, MULT, IMPL, PEM, secEv, secEvAll, secPe, k, kPe, drEv, USED, EXCL, shortName,
  ebSep, treasSep, ops, epsSep, rating, ST, medTp, shortDate, ASOF_TXT, evNow, medStreetMult, medStreetPe, HLF_VAL, HLF_UP, HLF_BOOK, OPT, OHM_PV, UPLIFT, byYear, FM, troughEb } = X;
const drTxt = s => `${shortName(s)} ${pc(drEv[s])}`;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split between Buy and Hold, targets ₹166-240 (median ₹${n0(medTp)}), on 12-15x EV/EBITDA or 18-23x P/E`,
  blocks: [
    { p: `After the Q1FY27 results (14-Aug-2026) we could document twelve notes to 30-Sep-2026: five Buy/Outperform, six Hold/Neutral/Add and one Reduce (Elara, ₹166), with targets from ₹166 to ₹240 (Emkay) and a median of ₹${n0(medTp)}, ~${Math.round((medTp / price - 1) * 100)}% above the ${ASOF_TXT} close of ₹${n0(price)}. Every house that discloses a method uses a **sum of the parts**: seven value the standalone business on **EV/EBITDA (12-15x FY28E, Sep-28E or Jun-28E; median ${medStreetMult}x)**, four on **P/E (18-23x; median ${medStreetPe}x)**, and most add HLF at ₹10-17 a share. Bulls point to a replacement-led cycle, market-share gains in LCVs and a less cyclical mix; the cautious (Elara, ICICI Securities, Nomura, Goldman Sachs) point to near-term commodity pressure, the H2 base and a full valuation.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => [rup(r.view), r.src]), source: 'Broker notes and call transcripts to 30-Sep-2026; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA plus HLF and net cash gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values Ashok Leyland' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n0(s.tp), rup(s.detail || s.method), rup(s.multiple || '–'), s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP: standalone EV/EBITDA + HLF (listed proxy less 20%) + net cash and other subsidiaries at cost − Switch UK debt**', `**${MULT.base}x**`, '**Sep-28E**', 'A better business late in its cycle; we pay the stock\'s own post-turnaround multiple, de-rated with peers'] },
    ], source: 'Motilal Oswal, BOB Caps, Choice, ICICI Direct, Arihant, JM Financial (PDFs); Kotak (Kotak Neo); Elara, Emkay (Investment Guru India); Nomura (Whalesbook); CLSA, Goldman Sachs (Moneycontrol); Geojit (DSIJ summary)' } },
    { h: `Our operating multiple: ${MULT.base}x, and why` },
    { p: `The street splits between EV/EBITDA and P/E; seven of eleven methods are EV/EBITDA, so we use it (as for Tata Motors CV) with P/E as the cross-check. We value the standalone business: EV = market value less Screener's treasury (cash and investments, including subsidiaries at cost, less borrowings) at the latest published year-end; forward = the next full fiscal year's EBITDA. **Turnaround rule (PLAYBOOK §7c, 24-Nov-2026):** EPS went from a loss in FY21 and near zero in FY22 (₹0.04 before a ₹527 cr exceptional gain) to ₹2.35 in FY23 and ₹4.46 in FY24; the trough rule does not catch it (forward EBITDA and EPS never fall below half the prior three-year high inside the window${troughEb.length ? '' : ': no trough years'}), and the window's first two years sit on unrepresentative multiples (12.5x and 8.8x). So the own window starts at the break, **1-Apr-2023** (the first date after FY23, the first full post-break year; Force Motors precedent), paired with the peers' move over the same window. The since-2021 median is a sensitivity row.` },
    { exhibit: { type: 'table', title: 'Own forward multiples by year (median of weekly closes)', head: ['Window', 'Forward year', 'EV/EBITDA (x)', 'P/E (x)', 'Weeks'], rows: byYear.map(r => [r.y, r.fwd, n1(r.ev), n1(r.pe), String(r.n)]), source: 'Screener.in weekly prices and standalone accounts (bonus-adjusted); GAM estimates for FY27E/FY28E EBITDA and EPS' } },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since the break', `Forward EV/EBITDA, 1-Apr-2023 to ${ASOF_TXT} (${EVS.n} weekly closes): median ${n1(EVS.med)}x (25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; ${n1(evNow)}x at the as-of close). Since Apr-2021: ${n1(EVS21.med)}x. No trough years`, `Starting point ${n1(EVS.med)}x`],
      ['2. Sector move (same window)', `Auto-OEM peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 1-Apr-2023: ${USED.map(drTxt).join(', ')}; median ${pc1(secEv)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${pc(drEv[s])})`).join(', ')}; with them ${pc1(secEvAll)}. Ashok Leyland itself excluded; Tata Motors (CV) has no history before Nov-2025 (shown only)`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(EVS.med)}x × ${k.toFixed(3)} = ${(EVS.med * k).toFixed(2)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: no sector move (${n1(EVS.med)}x). Bear: 25th percentile, de-rated (${n1(EVS.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Growth and returns', 'EBITDA CAGR ~9% FY26-29E; ROE ~28-30%: high, but the same as through the window that set the median', 'No adjustment (§7c)'],
      ['6. Street', `EV/EBITDA median ${medStreetMult}x (12-15x) on FY28E: above anything but the top quartile of the stock's own post-2023 history`, 'Not used (sensitivity row)'],
    ], source: 'Screener.in prices, treasury and peer multiples at the 30-Sep-2026 close; GAM estimates FY27-28E' } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case, Sep-28E)', head: ['Part', 'Basis', '₹ crore', '₹ / share'], rows: [
      ['Standalone business', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr × ${MULT.base}x`, n0(ops), n0(ops / shares)],
      ['Net cash and subsidiaries at cost (engine treasury)', 'Half Mar-28E + half Mar-29E; includes HLF ₹2,131 cr, Switch ₹3,130 cr and OHM ₹300 cr at cost', n0(treasSep), n0(treasSep / shares)],
      ['HLF above cost', `Listed proxy less 20% ₹${n0(HLF_VAL)} cr, less ₹${n0(HLF_BOOK)} cr cost already in treasury`, n0(HLF_UP), n1(HLF_UP / shares)],
      ['Switch UK debt AL will repay', 'AL guarantee at Mar-26 (GBP50m; repaid FY27-28, no value back)', `−${n0(OPT)}`, `−${n1(OPT / shares)}`],
      ['OHM losses to breakeven', 'PV of remaining start-up losses (§7c)', `−${n0(OHM_PV)}`, `−${n1(OHM_PV / shares)}`],
      { hl: true, cells: ['**Equity value / target (rounded)**', `Implied ${IMPL.base}x Sep-28E EBITDA incl. the parts`, n0(ops + treasSep + UPLIFT), '**{{dcf.tp|num}}**'] },
    ], source: 'GAM Research. The engine carries the SOTP as an implied EV/EBITDA multiple (ASHOKLEY.mult.js).' } },
    { pair: [
      { type: 'line', title: 'Forward EV/EBITDA of the standalone business since Apr-2021 (weekly)', unit: 'x', x: X.own.map(x => x.d), series: [{ name: 'Forward EV/EBITDA', values: X.own.map(x => x.ev), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: medStreetMult, text: `Street median ${medStreetMult}x` }], source: 'Screener.in prices and treasury; GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mvv('ev').value), Math.round(mvv('pe').value), Math.round(mvv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**SOTP (EV/EBITDA)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr + treasury + HLF − Switch UK debt`, `${MULT.base}x ops (implied ${IMPL.base}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E (standalone)', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}; own median since Apr-2023 ${n1(PES.med)}x × ${kPe.toFixed(3)} (peers ${pc1(secPe)}); house function since 2021 ${n1(FM.median)}x`, `${PEM.base}x (bull ${PEM.bull}x, bear ${PEM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mvv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mvv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    ...require('./ASHOKLEY.part5b').blocks.slice(0, 1),
    { callout: `**What the cross-checks say.** Both sit below the target. On P/E (${PEM.base}x Sep-28E, ₹${n0(mvv('pe').value)}) HLF and the cash are only implicitly valued and the window includes the low-multiple FY24-FY25 years. The DCF (₹${n0(mvv('dcf').value)}) fades the margin to 12% and growth to 7% at a 12.5% cost of equity: a cyclical bought near a record year is worth less than a multiple struck in that year. Neither supports the street's ₹${n0(medTp)}.` },
    ...require('./ASHOKLEY.part5b').blocks.slice(1),
  ],
};

module.exports = { street, valuation };
