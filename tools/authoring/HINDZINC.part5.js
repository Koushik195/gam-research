// Hindustan Zinc report, part 5: the street and the valuation (EV/EBITDA on Sep-28E; multiple derived from the stock's own
// one-year-forward EV/EBITDA since Apr-2021 and the non-ferrous peers' EV/EBITDA move vs five-year medians, as set in
// HINDALCO.ctx.js; P/E and DCF cross-checks; scenarios; peers).
const X = require('./HINDZINC.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, shares, mv, MULT, peMULT, OWN, OWNX, PEOWN, FM, evByFy, evTrough, evSeries, evMove, peMove, kEv, kPe, sens, evMv, peMv, P, PEERS, USED, EXCL, EXTRA, WIDE, shortName,
  ebitdaSep, ncSep, epsSep, evAt, rating, ST, medTp, half, ASOF_TXT, evNowFy28, evNowSep, peNowFy28, EVMED5 } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const ourAt = s => { const m = String(s.multiple || '').match(/(\d+(?:\.\d+)?)x/); return s.method === 'EV/EBITDA' && m ? n0(evAt(+m[1])) : s.method === 'P/E' && m ? n0(+m[1] * F.eps[1]) : '–'; };
const CR = D.critiques;
const at = mv0 => half(OWN.med * (1 + mv0 / 100));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Buy, median target ₹${n0(medTp)}, on 7.5-10x FY28E EV/EBITDA`,
  blocks: [
    { p: `Ten houses had a known target on ${ASOF_TXT}. After Q1FY27, MOSL stayed Neutral (₹570, 7.5x FY28E EV/EBITDA: 'valuation has priced in all the positives'), JM Buy (₹660, 16x FY28E P/E), IIFL Buy (₹722, 10x FY28E EBITDA, silver US$60) and, in a 27-Jul press roundup, Nuvama ₹700, HSBC ₹770, 360 ONE ₹725, Systematix ₹669 and Citi ₹480 (the only house not at Buy or Neutral). Jefferies raised its target to ₹750 (Buy, 7.5x one-year-forward) on 26-Aug after zinc's rally; Antique was at Hold (₹660, 9x FY28E) in early July. The median is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}. The stock ran from ~₹532 (24-Jul) to ₹623 (26-Aug) and gave much of it back in September as silver fell ~8%.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['What the bulls say', 'What the bears say'], rows: CR.bull.map((x, i) => [x, CR.bear[i] || '']), source: 'Broker notes and press as cited (Jul-Sep 2026); GAM Research' } },
  ],
};

