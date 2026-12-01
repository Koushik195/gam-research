// Mahanagar Gas report, part 5: the street and the valuation (P/E on Sep-28E EPS, multiple derived from the stock's own
// forward P/E history since Apr-2021 and the gas peers' move; EV/EBITDA and DCF cross-checks; sensitivities; peers).
const X = require('./MGL.ctx');
const { D, F, AS, n0, n1, pc, price, mv, MULT, evMULT, SENS, FM, peP25, peP75, byFyPe, r12Med, r3Med, exMed, eps26Rep, eps26Ex, fwdWeekly, peMove, evMove, kPe, kEv, sens, MV, P, PEERS, USED, EXCL, shortName,
  epsSep, ebitdaSep, ncSep, at, rating, ST, stMed, ASOF_TXT, evMed, evP25, evNow, fwdNow, sepNow, trailPe } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc(MV[s].pe)}`;
const CR = D.critiques;
const g3 = (Math.pow(F.eps[2] / eps26Rep, 1 / 3) - 1) * 100;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: seven brokers, all positive, targets ₹1,254-1,560 (median ₹${n0(stMed)}); 12-13x forward P/E`,
  blocks: [
    { p: D.street.summary },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple / basis', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [s.broker, sd(s.date), s.rating, n0(s.tp), s.method, `${s.multiple ? s.multiple + 'x ' : ''}${s.on || ''}` || '–', s.thesis]),
      { hl: true, cells: ['**Median of seven**', '', '', `**${n0(stMed)}**`, '', '', `${pc((stMed / price - 1) * 100)} vs the ₹${n0(price)} close`] },
      { hl: true, cells: ['**GAM Research**', `**${sd('2026-09-30')}**`, `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x Sep-28E**`, 'House rule; our margins are below the street\'s'] },
    ], source: 'Broker notes as cited in deep.json; stale notes (ICICI Securities Dec-2025; MOSL Jun-2026, superseded) not used for the median' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bull.map((x, i) => [x, CR.bear[i] || '']), source: CR.src } },
    { callout: `**Where we differ from the street:** not on the multiple (brokers use 12-13x; we derive ${MULT.base}x) but on earnings. The brokers' targets rest on FY28E EPS of ₹103-120 (PL, BOBCAPS, MOSL) and EBITDA of ₹1,700-1,927 cr; ours are ₹{{F.eps.1|n1}} and ₹{{F.ebitda.1|num}} cr. The gap: a lower FY27E margin (₹${AS.build.ebitdaPerScm[0]} vs ₹8.0-8.3 per scm), slower volume growth (9% in FY28E vs PL's 11.2%), MOSL's ₹9.7 per scm against our ₹${AS.build.ebitdaPerScm[1]} (PL also uses ₹8.4), less treasury income and more depreciation. At the brokers' EPS our ${MULT.base}x would give ~₹1,240-1,440.` },
  ],
};

