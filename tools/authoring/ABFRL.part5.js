// ABFRL report, part 5: the street and the valuation. Primary: sum of the parts on Sep-28E (broker-anchored segment multiples
// moved by the retail peers' same-window de-rating, PLAYBOOK 7c;
// TMRW on sales less the present value of losses to breakeven, minorities at book, net debt incl. leases at Sep-27E).
// Cross-checks: whole-company EV/EBITDA on the house rule (own median since 1-Oct-2025 x retail peers' same-window move) and DCF.
const X = require('./ABFRL.ctx');
const { D, F, V, SC, AJ, n0, n1, n2, pc, pc1, price, mv, EVS, EVL, EVH2, evW, evH, medEv, secEv, kEv, subsets, ownEv, P, PEERS, USED, SENS, shortName, evMULT, ALT,
  ebSep, ndSep, ndSep27, tpEv, rating, segMULT, sotpUnmoved, ST, current, mo, em, medTp, ASOF_TXT, evSepNow, evNow, fwdEvAll, shares, SP, parts, part, sotpPs, sotpUp, evSotp, sens, TMRW_ADJ, BS, KE } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
const neg = v => (v < 0 ? '−' : '') + n0(Math.abs(v));
const mvTxt = (s, d = evW) => `${shortName(s)} ${d[s] == null ? 'n/a' : pc1(d[s])}`;
const PA = AJ.valuation.parts, pa = n => PA.find(p => p.name.startsWith(n));
const tpEv27 = m => (m * ebSep - ndSep27) / shares;
const holdAt = price * 0.95, buyAt = price * 1.15, pantTurn = part('Pantaloons').metric / shares;
const rate = v => (v / price - 1 >= 0.15 ? 'BUY' : v / price - 1 >= -0.05 ? 'HOLD' : 'SELL');
const BR = Object.fromEntries(PA.filter(p => p.broker).map(p => [p.seg, p.broker]));
const std = current.slice().sort((a, c) => a.tp - c.tp);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four standing targets (₹${std.map(s => s.tp).join(', ₹')}), median ₹${n0(medTp)}, all set before the stock fell from ~₹61 to ₹${n1(price)}`,
  blocks: [
    { p: rs(`${D.street.standingNote} Targets have been cut all year: Motilal Oswal from ₹90 (Nov-2025) to ₹75, ₹65 and ₹60; Axis from ₹85 (Jun-2025) to ₹75 and ₹70; Emkay from ₹80 to ₹70. ${D.street.method} ${D.consensus.note}`) },
    { p: rs(`Motilal Oswal's thesis: ${mo.thesis} Emkay's: ${em.thesis}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes and press summaries as cited in the street table; GAM Research' } },
  ],
};

const sotpRows = [
  ['Pantaloons segment (incl. OWND)', `EBITDA ₹${n0(part('Pantaloons').metric)} cr`, `${pa('Pantaloons').multiple.base}x (bull ${pa('Pantaloons').multiple.bull}x, bear ${pa('Pantaloons').multiple.bear}x)`, n0(part('Pantaloons').value), n1(part('Pantaloons').perShare)],
  ['Ethnic (ABFRL\'s share)', `EBITDA ₹${n0(part('Ethnic').metric)} cr`, `${pa('Ethnic').multiple.base}x (${pa('Ethnic').multiple.bull}x, ${pa('Ethnic').multiple.bear}x)`, n0(part('Ethnic').value), n1(part('Ethnic').perShare)],
  ['TMRW, less losses to breakeven', `Revenue ₹${n0(part('TMRW').metric)} cr; loss deduction ₹${n0(-TMRW_ADJ.base)} cr`, `${pa('TMRW').multiple.base}x sales (${pa('TMRW').multiple.bull}x, ${pa('TMRW').multiple.bear}x)`, n0(part('TMRW').value), n1(part('TMRW').perShare)],
  ['Less: ServiceNow\'s preference shares in TMRW', 'Non-controlling interests at book, Mar-26', '–', neg(part('Less: ServiceNow').value), n1(part('Less: ServiceNow').perShare).replace('-', '−')],
  ['Luxury retail', `Revenue ₹${n0(part('Luxury').metric)} cr`, `${pa('Luxury').multiple.base}x sales (${pa('Luxury').multiple.bull}x, ${pa('Luxury').multiple.bear}x)`, n0(part('Luxury').value), n1(part('Luxury').perShare)],
  ['Less: inter-segment elimination', `EBITDA −₹${n0(-part('Less: inter').metric)} cr`, `${pa('Less: inter').multiple.base}x`, neg(part('Less: inter').value), n1(part('Less: inter').perShare).replace('-', '−')],
  { hl: true, cells: ['**Enterprise value**', `${n1(evSotp / ebSep)}x group Sep-28E EBITDA of ₹${n0(ebSep)} cr`, '', `**${n0(evSotp)}**`, `**${n1(evSotp / shares)}**`] },
  ['Less: net debt incl. leases at Sep-27E', 'Model forecast (Mar-26: ₹' + n0(X.netDebtEngine) + ' cr)', '–', neg(part('Less: net debt').value), n1(part('Less: net debt').perShare).replace('-', '−')],
  { hl: true, cells: ['**Equity value**', '', '', `**${n0(SP.equity)}**`, `**${n2(sotpPs)}** (unrounded; ${pc1(sotpUp)})`] },
];

