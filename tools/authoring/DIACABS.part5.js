// Diamond Power report, part 5: the street and the valuation (P/E on Sep-28E EPS; turnaround rule: own forward P/E since
// 1-Apr-2026 x the cables and electricals peers' move over the same window; EV/EBITDA and DCF cross-checks; sensitivities incl. the
// post-QIP regime-break window; scenarios; peers).
const X = require('./DIACABS.ctx');
const { F, V, n0, n1, n2, pc, pc1, price, mv, PEW, PE12, PEL, sector, sectorEv, SUB, k, kEv, drW, P, PEERS, USED, TND, EXCL, shortName, MEDW, Y5,
  MULT, ALT, epsSep, EVW, evMULT, evNow, rating, ST, medTp, ASOF_TXT, medByFy, trailPe, tpAt, sep, shares } = X;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(drW[s])} (${n1(P[s].pe)}x vs ${n1(MEDW[s])}x)`;
const exSyms = EXCL.map(e => e.sym);
const eps29NoTax = F.pbt[2] / shares, sepNoTax = (F.eps[1] + eps29NoTax) / 2;
const ebSep = sep(F.ebitda);
const S0 = ST[0];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one broker with a public target, InCred at ₹${n0(medTp)} (Add)`,
  blocks: [
    { p: `Coverage is thin. The only rating, target and method we found in sources dated on or before ${ASOF_TXT} is ${S0.broker}'s: ${S0.rating}, ₹${n0(S0.tp)}, ${S0.multiple}x ${S0.on} EPS (${sd(S0.date)}, when the price was ₹${n1(S0.priceAtCall)}; GoodReturns, 9-Jul-2026). Its case: ${S0.thesis.replace(/\.$/, '')}. The note came before the QIP and the Q1FY27 results, and its estimates are not public. Another summary (Univest, 8-Jul-2026) describes the same call as a move from "sell" to "hold"; we follow the one that states the method. Trendlyne and TipRanks show no consensus. The stock has since risen to ₹${n0(price)}, ${pc((price / S0.tp - 1) * 100)} above InCred's target.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: [
      ['Bulls: the plant is paid for and two-thirds empty, so every extra rupee of revenue earns a high incremental margin; at ₹7,500 cr of FY28 revenue (guidance) and a 12% margin, EPS would be well above ours.'],
      ['Bulls: the QIP brought in Motilal Oswal MF, HDFC MF and Capital Group; the stock was re-rated by long-only institutions, not just momentum.'],
      ['Bears: over 40% of the order book is from one group, and that group (Adani) is itself entering cables and wires.'],
      ['Bears: two qualified audits and a ₹370 cr depreciation catch-up in three years of operation; the tax shelter is of unknown size.'],
      ['Bears: every listed cable maker is adding medium- and high-voltage capacity; the margin on 11-33kV cables may not last.'],
    ], source: 'GoodReturns (9-Jul-2026); Q1FY27 presentation and call; Business Today (2-Sep-2026); GAM Research' } },
  ],
};

const sens = [
  ['**Post-QIP window (regime break; flagged)**', `Own forward median since the QIP (28-Jul-2026, ${X.fwdPe.filter(x => x[0] >= X.QIPD).length} weekly closes) × ${k.toFixed(3)} → ${ALT.postQip}x`, `**${tpAt(ALT.postQip)}**`],
  ['12-month window (own median since 1-Oct-2025)', `Own forward median ${n1(PE12.med)}x × peers' 12-month move (${pc1(SUB.r12)}) → ${ALT.r12}x`, tpAt(ALT.r12)],
  ['Since relisting (Sep-2023; near-zero-EPS years included)', `Own forward median ${n1(PEL.med)}x × ${k.toFixed(3)} → ${ALT.listing}x`, tpAt(ALT.listing)],
  ['Peers\' five-year move instead of the same-window move', `${pc1(SUB.five)} → ${ALT.five}x`, tpAt(ALT.five)],
  ['Cable makers only (Polycab, KEI, Finolex Cables, Apar, R R Kabel)', `${pc1(SUB.cables)} → ${ALT.cables}x`, tpAt(ALT.cables)],
  ['Published seven (set without R R Kabel)', `${pc1(SUB.p7)} → ${ALT.p7}x`, tpAt(ALT.p7)],
  ['Capital-goods / T&D set (BHEL report)', `${pc1(SUB.tnd)} → ${ALT.tnd}x`, tpAt(ALT.tnd)],
  ['Resolution bonds at face value (₹1,899 cr of debt, not ₹46 cr)', `P/E target unchanged (the bonds carry no interest in profit); EV/EBITDA ₹${n0(mv('ev').value)} → ~₹${n0(mv('ev').value - X.PT.BOND_DEFERRED / shares)}, DCF ₹${n0(mv('dcf').value)} → ~₹${n0(mv('dcf').value - X.PT.BOND_DEFERRED / shares)} (−₹${n0(X.PT.BOND_DEFERRED / shares)} a share)`, '{{dcf.tp|num}}'],
  ['InCred\'s multiple on our EPS', `24x Sep-28E EPS of ₹${n2(epsSep.base)}`, tpAt(24)],
  ['Tax shelter lasts through FY29E (no tax)', `Sep-28E EPS ₹${n2(sepNoTax)} × ${MULT.base}x`, n0(Math.round(sepNoTax * MULT.base / 5) * 5)],
  ['No sector move (the bull-case multiple)', `Own forward median ${n1(PEW.med)}x → ${MULT.bull}x`, tpAt(MULT.bull)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Diamond Power' },
    { p: 'We use the street\'s method so our target is comparable: P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). InCred uses P/E on Jun-28 EPS, close to our basis.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)}) – before the QIP and Q1FY27`, s.rating, n0(s.tp), s.method, `${s.multiple}x`, s.on, tpAt(s.multiple), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'The recovery is real, but six months of history at a normal margin is too short to capitalise at the post-QIP multiple'] },
    ], source: 'GoodReturns (9-Jul-2026) summary of InCred; GAM Research' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; house turnaround rule)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward P/E since 1-Apr-2026', `Turnaround: EPS was ₹0.32 (FY24) and ₹0.65 (FY25); FY26 is the first full year at a normal margin (11.7%) and scale, so the window starts on 1 April after it. Every weekly close (${PEW.n} points): price ÷ next full-year EPS (our FY28E). Median ${n1(PEW.med)}x (25th-75th percentile ${n1(PEW.p25)}-${n1(PEW.p75)}x; range ${n1(PEW.min)}-${n1(PEW.max)}x). No exceptional items in profit. Medians by fiscal year of the price date: ${Object.entries(medByFy).map(([y, v]) => `${y} ${n1(v.med)}x`).join(', ')}`, `**Starting point: ${n1(PEW.med)}x**`],
      ['2. Sector move (same window)', `Cables and electricals peers' trailing P/E on ${ASOF_TXT} vs their own medians since 1-Apr-2026: ${USED.map(drTxt).join(', ')}; median ${pc1(sector)}. Same set as the published KEI, Apar and R R Kabel reports. Excluded: ${EXCL.map(e => `${shortName(e.sym)} (${e.why.split(/[:(]/)[0].trim()})`).join('; ')}`, `× ${k.toFixed(3)}`],
      ['3. Growth vs the street', 'No consensus; InCred applies 24x Jun-28 EPS', 'No adjustment (§7c); see sensitivities'],
      ['4. Peers', `Used peers' median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; Diamond Power ${n1(trailPe)}x on the four quarters to Jun-2026 (pre-QIP EPS)`, 'Peers grow more slowly from a far larger base'],
      ['5. Returns', 'ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E vs a 13.4% cost of equity; no meaningful history', 'No premium (§7c)'],
      ['6. Result (nearest half-turn)', `${n1(PEW.med)}x × ${k.toFixed(3)} = ${n1(PEW.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(PEW.med)}x, rounds to the same ${MULT.bull}x: the bull case differs through earnings). Bear: 25th percentile with the move (${n1(PEW.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
    ], source: `Screener.in weekly prices to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY28E EPS (post-QIP shares)` } },
    { callout: `**Regime-break flag, and which value we would underwrite.** The six-month window holds two regimes: ${n1(PEW.min)}-22x forward EPS from April to mid-July, and 28-36x after the QIP (28-Jul-2026) and the Q1 results (13-Aug-2026), when mutual funds and foreign funds were allotted QIP shares. The rule uses the whole window, so the base (${MULT.base}x, {{dcf.tp|inr}}) sits far below the current ${n1(X.house.at(-1)[1])}x. On the post-QIP weeks alone the rule gives ${ALT.postQip}x, **₹${tpAt(ALT.postQip)}** (${pc((+tpAt(ALT.postQip).replace(/,/g, '') / price - 1) * 100)} vs the price). We publish on the rule. We would underwrite the post-break value only after Q2 and Q3FY27 confirm the ~₹700 cr quarterly run-rate and an 11%+ margin, and after an unqualified FY27 audit; until then the earlier regime is as much evidence as the later one. Thin own history: the window is six months (${PEW.n} weekly closes).` },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since Apr-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x' }], labels: 'last', lines: [{ v: PEW.med, text: `Median: ${n1(PEW.med)}x` }, { v: ALT.postQip, text: `Post-QIP: ${ALT.postQip}x`, color: '#b4232a' }], source: 'Screener.in weekly prices; GAM FY28E EPS' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-QIP window', 'InCred target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), +tpAt(ALT.postQip).replace(/,/g, ''), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebSep)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA gives ₹${n0(mv('ev').value)} (${pc(mv('ev').vsTarget)} vs the target): ${evMULT.base}x is Diamond Power's own one-year-forward EV/EBITDA median since 1-Apr-2026 (${n1(EVW.med)}x; EV uses net debt of ₹${n0(X.ND_PRE)} cr before the QIP, i.e. bonds at present value, and net cash of ₹${n0(-X.ND_POST)} cr after it), moved by the peers' same-window EV/EBITDA move of ${pc1(sectorEv)} (× ${kEv.toFixed(3)}). The market pays ${n1(evNow)}x Sep-28E EBITDA. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity and 6% terminal growth: working capital grows with revenue, so free cash flow is negative in FY27E. Both cross-checks sit well below the price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, other windows, peer sub-sets and street multiples are shown, not blended into the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash (debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Net cash after the QIP, so the cost of equity is the discount rate. Bonds at present value (₹45.6 cr) inside debt.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed cable, electricals and capital-goods peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Apr-26', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [shortName(p.symbol) + (USED.includes(p.symbol) ? '' : TND.includes(p.symbol) ? ' (T&D sensitivity)' : ' (sensitivity only)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null ? n1(p.pe) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : 'n.a.', Y5.dr[p.symbol] != null ? pc(Y5.dr[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Used in the sector move: ${USED.map(shortName).join(', ')}. Not shown: ${exSyms.map(shortName).join(', ')} (excluded).` } },
  ],
};

module.exports = { street, valuation };
