// CIE Automotive India report, part 5: the street and the valuation (P/E on Sep-28E EPS = ¼ CY27E + ¾ CY28E; EV/EBITDA
// and DCF cross-checks; sector factor reproduced per peer).
const X = require('./CIEINDIA.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, mv, OWN, POST23, FM, buckets, sectorDr, evDr, post23Dr, forgDr, k, PE5, EV5, FPE, PEERS, USED, EXCL, shortName,
  MULT, SENS, epsSep, evMed, evP25, evP75, evNow, evMULT, evConv, ebitdaSep28, rating, ST, medTp, ASOF_TXT, sepNow, cleanBy, buyBelow, sellAbove } = X;
const r10 = v => Math.round(v / 10) * 10;
const ourAt = m => n0(r10(m * epsSep.base));
const eMar28 = F.eps[1] * 0.75 + F.eps[2] * 0.25;
const dt = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const atOur = s => (s.broker === 'Motilal Oswal' ? n0(r10(18 * eMar28)) : s.broker === 'ICICI Direct' ? n0(r10(21 * F.eps[1])) : '–');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: five Buys/Accumulates, targets ₹485-600 (median ₹${n0(medTp)})`,
  blocks: [
    { p: `Every broker note we found standing on ${ASOF_TXT} was positive: Motilal Oswal, Axis Securities, Arihant and ICICI Direct at Buy, Geojit at Accumulate. Targets range from ₹485 to ₹600; the median of ₹${n0(medTp)} is ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}. Targets came down after the Q2CY26 results (Motilal Oswal ₹542 → ₹501, Axis ₹530 → ₹485) as India growth lagged the market. ${D.street._note}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'GAM Research; Q2CY26 call; AR CY25' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the stock trades at ${n1(sepNow)}x`,
  blocks: [
    { h: 'How the street values CIE Automotive India' },
    { p: 'Three of the five houses value CIE on P/E: Motilal Oswal ~18x Mar-28E EPS, ICICI Direct 21x CY27E and Geojit (18x CY26E in its last readable note). Axis uses a sum of the parts with separate P/E multiples for India and Europe (the multiples are behind a login); Arihant uses a DCF. We therefore use P/E, on the earnings the market will look at in September 2027: Sep-28E = ¼ CY27E + ¾ CY28E (the twelve months to Sep-2028). "At our EPS" applies a broker\'s P/E to our EPS for the same period.' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our EPS (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${dt(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', atOur(s), s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'Steady India, Europe stabilised, priced below its own history; growth lag and cash pool cap the multiple'] },
    ], source: 'Broker notes as cited in deep.json. Axis and Geojit PDFs are behind a login (rating and target from listings).' } },
    { h: `Our multiple: ${MULT.base}x, and how we get there` },
    { exhibit: { type: 'table', title: 'Own one-year-forward P/E by period (price ÷ next full calendar-year EPS)', head: ['Dates', 'Forward year', 'EPS before one-offs (₹)', 'Median P/E', 'Reported EPS (₹)', 'Median P/E (reported)'], rows: buckets.map(x => [x.period, x.cy, `${n2(x.clean)}${x.trough ? ' (trough)' : ''}`, `${n1(x.med)}x`, `${n2(x.rep)}${x.repTrough ? ' (trough)' : ''}`, x.rep > 0 ? `${n1(x.repMed)}x` : 'n.m. (loss)']), source: `Screener.in prices (every 5th trading day) to ${ASOF_TXT}; company recurring PAT; GAM estimates for CY26E-27E` } },
    { exhibit: { type: 'table', title: 'Deriving the target multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1a. Own history, EPS before one-offs (used)', `One-year-forward P/E since Apr-2021 (${OWN.kept.length} weekly points; no trough years on EPS before one-offs). Median ${n1(OWN.med)}x, 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x. Used because reported EPS swings with the German write-down (CY22: −₹3.6) and sale gain (CY23: ₹29.7 vs ₹21.0 before one-offs)`, `${n1(OWN.med)}x`],
      ['1b. Own history, reported EPS (house function)', `forwardMedian on reported EPS: ${n1(FM.median)}x. The 2021 dates (forward year CY22, a loss) drop out; 2022 dates read 8.3x on CY23's inflated EPS`, `${n1(FM.median)}x (sensitivity)`],
      ['2. Sector de-rating', `Auto-component peers' trailing P/E on ${ASOF_TXT} vs their five-year medians (table below): median of ${USED.length} usable peers ${pc1(sectorDr)}. Excluded: ${EXCL.map(s => shortName(s)).join(' and ')}. CIE India is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th percentile ${n1(OWN.p25)}x, each × ${k.toFixed(3)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Growth (not applied)', `EPS +{{F.epsGrowth.0|n1}}% / +{{F.epsGrowth.1|n1}}% / +{{F.epsGrowth.2|n1}}% in CY26-28E, after three flat years; ROE ~12-13%, close to the cost of equity`, 'Sensitivity only (§7c)'],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; company recurring PAT; GAM estimates` } },
    { exhibit: { type: 'table', title: `The sector factor, peer by peer: trailing P/E on ${ASOF_TXT} vs five-year median (from 30-Sep-2021)`, head: ['Peer', 'P/E now (x)', '5-yr median (x)', 'P/E move', 'EV/EBITDA move', 'Used?'], rows: PE5.map(r => { const e = EV5.find(x => x.s === r.s); return [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), e?.move != null ? pc1(e.move) : '–', USED.includes(r.s) ? 'Yes' : `No: ${D.peers.excluded[r.s].split(':')[0]}`]; }).concat([{ hl: true, cells: ['**Median of used peers**', '', '', `**${pc1(sectorDr)}**`, `**${pc1(evDr)}**`, ''] }]), source: 'Screener.in P/E and EV/EBITDA series; method of tools/authoring/sector-factor.js (Motherson Sumi Wiring, Schaeffler and ZF CV medians start at their first Screener point: Apr-2022, Feb-2023, May-2022)' } },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before one-offs): ${n1(sepNow)}x Sep-28E now, ${n1(OWN.med)}x median`, unit: 'Price ÷ next full-year EPS (x)', x: OWN.kept.map(x => x[0]), series: [{ name: 'Forward P/E', values: OWN.kept.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), Math.round(medTp), price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr plus net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF CY27-41E, 12.2%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks say.** EV/EBITDA: the stock's trailing EV/EBITDA median since Apr-2021 (${n1(evMed)}x; 25th-75th ${n1(evP25)}-${n1(evP75)}x; ${n1(evNow)}x now) × the sector's ${pc1(evDr)} EV/EBITDA move, restated to Sep-28E EBITDA (×${n2(evConv)}), gives ${evMULT.base}x and ₹${n0(mv('ev').value)}. The DCF (cost of equity 12.2%, which equals the WACC for a company with net cash; terminal growth 5.5%; 41% of value in the terminal) gives ₹${n0(mv('dcf').value)}. Both sit above the P/E target, so the target is not stretched. Neither is weighted into it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['House median on reported EPS', `${n1(FM.median)}x × ${k.toFixed(3)} = ${SENS.house}x`, ourAt(SENS.house)],
      ['History since Jan-2023 only', `Median ${n1(POST23.med)}x × the post-2023 sector move (${pc1(post23Dr)}) → ${SENS.post23}x`, ourAt(SENS.post23)],
      ['No sector de-rating', `${n1(OWN.med)}x → ${SENS.noFactor}x`, ourAt(SENS.noFactor)],
      ['Forgings subset as the factor (Bharat Forge, Ramkrishna, Happy Forgings)', `${FPE.map(r => `${shortName(r.s)} ${pc1(r.move)}`).join(', ')}; median ${pc1(forgDr)} → ${SENS.forg}x. Distorted: these P/Es sit on trough or exceptional-hit earnings`, ourAt(SENS.forg)],
      ['Motilal Oswal\'s multiple', '18x on our Sep-28E EPS', ourAt(18)],
      ['CY22 EPS incl. German operating profit (₹19.75)', `Only the eight 2021 dates change (13.3x → ~12x); median ${n1(OWN.med)}x barely moves`, ourAt(MULT.base)],
      ['Price-implied multiple', `₹${n0(price)} ÷ ₹${n1(epsSep.base)}`, `${n1(sepNow)}x`],
    ], source: `GAM Research. Per PLAYBOOK §7c, alternative windows and sub-sets are shown, not used. BUY below ~₹${n0(buyBelow)}, SELL above ~₹${n0(sellAbove)} on our target.` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile, de-rated).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|n1}}% / +{{F.salesGrowth.1|n1}}% / +{{F.salesGrowth.2|n1}}%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, de-rated).`],
    ], source: 'GAM Research' } },
  ],
};

valuation.blocks.push(
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of CY27-41E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Plus: net cash at Dec-26E (engine basis, excl. cash-pool loans)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Dec-26)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Cost of equity 12.2% (risk-free 6.5%, equity premium 6%, beta 0.95); with net cash it is also the WACC. Revenue growth fades to 6.5%, margin to 15.5%, capex to 5% of revenue.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed peers (auto components and forgers)', head: ['Company', 'Market value (₹ cr)', 'Last year', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const m = [...PE5, ...FPE].find(r => r.s === p.symbol); return [p.symbol === 'CIEINDIA' ? '**CIE Automotive India**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : !USED.includes(p.symbol) ? ' (forgings subset)' : ''), n0(p.mcapCr), p.fy, n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : 'n.d.', n1(p.pe), m?.move != null ? pc1(m.move) : '–', n1(p.evEbitda), p.roe != null ? p.roe + '%' : 'n.d.']; }), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. CIE and Schaeffler India report on calendar years (CY25), the rest on FY26 (Mar-26). Happy Forgings listed Dec-2023.` } },
);

module.exports = { street, valuation };
