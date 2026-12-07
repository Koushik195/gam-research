// GMDC report, part 5: the street and the valuation (EV/EBITDA on Sep-28E; multiple derived from the stock's own forward
// EV/EBITDA since Apr-2021, trough years left out, and the widened mining + steel peers' move against their five-year
// medians; post-break window and other views as sensitivity rows; P/E and DCF cross-checks; scenarios; peers).
const X = require('./GMDCLTD.ctx');
const { D, F, V, SC, n0, n1, n2, pc, pc1, price, mv, MULT, peMULT, OWN, OWNALL, POST, PRE, PEOWN, PEOWNX, PEPOSTX, peTroughX, FM, evByFy, evTrough, evSeries, evMove, peMove, evMoveB, peMoveB, kEv, kPe, sens, MV, P, PEERS, SET, EXCL, MINING, shortName,
  ebitdaSep, ncSep, epsSep, evAt, rating, ST, NUV, half, ASOF_TXT, evNowFy28, evNowFy27, impliedMult, tre0, shares } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = s => `${shortName(s)} ${pc1(MV[s].ev)}`;
const CR = D.critiques, ncTxt = `${ncSep >= 0 ? '+' : '−'} ₹${n0(Math.abs(ncSep))} cr net ${ncSep >= 0 ? 'cash' : 'debt'}`;
const at = mv0 => half(OWN.med * (1 + mv0 / 100));
const mAll = half(OWNALL.med * kEv), mPre = half(PRE.med * kEv), mMin = half(medPeer(MINING));
function medPeer(set) { return X.medOf(set.map(s => P[s].evEbitda)); }

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one broker, Reduce, ₹${NUV.tp}; no consensus`,
  blocks: [
    { p: `${D.street.note} Nuvama's last note found (16-Feb-2026) kept Reduce and ₹${NUV.tp}: 6x FY28E EV/EBITDA on ₹${n0(NUV.ebitda.FY28E)} cr, less its forecast net debt. Its view is that lignite, coal and power are all in its numbers, rare earths cannot earn before FY30, and the stock already trades at ~15x FY28E. Since then lignite prices have risen ~50-60% and the stock has gone from ~₹570 to a high of ₹771 and back to ₹${n1(price)}. With one seven-month-old target, the "street median" (₹${NUV.tp}, ${pc((NUV.tp / price - 1) * 100)} vs the price) is a single opinion; we show it but do not lean on it. ${D.street.technicalCalls} ${D.street.quant}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bear.map((x, i) => [CR.bull[i] || '', x]), source: 'CARE, Nuvama, SBI Securities, annual report and press as cited (Jul-2025 to Sep-2026); GAM Research' } },
  ],
};

