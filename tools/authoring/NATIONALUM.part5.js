// NALCO report, part 5: the street and the valuation (EV/EBITDA on Sep-28E; multiple derived from the stock's own forward
// EV/EBITDA since Apr-2021 and the non-ferrous peers' move vs five-year medians; P/E and DCF cross-checks; scenarios; peers).
const X = require('./NATIONALUM.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, MULT, peMULT, OWN, OWN_H, OWN_POST, FM, evByFy, evTroughs, evSeries, evMove, peMove, kEv, kPe, sens, evMv, peMv, EVMED5, P, PEERS, USED, EXCL, EXTRA, WIDE, shortName,
  ebitdaSep, ncSep, epsSep, evAt, rating, ST, medTp, half, ASOF_TXT, evNowFy28, peNowFy28 } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); return s.method === 'EV/EBITDA' && m ? n0(evAt(+m[1])) : '–'; };
const at = mv0 => half(OWN.med * (1 + mv0 / 100));
const CR = D.critiques;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split from Sell to Buy, median target ₹${n0(medTp)}, all on 5-6.5x EV/EBITDA`,
  blocks: [
    { p: `Six brokers had a standing view on ${ASOF_TXT}. After Q1FY27, Motilal Oswal (Neutral, ₹380, 6.5x FY28E EV/EBITDA plus cash) and PL Capital (Accumulate, ₹401, 5x Mar-28E) updated on 3-Aug, and Antique (Buy, ₹480, 6x 1HFY29E) after meeting management in September. Axis Securities (Buy, ₹440), ICICI Securities (Hold, ₹395, 6.5x FY28E) and Emkay (Sell, ₹370) last published after Q4 in May. The median target is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}. Every method we could see is EV/EBITDA plus net cash; the debate is about the price deck (MOSL cuts FY28E EBITDA 17%; PL raises it 4%) and the multiple.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['View', 'Argument'], wide: [1], rows: CR, source: 'Broker notes and press as cited (May-Sep 2026); GAM Research' } },
  ],
};

