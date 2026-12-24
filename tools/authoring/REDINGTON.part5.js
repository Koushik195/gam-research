// Redington report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since Apr-2021 on
// EPS before exceptional items x the IT set's five-year move; EV/EBITDA and DCF cross-checks; regime-break flag; scenarios; peers).
const X = require('./REDINGTON.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, HB, HR, HBRK, H12, HEV, REF, F5, FBRK, FRET, FEMS, OWN, RP, ownRP, MULT, EVM, epsSep, ebSep, tpAt, rating, ST, MN, IC, medTp, ASOF_TXT, SENSV, TROUGH_ROWS, byFy, P, peName, shortDate, sepNow, rs, SET, RETAIL, EMS } = X;
const drTxt = r => `${peName(r.s)} ${pc1(r.move)}`;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys after Q1 (MNCL ₹${n0(MN.tp)}, ICICI Direct ₹${n0(IC.tp)}); median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the price`,
  blocks: [
    { p: rs(`Two broker notes published after the Q1FY27 results (29-Jul-2026) and on or before ${ASOF_TXT} could be found and read: MNCL, Buy, ₹${n0(MN.tp)} (12x Q1FY29E EPS of ₹${MN.eps.Q1FY29E}; raised from ₹340) and ICICI Direct, Buy, ₹${n0(IC.tp)} (16x FY28E EPS of ₹${IC.eps.FY28E}). Before the results Bloomberg's consensus was ₹${D.consensus.tp} with ${D.consensus.nBuy} Buys (Business Today, 16-Jul-2026). ${D.street.methodSummary} Both brokers' multiples are above Redington's own history (8-11x forward), on the argument that SSG and data centres deserve more than a hardware distributor.`) },
    { p: rs(`MNCL: ${MN.thesis} ICICI Direct: ${IC.thesis}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Company calls and filings; broker notes as cited; GAM Research' } },
  ],
};

const sensRows = SENSV.map(s => [s.k, `${n1(s.med)}x × (1 ${s.f >= 0 ? '+' : '−'} ${Math.abs(s.f).toFixed(1)}%)`, `${s.m}x → ₹${n0(s.v)} (${pc(s.up)}, ${s.r})`]);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x, above every window of Redington's own history`,
  blocks: [
    { h: 'How the street values Redington' },
    { p: 'Every broker that states a method uses one-year-forward P/E (MNCL at initiation averaged P/E and P/B), so P/E on Sep-28E EPS (half FY28E, half FY29E) is our primary method. "At our numbers" applies each broker\'s multiple to our Sep-28E EPS.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? (s.stale ? ' – stale' : ' – superseded') : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', /^\d/.test(s.multiple || '') ? n0(tpAt(parseFloat(s.multiple))) : '–', rs(s.thesis.split('. ')[0])]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A good distributor at a cyclical high; the price already exceeds its own history'] },
    ], source: 'MNCL (31-Jul-2026, 16-Jul-2026 via Business Today, 6-Nov-2025); ICICI Direct (PDF dated 15-Sep-2026). Street median = the two standing post-Q1 targets.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E (base)', `One-year-forward P/E since Apr-2021 on the house points (${HB.n}), EPS before exceptional items (FY25 ₹${X.ADJ[2025]}, FY26 ₹${X.ADJ[2026]}; ours for FY27-28E): median ${n1(HB.med)}x (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By year: ${byFy.filter(x => x[0] >= 'FY22').map(x => `${x[0]} ${n1(x[1])}x`).join(', ')}. On reported EPS ${n1(HR.med)}x. Trough years: none (${TROUGH_ROWS.map(t => `${t.y} ${Math.round(t.ratio * 100)}%`).join(', ')} of the prior three-year peak); not a turnaround`, `**Starting point: ${n1(HB.med)}x**`],
      ['2. Sector move', `No listed Indian distributor has five years of history (Rashi Peripherals listed Feb-2024). Thin-peer rule: the closest set brokers use is IT (MNCL files Redington under IT). The PLAYBOOK §7c IT set's trailing P/E on ${ASOF_TXT} vs five-year medians: ${F5.rows.map(drTxt).join(', ')}; median ${pc1(F5.pe)} (Redington is outside the set: full-set factor ${REF.f5.pe}%)`, `× ${X.K5.toFixed(3)}`],
      ['3. Regime break (1-Dec decision)', `Redington's forward P/E moved from 8-9x (FY22-23) to ~11x (FY24-26) and ${n1(sepNow)}x Sep-28E now; its trailing P/E is ${pc1(OWN.move)} above its five-year median while the IT set is ${pc1(F5.pe)} below. Window from 1-Apr-2024: ${n1(HBRK.med)}x × ${pc1(FBRK.pe)} = ${SENSV[2].m}x`, 'Published on the rule; flagged; sensitivity rows'],
      ['4. Fit of the sector move (our flag)', `The IT set de-rated on fears that AI hurts IT services; Redington sells the hardware and cloud that AI needs. Other settled sets: retail ${pc1(FRET.pe)}, electronics/appliances ${pc1(FEMS.pe)}; Rashi Peripherals ${pc1(RP.move)} since Jun-2024`, 'Every settled set gives SELL; without any move ~₹' + n0(SENSV.find(s => /No sector/.test(s.k)).v)],
      ['5. Growth vs the street', `Our Sep-28E EPS ₹${n1(epsSep)} is below MNCL's (FY28E ₹${MN.eps.FY28E}, FY29E ₹${MN.eps.FY29E}) and close to ICICI Direct's FY28E ₹${IC.eps.FY28E}`, 'No adjustment (§7c)'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity; ROCE 22% in Q1FY27', 'Above the cost of capital, as through the window'],
      ['7. Result (nearest half-turn)', `${n1(HB.med)}x × ${X.K5.toFixed(3)} = ${n1(HB.med * X.K5)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep)}**`],
      ['8. Bull / bear', `75th / 25th percentile × the same move: ${n1(HB.p75)}x and ${n1(HB.p25)}x × ${X.K5.toFixed(3)}`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices, EPS and P/E series to ${ASOF_TXT}; AR FY26 note 35; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; our ${MULT.base}x`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: X.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: HB.med, text: `Median ${n1(HB.med)}x`, color: '#6b7280' }], source: 'Screener.in prices (house points, every fifth week); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'No sector move', 'MNCL', 'ICICI Direct', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), SENSV.find(s => /No sector/.test(s.k)).v, MN.tp, IC.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; MNCL; ICICI Direct' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr less net debt`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, cost of capital {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', `**{{dcf.tp|inr}}** (unrounded ₹${n1(mv('pe').value)})`, '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)}: the own forward median since Apr-2021 is ${n1(HEV.med)}x, moved by the IT set's ${REF.f5.ev}% EV/EBITDA move to ${EVM.base}x; it sits below P/E because rising net debt in our forecasts is deducted. The DCF gives ₹${n0(mv('dcf').value)}: even at ~12% revenue growth fading to 7%, a 2% margin and the working capital growth needs leave little free cash at a {{dcf.ke|n1}}% cost of capital (terminal value {{dcf.tvShare|pct}} of EV). It is the highest of our three values and still ${pc((mv('dcf').value / price - 1) * 100)} vs the price. The street's 12-16x would value our Sep-28E EPS at ₹${n0(tpAt(12))}-${n0(tpAt(16))}.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows)', head: ['View', 'Multiple', 'Value / share'], wide: [0], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, other sets, windows and the stock\'s own move are shown, not blended into the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (75th percentile, moved).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|n2}}% → {{F.ebitdaMargin.2|n2}}%; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27 (model)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF after capex and the working-capital build (~9% of incremental revenue); beta 1.0, so the 12.5% cost of equity is used as the discount rate (no separate WACC in the engine). Minorities (Arena) are not deducted: their equity share is ~₹263 cr and loss-making.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers and sector sets at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'Trailing P/E (x)', 'Five-year median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: [
      ...[['REDINGTON', 'Subject', OWN], ['RPTECH', 'Distributor (since Jun-2024)', RP]].map(([s, set, r]) => [`**${peName(s)}**`, set, n0(s === 'REDINGTON' ? X.mcap : P[s].mcapCr), n1(P[s].pe), n1(r.med), pc(r.move), P[s].evEbitda != null ? n1(P[s].evEbitda) : '–', P[s].roe != null ? P[s].roe + '%' : '–']),
      ...[[SET, 'IT (base)', F5], [RETAIL, 'Retail (row)', FRET], [EMS, 'Electronics (row)', FEMS]].flatMap(([list, set, Fx]) => Fx.rows.map(r => [peName(r.s), set, n0(P[r.s].mcapCr), n1(r.cur), n1(r.med), pc(r.move), P[r.s].evEbitda != null ? n1(P[r.s].evEbitda) : '–', P[r.s].roe != null ? P[r.s].roe + '%' : '–'])),
    ], source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians from 30-Sep-2021 (Rashi Peripherals from 1-Jun-2024). TECHM excluded from the IT set (§7c).` } },
  ],
};

module.exports = { street, valuation };
