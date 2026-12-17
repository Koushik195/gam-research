// Blue Dart Express report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA, leases in net debt; multiple = own
// forward EV/EBITDA median since 1-Apr-2021 x the logistics peers' five-year move; P/E and DCF cross-checks; regime-break flag; peers).
const X = require('./BLUEDART.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, EVS, EV12, EVPOST, EVT, OWN, OWNREP, OWN12, POST, FM, byFY, fwdEv, secEv, secPe, kEv, kPe, ev5, pe5, ev12, evB, evT,
  subsets, ownEv, P, PEERS, USED, EXCL, medEv, shortName, evMULT, MULT, ALT, ebSep, ndSep, epsSep, tpEv, tpPe, rating, ST, mo, em, medTp, ASOF_TXT, troughYears, ebTrough, evSepNow, sepNow, SHARES } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = (s, d = ev5) => `${shortName(s)} ${pc1(d[s])}`;
const rowEv = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpEv(mult))}`];
const rowPe = (label, mult, what) => [label, what, `${mult}x P/E → ₹${n0(tpPe(mult))}`];
const moImplied = (mo.tp * SHARES - F.treasury[1]) / F.ebitda[1]; // MOSL's target as a multiple of our consolidated FY28E EBITDA
const WHY = { TCIEXP: 'Screener multiples blank before 26-May-2023: no five-year median', DELHIVERY: 'loss-making FY21-24, listed May-2022', MAHLOG: 'losses in FY24-25, trailing P/E up to 663x', ALLCARGO: 'distorted: EPS ₹9.4 in FY22, ₹0.05 in FY26', GATI: 'no Screener page' };
const emEb = s => em.revenue[s] * em.ebitdaMarginPct[s] / 100;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two post-Q1 notes, MOSL Buy ₹${n0(mo.tp)} and Emkay Add ₹${n0(em.tp)}; median ₹${n0(medTp)}`,
  blocks: [
    { p: rs(`Two broker notes published after the Q1FY27 results could be found and read in full: Motilal Oswal (Buy, ₹${n0(mo.tp)}, 15x FY28E standalone EV/EBITDA; cut from ₹7,900) and Emkay Global (Add, ₹${n0(em.tp)}, DCF, which it says implies 11x FY28E EV/EBITDA and 31x P/E; raised from ₹5,450). The street median is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. ${D.consensus.note} ${D.street.methodSummary}`) },
    { p: rs(`**MOSL:** ${mo.thesis} **Emkay:** ${em.thesis}`) },
    { p: `**Standalone vs consolidated.** MOSL values standalone EBITDA, where the airline's ACMI charge is an operating cost (FY28E margin ${mo.ebitdaMarginPct.FY28E}% vs ~16% consolidated). Its ₹${n0(mo.tp)} equals ~${n1(moImplied)}x our consolidated FY28E EBITDA (our arithmetic, using our FY28E net debt). Emkay's FY28E consolidated EBITDA is ~₹${n0(emEb('FY28E'))} cr vs our {{F.ebitda.1|num}} cr. Both brokers therefore pay 11-12x FY28E consolidated EBITDA.` },
  ],
};

