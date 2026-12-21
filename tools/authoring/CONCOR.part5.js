// Container Corporation of India report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA, leases in net debt;
// multiple = own forward EV/EBITDA median since 1-Apr-2021 x the logistics set's five-year move; P/E and DCF cross-checks; peer-set
// sensitivity; peers table).
const X = require('./CONCOR.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, EVS, EV12, EVPOST, EVT, OWN, OWN12, POST, FM, byFY, fwdEv, secEv, secPe, kEv, kPe, ev5, pe5, ev12, evB, evT,
  subsets, ownEv, P, PEERS, USED, SS, EXCL, medEv, shortName, evMULT, MULT, ALT, ebSep, ndSep, epsSep, tpEv, tpPe, rating, ST, mo, el, jm, jf, medTp, ASOF_TXT, troughYears, ebTrough, evSepNow, sepNow, SHARES } = X;
const { ratingFor } = require('../../src/ratings');
const rt = m => ratingFor((tpEv(m) / price - 1) * 100);
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = (s, d = ev5) => `${shortName(s)} ${pc1(d[s])}`;
const rowEv = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpEv(mult))}`];
const rowPe = (label, mult, what) => [label, what, `${mult}x P/E → ₹${n0(tpPe(mult))}`];
const moAtOurs = tpEv(16); // MOSL's 16x applied to our Sep-28E EBITDA (it applies it to FY28E standalone)
const WHY = { TCIEXP: 'Screener multiples blank before 26-May-2023: no five-year median', DELHIVERY: 'loss-making FY21-24, listed May-2022', MAHLOG: 'losses in FY24-25, trailing P/E up to 663x', ALLCARGO: 'distorted: EPS ₹9.4 in FY22, ₹0.05 in FY26', GATI: 'no Screener page' };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four targets, ₹${n0(jm.tp)}-${n0(jf.tp)}, median ₹${n0(medTp)}; three methods and no majority`,
  blocks: [
    { p: rs(`Four broker targets stood on ${ASOF_TXT}: Motilal Oswal Buy ₹${mo.tp} (27-Jul-2026, 16x FY28E EV/EBITDA, the only post-Q1 note we could read), Jefferies Buy ₹${jf.tp} (22-Jun-2026, method not reported; press report only), Elara Accumulate ₹${el.tp} (26-May-2026, 30x FY28E P/E) and JM Financial Add ₹${jm.tp} (25-May-2026, DCF). The median is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. ICICI Securities' Buy ₹682 (Nov-2025) predates three results that led every other broker to cut, and is not counted. ${D.consensus.note}`) },
    { p: rs(`**MOSL:** ${mo.thesis} **Elara:** ${el.thesis} **JM Financial:** ${jm.thesis} **Jefferies:** ${jf.thesis}`) },
    { p: `**What the street agrees on:** the DFC is the catalyst and realisations are the problem. **Where it differs:** how much of the DFC volume becomes revenue. MOSL's FY28E revenue (₹${n0(mo.revenue.FY28E)} cr, standalone) is ${pc1((mo.revenue.FY28E / F.sales[1] - 1) * 100)} above ours; Elara's is close to ours. All four targets are above the share price; none is a Sell.` },
  ],
};