const sensRows = [
  [`Own median in HINDALCO's window only (Apr-2021 to Mar-2025, forward years reported)`, `${n2(OWN_H.med)}x × ${kEv.toFixed(3)} → ${half(OWN_H.med * kEv)}x`, n0(evAt(half(OWN_H.med * kEv)))],
  ['Own median after the FY25 earnings step-up (from Apr-2024; regime-break view)', `${n2(OWN_POST.med)}x × ${kEv.toFixed(3)} → ${half(OWN_POST.med * kEv)}x`, n0(evAt(half(OWN_POST.med * kEv)))],
  ['Set plus Vedanta (distorted history)', `move ${pc1(sens.withVedl)} → ${at(sens.withVedl)}x`, n0(evAt(at(sens.withVedl)))],
  ['Widened: non-ferrous + steel set + NMDC + Coal India', `move ${pc1(sens.wide)} → ${at(sens.wide)}x`, n0(evAt(at(sens.wide)))],
  ['Steel and mining only (no non-ferrous)', `move ${pc1(sens.wideNoVedl)} → ${at(sens.wideNoVedl)}x`, n0(evAt(at(sens.wideNoVedl)))],
  ['No sector move (own median only = bull multiple)', `${n2(OWN.med)}x → ${half(OWN.med)}x`, n0(evAt(half(OWN.med)))],
  ['Street multiples (5x / 6x / 6.5x)', 'On our Sep-28E EBITDA and net cash', `${n0(evAt(5))} / ${n0(evAt(6))} / ${n0(evAt(6.5))}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EV/EBITDA plus net cash gives {{dcf.tp|inr}}; the market pays a high multiple for high-cycle profit`,
  blocks: [
    { h: 'How the street values NALCO' },
    { p: 'We use the street\'s method so our target is comparable: EV/EBITDA on the EBITDA the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), plus net cash at that date. The "At our numbers" column applies each broker\'s multiple to our Sep-28E EBITDA and net cash.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Low-cost producer at peak-cycle prices; flat metal volume to 2030; the market already pays above its own history'] },
    ], source: 'MOSL and PL notes (PDF, 3-Aug-2026); Business Today (Antique, 17-Sep-2026); AlCircle (Axis, 6-May-2026); Moneycontrol via TradingView and Trendlyne (ICICI Securities, Emkay, May-2026). n.d. = not disclosed in our sources.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA (used)', `Every weekly close since Apr-2021: market value + borrowings − cash − investments (last March balance sheet published by then) ÷ next full-year EBITDA (Screener; our FY27E/FY28E for dates from Apr-2025). The same construction our Hindalco initiation used for NALCO. Median ${n2(OWN.med)}x (25th-75th ${n2(OWN.p25)}-${n2(OWN.p75)}x, ${OWN.n} weeks). Trough years (forward EBITDA below half the best of the previous three): ${evTroughs.length ? evTroughs.join(', ') : 'none (FY23 forward EBITDA ₹2,340 cr was just above half of FY22\'s ₹4,516 cr)'}. By forward year: ${Object.entries(evByFy).map(([f, v]) => `${f} ${n1(X.medOf(v))}x`).join(', ')}`, `**Starting point: ${n2(OWN.med)}x**`],
      ['2. Sector move (five years)', `Non-ferrous peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMv[s])}`).join(', ')}; median ${pc1(evMove)}. Excluded: ${EXCL.map(s => `${shortName(s)} (listed Jun-2026, no history)`).join('; ')}; ${EXTRA.map(s => `${shortName(s)} (old multi-metal history, sensitivity only)`).join('; ')}. NALCO itself (${pc1(evMv.NATIONALUM)}) is not used. Three usable names: no widening in the base (the same set and move as Hindalco)`, `× ${kEv.toFixed(3)}`],
      ['3. Growth vs the street', 'Our EBITDA is flat over FY27-29E (lower LME and higher costs offset alumina volume). Street multiples of 5-6.5x assume either higher prices (PL) or a re-rating NALCO has rarely held', 'No adjustment (§7c)'],
      ['4. Peers', `Trailing EV/EBITDA: ${USED.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ')}; NALCO ${n1(P.NATIONALUM.evEbitda)}x (Screener basis, trailing)`, 'NALCO at the low end, as a price-taker'],
      ['5. Returns', 'ROE 26.6% in FY26 (AR, PAT ÷ net worth) and {{F.roe.0|pct}} / {{F.roe.2|pct}} in FY27E / FY29E vs a {{dcf.ke|n1}}% cost of equity; falling as cash piles up and the smelter is built', 'No adjustment'],
      ['6. Result (nearest half-turn)', `${n2(OWN.med)}x × ${kEv.toFixed(3)} = ${n2(OWN.med * kEv)}x`, `**${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr + ₹${n0(ncSep)} cr net cash**`],
      ['7. Bull / bear', `Bull = own median without the de-rating (${n2(OWN.med)}x); bear = 25th percentile × move (${n2(OWN.p25)}x × ${kEv.toFixed(3)}), as in Hindalco`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices, balance sheets and EBITDA to ${ASOF_TXT}; GAM estimates for FY27-28E EBITDA in the forward series; peers from Screener at the NSE close` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since 2021: ${n1(evNowFy28)}x FY28E now`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr, net cash ₹${n0(ncSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E (${peMULT.base}x: the house one-year-forward P/E median since 2021, ${n2(FM.median)}x with ${FM.troughYears.join(', ') || 'no'} left out as a trough year, moved by the peers' P/E change of ${pc1(peMove)}) gives ₹${n0(mv('pe').value)}: it ignores the ₹${n0(ncSep)} cr of cash, which is ~₹${Math.round(ncSep / X.shares)} a share. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity, ${pc(mv('dcf').vsTarget)} above the target, because it lets margins fade only slowly from today's ~44% to 32% and counts the cash. Both cross-checks sit below today's price; neither supports the street's 5-6.5x.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, sub-sets and street multiples are shown, not added to the base multiple. The FY25 step-up was a price spike, not a structural turnaround from losses, so the turnaround rule does not apply; the post-Apr-2024 window is shown as a regime-break sensitivity (house rule).' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E EBITDA plus net cash at Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. FCFF excludes treasury income; cost of equity used as the discount rate (no debt).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: non-ferrous (set), Vedanta and steel/mining (sensitivity)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median*', 'EV/EBITDA (x)', 'EV/EBITDA vs median*', 'ROE'], rows: PEERS.filter(p => p.symbol !== 'VAML').map(p => [p.symbol === 'NATIONALUM' ? '**NALCO**' : shortName(p.symbol) + (USED.includes(p.symbol) ? ' (set)' : ' (sensitivity)'), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), peMv[p.symbol] != null ? pc(peMv[p.symbol]) : '–', n1(p.evEbitda), evMv[p.symbol] != null ? pc(evMv[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. *Five-year median (30-Sep-2021 to 30-Sep-2026). Vedanta Aluminium (VAML, listed Jun-2026) is left out: no history.` } },
  ],
};

module.exports = { street, valuation };
