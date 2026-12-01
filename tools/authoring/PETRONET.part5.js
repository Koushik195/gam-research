// Petronet LNG report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the stock's own forward
// P/E history since Apr-2021 and the gas peers' move; EV/EBITDA, engine DCF and a projects-adjusted DCF as cross-checks).
const X = require('./PETRONET.ctx');
const { projectsDcf, PJ_IN } = require('./PETRONET.proj');
const { D, F, n0, n1, pc, price, mv, MULT, evMULT, SENS, FM, peP25, peP75, byFyPe, fwdWeekly, peMove, evMove, kPe, kEv, sens, MV, P, PEERS, USED, EXCL, shortName,
  epsSep, ebitdaSep, ncSep, atPe, rating, ST, cur, medTp, ASOF_TXT, evMed, evP25, evNow, fwdNow, sepNow, trailPe } = X;
const PJ = projectsDcf(X);
const sd = d => { const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}` : `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc(MV[s].pe)}`;
const CR = D.critiques;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split between P/E (~10x) and DCF; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `${D.street.coverage} ${D.street.method}` },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'EPS', 'Thesis'], wide: [4, 6], rows: [
      ...ST.map(s => [s.broker, sd(s.date), s.rating, n0(s.tp), s.method, s.eps || '–', s.thesis + (s.standing.startsWith('Stale') ? ' (stale)' : '')]),
      { hl: true, cells: ['**Median of current targets**', '', '', `**${n0(medTp)}**`, `${cur.length} brokers`, '', ''] },
      { hl: true, cells: ['**GAM Research**', `**${sd('2026-09-30')}**`, `**${rating}**`, '**{{dcf.tp|num}}**', `**P/E ${MULT.base}x Sep-28E**`, '**{{F.eps.0|n1}} / {{F.eps.1|n1}}**', 'Flat EPS through the capex cycle; one-offs flatter the last two quarters'] },
    ], source: 'Broker notes (PL, BOBCAPS, HSIE, Emkay PDFs; MOSL via DSIJ; Nomura via Business Today, Mar-2026)' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Critique', 'Our response'], wide: [0, 1], rows: [
      [CR[0], 'Agreed: our FY27E keeps Q1\'s gains but assumes only ~₹150 cr a quarter after; nothing from FY28E.'],
      [CR[1], 'Agreed: no petchem earnings before FY30 in our EPS; the DCF cross-check values it between zero and cost.'],
      [CR[2], 'Partly: dues are contractual and are being collected, but four years late; we treat use-or-pay as noise, not income.'],
      [CR[3], 'Agreed: it caps pricing power at the 2028 renewal; we hold the tariff flat on renewed volume rather than cut it.'],
    ], source: 'GAM Research; HSIE 28-Sep-2026; MOSL 28-Sep-2026' } },
  ],
};

const sensRows = [
  ['Gas set incl. Gujarat Energy (merger-distorted)', `move ${pc(sens.withGuj)} → ${SENS.withGuj}x`, n0(atPe(SENS.withGuj))],
  ['City gas sub-set (IGL, MGL, ATGL)', `move ${pc(sens.cgd)} → ${SENS.cgd}x`, n0(atPe(SENS.cgd))],
  ['GAIL alone (the other LNG-linked name)', `move ${pc(sens.gail)} → ${SENS.gail}x`, n0(atPe(SENS.gail))],
  ['Gas set widened to oil and gas (ONGC, OIL, IOC, BPCL, Coal India, Reliance, MRPL, CPCL)', `move ${pc(sens.wide)} → ${SENS.wide}x`, n0(atPe(SENS.wide))],
  ['Petronet\'s own move (not used, §7c)', `${pc(sens.own)} → ${SENS.own}x`, n0(atPe(SENS.own))],
  ['Street P/E (PL 10x FY28E on our Sep-28E EPS)', '10x', n0(atPe(10))],
  ['Where the stock trades (on our Sep-28E EPS)', `${n1(sepNow)}x`, n0(price)],
  [`Projects-adjusted DCF, petchem and Gopalpur at 0x / 0.5x / 1.0x cost`, `Ke ${n1(PJ.ke)}%, core growth and g ${PJ_IN.coreGrowth}%`, `${n0(PJ.byFactor[0])} / ${n0(PJ.byFactor[0.5])} / ${n0(PJ.byFactor[1])}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the DCF says the regas business is worth more if petchem earns its keep`,
  blocks: [
    { h: 'Method' },
    { p: `Most of the street values Petronet on P/E (PL 10x FY28E, BOBCAPS 9.5x Jun-28E); MOSL and Emkay use DCFs that imply ~10-11x. We use P/E on Sep-28E EPS (half FY28E, half FY29E: ₹${n1(epsSep.base)}), with EV/EBITDA and DCF as cross-checks only (PLAYBOOK §4).` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021 (used)', `Price ÷ next full-year EPS (house forwardMedian): median ${n1(FM.median)}x (25th-75th ${n1(peP25)}-${n1(peP75)}x; the same ${n1(X.medOf(fwdWeekly.map(x => x[1])))}x on every weekly close). Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none (EPS never fell below half its prior three-year high)'}. By forward year: ${Object.entries(byFyPe).map(([f, v]) => `${f} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. One-offs in history?', 'Use-or-pay booked (₹610 cr FY24) and reversed (₹496 cr Q4FY26) and trading gains recur in both directions; no exceptional items in Screener EPS. The median uses reported EPS', 'No adjustment'],
      ['3. Sector move', `Gas peers' trailing P/E at the ${ASOF_TXT} close vs their five-year medians: ${USED.map(mvTxt).join(', ')}; median ${pc(peMove)}. Excluded: Petronet itself (${pc(MV.PETRONET.pe)}), GSPL (merged, no price) and Gujarat Energy (merger-distorted, ${pc(MV.GUJENERGY.pe)}). Four usable names, so no widening (as in the GAIL and ATGL reports)`, `× ${kPe.toFixed(3)}`],
      ['4. Growth vs the price', `Our EPS is flat (₹26.1 in FY26, ₹${n1(F.eps[2])} in FY29E); the street's 10-11x assumes ~₹28-34 by FY28E`, 'Not added (§7c); shown in the text'],
      ['5. Peers', `Trailing P/E: ${USED.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Petronet ${n1(P.PETRONET.pe)}x`, 'In line with GAIL; below city gas'],
      ['6. Returns', 'ROE 18.6% in FY26, falling to {{F.roe.2|pct}} in FY29E as capex goes in before petchem earns; Ke 11.6%', 'Not added (§7c)'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${kPe.toFixed(3)} = ${n1(FM.median * kPe)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x); bear: own 25th percentile × move (${n1(peP25)}x × ${kPe.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: `Forward P/E since 2021: ${n1(fwdNow)}x FY28E now; median ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: MULT.base, text: `Target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF (engine)', 'DCF, projects at 0x cost', 'DCF, projects at 1x cost', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), PJ.byFactor[0], PJ.byFactor[1], price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr plus Sep-28E net treasury (₹${n0(ncSep)} cr)`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF (engine)', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g 4%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (own forward median ${n1(evMed)}x × the peers' ${pc(evMove)} = ${evMULT.base}x) is lower than the P/E target because by Sep-28E the cash has gone and the balance sheet carries net debt. The engine's DCF (₹${n0(mv('dcf').value)}) understates value: its linear fade keeps charging ~₹25,000 cr of capex over FY30-35 after the projects are built, and cannot add petchem's FY30 revenue. Our projects-adjusted DCF values the regas business plus the projects at ₹${n0(PJ.byFactor[0])} (projects worthless), ₹${n0(PJ.byFactor[0.5])} (half their cost, MOSL's treatment) or ₹${n0(PJ.byFactor[1])} (they earn their cost of capital). So the market price already gives some credit for petchem; our P/E target gives none until it earns. That is the crux of the gap between our ${rating} and the street.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, peer sub-sets, own moves and DCF variants are shown, not used for the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'Engine DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (cash, deposits and JV equity less leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF excludes treasury income; the cost of equity is the discount rate (net debt stays small).' } },
    { exhibit: { type: 'table', title: 'Engine DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: the gas set at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.filter(p => ['PETRONET', ...USED, 'GUJENERGY'].includes(p.symbol)).map(p => [p.symbol === 'PETRONET' ? '**Petronet LNG**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ' (set)'), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), pc(MV[p.symbol].pe), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. GSPL (merged) and GSPL Transmission (new listing) not shown.` } },
  ],
};

module.exports = { street, valuation };