const sensRows = [
  rowEv('**Post-break window (regime-break flag):** own forward EV/EBITDA since 1-Apr-2025', ALT.evPost, `Median ${n1(EVPOST.med)}x since Apr-2025 × the same peers' move against their medians since Apr-2025 (${pc1(subsets.evPost)}: ${USED.map(s => mvTxt(s, evB)).join(', ')})`),
  rowEv('**Last 12 months**', ALT.ev12, `Median ${n1(EV12.med)}x since Oct-2025 × the peers' 12-month move (${pc1(subsets.ev12)}: ${USED.map(s => mvTxt(s, ev12)).join(', ')})`),
  rowEv('Blue Dart\'s own de-rating instead of the sector\'s', ALT.evOwn, `Blue Dart's trailing EV/EBITDA is ${pc1(ownEv)} vs its own five-year median`),
  rowEv('TCI Express added, on its window since 26-May-2023', ALT.evTci, `Own median ${n1(EVT.med)}x since May-2023 × move ${pc1(subsets.evTci)} (${[...USED, 'TCIEXP'].map(s => mvTxt(s, evT)).join(', ')})`),
  rowEv('Set without CONCOR (rail containers)', ALT.evExConcor, `Move ${pc1(subsets.evExConcor)}`),
  rowEv('Delhivery and Mahindra Logistics added', ALT.evWithDel, `Move ${pc1(subsets.evWithDel)} (${mvTxt('DELHIVERY')}, ${mvTxt('MAHLOG')})`),
  rowEv('No sector move (bull multiple)', evMULT.bull, `${n1(EVS.med)}x on base EBITDA`),
  ['Street multiples applied to our Sep-28E EBITDA', `Emkay 11x; MOSL ~${n1(moImplied)}x on a consolidated basis`, `₹${n0(tpEv(11))} / ₹${n0(tpEv(Math.round(moImplied * 10) / 10))}`],
  rowPe('P/E on reported EPS (FY26 incl. the exceptional)', ALT.peRep, `Own median ${n1(OWNREP.med)}x × ${kPe.toFixed(3)}`),
  rowPe('P/E, last 12 months', ALT.pe12, `Median ${n1(OWN12.med)}x × the peers' 12-month P/E move (${pc1(subsets.pe12)})`),
  rowPe('P/E, post-break window', ALT.pePost, `Median ${n1(POST.med)}x × the peers' P/E move since Apr-2025 (${pc1(subsets.pePost)})`),
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E from the pre-exceptional base`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EV/EBITDA gives {{dcf.tp|inr}}; the market pays ${n1(evSepNow)}x, and the DCF disagrees`,
  blocks: [
    { h: 'How the street values Blue Dart' },
    { p: 'MOSL uses EV/EBITDA and Emkay a DCF that it translates into EV/EBITDA, so EV/EBITDA on Sep-28E EBITDA (half FY28E, half FY29E: what the market will look at in September 2027) is our primary method. Lease liabilities count as debt throughout: EV = market value + borrowings including leases − cash and investments, and EBITDA is after Ind AS 116. "At our numbers" applies each broker\'s multiple to our Sep-28E EBITDA and net debt.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? (s.stale ? ' – stale' : ' – superseded') : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.broker === 'Emkay Global' ? n0(tpEv(11)) : s.broker === 'Motilal Oswal' && !s.pre ? `${n0(tpEv(Math.round(moImplied * 10) / 10))} (consolidated equivalent)` : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${evMULT.base}x**`, '**Sep-28E (consolidated)**', '**{{dcf.tp|num}}**', 'Pricing power is back and the network is filling; the house rule restores part of the lost premium'] },
    ], source: 'MOSL (5-Aug-2026, 3-Nov-2025); Emkay (6-Aug-2026); ICICI Securities (3-Aug-2025, via Trendlyne listing). Street median = the two standing post-Q1 targets.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA (base)', `One-year-forward EV/EBITDA on every weekly close since 1-Apr-2021 (consolidated; net debt incl. leases at the last year-end; reported EBITDA FY22-26, ours for FY27-28E): median ${n1(EVS.med)}x (25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; ${EVS.n} weeks). By forward year: ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(fwdEv, y).med)}x`).join(', ')}. Trough years: ${troughYears.length || ebTrough.length ? [...troughYears, ...ebTrough].join(', ') : 'none'} (no year's EPS or EBITDA below half the prior three-year peak; FY25 EPS was 66% of FY22's)`, `**Starting point: ${n1(EVS.med)}x**`],
      ['2. Sector move (five years)', `Logistics peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 30-Sep-2021: ${USED.map(s => mvTxt(s)).join(', ')}; median ${pc1(secEv)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${WHY[s] || 'see peer note'})`).join('; ')}. Only three usable peers, so the sub-sets below are shown as sensitivities`, `× ${kEv.toFixed(3)}`],
      ['3. Regime break (1-Dec decision)', `Blue Dart's forward EV/EBITDA was ${n1(EVS.med)}x over the whole window but ${n1(EVPOST.med)}x since Apr-2025 (last 12 months ${n1(EV12.med)}x). Its trailing EV/EBITDA is ${pc1(ownEv)} vs its five-year median, against ${pc1(secEv)} for the peers: most of the de-rating is sector-wide, about ten points is Blue Dart's own. The post-break window gives ${ALT.evPost}x (₹${n0(tpEv(ALT.evPost))}); the last 12 months ${ALT.ev12}x (₹${n0(tpEv(ALT.ev12))})`, 'Published on the rule; flagged; sensitivity rows'],
      ['4. Growth vs the street', `Our Sep-28E EBITDA ₹${n0(ebSep.base)} cr vs Emkay's ~₹${n0((emEb('FY28E') + emEb('FY29E')) / 2)} cr on the same basis`, 'No adjustment (§7c)'],
      ['5. Peers today', `Peer median trailing EV/EBITDA ${n1(X.medOf(USED.map(s => P[s].evEbitda)))}x; Blue Dart ${n1(P.BLUEDART.evEbitda)}x (Screener basis, 30-Sep close)`, 'Blue Dart trades in line with the set today'],
      ['6. Result (nearest half-turn)', `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(EVS.med)}x). Bear: 25th percentile, moved (${n1(EVS.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
    ], source: `Screener.in weekly prices, EBITDA, borrowings, cash and EV/EBITDA series to ${ASOF_TXT}; GAM estimates for FY27-28E EBITDA` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(EVS.med)}x; since Apr-2025 ${n1(EVPOST.med)}x; our ${evMULT.base}x`, unit: 'EV ÷ next full-year EBITDA (x), leases in net debt', x: fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes and annual accounts; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Post-break window', 'Last 12 months', 'MOSL', 'Emkay', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), tpEv(ALT.evPost), tpEv(ALT.ev12), mo.tp, em.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research; MOSL; Emkay' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr; net cash ₹${n0(-ndSep)} cr at Sep-28E after leases`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (own ${n1(OWN.med)}x × ${kPe.toFixed(3)}; bull ${MULT.bull}x, bear ${MULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E after capex and new leases, {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E gives ₹${n0(mv('pe').value)}: Blue Dart's forward P/E since Apr-2021 has a median of ${n1(OWN.med)}x (on EPS before the FY26 exceptional), moved by the peers' ${pc1(secPe)} to ${MULT.base}x; it agrees with EV/EBITDA because it is the same history. The DCF gives only ₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target and below the share price: once new leases are counted as capex, free cash flow is thin (₹${n0(V.rows[0].fcff)} cr in FY28E on ₹{{F.ebitda.1|num}} cr of EBITDA), and ~9% growth fading to 7% with a 16.5% margin at an {{dcf.ke|n1}}% cost of equity does not support 13x EBITDA. The rule-based target is also ${Math.round((V.tp / mo.tp - 1) * 100)}% above MOSL and ${Math.round((V.tp / em.tp - 1) * 100)}% above Emkay, because it measures Blue Dart against its own richer 2021-24 history. We publish it on the rule and flag it: the post-break and last-12-month windows (₹${n0(tpEv(ALT.evPost))} / ₹${n0(tpEv(ALT.ev12))}) are the market's current view.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, peer sub-sets, the post-break windows, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${evMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMULT.base}x Sep-28E EBITDA.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${evMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt incl. lease liabilities at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF after cash capex and new right-of-use assets; leases treated as debt; beta 0.9. The engine discounts at the cost of equity (no separate WACC); the only non-lease debt is the ₹200 cr parent loan.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed logistics peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'Median EV/EBITDA since Sep-2021', 'vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'BLUEDART' ? '**Blue Dart**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', medEv[p.symbol] != null ? n1(medEv[p.symbol]) : '–', ev5[p.symbol] != null ? pc(ev5[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians of Screener's EV/EBITDA series from 30-Sep-2021 (TCI Express from May-2023, Delhivery from listing). VRL Logistics standalone; the rest consolidated.` } },
  ],
};

module.exports = { street, valuation };
