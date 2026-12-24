// Inox Wind report, part 5 (continued): the valuation chapter: scenarios, DCF detail, peers. Called by part5.js with its exports.
const X = require('./INOXWIND.ctx');
const { SYM, V, F, n0, n1, n2, pc1, rup, ASOF_TXT, price, OWN, MULT, epsSep, P, PEERS, EXCLUDED, medS, med5, drS, FY26, DCFALT, dcfWith } = X;
const WCS = [F.owcPct, 60, 40, 25], rs = v => `${v < -0.5 ? '−' : ''}₹${n0(Math.abs(v))}`;
module.exports = ({ nm, coreBlocks }) => ({
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives {{dcf.tp|inr}}; more recent evidence points to ₹${n0(X.altTp.street)}-${n0(X.altTp.r12)}`,
  blocks: [
    ...coreBlocks,
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n2(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (rule)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr in FY27-29E; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${MULT.base}x on Sep-28E EPS of ₹${n2(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (the bottom quarter of its own history, with the sector move) on Sep-28E EPS of ₹${n2(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The cash-flow valuation in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of free cash flow, FY28-42E', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Net cash / (net debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'],
      { hl: true, cells: ['**Value per share in 12 months (unrounded)**', `**₹${n1(V.blend.methods.find(m => m.key === 'dcf').value)}**`] },
      ['Same, if extra sales tie up 60% / 40% / 25% of revenue in working capital', `₹${n0(DCFALT.w60)} / ₹${n0(DCFALT.w40)} / ₹${n0(DCFALT.w25)}`],
      ['Memo: net deferred-tax asset not included', `₹${n1(FY26.netDta / F.shares)} a share`],
    ], source: 'GAM Research. Cost of equity 14.0%, terminal growth 5.5%, margin fading from 20% to 16% by FY42E. The tax rate on operating profit (37%) includes the share of outside shareholders.' } },
    { exhibit: { type: 'table', title: 'DCF value (₹ a share): discount rate down the side, working capital needed per rupee of extra sales across', head: ['Discount rate', ...WCS.map(w => `${Math.round(w)}%${w === F.owcPct ? ' (base)' : ''}`)], rows: [12, 13, 14, 15].map(r => [r === 14 ? '**14% (base)**' : `${r}%`, ...WCS.map(w => rs(dcfWith(w, r)))]), source: 'GAM Research; terminal growth 5.5%. A minus sign means cash flows do not cover the debt.' } },
    { exhibit: { type: 'table', title: `Peers at the close on ${ASOF_TXT}`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median since Apr-25', 'vs that median', '5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === SYM ? '**Inox Wind**' : `${nm(p.symbol)}${EXCLUDED[p.symbol] ? ' (not used)' : ''}`, n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), ...(p.symbol === 'ABB' ? ['n.m.', 'n.m.', 'n.m.'] : [medS[p.symbol] ? n1(medS[p.symbol]) : '–', drS[p.symbol] == null ? '–' : pc1(drS[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–']), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: 'Screener.in, trailing multiples; five-year medians for Waaree and Premier run from their 2024 listings; n.m. = not meaningful' } },
    { exhibit: { type: 'table', title: 'Why some peers are left out of the sector move', head: ['Company', 'Reason'], wide: [1], rows: Object.entries(EXCLUDED).map(([s, w]) => [nm(s), rup(w.replace(/ \(BHEL\.ctx\.js\)/g, ''))]), source: 'GAM Research; same set as our BHEL and Suzlon reports' } },
    { p: `No other listed wind or renewable-equipment maker has a clean five-year history of P/E multiples. So, as in our Suzlon report, the sector move comes from six capital-goods and electrical-equipment companies. The three closest names, Suzlon, Waaree and Premier, have fallen much further than the ${pc1(X.sectorS)} of the set's middle company: ${['SUZLON', 'WAAREEENER', 'PREMIERENE'].map(s => `${nm(s)} ${pc1(drS[s])}`).join(', ')} against their own medians since April 2025.` },
  ],
});
