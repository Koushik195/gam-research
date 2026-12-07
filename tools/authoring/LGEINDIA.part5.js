// LG Electronics India report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's
// own forward P/E from 1-Jan-2026, after the listing-premium quarter, and the appliance and electrical peers' move over the
// same window; EV/EBITDA and DCF cross-checks; scenarios; peers).
const X = require('./LGEINDIA.ctx');
const { D, F, V, S, n0, n1, n2, pc, pc1, price, mv, PEW, PEL, PEIPO, PEA, FM, sectorW, sectorWAll, sectorWxW, sector5, sector5All, sectorL, k, drW, dr5, P, PEERS, USED, EXCL, shortName,
  MULT, ALT, epsSep, evMed, evMULT, rest, ttmEbitda, ebitdaSep28, rating, ST, latest, medTp, ASOF, ASOF_TXT, LISTED, WIN, ISSUE, medOf, half, trailPe, pxIpo, pxWin, withEps } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);
const drTxt = s => `${shortName(s)} ${pc1(drW[s])}`;
const ownTrail = S.charts.pe['Price to Earning'].filter(([d, x]) => d >= WIN && d <= ASOF && x > 0).map(x => x[1]);
const ownTrailMed = medOf(ownTrail), ownMove = (trailPe / ownTrailMed - 1) * 100;
const peerPe = medOf(USED.map(s => P[s].pe));
const pl = ST.find(s => s.broker === 'PL Capital'), ic = ST.find(s => s.broker === 'ICICI Direct');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: six Buys and one Hold after Q1; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Brokers initiated at listing in October 2025 with targets of ₹1,800-2,050, cut numbers after the weak Q3 and Q4FY26, and raised them again after Q1FY27. Of the seven houses whose post-Q1 views we found, six rate the stock Buy or equivalent and one (PL Capital) moved to Hold "due to the recent run-up". Targets run from ₹1,723 to ₹2,040; the median is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n2(price)}). Every house that shows its method uses **P/E on FY28E or Jun-28E EPS**, at 45x (Motilal Oswal, Elara, PL) to 48-50x (Nuvama, ICICI Direct, Emkay). Before the results, a 17-Jun-2026 press round-up put the average of 17 analysts' targets at ₹1,865.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const ourAt = s => { const m = String(s.multiple).match(/(\d+(?:\.\d+)?)x/); return s.method === 'P/E' && m ? tpAt(+m[1]) : '–'; };
const sens = [
  ['Whole period since listing (IPO-premium months kept)', `Own forward median ${n1(PEL.med)}x × peers' move since ${sd(LISTED)} (${pc1(sectorL)}) → ${ALT.listing}x`, tpAt(ALT.listing)],
  ['Sector move on all six peers (Voltas and Crompton included)', `${pc1(sectorWAll)} instead of ${pc1(sectorW)} → ${ALT.allSix}x`, tpAt(ALT.allSix)],
  ['Sector move without Whirlpool', `${pc1(sectorWxW)} (Havells, Blue Star, Polycab) → ${ALT.exWhirl}x`, tpAt(ALT.exWhirl)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(PEW.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
  ['LG\'s own move instead of the sector\'s (not allowed by §7c)', `Trailing P/E ${n1(trailPe)}x vs ${n1(ownTrailMed)}x median since January (${pc1(ownMove)})`, tpAt(half(PEW.med * (1 + ownMove / 100)))],
  ['Street multiple on our EPS', '45x (Motilal Oswal, Elara, PL) on our Sep-28E EPS', tpAt(45)],
  ['Our multiple on street EPS', `${MULT.base}x on FY28E EPS of ₹${n1(pl.eps.FY28E)} (PL) / ₹${n1(ic.eps.FY28E)} (ICICI Direct)`, `${n0(MULT.base * pl.eps.FY28E)} / ${n0(MULT.base * ic.eps.FY28E)}`],
  ['Growth or returns premium', `EPS growth ~${Math.round(X.epsCagrFwd)}% a year FY26-29E is a recovery from a weak base; ROE is falling as cash builds`, 'not applied'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values LG Electronics India' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.current ? '' : ' – before Q1FY27'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', ourAt(s), rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A strong franchise; margins recover to ~12%, not beyond; Sri City costs before it pays; the price assumes more'] },
    ], source: 'ICICI Direct and PL Capital (reports read); Motilal Oswal, Elara, Emkay (report summaries); Nuvama, CLSA, Jefferies, JM Financial, Nomura, JP Morgan, Morgan Stanley, Goldman Sachs (press reports); n.d. = method not disclosed. Sources and dates in the research file.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window', `Listed ${sd(LISTED)} at ₹1,710-1,715, 50% above the ₹${n0(ISSUE)} issue price. The listing quarter (to 31-Dec-2025) averaged ₹${n0(pxIpo)} and a forward P/E of ${n1(PEIPO.med)}x, above the median of every later month (43-48x); we skip it as IPO premium (ANTHEM and MANKIND precedent). That leaves 1-Jan-2026 to ${ASOF_TXT}: nine months, ${PEW.n} daily closes. Twelve months of post-premium history do not exist yet, so the window is shorter than the 12 months used for HYUNDAI and the sector is measured over the same nine months`, 'Window: 1-Jan-2026 to 30-Sep-2026'],
      ['2. Own forward P/E (used)', `Price ÷ next full-year EPS (FY27E to Mar-2026, FY28E from Apr-2026, our estimates): median ${n1(PEW.med)}x, 25th-75th percentile ${n1(PEW.p25)}-${n1(PEW.p75)}x, range ${n1(PEW.min)}-${n1(PEW.max)}x; no trough years. House forwardMedian (every 5th close): ${n1(FM.median)}x. Since listing: ${n1(PEL.med)}x; Apr-Sep 2026 only: ${n1(PEA.med)}x`, `**Starting point: ${n1(PEW.med)}x**`],
      ['3. One-offs', 'The labour-code charge and one-time tax fall in FY26, which is never the forward year inside the window', 'No adjustment'],
      ['4. Sector move (same window)', `Appliance and electrical peers' trailing P/E on ${ASOF_TXT} vs their medians since 1-Jan-2026: ${USED.map(drTxt).join(', ')}; median ${pc1(sectorW)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${pc1(drW[s])}; ${rup(D.peers.excluded[s].split(':')[0]).replace('-₹', '−₹')})`).join('; ')}; with them ${pc1(sectorWAll)}. Against five-year medians (shown only) the four are ${pc1(sector5)}. LG itself is not used`, `× ${k.toFixed(3)}`],
      ['5. Growth vs the street', `The street's 45-50x comes with higher EPS (FY28E ₹${n1(pl.eps.FY28E)}-44 vs our ₹${n2(F.eps[1])})`, 'No adjustment (§7c); see sensitivity'],
      ['6. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; LG ${n1(P.LGEINDIA.pe)}x trailing on a depressed year, with ROE of 25% against 7-25% for the peers`, 'LG already trades above peers: no extra signal'],
      ['7. Result (nearest half-turn)', `${n1(PEW.med)}x × ${k.toFixed(3)} = ${n1(PEW.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(PEW.med)}x). Bear: 25th-percentile forward P/E with the move (${n1(PEW.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in daily prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E: listing quarter ${n1(PEIPO.med)}x (skipped); median since January ${n1(PEW.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdPe.map(x => sd(x[0])), maxTicks: 6, series: [{ name: 'Forward P/E', values: X.fwdPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in daily prices; FY27-28E EPS GAM estimates (the step in Apr-2026 is the switch from FY27E to FY28E EPS)' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: ${evMULT.base}x is LG's ${n1(evMed)}x median trailing EV/EBITDA since January, moved by the same ${pc1(sectorW)} and restated from trailing (₹${n0(ttmEbitda)} cr in the year to Jun-26) to Sep-28E EBITDA (× ${rest.toFixed(3)}). It is lower than the P/E value because depreciation is still small today: the market's EV/EBITDA has not yet met the Sri City charge that our EPS already carries. The DCF gives ₹${n0(mv('dcf').value)}, about half the share price, at a ${n1(V.ke)}% cost of equity and 6% terminal growth with the margin held at 12%. A DCF rarely supports a 45x stock; it says that well over half of today's price is growth beyond FY29 that must arrive on schedule. Neither cross-check argues for a higher target.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own moves, sub-windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, with the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. No debt, so the cost of equity is the discount rate.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed appliance and electrical peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Jan-26', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'LGEINDIA' ? '**LG Electronics India**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : pc(ownMove), dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Excluded from the sector move: Voltas (trough earnings) and Crompton (FY26 loss). Havells and Polycab are mainly electrical goods and cables.` } },
  ],
};

module.exports = { street, valuation };
