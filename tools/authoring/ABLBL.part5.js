// ABLBL report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA, leases as debt; multiple = own forward
// EV/EBITDA median since 1-Oct-2025 x the retail peers' same-window move; P/E and DCF cross-checks; scenarios; peers).
const X = require('./ABLBL.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, EVS, EVL, EVH2, PES, PEL, PEH2, evW, peW, evL, evH, medEv, medPe, secEv, secPe, kEv, kPe, subsets,
  ownEv, ownPe, P, PEERS, USED, APP, shortName, evMULT, MULT, ALT, ebSep, ndSep, epsSep, tpEv, tpPe, rating, ST, mo, hs, medTp, ASOF_TXT,
  troughYears, evSepNow, peSepNow, fwdEvAll, shares, CF } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const rowEv = (label, m, what) => [label, what, `${m}x → ₹${n0(tpEv(m))}`];
const mvTxt = (s, d = evW) => `${shortName(s)} ${d[s] == null ? 'n/a' : pc1(d[s])}`;
const EXCL = Object.keys(D.peers.excluded).filter(s => s !== 'ABLBL');
const appUsed = APP.filter(s => evW[s] != null);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three standing targets (₹${ST.filter(s => !s.pre).map(s => s.tp).sort((a, c) => a - c).join(', ₹')}), median ₹${n0(medTp)}, all above the share price`,
  blocks: [
    { p: rs(`Three broker targets were standing on ${ASOF_TXT}: ${ST.filter(s => !s.pre).map(s => `${s.broker} ${s.rating} ₹${s.tp} (${shortDate(s.date)})`).join('; ')}. The median, ₹${n0(medTp)}, is ${pc((medTp / price - 1) * 100)} above the ₹${n1(price)} close. Every target has been cut since listing: HSIE from ₹180 (Sep-2025), Emkay from ₹170 (Nov-2025), MOSL from ₹120 to ₹110 to ₹105. ${D.street.method} No dated consensus on or before ${ASOF_TXT} was found.`) },
    { p: rs(`MOSL's thesis: ${mo.thesis} HSIE's: ${hs.thesis}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