const sensRows = [
  ['Post-break window: own median since 1-Sep-2025 (the rare-earth re-rating) × peers\' move over that window', `${n2(POST.med)}x × ${(1 + evMoveB / 100).toFixed(3)} → ${MULT.bull}x`, n0(evAt(MULT.bull))],
  ['Before the break: kept weeks before 1-Sep-2025 × five-year move', `${n2(PRE.med)}x × ${kEv.toFixed(3)} → ${mPre}x`, n0(evAt(mPre))],
  ['All weeks since Apr-2021, trough years included', `${n2(OWNALL.med)}x × ${kEv.toFixed(3)} → ${mAll}x`, n0(evAt(mAll))],
  ['Mining peers only for the move (NMDC, Coal India)', `move ${pc1(sens.miningOnly)} → ${at(sens.miningOnly)}x`, n0(evAt(at(sens.miningOnly)))],
  ['Steel set only for the move', `move ${pc1(sens.steelOnly)} → ${at(sens.steelOnly)}x`, n0(evAt(at(sens.steelOnly)))],
  ['Mining peers\' own multiple (median of NMDC and Coal India, trailing)', `${mMin}x`, n0(evAt(mMin))],
  ['Nuvama\'s multiple on our numbers', '6x', n0(evAt(6))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EV/EBITDA gives {{dcf.tp|inr}}; the price pays ${n1(impliedMult)}x`,
  blocks: [
    { h: 'How the street values GMDC' },
    { p: 'The one broker with a published method values GMDC on EV/EBITDA (FY28E), and that is how brokers value NMDC and, alongside P/E, Coal India. We use the same method so the target is comparable: EV/EBITDA on the EBITDA the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), plus net cash or less net debt at that date. "At our numbers" applies a broker\'s multiple to our Sep-28E EBITDA and net debt.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.standing ? '' : ', not standing'}`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', s.method === 'EV/EBITDA' ? n0(evAt(parseFloat(s.multiple))) : '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'FY27 windfall is real but will fade; costs follow prices; the cash is being spent; rare earths valued at nil'] },
    ], source: 'Nuvama result update (17-Nov-2025) and Business Today (18-Feb-2026); SBI Securities (10-Sep-2025); Trendlyne. n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA (used)', `Every weekly close from Apr-2021: market value less net cash (last March balance sheet) ÷ next full-year EBITDA (realised, then ours). Trough years left out: ${evTrough.join(', ')} (forward EBITDA below half the FY23 peak of ₹1,337 cr). Median of the ${OWN.n} weeks kept: ${n2(OWN.med)}x (25th-75th ${n2(OWN.p25)}-${n2(OWN.p75)}x). By forward year, all weeks: ${Object.entries(evByFy).map(([f, v]) => `${f} ${n1(X.medOf(v))}x`).join(', ')}`, `**Starting point: ${n2(OWN.med)}x**`],
      ['2. A regime break (flagged)', `The kept weeks are two regimes: Apr-2021 to Mar-2022 (median ~${n1(X.medOf(evByFy.FY23))}x: a small PSU ahead of the coal spike) and Apr-2025 onward (${n1(X.medOf(evByFy.FY27))}-${n1(X.medOf(evByFy.FY28))}x: the rare-earth re-rating from Sep-2025). The median falls between them. Per the house decision on re-ratings we publish on the rule as written and show the post-break window (${n2(POST.med)}x) and the pre-break weeks (${n2(PRE.med)}x) as sensitivity rows. Including the trough years gives the same answer (${n2(OWNALL.med)}x)`, 'No change to the base'],
      ['3. Sector move', `Peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${SET.map(mvTxt).join(', ')}; median ${pc1(evMove)}. The mining set without GMDC is two names, so per the thin-peer rule it is widened to the steel set, as in our NMDC report. Excluded as distorted: ${EXCL.map(shortName).join(', ')}. GMDC itself (${pc1(MV.GMDCLTD.ev)}) is not used`, `× ${kEv.toFixed(3)}`],
      ['4. Growth vs the street', 'EBITDA more than doubles in FY27E, then grows ~7% a year to FY29E; Nuvama\'s 6x was set on FY28E EBITDA 25% above ours', 'No adjustment (§7c)'],
      ['5. Peers', `Trailing EV/EBITDA: ${SET.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ')}; GMDC ${n1(P.GMDCLTD.evEbitda)}x (Screener basis)`, `GMDC at ${n1(P.GMDCLTD.evEbitda / medPeer(MINING))}x the mining peers' median`],
      ['6. Returns', `ROE ${n1(F.roe[0])}% / ${n1(F.roe[1])}% / ${n1(F.roe[2])}% in FY27-29E vs a 12.5% cost of equity`, 'No adjustment; argues against a premium'],
      ['7. Result (nearest half-turn)', `${n2(OWN.med)}x × ${kEv.toFixed(3)} = ${n2(OWN.med * kEv)}x`, `**${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr ${ncTxt}**`],
      ['8. Bull / bear', `Bull = post-break median × the peers' move since Sep-2025 (${n2(POST.med)}x × ${(1 + evMoveB / 100).toFixed(3)}): the market keeps paying for the story. Bear = Nuvama's 6x: the stock is valued like a miner again`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices and EBITDA to ${ASOF_TXT}; net cash from AR FY26 (Mar-25, Mar-26), CARE liquidity figures (Mar-23, Mar-24) and Screener cash and investments (Mar-20 to Mar-22, which understates net cash then); GAM estimates for FY27-28E EBITDA` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA, trough years left out: ${n1(evNowFy28)}x FY28E now`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; annual reports; CARE; GAM estimates. Apr-2022 to Mar-2025 (forward years FY24-26) are left out as trough years.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Nuvama target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), NUV.tp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr, net ${ncSep >= 0 ? 'cash' : 'debt'} ₹${n0(Math.abs(ncSep))} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-34E, Ke {{dcf.ke|n1}}%, g 4%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E (${peMULT.base}x: own forward P/E median since Apr-2021 on EPS before exceptional items, ${n2(PEOWNX.med)}x with ${peTroughX.join(' and ')} left out as trough years; ${n2(PEOWN.med)}x on reported EPS and ${n2(FM.median)}x per the house function; moved by the peers' P/E change of ${pc1(peMove)}) gives ₹${n0(mv('pe').value)}, a little above the target because P/E ignores the net debt we project by Sep-2028. The DCF gives only ₹${n0(mv('dcf').value)}: on our numbers ~₹11,500 cr of capex over FY27-34E buys a business earning ~₹1,400-1,600 cr of EBITDA, so the present value of the operations is close to nil and what is left is the cash at Mar-2027. The DCF values no rare earths and only part of the coal ramp, so we read it as a floor, not a target. All three sit well below the price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows and sub-sets are shown, not added to the base multiple. All on our Sep-28E EBITDA and net debt.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} EPS ₹${SC.bull.eps.map(n1).join(' / ₹')}. Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EBITDA ${ncSep >= 0 ? 'plus net cash' : 'less net debt'} at Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} EPS ₹${SC.bear.eps.map(n1).join(' / ₹')}. Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-34E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] },
    ], source: 'GAM Research. FCFF excludes treasury income; cost of equity used as the discount rate. Free cash flow is negative until FY32E; those outflows offset the terminal value, so the enterprise value is about nil and the result is roughly the cash.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: mining and steel (set), distorted names and non-ferrous metals (sensitivity)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median*', 'EV/EBITDA (x)', 'EV/EBITDA vs median*', 'ROE'], rows: PEERS.map(p => [p.symbol === 'GMDCLTD' ? '**GMDC**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : SET.includes(p.symbol) ? ' (set)' : ' (sensitivity)'), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), pc(MV[p.symbol].pe), n1(p.evEbitda), pc(MV[p.symbol].ev), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. *Five-year median to that date. GMDC's FY26 P/E and ROE include the one-off GST gain.` } },
  ],
};

module.exports = { street, valuation };
