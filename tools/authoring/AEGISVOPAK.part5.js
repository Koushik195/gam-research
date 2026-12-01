// Aegis Vopak Terminals report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA; multiple from the stock's
// own forward EV/EBITDA since listing and the terminals/gas-infrastructure peers' move over the same window; P/E and DCF
// cross-checks).
const X = require('./AEGISVOPAK.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, shares, mv, MULT, peMULT, SENS, EVL, PEL, EVX, firstMed, evSeries, evMove, peMove, kEv, kPe, sens, MV, MEDL, P, PEERS, USED, PORTS, shortName,
  ebitdaSep, ndSep, epsSep, atEv, atPe, rating, ST, ASOF_TXT, evNow, evFwdNow, peFwdNow, sepPe, trailPe, medTp, ndBase, LISTED, ISSUE, C } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc1(MV[s].ev)}`;
const CR = D.critiques;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys (₹240 and ₹330, median ₹${n0(medTp)}), both written before Q1FY27`,
  blocks: [
    { p: `${D.street.coverage} ${D.street.method}` },
    { exhibit: { type: 'table', title: 'Broker views (latest standing on 30-Sep-2026, plus the superseded initiation)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Thesis'], wide: [5], rows: [
      ...ST.map(s => [s.broker, sd(s.date), s.rating, n0(s.tp), s.method ? `${s.method} ${s.multiple || ''} ${s.earningsYear || ''}`.trim() : 'n.d.', `${s.thesis}${s.standing === 'Superseded' ? ' (superseded)' : ''}`]),
      { hl: true, cells: ['**GAM Research**', `**${sd('2026-09-30')}**`, `**${rating}**`, '**{{dcf.tp|num}}**', `**EV/EBITDA ${MULT.base}x Sep-28E**`, 'The rule multiple on announced projects only'] },
    ], source: 'Jefferies via Upstox (10-Jun-2026), Univest summary and Investing.com (5-Aug-2025); JM Financial via Trade Brains (16-Jun-2026) and Whalesbook (11-Jun-2026). n.d. = method not disclosed in our sources. S&P Global consensus (Jul-2026): 3 analysts, average target ₹306.' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bull.map((x, i) => [x, CR.bear[i] || '']), source: CR.src } },
    { callout: `**Where we differ:** Jefferies' 22x Mar-28E EV/EBITDA is a lower multiple than ours (${MULT.base}x) but on much higher EBITDA (it assumes LPG volumes roughly double by FY28E); its target (₹240) is still below the price. We pay the stock's own median multiple since listing, moved by the sector, on volumes we can tie to announced pipelines and tanks. Both routes say the price already discounts a lot of growth.` },
  ],
};