const sensRows = [
  rowEv('Since listing (listing months included)', ALT.evListed, `Median ${n1(EVL.med)}x from 23-Jun-2025 × the peers' move against their medians over the same window (${pc1(subsets.evListed)})`),
  rowEv('**Last six months (regime-break flag)**', ALT.evH2, `Median ${n1(EVH2.med)}x since 1-Apr-2026 × the peers' six-month move (${pc1(subsets.evH2)}: ${USED.map(s => mvTxt(s, evH)).join(', ')})`),
  rowEv('Vishal Mega Mart added', ALT.evVmm, `Move ${pc1(subsets.evVmm)} (VMM ${pc1(evW.VMM)})`),
  rowEv(`Apparel sub-set (${appUsed.map(shortName).join(', ')})`, ALT.evApp, `Move ${pc1(subsets.evApp)}: ${appUsed.map(s => mvTxt(s)).join(', ')}`),
  rowEv('Retail set without Trent', ALT.evExTrent, `Move ${pc1(subsets.evExTrent)}`),
  rowEv('ABLBL\'s own de-rating instead of the sector\'s', ALT.evOwn, `ABLBL's trailing EV/EBITDA is ${pc1(ownEv)} vs its median since Oct-2025, against ${pc1(secEv)} for peers`),
  rowEv('No sector move (bull multiple)', evMULT.bull, `${n1(EVS.med)}x on base EBITDA`),
  ['P/E since listing', `Own forward P/E ${n1(PEL.med)}x × peers' move (${pc1(subsets.peListed)})`, `${ALT.peListed}x → ₹${n0(tpPe(ALT.peListed))}`],
  ['P/E, last six months', `Own forward P/E ${n1(PEH2.med)}x × peers' move (${pc1(subsets.peH2)})`, `${ALT.peH2}x → ₹${n0(tpPe(ALT.peH2))}`],
  rowEv('MOSL\'s Lifestyle multiple on the whole company', 8, 'MOSL values Lifestyle Brands at 8x post-Ind AS EBITDA and Emerging Business at 1x sales; 8x on all our EBITDA ignores the extra value MOSL gives Emerging Business'),
  ['Street pre-Ind AS multiples (MOSL ~15x, HSIE 18x)', 'Need pre-Ind AS EBITDA, which our model does not carry (rent is not in our EBITDA)', 'not applied'],
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E off a low, one-off-hit base`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const derive = [
  ['1. Own forward EV/EBITDA (base)', `Listed 23-Jun-2025 (record date 22-May-2025). Recently-listed rule: we skip the listing months and use every weekly close from 1-Oct-2025 (12 months). EV = market value (122.05 cr shares) + net debt including leases at the start of the forward year; EBITDA = the next full year (FY26 reported, then our FY27-28E). Median ${n1(EVS.med)}x (25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; ${EVS.n} weeks). Since listing ${n1(EVL.med)}x; since Apr-2026 ${n1(EVH2.med)}x`, `${n1(EVS.med)}x`],
  ['2. Sector move (same window)', `House retail set (as for DMart and Vedant Fashions): trailing EV/EBITDA on ${ASOF_TXT} vs each peer's own median since 1-Oct-2025: ${USED.map(s => mvTxt(s)).join(', ')}; median ${pc1(secEv)}. Excluded: ${rs(EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(';')[0].split(' (')[0]})`).join('; '))}`, `× ${kEv.toFixed(3)}`],
  ['3. Trough test', `Our FY27E and FY28E EBITDA and EPS are above FY26; ${troughYears.length ? 'trough years: ' + troughYears.join(', ') : 'no trough year in the window'}`, 'No adjustment'],
  ['4. Regime break (1-Dec decision)', `ABLBL's trailing EV/EBITDA is ${pc1(ownEv)} vs its own median since Oct-2025 (P/E ${pc1(ownPe)}), against ${pc1(secEv)} for peers: a stock-specific de-rating. The last six months give ${ALT.evH2}x (₹${n0(tpEv(ALT.evH2))}); its own move gives ${ALT.evOwn}x (₹${n0(tpEv(ALT.evOwn))})`, 'Flagged, not applied'],
  ['5. Peers', `Peer median trailing EV/EBITDA ${n1(X.medOf(USED.map(s => P[s].evEbitda)))}x; ABLBL ${n1(P.ABLBL.evEbitda)}x on Screener (FY26, leases in EBITDA but not in EV), ${n1(evSepNow)}x on our Sep-28E with leases as debt`, 'Lowest in the set'],
  ['6. Result (nearest half-turn)', `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr**`],
  ['7. Bull / bear', `Bull: no sector move (${n1(EVS.med)}x). Bear: 25th percentile, moved (${n1(EVS.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EV/EBITDA (leases as debt) gives {{dcf.tp|inr}}; the market pays ${n1(evSepNow)}x`,
  blocks: [
    { h: 'How the street values ABLBL' },
    { p: 'Every broker whose method we could read uses EV/EBITDA, as a sum of the parts, on pre-Ind AS EBITDA (after rent). Our model\'s EBITDA is post-Ind AS (before the rent on capitalised leases), so we use EV/EBITDA with lease liabilities counted as debt in EV, which keeps EV and EBITDA consistent. It is applied to Sep-28E EBITDA (half FY28E, half FY29E). Recently listed: there is no long history, so the multiple comes from ABLBL\'s own 12 months, moved by the peers over the same months (the HYUNDAI / HDBFS / NSDL precedent).' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [3, 6], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? ' – superseded' : ''}`, s.rating, n0(s.tp), rs(s.method || 'n.d.'), s.multiple || '–', s.year || '–', rs(s.thesis || '–')]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA, post-Ind AS, leases as debt**', `**${evMULT.base}x**`, '**Sep-28E**', 'Double-digit growth back and margins rising; the price already discounts the de-rating'] },
    ], source: 'MOSL (3-Aug-2026, 15-Jul-2026, 10-May-2026); HSIE (4-Aug-2026, 2-Sep-2025); Emkay (10-May-2026, 6-Nov-2025; method from press summaries). Street median = the three standing targets.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derive, source: `Screener.in weekly prices and peer EV/EBITDA series to ${ASOF_TXT}; company accounts; GAM estimates for FY27-28E` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: median ${n1(EVS.med)}x since Oct-2025; our ${evMULT.base}x`, unit: 'EV incl. leases ÷ next full-year EBITDA (x)', x: fwdEvAll.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEvAll.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }, { v: EVS.med, text: `Median since Oct-25: ${n1(EVS.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; reported FY26 EBITDA; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Last six months', 'Own de-rating', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), tpEv(ALT.evH2), tpEv(ALT.evOwn), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research; MOSL; HSIE; Emkay' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr less net debt incl. leases ₹${n0(ndSep)} cr`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF after capex and new leases, cost of capital {{dcf.ke|n1}}%, g {{dcf.terminalGrowth|n1}}%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E gives ₹${n0(mv('pe').value)}: own forward P/E median ${n1(PES.med)}x since Oct-2025, moved by the peers' ${pc1(secPe)} to ${MULT.base}x on Sep-28E EPS of ₹${n1(epsSep.base)}. It agrees with EV/EBITDA because it is the same window. The DCF gives only ₹${n0(mv('dcf').value)}: once new store leases (₹${n0(X.C.leasesFY26.rouAdditions)} cr of right-of-use additions in FY26) are treated as capex, free cash flow is thin (₹${n0(X.fcfAfterLeases('FY26'))} cr in FY26 after leases and interest), and a fade to a 17.5% margin and 7% growth at a {{dcf.ke|n1}}% cost of capital does not justify today's price. The market, the brokers and our multiple all value ABLBL on profit, not on cash after leases; if lease-funded growth does not convert to cash, the DCF is the warning.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, peer sub-sets, other windows, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${evMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMULT.base}x Sep-28E EBITDA.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${evMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt including lease liabilities', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. FCFF after cash capex and new leases; leases treated as debt; beta 1.0; discount rate ${n1(V.wacc)}%. The 12-month value is rounded to the nearest ₹10 (as is the grid below); unrounded it is ₹${n0(mv('dcf').value)}, the figure used in the cross-check table.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed retail and apparel peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'Median EV/EBITDA since Oct-25', 'EV/EBITDA vs median', 'P/E vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ABLBL' ? '**ABLBL**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? (p.symbol === 'VMM' ? ' (sensitivity)' : ' (excluded)') : !USED.includes(p.symbol) ? ' (apparel sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', medEv[p.symbol] != null ? n1(medEv[p.symbol]) : '–', evW[p.symbol] != null ? pc(evW[p.symbol]) : '–', peW[p.symbol] != null ? pc(peW[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (EV/EBITDA does not count leases as debt); medians of weekly points since 1-Oct-2025. ABLBL standalone; its P/E here (${n1(P.ABLBL.pe)}x) is on the last four quarters' EPS to Jun-2026, so it differs from the ${n1(price / X.A.eps[X.b])}x on FY26 EPS in the cover table.` } },
  ],
};

module.exports = { street, valuation };