const anchor = [
  [`Pantaloons: ${BR.pant.base}x moved to ${segMULT.pant.base}x EBITDA`, rs(part('Pantaloons').note), `Screener trailing EV/EBITDA (leases not in EV): Bata ${n1(P.BATAINDIA.evEbitda)}x, Shoppers Stop ${n1(P.SHOPERSTOP.evEbitda)}x, ABLBL ${n1(P.ABLBL.evEbitda)}x`],
  [`Ethnic: ${BR.eth.base}x moved to ${segMULT.eth.base}x EBITDA`, rs(part('Ethnic').note), 'Motilal Oswal: ₹3,700 cr on ₹390 cr'],
  [`TMRW: ${BR.tmrw.base}x moved to ${segMULT.tmrw.base}x sales, less losses`, rs(part('TMRW').note), `Losses after Sep-27E at ${n1(KE)}%: base ₹${n0(-TMRW_ADJ.base)} cr, bull ₹${n0(-TMRW_ADJ.bull)} cr, bear ₹${n0(-TMRW_ADJ.bear)} cr`],
  [`Luxury: ${BR.oth.base}x moved to ${segMULT.oth.base}x sales`, rs(part('Luxury').note), 'Motilal Oswal 1.5x'],
  ['Minorities', rs(part('Less: ServiceNow').note), `₹${n0(BS.nci)} cr`],
  ['Net debt', rs(part('Less: net debt').note), `Motilal Oswal uses ₹${n0(mo.estimates.sotp.netDebtBn * 100)} cr; ours ₹${n0(ndSep27)} cr`],
];

const derive = [
  ['1. Own forward EV/EBITDA', `Every weekly close from 1-Oct-2025 (the first months after the 22-May-2025 demerger are skipped, as for other new perimeters). EV = market value + net debt incl. leases at the last year-end; EBITDA = the next full year before other income. Median ${n1(EVS.med)}x (25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; ${EVS.n} weeks). Since the ex-date ${n1(EVL.med)}x; since Apr-2026 ${n1(EVH2.med)}x; now ${n1(evNow)}x`, `${n1(EVS.med)}x`],
  ['2. Sector move (same window)', `House retail set, trailing EV/EBITDA on ${ASOF_TXT} vs each peer's own median since 1-Oct-2025: ${USED.map(s => mvTxt(s)).join(', ')}; median ${pc1(secEv)}. Not in the set: ${SENS.map(s => mvTxt(s)).join(', ')} (sensitivity rows); Shoppers Stop ${pc1(evW.SHOPERSTOP)} (excluded: loss-making, distorted series)`, `× ${kEv.toFixed(3)}`],
  ['3. Regime check', `ABFRL's own forward multiple is ${pc1(ownEv)} against its median, more than the peers' ${pc1(secEv)}: a stock-specific de-rating after the Q1FY27 result. The last six months give ${ALT.evH2}x; its own move gives ${ALT.evOwn}x`, 'Flagged, not applied'],
  ['4. Result (nearest half-turn)', `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x`, `**${evMULT.base}x** (bull ${evMULT.bull}x: no sector move; bear ${evMULT.bear}x: 25th percentile, moved)`],
  ['5. Value', `${evMULT.base}x × Sep-28E EBITDA ₹${n0(ebSep)} cr less net debt incl. leases. The engine's cross-check takes net debt at Sep-28E (₹${n0(ndSep)} cr); the sum of the parts takes it at Sep-27E (₹${n0(ndSep27)} cr), the valuation date`, `₹${n0(tpEv(evMULT.base))} (Sep-28E debt); ₹${n0(tpEv27(evMULT.base))} (Sep-27E debt)`],
];

