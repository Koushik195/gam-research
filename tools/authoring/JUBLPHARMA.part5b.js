// Jubilant Pharmova report, part 5b: valuation. Sum of the parts on Sep-28E (the only 2026 broker that publishes its
// method, ICICI Direct, uses SoTP); segment multiples = ICICI's x the pharma sector's EV/EBITDA move (+7.5%, §7c A21), bull /
// bear from Jubilant's own EV/EBITDA range; P/E and DCF cross-checks; sensitivities.
const X = require('./JUBLPHARMA.val');
const { D, F, V, n0, n1, pc, pc1, ASOF_TXT, price, mv, MULT, SENS, SM, SMX, BLM, PND, ICICI, FIELD, metricSep, segPs, segShare, sotpV, HB, HEV, UP, DN, FWDFY, sBase, FM, troughBase,
  PEERS, MED5, MED5EV, derate, derateEv, PEER_SET, EXCL, CONTEXT, sectorCalc, sectorEvCalc, SECTOR, SECTOR_EV, k, kev, shortName, epsSep, ndSep27, corpSep, oiSep, SHARES, ebitdaT27, impliedEvSep, medTp, ratingFor, peFy28 } = X;
const { SHORT } = require('./JUBLPHARMA.part2');
const r10 = v => n0(Math.round(v / 10) * 10);
const vs = v => pc(v / V.tp * 100 - 100);
const sortDesc = (arr, by) => [...arr].sort((a, c) => by[c] - by[a]);
const SEGK = Object.keys(ICICI);
const unit = s => (FIELD[s] === 'revenue' ? 'EV/sales' : 'EV/EBITDA');
const mx = (s, m) => (FIELD[s] === 'revenue' ? m.toFixed(2) : m) + 'x';
const sRow = (label, v, basis) => [label, basis, r10(v), vs(v), ratingFor((v / price - 1) * 100)];
const P = sotpV.parts, part = n => P.find(p => p.name.startsWith(n));
const AS_NAME = Object.fromEntries(X.AS.valuation.parts.filter(p => p.seg).map(p => [p.seg, p.name]));

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: sum of the parts gives {{dcf.tp|inr}}; radiopharmaceuticals and CDMO injectables are ${Math.round(segShare('rpharm') + segShare('cdmo'))}% of the business value`,
  blocks: [
    { h: 'How the street values Jubilant' },
    { p: `Of the five broker targets we found for 2026, only ICICI Direct (8-Feb-2026) publishes its method: a **sum of the parts** on FY28E, with each business on its own EV/EBITDA (radiopharmaceuticals 15x, drug discovery 14x, CDMO injectables 12x, allergy 8x, API 5x) or EV/sales (radiopharmacies and generics 1.0x), less FY28E net debt. Earlier notes used P/E (Nirmal Bang, Feb-2025: 27x FY27E, its five-year average) and EV/EBITDA (Nuvama, Mar-2025: "11x FY27E"). We use the sum of the parts because the seven businesses have margins from 1% to 41% and growth from −3% to +38%; one multiple on group profit would mostly measure the mix. P/E and a DCF are cross-checks.` },
    { h: 'Our multiples, and why they are anchored on a broker' },
    { p: `The house rule is a company's own history moved by the sector. Jubilant's own history cannot be split by business, and no listed Indian company runs a radiopharma, allergy-extract or North American fill-finish business to take a history from. So we anchor each multiple on ICICI Direct's (the only published set) and move it by the pharma sector's EV/EBITDA re-rating since then: the nine-peer set's trailing EV/EBITDA at the ${ASOF_TXT} close against each one's five-year median, median **+${SECTOR_EV}%** (§7c A21; our reproduction ${pc1(sectorEvCalc)}). Rounded to the nearest half-turn (EV/sales to 0.05x). Bull and bear multiply the base by Jubilant's own trailing EV/EBITDA 75th and 25th percentile over the median since Apr-2021 (${n1(HEV.p75)}x and ${n1(HEV.p25)}x over ${n1(HEV.med)}x: x${UP.toFixed(2)} and x${DN.toFixed(2)}). Corporate costs and the other income inside segment EBITDA are charged at the blended multiple of the parts (${BLM.base}x). Proprietary novel drugs, which have no revenue, are valued at the present value of their losses, not a multiple.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (Sep-28E metrics; ₹ crore)', head: ['Business', 'Metric', 'Sep-28E metric', 'ICICI Direct', 'Ours (bull / bear)', 'Value', '₹ / share', '% of parts'], rows: [
      ...SEGK.map(s => { const p = P.find(x => x.name === AS_NAME[s]); return [SHORT[s], unit(s), n0(metricSep(s)), mx(s, ICICI[s]), `**${mx(s, SM[s].base)}** (${mx(s, SM[s].bull)} / ${mx(s, SM[s].bear)})`, n0(p.value), n0(p.perShare), `${Math.round(segShare(s))}%`]; }),
      ['Less: net corporate costs', 'EV/EBITDA', n0(corpSep), 'Not deducted', `${BLM.base}x (${BLM.bull}x / ${BLM.bear}x)`, n0(part('Less: net corporate').value), n0(part('Less: net corporate').perShare), ''],
      ['Less: other income inside segment EBITDA', 'EV/EBITDA', n0(oiSep), 'Not deducted', `${BLM.base}x (${BLM.bull}x / ${BLM.bear}x)`, n0(part('Less: other income').value), n0(part('Less: other income').perShare), ''],
      ['Less: proprietary novel drugs', 'PV of losses', '', 'Not valued', `₹${-PND.base} cr (nil / ₹${-PND.bear} cr)`, n0(part('Less: Proprietary').value), n0(part('Less: Proprietary').perShare), ''],
      ['Less: net debt at Sep-27E (incl. leases)', '', '', 'FY28E ₹3,172 cr', '½ Mar-27E + ½ Mar-28E', n0(-ndSep27), n0(-ndSep27 / SHARES), ''],
      { hl: true, cells: ['**Equity value**', '', '', '', '', `**${n0(sotpV.equity)}**`, `**${n0(sotpV.equity / SHARES)}**`, ''] },
      { hl: true, cells: ['**12-month target (rounded)**', '', '', 'ICICI ₹1,310', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP'] },
    ], source: `GAM (engine SOTP, checked in JUBLPHARMA.val.js); ICICI Direct Q3FY26 note (8-Feb-2026). Shares ${n1(SHARES)} cr` } },
    { exhibit: { type: 'table', title: `Pharma sector factor: trailing multiples at the ${ASOF_TXT} close vs five-year medians`, head: ['Company', 'P/E (x)', '5-yr median', 'vs median', 'EV/EBITDA (x)', '5-yr median', 'vs median'], rows: [
      ...sortDesc(PEER_SET, derateEv).map(s => [shortName(s), n1(PEERS.find(p => p.symbol === s).pe), n1(MED5[s]), pc1(derate[s]), n1(PEERS.find(p => p.symbol === s).evEbitda), n1(MED5EV[s]), pc1(derateEv[s])]),
      { hl: true, cells: ['**Median of the nine (set: P/E +8.2%, EV/EBITDA +7.5%)**', '', '', `**${pc1(sectorCalc)}**`, '', '', `**${pc1(sectorEvCalc)}**`] },
      ['Jubilant Pharmova (outside the set)', n1(X.P.JUBLPHARMA.pe), n1(MED5.JUBLPHARMA), pc1(derate.JUBLPHARMA), n1(X.P.JUBLPHARMA.evEbitda), n1(MED5EV.JUBLPHARMA), pc1(derateEv.JUBLPHARMA)],
      ...EXCL.map(s => [shortName(s), '', '', '', '', '', `Excluded: ${D.peers.excluded[s]}`]),
    ], source: `Screener.in P/E and EV multiple series, 30-Sep-2021 to ${ASOF_TXT}, scaled to NSE closes (asof-peers.js); PLAYBOOK §7c A21. ${D.peers.note}` } },
    { pair: [
      { type: 'hbar', title: 'Where the value is', unit: '₹ per share, base case', x: SEGK.map(s => SHORT[s]), series: [{ name: 'Value', values: SEGK.map(s => Math.round(segPs[s])), fmt: 'num' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['Sum of the parts (target)', 'P/E', 'DCF', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'Sum of the parts (target)', source: 'GAM Research; street targets Jan-Aug 2026' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts**', '**Target**', 'Sep-28E segment EBITDA / sales; net debt Sep-27E', '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `${MULT.base}x Sep-28E EPS ₹${n1(epsSep)} (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, WACC 11.6%, g 5%', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { p: `**The P/E cross-check.** Jubilant's one-year-forward P/E since Apr-2021 on EPS before one-off items, every fifth weekly close, leaving out trough years (${troughBase.join(', ')}: normalised EPS below half its prior three-year peak): median ${n1(HB.med)}x (25th-75th ${n1(HB.p25)}-${n1(HB.p75)}x; ${HB.n} points; by forward year ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}). FY22 is not tested against earlier years because FY19-21 included Jubilant Ingrevia. x ${k} (sector P/E move) = ${n1(HB.med * k)}x → ${MULT.base}x on Sep-28E EPS of ₹${n1(epsSep)} = ₹${n0(mv('pe').value)}, ${pc(mv('pe').vsTarget)} vs the target. The stock trades at ${n1(peFy28)}x our FY28E EPS. The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'}: heavy capex keeps free cash flow low until FY28E. At our target the group trades at ${n1(impliedEvSep)}x Sep-28E EBITDA (Screener basis), against its own ${n1(HEV.med)}x trailing median.` },
    { exhibit: { type: 'table', title: 'Sensitivity: other ways to value it (not used in the base)', head: ['Alternative', 'Basis', 'Value (₹)', 'vs base', 'Rating'], wide: [0, 1], rows: [
      sRow('ICICI Direct\'s multiples as published (no sector move)', SENS.noMove, `${SEGK.map(s => mx(s, SMX[s].base)).join(' / ')}; same metrics and deductions`),
      sRow('Whole company on its own EV/EBITDA (no sum of the parts)', SENS.groupEv, `Own trailing median ${n1(HEV.med)}x x ${kev} = ${SENS.groupEvMult}x on trailing EBITDA at the target date (₹${n0(ebitdaT27)} cr), less net debt`),
      sRow('House P/E rule on reported EPS (forwardMedian)', SENS.repPeVal, `Median ${n1(FM.median)}x (FY25 includes the ₹672 cr SOFIE gain; trough years ${FM.troughYears.join(', ')}) x ${k} = ${SENS.repPe}x on Sep-28E EPS`),
      sRow('Other income left inside segment EBITDA (as reported)', SENS.oiIn, 'No deduction for the ₹70-80 cr a year'),
      sRow('Novel drugs at nil', SENS.pnd0, 'Out-licensed with no further cost'),
      sRow('Street median target (five notes, Jan-Aug 2026)', medTp, 'Range ₹1,140-1,557'),
    ], source: 'GAM Research. Rating = what the value would imply against the 30-Sep price under the house rule' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Radiopharma growth +3pp and margin +2pp, CDMO growth +4pp and margin +2pp; multiples at the 75th percentile of own history (radiopharma ${SM.rpharm.bull}x, CDMO ${SM.cdmo.bull}x).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; multiples as above.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Radiopharma growth and margin −4pp, CDMO growth −6pp and margin −4pp; multiples at the 25th percentile (radiopharma ${SM.rpharm.bear}x, CDMO ${SM.cdmo.bear}x).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27E (model, incl. leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value**', `**₹${r10(mv('dcf').value)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. One discount rate, 11.6% (risk-free 6.5%, beta 0.85, equity premium 6%); terminal growth 5%; growth fades to 7% and EBITDA margin to 21% by FY42; capex fades to 6% of sales.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Listed pharma peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JUBLPHARMA' ? '**Jubilant Pharmova**' : shortName(p.symbol) + (CONTEXT.includes(p.symbol) ? ' (context; not in the factor set)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, scaled to the ${ASOF_TXT} NSE close (asof-peers.js). None of these runs Jubilant's mix of businesses; Syngene (CRO), Gland (injectables) and Sai Life (CRDMO) are shown for the nearest single businesses` } },
  ],
};

module.exports = { valuation };