const sensRows = [
  ['Own median over the last 12 months (Oct-2025 on)', `${n1(r12Med)}x × ${kPe.toFixed(3)} → ${SENS.r12}x`, n0(at(SENS.r12))],
  ['Own median over the last three years (Oct-2023 on)', `${n1(r3Med)}x × ${kPe.toFixed(3)} → ${SENS.r3}x`, n0(at(SENS.r3))],
  ['Own median with FY26 EPS before the OMC reversal (§4 one-offs)', `FY26 EPS ₹${n1(eps26Ex)} not ₹${n1(eps26Rep)}: ${n1(exMed)}x × ${kPe.toFixed(3)} → ${SENS.exOneOff}x`, n0(at(SENS.exOneOff))],
  ['CGD peers only (IGL, ATGL)', `move ${pc(sens.cgdPe)} → ${SENS.cgd}x`, n0(at(SENS.cgd))],
  ['CGD peers incl. Gujarat Energy (merger-distorted)', `move ${pc(sens.cgdGujPe)} → ${SENS.cgdGuj}x`, n0(at(SENS.cgdGuj))],
  ['Full gas set incl. Gujarat Energy', `move ${pc(sens.allPe)} → ${SENS.all}x`, n0(at(SENS.all))],
  ['Gas set without ATGL (its multiple is an outlier)', `move ${pc(sens.exAtglPe)} → ${SENS.exAtgl}x`, n0(at(SENS.exAtgl))],
  ['Where the stock trades today (on our Sep-28E EPS)', `${n1(sepNow)}x`, n0(price)],
  ['Street multiple on street EPS (PL: 12x FY28E ₹104.5; BOBCAPS 12.5x)', 'Their earnings, not ours', '1,254-1,314'],
  ['DCF (cash flows, Ke {{dcf.ke|n1}}%, g 5%)', 'See below', n0(mv('dcf').value)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS = {{dcf.tp|inr}}; the multiple is fair, the upside depends on margins`,
  blocks: [
    { h: 'Method' },
    { p: `We use the method the street applies: P/E on one-year-forward EPS. Our target is ${MULT.base}x Sep-28E EPS (half FY28E, half FY29E: ₹${n1(epsSep.base)}). EV/EBITDA and DCF are cross-checks only (PLAYBOOK §4). Our EPS is consolidated and includes treasury income, so no separate cash add-on is needed.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since Apr-2021 (used)', `Price ÷ next full-year EPS (house forwardMedian, reported EPS): median ${n1(FM.median)}x (25th-75th ${n1(peP25)}-${n1(peP75)}x). Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'} (EPS never fell below half its prior three-year high). By forward year: ${Object.entries(byFyPe).map(([f, v]) => `${f} ${n1(v)}x`).join(', ')}`, `**Starting point: ${n1(FM.median)}x**`],
      ['2. One-offs', `FY26 EPS includes the OMC trade-margin reversal; on EPS before it (₹${n1(eps26Ex)}) the median is ${n1(exMed)}x, the same rounded result`, 'No change (shown as a sensitivity)'],
      ['3. Sector move', `Peers' P/E on ${ASOF_TXT} vs their five-year medians: ${USED.map(mvTxt).join(', ')}; median ${pc(peMove)} (${peMove.toFixed(2)}%). The CGD set has only two usable names (Gujarat Gas merged into Gujarat Energy in May-2026 and is distorted: ${pc(MV.GUJENERGY.pe)}), so per the thin-peer rule it widens to the gas group (GAIL, Petronet LNG), the same set as our other gas initiations. MGL itself (${pc(MV.MGL.pe)} on Screener's series) is excluded`, `× ${kPe.toFixed(3)}`],
      ['4. Growth vs the price', `EPS from ₹${n1(eps26Rep)} (FY26) to ₹${n1(F.eps[2])} (FY29E), ~${n1(g3)}% a year; ${MULT.base}x is a PEG of ~${n1(MULT.base / Math.max(g3, 0.1))}`, 'Not added (§7c); shown in the text'],
      ['5. Peers', `Trailing P/E: ${USED.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; MGL ${n1(P.MGL.pe)}x trailing, ${n1(fwdNow)}x FY28E`, 'In line with IGL, GAIL and Petronet'],
      ['6. Returns', 'ROE 13.7% in FY26 and ~11-12% FY27-29E, about equal to our 11.9% cost of equity: no excess return to capitalise', 'Not added (§7c)'],
      ['7. Result (nearest half-turn)', `${n1(FM.median)}x × ${kPe.toFixed(3)} = ${n1(FM.median * kPe)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(FM.median)}x); bear: own 25th percentile × move (${n1(peP25)}x × ${kPe.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: `Forward P/E since 2021: ${n1(fwdNow)}x FY28E now; median ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median since Apr-21: ${n1(FM.median)}x` }, { v: MULT.base, text: `Target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS, GAM estimates FY27-28E. The FY23 dip (~6-7x) reflects FY24\'s windfall EPS of ₹130.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), stMed, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr plus net treasury ₹${n0(ncSep)} cr`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA (own forward median since 2021 ${n1(evMed)}x × the peers' ${pc(evMove)} = ${evMULT.base}x) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} against the target, because the peers' EV/EBITDA has de-rated more than their P/E (IGL ${pc(MV.IGL.ev)}). The DCF gives ₹${n0(mv('dcf').value)} (${pc(mv('dcf').vsTarget)}): if margins settle at ~₹8.6 per scm and growth fades slowly, the cash flows are worth more than ${MULT.base}x near-term EPS. The street's ₹${n0(stMed)} median is higher than our target mainly because its EPS is higher. The stock at ${n1(sepNow)}x Sep-28E EPS is already close to our multiple.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets and peer multiples are shown, not used for the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per scm ₹${AS.build.ebitdaPerScm.join(' / ₹')}; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (engine basis: liquid funds and associates less leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF excludes treasury income; the cost of equity is used as the discount rate (no borrowings).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: city gas and gas (sector-move set) at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'MGL' ? '**Mahanagar Gas**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? ' (set)' : ''), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), pc(MV[p.symbol].pe), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Gujarat Energy's FY26 figures are restated for the May-2026 merger. GSPL (merged) and GSPL Transmission (new listing) not shown. MGL's own move uses Screener's P/E series, which has gaps before 2023.` } },
  ],
};

module.exports = { street, valuation };