const sensRows = [
  [`**Brokers' multiples as they are (no sector move)**`, `Pantaloons ${BR.pant.base}x, ethnic ${BR.eth.base}x, TMRW ${BR.tmrw.base}x sales, luxury ${BR.oth.base}x sales: what the parts are worth if Motilal Oswal's August multiples still hold after the sector's de-rating. This is our bull-case multiple set on base-case earnings`, `₹${n2(sotpUnmoved)} (${pc1((sotpUnmoved / price - 1) * 100)}; ${rate(sotpUnmoved)})`],
  [`Pantaloons at ${segMULT.pant.base - 1}x / ${segMULT.pant.base + 1}x`, `One turn either side of the moved ${segMULT.pant.base}x`, `₹${n0(sens('Pantaloons', -1))} / ₹${n0(sens('Pantaloons', 1))}`],
  [`Ethnic at ${segMULT.eth.base - 1}x / ${segMULT.eth.base + 1}x`, 'One turn either side', `₹${n0(sens('Ethnic', -1))} / ₹${n0(sens('Ethnic', 1))}`],
  ['TMRW given no value', 'Neither the 0.9x sales nor the loss deduction; ServiceNow still deducted', `₹${n0((SP.equity - part('TMRW').value) / shares)}`],
  ['Put options deducted on top', `The ₹${n0(BS.nciPutLiability)} cr liability to partners deducted in full although the ethnic multiple is already net of their stakes (a double count; the harsh case)`, `₹${n0((SP.equity - BS.nciPutLiability) / shares)}`],
  ['Net debt a year later (Sep-28E)', `₹${n0(ndSep)} cr instead of ₹${n0(ndSep27)} cr: what another year of cash use costs`, `₹${n0((SP.equity - (ndSep - ndSep27)) / shares)}`],
  [`**Whole-company EV/EBITDA, house rule (${evMULT.base}x)**`, `Net debt at Sep-27E, as in the sum of the parts / at Sep-28E, as the engine's cross-check`, `₹${n0(tpEv27(evMULT.base))} (${rate(tpEv27(evMULT.base))}) / ₹${n0(tpEv(evMULT.base))} (${rate(tpEv(evMULT.base))})`],
  ['ABFRL\'s own de-rating instead of the sector\'s', `${ALT.evOwn}x (own multiple ${pc1(ownEv)} vs median); Sep-27E / Sep-28E net debt`, `₹${n0(tpEv27(ALT.evOwn))} / ₹${n0(tpEv(ALT.evOwn))}`],
  ['Last six months', `Median ${n1(EVH2.med)}x since Apr-2026 × peers' six-month move (${pc1(subsets.evH2)}) = ${ALT.evH2}x`, `₹${n0(tpEv27(ALT.evH2))} / ₹${n0(tpEv(ALT.evH2))}`],
  ['Since the ex-date (first months included)', `Median ${n1(EVL.med)}x × peers' move (${pc1(subsets.evListed)}) = ${ALT.evListed}x`, `₹${n0(tpEv27(ALT.evListed))} / ₹${n0(tpEv(ALT.evListed))}`],
  ['Vishal Mega Mart and ABLBL added to the peer set', `Move ${pc1(subsets.evWide)} = ${ALT.evWide}x`, `₹${n0(tpEv27(ALT.evWide))} / ₹${n0(tpEv(ALT.evWide))}`],
  ['Emkay\'s method (DCF, WACC 11.4%, terminal growth 6%)', 'Almost all of its value is terminal value; our DCF at 13.1% and 5.5% is negative', '₹70 (Emkay) vs negative (ours)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: with the sector's de-rating in the multiples the parts add up to ₹${n1(sotpPs)} a share (target {{dcf.tp|inr}}); the brokers' multiples unmoved give ₹${n0(sotpUnmoved)}`,
  blocks: [
    { h: 'How the street values ABFRL' },
    { p: rs(`${D.street.method} P/E cannot be used. We follow the majority of the notes that show their working and value the parts on Sep-28E (half FY28E, half FY29E), with lease liabilities counted as debt so that EV and post-Ind AS EBITDA are consistent, the same treatment as in our ABLBL report. Each broker multiple is then moved by the retail peers' de-rating over the last 12 months (${pc1(secEv)}), as the house rule requires for every base case: the brokers set their multiples in August, when the stock was ~₹61, and listed retailers now trade below their 12-month median multiples.`) },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'On'], wide: [3], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? ' – superseded' : ''}`, s.rating, n0(s.tp), rs(s.method || 'n.d.'), s.year || '–']),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**Sum of the parts: brokers\' segment multiples moved with the sector, leases as debt**', '**Sep-28E**'] },
    ], source: 'Broker notes and press summaries dated on or before 30-Sep-2026 (links in deep.json). Street median = the four standing targets.' } },
    { h: `Our sum of the parts: ₹${n2(sotpPs)} a share, rounded to ₹${V.tp}` },
    { p: `Multiples: ${['pant', 'eth'].map(k => `${k === 'pant' ? 'Pantaloons' : 'ethnic'} ${BR[k].base}x × ${kEv.toFixed(3)} = ${n2(BR[k].base * kEv)}x, nearest half-turn ${segMULT[k].base}x`).join('; ')}; TMRW ${BR.tmrw.base}x × ${kEv.toFixed(3)} = ${n2(BR.tmrw.base * kEv)}x of sales, nearest 0.05x ${segMULT.tmrw.base}x; luxury ${BR.oth.base}x × ${kEv.toFixed(3)} = ${n2(BR.oth.base * kEv)}x, nearest 0.05x ${segMULT.oth.base}x. Bull = the brokers' multiples unmoved. Bear = one step below the brokers' (${BR.pant.bear}x, ${BR.eth.bear}x, ${BR.tmrw.bear}x, ${BR.oth.bear}x), moved the same way.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (Sep-28E; ₹ crore)', head: ['Part', 'Measure', 'Multiple', 'Value (₹ cr)', '₹ per share'], wide: [1], rows: sotpRows, source: `GAM Research. ${n2(shares)} cr shares. Bull and bear multiples in brackets.` } },
    { exhibit: { type: 'table', title: 'Where each multiple comes from', head: ['Part', 'Basis', 'Reference'], wide: [1], rows: anchor, source: 'Motilal Oswal (10-Aug-2026); AR FY26; Screener.in at 30-Sep-2026; GAM Research. ABFRL\'s own trading history cannot be split by segment, so segment multiples are anchored on the one standing note that discloses them and tested against the whole-company house rule below.' } },
    { h: `Cross-check: one multiple for the whole company (${evMULT.base}x on the house rule)` },
    { exhibit: { type: 'table', title: 'Deriving the whole-company multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Step', 'Evidence', 'Result'], wide: [1], rows: derive, source: `Screener.in weekly prices and peer EV/EBITDA series to ${ASOF_TXT}; company accounts; GAM estimates` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since the demerger: median ${n1(EVS.med)}x since Oct-2025, ${n1(evNow)}x now`, unit: 'EV incl. leases ÷ next full-year EBITDA (x)', x: fwdEvAll.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEvAll.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `House rule: ${evMULT.base}x`, color: '#cf8f1f' }, { v: EVS.med, text: `Median since Oct-25: ${n1(EVS.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; reported FY26 EBITDA; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case); our DCF is negative and not shown', x: ['Sum of the parts (target)', 'Brokers\' multiples unmoved', 'EV/EBITDA, Sep-27E debt', 'EV/EBITDA, Sep-28E debt', 'Own de-rating row', 'Emkay / Axis', 'Motilal Oswal', 'Ambit', 'Share price'], series: [{ name: 'Value', values: [Math.round(sotpPs * 10) / 10, Math.round(sotpUnmoved), Math.round(tpEv27(evMULT.base)), Math.round(tpEv(evMULT.base)), Math.round(tpEv27(ALT.evOwn)), em.tp, mo.tp, 25, price], fmt: 'inr' }], labels: 'all', highlight: 'Sum of the parts (target)', source: 'GAM Research; broker notes as dated' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], wide: [2], rows: [
      ['**Sum of the parts**', '**Target**', `EV ₹${n0(evSotp)} cr less net debt incl. leases ₹${n0(ndSep27)} cr (Sep-27E)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA (whole company)', 'Cross-check', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x) × Sep-28E EBITDA ₹${n0(ebSep)} cr less net debt ₹${n0(ndSep)} cr (Sep-28E)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `FCFF after capex and new leases (untaxed: accumulated losses), cost of capital ${n1(V.wacc)}%, terminal growth ${n1(V.terminalGrowth)}%`, 'negative ({{dcf.blend.methods.2.value|num}})', 'n.m.', '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded to ₹5)**', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**The rating depends on one choice, so here are the three values.** (1) Parts on the brokers' multiples moved with the sector (our base): ₹${n2(sotpPs)}, ${pc1(sotpUp)}, ${rate(sotpPs)}. (2) Parts on the brokers' multiples as they are: ₹${n2(sotpUnmoved)}, ${pc1((sotpUnmoved / price - 1) * 100)}, ${rate(sotpUnmoved)}. (3) One multiple for the whole company on the house rule (${evMULT.base}x): ₹${n0(tpEv27(evMULT.base))} with net debt at Sep-27E (${rate(tpEv27(evMULT.base))}) and ₹${n0(tpEv(evMULT.base))} with net debt a year later (${rate(tpEv(evMULT.base))}). We use (1) because the house rule puts the sector move in every base case and because it sits between the other two: the moved parts are ${n1(evSotp / ebSep)}x group EBITDA against ${evMULT.base}x on the whole-company rule. **Margins are thin both ways:** HOLD starts at ₹${n2(holdAt)}, ₹${n2(holdAt - sotpPs)} a share above our value, about ${n2((holdAt - sotpPs) / pantTurn)} of a turn on Pantaloons' multiple (one turn is ₹${n1(pantTurn)} a share). Unrounded, ₹${n2(sotpPs)} is ${pc1(sotpUp)}; the unrounded value is a fraction below the ₹42.50 midpoint, so it rounds down to ₹${V.tp}; had it rounded up to ₹45 the target would read as a HOLD at −3%. Read the rating off the unrounded value, which is a SELL either way. Net debt rises ~₹${n0(ndSep - ndSep27)} cr a year on our numbers (~₹${n0((ndSep - ndSep27) / shares)} a share), and the DCF is negative (on the engine's fade, free cash flow after new leases stays negative until FY35E).` },
    { exhibit: { type: 'table', title: 'Sensitivities and views we did not put in the base', head: ['View', 'What it changes', 'Value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets and the own de-rating are shown, not added to the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} TMRW loss deduction ₹${n0(-TMRW_ADJ.bull)} cr.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue ₹${F.sales.map(n0).join(' / ')} cr; EBITDA margin ${n1(F.ebitdaMargin[0])}% → ${n1(F.ebitdaMargin[2])}%; TMRW breaks even in FY30E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} TMRW loss deduction ₹${n0(-TMRW_ADJ.bear)} cr.`],
    ], source: 'GAM Research. The range is wide because equity is a thin slice: an enterprise value of ₹' + n0(evSotp) + ' cr carries ₹' + n0(ndSep27) + ' cr of net debt and leases.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28E-FY39E)', neg(V.pvExplicit)], ['Present value of terminal value', neg(V.pvTv)], ['Enterprise value', neg(V.ev)],
      ['Less: net debt including lease liabilities (Mar-27E)', neg(V.netCash)], ['Equity value', neg(V.equity)], { hl: true, cells: ['**Value per share**', `**${neg(V.perShare)}**`] },
    ], source: `GAM Research. FCFF after cash capex and new leases; leases treated as debt; beta ${AJ.dcf.beta}; discount rate ${n1(V.wacc)}%; margin fades to ${AJ.dcf.fadeMarginTo}% and capex incl. leases to ${AJ.dcf.fadeCapexPctTo}% of sales. A negative value means the forecast cash flows, after paying for new stores, do not cover the debt and leases; it is a warning about cash, not a price. Value per share here is at Mar-27E; rolled forward six months at the cost of capital it is the ${neg(mv('dcf').value)} shown in the cross-check table.` } },
    { exhibit: { type: 'table', title: 'Listed retail peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'Revenue, last FY (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'Median EV/EBITDA since Oct-25', 'EV/EBITDA vs median', 'Six-month move', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ABFRL' ? '**ABFRL**' : shortName(p.symbol) + (SENS.includes(p.symbol) ? ' (sensitivity)' : p.symbol === 'SHOPERSTOP' ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', medEv[p.symbol] != null ? n1(medEv[p.symbol]) : '–', evW[p.symbol] != null ? pc1(evW[p.symbol]) : '–', evH[p.symbol] != null ? pc1(evH[p.symbol]) : '–', p.roe != null ? n1(p.roe).replace('-', '−') + '%' : '–']), source: 'Screener.in, frozen at 30-Sep-2026 (trailing EV/EBITDA; Screener\'s EV excludes lease liabilities, so ABFRL\'s row differs from our own lease-inclusive multiple). P/E is not shown: ABFRL is loss-making.' } },
  ],
};

module.exports = { street, valuation };