const sensRows = [
  ['Set incl. Aegis Logistics (windfall-distorted)', `move ${pc1(sens.withAeg)} → ${SENS.withAeg}x`, n0(atEv(SENS.withAeg))],
  [`Port operators only (${PORTS.map(shortName).join(', ')})`, `move ${pc1(sens.ports)} → ${SENS.ports}x`, n0(atEv(SENS.ports))],
  ['All ten names (set + Aegis + ports)', `move ${pc1(sens.all)} → ${SENS.all}x`, n0(atEv(SENS.all))],
  ['Set\'s move vs five-year medians (not the same window)', `move ${pc1(sens.five)} → ${SENS.five}x`, n0(atEv(SENS.five))],
  ['Skip the first three months after listing (own window from 1-Sep-25)', `${n1(EVX.med)}x × ${kEv.toFixed(3)} → ${SENS.late}x`, n0(atEv(SENS.late))],
  ['Jefferies\' multiple on our EBITDA', '22x Sep-28E', n0(atEv(22))],
  ['P/E cross-check (own forward P/E since listing × peers\' P/E move)', `${n1(PEL.med)}x × ${kPe.toFixed(3)} → ${peMULT.base}x on EPS ₹${n2(epsSep)}`, n0(atPe(peMULT.base))],
  ['Where the stock trades (our Sep-28E EBITDA and net debt)', `${n1(evNow)}x`, n0(price)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA = {{dcf.tp|inr}}; the price already pays for the plan`,
  blocks: [
    { h: 'Method' },
    { p: `The street values AVTL on EV/EBITDA (Jefferies 22x Mar-28E); terminal assets are usually valued this way because depreciation and interest distort early-life earnings. We use EV/EBITDA on Sep-28E EBITDA (half FY28E, half FY29E: ₹${n0(ebitdaSep.base)} cr), less net debt at Sep-28E (₹${n0(ndSep)} cr, including port leases; capital advances counted as funds already set aside for capex). P/E and DCF are cross-checks only (PLAYBOOK §4).` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA since listing (used)', `Listed ${sd(LISTED)}, so the window is listing to ${ASOF_TXT} (${EVL.n} weekly closes plus the 30-Sep close; forwardSeries would keep only every fifth point). EV = market value + Mar-26 net debt (₹${n0(ndBase)} cr: the balance sheet after the IPO, Mangalore and HALPG that produces FY27E EBITDA) ÷ next full-year EBITDA (FY27E to Mar-26, FY28E after). Median ${n1(EVL.med)}x (25th-75th ${n1(EVL.p25)}-${n1(EVL.p75)}x; range ${n1(EVL.min)}-${n1(EVL.max)}x)`, `**Starting point: ${n1(EVL.med)}x**`],
      ['2. IPO-premium months?', `None to skip: listing-day close ₹${C.ipo.listingClose} vs the ₹${ISSUE} issue (+3%); day-30 ₹${C.ipo.day30Close}, day-90 ₹${C.ipo.day90Close}. The first three months' median (${n1(firstMed)}x) is above the full-window median, but the price was within 5% of the issue price, so the gap reflects the distant forward year (FY27E) in the denominator, not a listing premium; the peak (Oct-Dec 2025) came later. Skipping them anyway gives ${n1(EVX.med)}x (sensitivity row)`, 'No change'],
      ['3. Trough years / one-offs', 'None: EBITDA is fee income with no exceptional items; the war cut volumes but left EBITDA up y/y', 'No change'],
      ['4. Sector move (same window)', `Peers' EV/EBITDA on ${ASOF_TXT} vs their medians since ${sd(LISTED)}: ${USED.map(mvTxt).join(', ')}; median ${pc1(evMove)}. This is the terminals/gas-infrastructure set Aegis Logistics uses (itself widened under the thin-peer rule). Aegis Logistics (${pc1(MV.AEGISLOG.ev)}) excluded: war windfall in its trailing EBITDA; ports shown as sensitivity`, `× ${kEv.toFixed(3)}`],
      ['5. Growth vs the price', `Our EBITDA grows ~${Math.round((Math.pow(F.ebitda[2] / 686.5, 1 / 3) - 1) * 100)}% a year FY26-29E on announced projects; management's US$5 bn plan would add more but needs new equity`, 'Not added (§7c)'],
      ['6. Peers', `Trailing EV/EBITDA: ${USED.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ')}; ports ${PORTS.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ')}; AVTL ${n1(P.AEGISVOPAK.evEbitda)}x`, 'AVTL trades above every peer but ATGL'],
      ['7. Returns', 'ROCE 8-9% (FY23-26) against a ~11% cost of capital', 'Not added (§7c)'],
      ['8. Result (nearest half-turn)', `${n1(EVL.med)}x × ${kEv.toFixed(3)} = ${n1(EVL.med * kEv)}x`, `**${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep.base)} cr**`],
      ['9. Bull / bear', `Bull: no sector move (${n1(EVL.med)}x); bear: own 25th percentile × move (${n1(EVL.p25)}x × ${kEv.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices to ${ASOF_TXT}; GAM estimates for FY27-28E EBITDA in the forward series` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(evFwdNow)}x FY28E now; median since listing ${n1(EVL.med)}x`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA (weekly)', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: EVL.med, text: `Median: ${n1(EVL.med)}x` }, { v: MULT.base, text: `Target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; Mar-26 net debt; GAM FY27-28E EBITDA' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Jefferies 22x on our EBITDA', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), atEv(22), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep.base)} cr less net debt ₹${n0(ndSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(epsSep)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E at {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E (own forward median since listing ${n1(PEL.med)}x × the peers' ${pc1(peMove)} = ${peMULT.base}x) lands close to the EV/EBITDA target: the market has paid ~${Math.round(PEL.med)}x forward earnings for this stock since it listed. The DCF is far lower (₹${n0(mv('dcf').value)}): with ₹1,000-2,200 cr a year of capex, free cash flow is negative until the 2030s and the value rests on the terminal years. That is the honest picture of an infrastructure company early in a build-out: the market price assumes today's ~8% ROCE rises well above the cost of capital as the tanks fill, and our DCF on announced projects does not show it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, windows, sub-sets and other methods are shown, not used for the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EBITDA.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27 (incl. leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. The engine discounts at one rate; beta 0.75 sets it at our WACC (~11%).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'EV/EBITDA vs median since Jun-25', 'ROE'], rows: PEERS.map(p => [p.symbol === 'AEGISVOPAK' ? '**Aegis Vopak Terminals**' : shortName(p.symbol) + (USED.includes(p.symbol) ? ' (set)' : p.symbol === 'AEGISLOG' ? ' (excluded)' : ' (ports, sensitivity)'), n0(p.symbol === 'AEGISVOPAK' ? X.mcap : p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), n1(p.evEbitda), MV[p.symbol] ? pc1(MV[p.symbol].ev) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians since ${sd(LISTED)}. GSPL (merged, no 30-Sep price) not shown.` } },
  ],
};

module.exports = { street, valuation };