const sensRows = [
  ['Own median on reported forward years only (dates to Mar-2025)', `${n2(OWNX.med)}x × ${kEv.toFixed(3)} → ${half(OWNX.med * kEv)}x`, n0(evAt(half(OWNX.med * kEv)))],
  ['Set with Vedanta (distorted five-year history)', `move ${pc1(sens.withVedl)} → ${at(sens.withVedl)}x`, n0(evAt(at(sens.withVedl)))],
  ['Set without Hindustan Copper (the steepest de-rating)', `move ${pc1(sens.exCopper)} → ${at(sens.exCopper)}x`, n0(evAt(at(sens.exCopper)))],
  ['Wider metals and mining (steel set, NMDC, Coal India)', `move ${pc1(sens.wide)} → ${at(sens.wide)}x`, n0(evAt(at(sens.wide)))],
  ['Stock\'s own trailing EV/EBITDA move (not used, §7c)', `${pc1(evMv.HINDZINC)} vs its five-year median → ${at(evMv.HINDZINC)}x`, n0(evAt(at(evMv.HINDZINC)))],
  ['Street multiples (7.5x / 9x / 10x)', 'On our Sep-28E EBITDA and net cash', `${n0(evAt(7.5))} / ${n0(evAt(9))} / ${n0(evAt(10))}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EV/EBITDA gives {{dcf.tp|inr}}; the stock is at fair value`,
  blocks: [
    { h: 'How the street values Hindustan Zinc' },
    { p: 'Most houses that disclose a method use EV/EBITDA on FY28E (MOSL, IIFL, Antique, Jefferies on one-year forward); JM uses P/E. We use EV/EBITDA on the EBITDA the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), plus net cash at that date. The "At our numbers" column applies each broker\'s multiple to our Sep-28E EBITDA and net cash (JM\'s P/E to our FY28E EPS).' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', ourAt(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'World-class, low-cost asset; earnings at a price peak; we let zinc and silver ease'] },
    ], source: 'MOSL, JM and IIFL notes (PDF); Business Today (27-Jul, 7-Jul and 26-Aug-2026). n.d. = not disclosed in our source.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA (used)', `Every weekly close since Apr-2021: market value less net cash (cash + investments − borrowings, last March balance sheet) ÷ next full-year EBITDA (realised; ours for FY27-28E). Median ${n2(OWN.med)}x (25th-75th ${n2(OWN.p25)}-${n2(OWN.p75)}x, ${OWN.n} weeks); trough years: ${evTrough.length ? evTrough.join(', ') : 'none (FY24 EBITDA was 78% of FY23\'s)'}. By forward year: ${Object.entries(evByFy).map(([f, v]) => `${f} ${n1(X.medOf(v))}x`).join(', ')}`, `**Starting point: ${n2(OWN.med)}x**`],
      ['2. Sector move (five-year)', `Non-ferrous peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMv[s])}`).join(', ')}; median ${pc1(evMove)}. Set and method as in the Hindalco initiation. Excluded: ${EXCL.map(s => `${shortName(s)} (listed Jun-2026, no history)`).join('; ')}; Vedanta not in the set (pre-demerger history). Hindustan Zinc itself (${pc1(evMv.HINDZINC)}) is not used`, `× ${kEv.toFixed(3)}`],
      ['3. Growth vs the street', `Our EBITDA falls from FY27E to FY28E on our price deck, then flattens; the street's 9-10x (Antique, IIFL) imply sustained higher prices or growth`, 'No adjustment (§7c); see sensitivity'],
      ['4. Peers', `Trailing EV/EBITDA: ${USED.map(s => `${shortName(s)} ${n1(P[s].evEbitda)}x`).join(', ')}; Hindustan Zinc ${n1(P.HINDZINC.evEbitda)}x (Screener basis)`, 'Premium to aluminium for lower cost and silver'],
      ['5. Returns', `ROE 77% in FY26 on a small equity base; ${F.roe.map(r => Math.round(r) + '%').join(' / ')} in FY27-29E vs a 12.5% cost of equity`, 'No adjustment'],
      ['6. Result (nearest half-turn)', `${n2(OWN.med)}x × ${kEv.toFixed(3)} = ${n2(OWN.med * kEv)}x`, `**${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr + ₹${n0(ncSep)} cr net cash**`],
      ['7. Bull / bear', `Bull = own median without the move (${n2(OWN.med)}x → ${MULT.bull}x); bear = 25th percentile × move (${n2(OWN.p25)}x × ${kEv.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in prices, balance sheets and EBITDA to ${ASOF_TXT}; GAM estimates for FY27-28E EBITDA in the forward series; peers from Screener at the NSE close` } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since 2021: ${n1(evNowFy28)}x FY28E now`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), Math.round(medTp), Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr, net cash ₹${n0(ncSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E (${peMULT.base}x: the house one-year-forward P/E median since 2021, ${n2(FM.median)}x, no trough years, moved by the peers' P/E change of ${pc1(peMove)}) gives ₹${n0(mv('pe').value)}, close to the target. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity because it fades the margin to 50% and carries ₹11,000-12,000 cr a year of expansion capex before the new volume arrives (terminal value ${Math.round(V.tvShare)}% of EV). Both say the stock is fully priced at ₹${n0(price)}.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c, other windows, sub-sets and the stock\'s own move are shown, not added to the base multiple.' } },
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
    ], source: 'GAM Research. FCFF excludes treasury income; cost of equity used as the discount rate (net cash at the start).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers: non-ferrous set, Vedanta and metals and mining (sensitivity)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'EV/EBITDA vs 5-yr median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'HINDZINC' ? '**Hindustan Zinc**' : shortName(p.symbol) + (USED.includes(p.symbol) ? ' (set)' : ' (sensitivity)'), n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), peMv[p.symbol] != null ? pc(peMv[p.symbol]) : '–', n1(p.evEbitda), evMv[p.symbol] != null ? pc(evMv[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians 30-Sep-2021 to 30-Sep-2026. Vedanta Aluminium (listed Jun-2026) has no meaningful history and is left out.` } },
  ],
};

module.exports = { street, valuation };