const sensRows = [
  rowEv('**Railway-PSU set** (RITES, IRCON, RVNL, RAILTEL; CONCOR is in the Nifty India Railways PSU index)', ALT.evRail, `Five-year EV/EBITDA move ${pc1(subsets.rail)} (${SS.rail.map(s => mvTxt(s)).join(', ')})`),
  rowEv('**Infrastructure-asset set** (top of ADANIPORTS.ctx.js, without CONCOR: Adani Ports, Gujarat Pipavav + ten power names)', ALT.evInfra, `Move ${pc1(subsets.infra)}`),
  rowEv('**Logistics + ports** (the brokers\' "ports and logistics" label)', ALT.evPortsLog, `Move ${pc1(subsets.portsLog)} (${SS.portsLogistics.map(s => mvTxt(s)).join(', ')})`),
  rowEv('Ports only (Adani Ports, Gujarat Pipavav)', ALT.evPorts, `Move ${pc1(subsets.ports)}`),
  rowEv('Logistics set + TCI Express, on its window since 26-May-2023', ALT.evTci, `Own median ${n1(EVT.med)}x since May-2023 × move ${pc1(subsets.evTci)}`),
  rowEv('Window since 1-Apr-2024 (after the de-rating began)', ALT.evPost, `Own median ${n1(EVPOST.med)}x × the set's move over the same window (${pc1(subsets.evPost)})`),
  rowEv('Last 12 months', ALT.ev12, `Own median ${n1(EV12.med)}x since Oct-2025 × the set's 12-month move (${pc1(subsets.ev12)})`),
  rowEv('CONCOR\'s own de-rating instead of the sector\'s', ALT.evOwn, `CONCOR's trailing EV/EBITDA is ${pc1(ownEv)} vs its five-year median`),
  rowEv('No sector move (bull multiple)', evMULT.bull, `${n1(EVS.med)}x on base EBITDA`),
  ['MOSL\'s 16x applied to our Sep-28E EBITDA', 'MOSL uses FY28E standalone EBITDA', `16x → ₹${n0(moAtOurs)}`],
  rowPe('P/E, last 12 months', ALT.pe12, `Median ${n1(OWN12.med)}x × the set's 12-month P/E move (${pc1(subsets.pe12)})`),
  rowPe('P/E with the railway-PSU move', ALT.peRail, `Own ${n1(OWN.med)}x × (1 ${pc1(subsets.railPe)})`),
  ['Elara\'s 30x P/E on our Sep-28E EPS', `Sep-28E EPS ₹${n1(epsSep.base)}`, `30x → ₹${n0(tpPe(30))}`],
  ['Growth view', `EPS ~${Math.round(X.epsCagr)}% a year FY26-29E`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EV/EBITDA gives {{dcf.tp|inr}}; the peer set decides the rating`,
  blocks: [
    { h: 'How the street values CONCOR' },
    { p: 'MOSL uses EV/EBITDA, Elara P/E and JM Financial a DCF; Jefferies did not disclose its method. With no majority, we use EV/EBITDA on Sep-28E EBITDA (half FY28E, half FY29E), the method of the only post-Q1 note and of the settled logistics set (Blue Dart), and the cleaner yardstick for a company with ₹3,500 cr of deposits and ₹940 cr of lease liabilities. Leases count as debt: EV = market value + borrowings including leases − cash, deposits and investments (incl. JV stakes), and EBITDA is after the land licence fee. P/E and DCF are cross-checks. "At our numbers" applies each broker\'s yardstick to our Sep-28E EBITDA or EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? (s.stale ? ' – stale' : ' – superseded') : ''}${s.pressOnly ? ' – press report' : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.broker === 'Motilal Oswal' && !s.pre ? n0(moAtOurs) : s.broker === 'Elara Securities' ? n0(tpPe(30)) : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${evMULT.base}x**`, '**Sep-28E (consolidated)**', '**{{dcf.tp|num}}**', 'Volumes will grow with the DFC, but revenue per box keeps falling; the logistics de-rating is real and the rule applies it'] },
    ], source: 'MOSL (27-Jul-2026, 26-May-2026); Elara (26-May-2026); JM Financial (25-May-2026); Jefferies via Business Today (22-Jun-2026); ICICI Securities via Trendlyne (13-Nov-2025). Street median = the four standing targets.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA (base)', `One-year-forward EV/EBITDA on every weekly close since 1-Apr-2021 plus the ${ASOF_TXT} close (consolidated; net cash incl. leases, deposits and investments at the last year-end; reported EBITDA FY22-26, ours FY27-28E): median ${n1(EVS.med)}x (25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; ${EVS.n} weeks). By forward year: ${[2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(fwdEv, y).med)}x`).join(', ')}. Trough years: ${troughYears.length || ebTrough.length ? [...troughYears, ...ebTrough].join(', ') : 'none (no forward year\'s EPS or EBITDA below half the prior three-year peak)'}`, `**Starting point: ${n1(EVS.med)}x**`],
      ['2. Sector move (five years)', `Logistics set (BLUEDART.ctx.js) trailing EV/EBITDA on ${ASOF_TXT} vs own medians since 30-Sep-2021: ${USED.map(s => mvTxt(s)).join(', ')}; median ${pc1(secEv)}. Excluded: CONCOR itself; ${EXCL.map(s => `${shortName(s)} (${WHY[s] || 'see peer note'})`).join('; ')}. Three usable peers, so no widening`, `× ${kEv.toFixed(3)}`],
      ['3. Which set (flag)', `Brokers file CONCOR under logistics (MOSL) or ports and logistics (JM, Elara). The other published sets that contain CONCOR trade much closer to their medians: railway PSUs ${pc1(subsets.rail)}, the infrastructure-asset set ${pc1(subsets.infra)}, logistics + ports ${pc1(subsets.portsLog)}. They give ${ALT.evRail}x (₹${n0(tpEv(ALT.evRail))}, ${rt(ALT.evRail)}), ${ALT.evInfra}x (₹${n0(tpEv(ALT.evInfra))}, ${rt(ALT.evInfra)}) and ${ALT.evPortsLog}x (₹${n0(tpEv(ALT.evPortsLog))}, ${rt(ALT.evPortsLog)})`, 'Published on the logistics set; the rating is not robust to the set'],
      ['4. Regime break (1-Dec)', `CONCOR's forward EV/EBITDA was ${n1(EVS.med)}x over the whole window, ${n1(EVPOST.med)}x since Apr-2024 and ${n1(EV12.med)}x in the last 12 months. Its trailing EV/EBITDA is ${pc1(ownEv)} vs its five-year median against ${pc1(secEv)} for the set: the de-rating is sector-wide, not a CONCOR-specific break. Since-Apr-2024 window ${ALT.evPost}x (₹${n0(tpEv(ALT.evPost))}); last 12 months ${ALT.ev12}x (₹${n0(tpEv(ALT.ev12))})`, 'No break flagged; sensitivity rows agree with the base'],
      ['5. Growth vs the street', `Our Sep-28E EBITDA ₹${n0(ebSep.base)} cr; MOSL's FY28E standalone EBITDA ₹${n0(mo.ebitda.FY28E)} cr`, 'No adjustment (§7c)'],
      ['6. Peers today', `Logistics set median trailing EV/EBITDA ${n1(X.medOf(USED.map(s => P[s].evEbitda)))}x; CONCOR ${n1(P.CONCOR.evEbitda)}x (Screener basis, 30-Sep close)`, 'CONCOR trades above the set'],
      ['7. Result (nearest half-turn)', `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(EVS.med)}x). Bear: 25th percentile, moved (${n1(EVS.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
    ], source: `Screener.in weekly prices, EBITDA, borrowings, cash and EV/EBITDA series to ${ASOF_TXT}; GAM estimates for FY27-28E EBITDA` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(EVS.med)}x; now ${n1(X.evNow)}x FY28E; our ${evMULT.base}x`, unit: 'EV ÷ next full-year EBITDA (x), leases in net debt', x: fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes and annual accounts; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, peer-set alternatives and the street vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Railway-PSU set', 'Infrastructure set', 'Logistics + ports', 'MOSL', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), tpEv(ALT.evRail), tpEv(ALT.evInfra), tpEv(ALT.evPortsLog), mo.tp, medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr; net cash ₹${n0(-ndSep)} cr at Sep-28E after leases`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (own ${n1(OWN.med)}x × ${kPe.toFixed(3)}; bull ${MULT.bull}x, bear ${MULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E after capex and new leases, {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research. Minorities (₹110 cr, ~₹1.4 a share) are not deducted (immaterial).' } },
    { callout: `**What the cross-checks tell us.** P/E gives ₹${n0(mv('pe').value)}: CONCOR's forward P/E since Apr-2021 has a median of ${n1(OWN.med)}x (house function ${n1(FM.median)}x, no trough years), moved by the set's ${pc1(secPe)} to ${MULT.base}x; it agrees with EV/EBITDA. The DCF gives only ₹${n0(mv('dcf').value)}: with ~₹1,100-1,250 cr of capex and new leases a year against ~₹2,300-2,900 cr of EBITDA, free cash flow is thin (₹${n0(V.rows[0].fcff)} cr in FY28E), and growth fading to 7.5% with a 22.5% margin at an {{dcf.ke|n1}}% cost of equity supports only ~${n1(V.ev / F.ebitda[1])}x FY28E EBITDA. JM Financial's DCF (₹${jm.tp}) uses a different cost of capital. The market has paid for CONCOR's optionality (DFC, land policy, a sale) rather than its cash flows; the DCF says that optionality is most of the value.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, other peer sets, windows, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${evMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMULT.base}x Sep-28E EBITDA.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${evMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash incl. deposits and investments, after leases, at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF after cash capex and new right-of-use assets; leases treated as debt; beta 0.9. The engine discounts at the cost of equity (no separate WACC); CONCOR has no financial debt.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers (logistics set, excluded names and the other sets that contain CONCOR)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'Median EV/EBITDA since Sep-2021', 'vs median', 'ROE'], rows: PEERS.filter(p => ['CONCOR', ...USED, 'TCIEXP', 'DELHIVERY', 'MAHLOG', 'ALLCARGO', ...SS.rail, ...SS.ports].includes(p.symbol)).map(p => [p.symbol === 'CONCOR' ? '**Container Corp**' : shortName(p.symbol) + (USED.includes(p.symbol) ? '' : EXCL.includes(p.symbol) ? ' (excluded)' : ' (sensitivity set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', medEv[p.symbol] != null ? n1(medEv[p.symbol]) : '–', ev5[p.symbol] != null ? pc(ev5[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians of Screener's EV/EBITDA series from 30-Sep-2021 (TCI Express from May-2023). VRL Logistics and RailTel standalone; the rest consolidated.` } },
  ],
};

module.exports = { street, valuation };
