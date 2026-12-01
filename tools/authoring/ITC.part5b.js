// ITC report, part 5b: cross-checks (own forward P/E x FMCG factor; DCF), scenarios, DCF detail, peers (valuation, continued).
const X = require('./ITC.ctx');
const { F, V, AS, n0, n1, n2, pc, pc1, price, mv, OWN, DV, PEERS, PR, impliedWacc, ownMove, fmcgRows, epsSep28, PE, VAL } = X;
const so = mv('sotp'), pe = mv('pe'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : ''}${Math.round(v)}%`;
const nm = s => VAL.NAMES[s] || s;
const fund = p => [`${p.ebitdaMargin}%`, `${p.roe}%`];

const blocks = [
  { h: 'Cross-checks: P/E on the whole company and DCF' },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**Sum of the parts (segment P/E)**', '**Target**', 'Sep-28E segment EBIT; listed stakes at market −20%; net cash', `Cigarettes ${PE.cig.base}x, FMCG ${PE.fmcg.base}x, Agri ${PE.agri.base}x, Paper ${PE.paper.base}x, Others ${PE.oth.base}x`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E (whole company)', 'Cross-check', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pe.mult}x (bull ${pe.multiple.bull}x, bear ${pe.multiple.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pe.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `10-year FCFF, ${n1(V.ke)}% discount rate, g ${V.terminalGrowth}%`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'The P/E cross-check: own forward P/E, consistent through the hotels demerger', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
    ['1. Own history (base)', `One-year-forward P/E since Apr-2021 on EPS before exceptional items: median **${n1(OWN.base.median)}x** (${OWN.base.n} weekly closes; no trough years: FY27E EPS ₹${n2(F.eps[0])} is above half of FY26's). Calendar-year medians: ${Object.entries(OWN.yearMed).map(([y, v]) => `${y} ${n1(v)}x`).join(', ')}. On 30-Sep-2026: ${n1(X.fwdPe)}x FY28E.`, `Starting point ${n1(OWN.base.median)}x`],
    ['2. Demerger consistency', `Screener scales pre-6-Jan-2025 prices for the demerger (₹451.45 vs the NSE close of ₹481.6 on 3-Jan-2025); we undo it so price and EPS both include hotels before the demerger, and deduct ₹26 (the distributed 60%) where the forward year is FY26. On Screener's adjusted prices the median is ${n1(OWN.screenerBei.median)}x`, 'Small effect (+0.5x)'],
    ['3. Exceptional items', `On reported EPS (FY25 ₹27.77 incl. the demerger gain) the house forwardMedian gives ${n1(OWN.reported.median)}x: the gain makes FY24-25 P/Es look like 16x instead of ~27x`, 'Base uses EPS before exceptional items; reported median is a sensitivity'],
    ['4. Sector move', `FMCG peers' trailing P/E vs five-year medians on 30-Sep-2026, ITC excluded: median ${pc1(DV.fmcg.move)} (table below). ITC itself ${pc1(ownMove)} (not blended in, per §7c)`, `${n1(OWN.base.median)}x × ${(1 + DV.fmcg.move / 100).toFixed(3)} = ${n1(OWN.base.median * (1 + DV.fmcg.move / 100))}x → **${pe.mult}x**`],
    ['5. Growth and returns', `EPS CAGR FY26-29E ~${n1(X.epsCagr)}%; ROE ~28%; dividend yield ~${n1(X.divYield)}%`, 'No premium for growth; returns support the level'],
  ], source: 'Screener.in; NSE (3-Jan-2025 close, 6-Jan-2025 special pre-open); GAM Research (ITC.own.js)' } },
  { exhibit: { type: 'table', title: 'FMCG sector factor at 30-Sep-2026 (P/E; reproduction of the §7c factor, ITC excluded)', head: ['Peer', 'Trailing P/E 30-Sep-26', 'Five-year median', 'Move'], rows: [
    ...fmcgRows.map(r => [nm(r.sym), n1(r.pe), n1(r.pe5), pc1(r.peMove)]),
    ['ITC (excluded)', n1(X.itcMove.pe), n1(X.itcMove.pe5), pc1(X.itcMove.peMove)],
    { hl: true, cells: ['**Median of the ten peers**', '', '', `**${pc1(DV.fmcg.moveCalc)}**`] },
  ], source: 'node tools/authoring/sector-factor.js --metric pe --set HINDUNILVR,ITC,BRITANNIA,DABUR,MARICO,GODREJCP,COLPAL,TATACONSUM,EMAMILTD,PGHH,GILLETTE --exclude ITC (EV/EBITDA: −26.40%)' } },
  { callout: `**What the cross-checks say.** The P/E check (₹${n0(pe.value)}, ${pctv(pe.vsTarget)} vs the target) values ITC as one FMCG stock at its own history after the sector de-rating; it is higher than the SOTP because ITC's own multiple was earned when cigarettes were taxed predictably, while the SOTP prices cigarettes off Godfrey Phillips and VST. The DCF (₹${n0(dc.value)}) says the cash flows are worth a little more than the price at an ${n1(V.ke)}% cost of equity; the price implies ~${n1(impliedWacc)}%. Neither cross-check reaches the BUY threshold: a target of ₹${n0(price * 1.15)} or more would need ~${n1(price * 1.15 / epsSep28)}x Sep-28E EPS for the whole company.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Segment P/Es: cigarettes ${PE.cig.bull}x, FMCG ${PE.fmcg.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Cigarette volumes −6% / +2% / +2%, EBIT per stick restored by Q4FY27; FMCG +13% / +11% / +11%; cigarettes ${PE.cig.base}x, FMCG ${PE.fmcg.base}x.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Segment P/Es: cigarettes ${PE.cig.bear}x, FMCG ${PE.fmcg.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: model net cash at Mar-27E (incl. strategic stakes at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research; beta ${AS.dcf.beta} (debt-free staple), cost of equity ${n1(V.ke)}%; tax line includes minorities (${AS.taxRate[0]}%)` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed peers at the 30-Sep-2026 close (trailing)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ITC' ? '**ITC**' : p.symbol === 'NESTLEIND' ? 'Nestle India' : nm(p.symbol), n0(p.mcapCr), n0(p.revenue), fund(p)[0], n1(p.evEbitda), n1(p.pe), fund(p)[1]]), source: 'Screener.in via asof-peers.js, scaled to the NSE close on 30-Sep-2026. Nestle is outside the FMCG factor set (no five-year P/E history on Screener).' } },
];

module.exports = { blocks };
