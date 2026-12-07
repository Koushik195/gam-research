// Aditya Infotech report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple from the stock's own one-year-
// forward P/E since 1-Oct-2025 x the same-window move of the widened EMS + appliances peer set; EV/EBITDA and DCF cross-checks).
const X = require('./CPPLUS.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, sd, price, mv, OWN, OWNL, OWNB, OWNH1, FMH, EVS, sector, sectorEv, sectorB, sectorL, SUB, k, kEv, drW, evW, medW, P, USED, EXCL, shortName,
  MULT, ALT, evMULT, epsSep, tpAt, rating, ST, latest, medTp, ASOF_TXT, trailPe, medOf, qipPerShare } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const drTxt = s => `${shortName(s)} ${pc1(drW[s])} (${n1(P[s].pe)}x vs ${n1(medW[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys after the Q4 results; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Two brokers had a view standing on ${ASOF_TXT} that post-dates the FY26 results: Motilal Oswal (Buy, ₹4,200, initiated 19-Aug-2026, 50x FY28E EPS of ₹83.9) and ICICI Securities (Buy, ₹3,100, 28-May-2026, a DCF that implies ~48x FY28E). The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); the S&P Global consensus at end-July was ₹3,517 from five analysts. IIFL's ₹1,751 (Jan-2026) is the only IIFL note we found; IIFL and ICICI Securities were the book-runners on the Sep-2026 QIP. At ₹${n0(price)} the stock was ${pc((price / 4200 - 1) * 100)} vs MOSL's target and ${pc((price / 3100 - 1) * 100)} vs ICICI Securities'. Both brokers agree on the story (STQC, share gains, localisation) and value the stock on **P/E on FY28E EPS** at 48-50x.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Company filings and broker notes as cited; GAM Research' } },
  ],
};

const sens = [
  ['Post-break window: since 1-Apr-2026 (after the re-rating)', `Own median ${n1(OWNB.med)}x × the used peers' move against their medians over the same six months (${pc1(sectorB)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Since listing (IPO weeks included)', `Own median ${n1(OWNL.med)}x since 5-Aug-2025 × same-window move (${pc1(sectorL)}) → ${ALT.listing}x`, n0(tpAt(ALT.listing))],
  ['EMS peers only (PG Electroplast, Kaynes, Syrma)', `${pc1(SUB.ems)} → ${ALT.ems}x`, n0(tpAt(ALT.ems))],
  ['Appliance and electrical peers only', `${pc1(SUB.appl)} → ${ALT.appl}x`, n0(tpAt(ALT.appl))],
  ['LG Electronics India added (listed Oct-2025)', `${pc1(SUB.withLG)} → ${ALT.withLG}x`, n0(tpAt(ALT.withLG))],
  ['Dixon added as reported (its EPS carries gains on Aditya shares)', `${pc1(SUB.withDixon)} → ${ALT.withDixon}x`, n0(tpAt(ALT.withDixon))],
  ['All eleven names (excluded names included)', `${pc1(SUB.allSet)} → ${ALT.allSet}x`, n0(tpAt(ALT.allSet))],
  ['Street multiples on our EPS', `50x (MOSL) / 48x (ICICI Securities, implied) on our Sep-28E EPS of ₹${n2(epsSep.base)}`, `${n0(tpAt(ALT.mosl))} / ${n0(tpAt(ALT.isec))}`],
  ['Adding the QIP cash the engine leaves out (EV/EBITDA and DCF only)', `~₹1,470 cr net ÷ 12.26 cr shares`, `+${n0(qipPerShare)} a share`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Aditya Infotech' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ', stale'}`, s.rating, n0(s.tp), s.method, s.multiple ? s.multiple + 'x' : '–', s.year || '–', s.multiple ? n0(tpAt(+s.multiple)) : '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A real brand that won a protected market; the house rule pays the multiple the stock traded at before the 2026 re-rating'] },
    ], source: 'MOSL initiation (read); ICICI Securities via Trendlyne listing and Whalesbook (1-Jun-2026); IIFL via MarketScreener headline. n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', `Listed 5-Aug-2025 at ₹675 (IPO subscribed 59x). The first two months are skipped as IPO-premium months (JSW Cement precedent): window 1-Oct-2025 to ${ASOF_TXT}, every weekly close plus the 30-Sep NSE close (${OWN.n} points)`, 'Twelve months'],
      ['2. Own forward P/E', `Price ÷ next full-year EPS (our FY27E to Mar-2026, FY28E after): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x. House forwardMedian (every 5th week) ${n1(FMH.median)}x`, `**Starting point: ${n1(OWN.med)}x**`],
      ['3. Trough years, one-offs', 'None in the window: forward years are FY27E and FY28E (no exceptional items). The FY25 AIL Dixon gain falls outside it', 'No exclusions'],
      ['4. Turnaround or regime break?', `Not a turnaround (EPS positive and rising). A regime break: the median was ${n1(OWNH1.med)}x from Oct-2025 to Mar-2026 and ${n1(OWNB.med)}x since Apr-2026, after the May-2026 guidance raise. 1-Dec decision: publish on the rule, show the post-break window`, 'Flag; see sensitivities'],
      ['5. Sector move (same 12 months)', `No listed Indian surveillance peer; MOSL benchmarks against EMS and consumer-durable names, so we use the house EMS set widened with appliances (DIXON/PGEL precedent): ${USED.map(drTxt).join('; ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s].split(':')[0])})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['6. Growth vs the street', 'The street\'s 48-50x FY28E assumes the share gains and 15-16% margins last', 'No adjustment (§7c); see sensitivities'],
      ['7. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Aditya ${n1(trailPe)}x on trailing EPS (₹${n2(X.trailEps)}), ${n1(X.fwdNow)}x our FY28E`, 'Far above peers on trailing; growth explains part'],
      ['8. Returns', 'ROE ~30% (FY27-28E) vs a 12.5% cost of equity', 'Justifies a premium, but §7c: not added'],
      ['9. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['10. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices to ${ASOF_TXT}; NSE close 30-Sep-2026; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag (house rule: publish on the rule as written, show the post-break window as a sensitivity).** Aditya Infotech's forward P/E has had two regimes in its short life: 23-32x from listing to March 2026, when the market priced it as a distributor that had caught a lucky break, and 40-51x from April 2026, after FY26 margins and the guidance raise showed the gains were sticking. The 12-month median (${n1(OWN.med)}x) sits mostly in the first. Since 1-Apr-2026 the median is ${n1(OWNB.med)}x; with the same-window peer move (${pc1(sectorB)}) that gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))} (HOLD territory), close to the street. We publish the rule's ${MULT.base}x and flag that the target assumes the market goes back to the multiple it paid before the re-rating.` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWNH1.med)}x to Mar-2026, ${n1(OWNB.med)}x since`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Median ${n1(OWN.med)}x → our ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices from listing (window from 1-Oct-2025); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-break window', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.postBreak), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr plus model net cash', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research. EV/EBITDA and DCF exclude the Sep-2026 QIP cash (engine gap): add ~₹' + n0(qipPerShare) + ' a share to each.' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus model net cash) gives ₹${n0(mv('ev').value)}, ~₹${n0(mv('ev').value + qipPerShare)} with the QIP cash: ${evMULT.base}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA over the same window, moved by the peers' EV/EBITDA change (${pc1(sectorEv)}), so it shares the P/E's regime problem. The DCF gives ₹${n0(mv('dcf').value)} (~₹${n0(mv('dcf').value + qipPerShare)} with the QIP cash) at a ${n1(V.ke)}% cost of equity: working capital absorbs most of the cash the business earns, and a 15% margin on 10-18% growth does not support ${n1(X.sepNow)}x Sep-28E EPS unless growth stays far higher for far longer.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, own windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash (debt) at Mar-27, excl. QIP cash', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net cash, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed EMS, appliance and electrical peers (moves vs medians since 1-Oct-2025)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 12-month median', 'EV/EBITDA (x)', 'EV/EBITDA vs median', 'ROE'], rows: X.PEERS.map(p => [p.symbol === 'CPPLUS' ? '**Aditya Infotech**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'LGEINDIA' ? ' (sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', evW[p.symbol] != null ? pc(evW[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Aditya's market value is on Screener's post-QIP share count. Dixon's trailing P/E includes gains on its Aditya stake.` } },
  ],
};

module.exports = { street, valuation };
