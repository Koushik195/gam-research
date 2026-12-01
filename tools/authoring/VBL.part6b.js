// VBL report, part 6b: scenarios, DCF detail and sensitivity, listed peers (blocks appended to the valuation chapter).
const X = require('./VBL.ctx');
const { F, V, AS, n0, n1, n2, pc, X: MX, peMult, P, MOVE, PEERS, shortName, ASOF_TXT } = X;
const S = AS.scenarios;

module.exports = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'EPS CY27E / CY28E', 'What has to happen'], wide: [4], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', '₹{{scen.bull.eps.1|n2}} / ₹{{scen.bull.eps.2|n2}}', `${S.bull.narrative} Volume +${S.bull.volumeGrowthDelta} pp a year, revenue per case +${S.bull.revPerUnitDelta} pp, margin +${S.bull.marginDelta} pp; ${MX.MULT.pe.bull}x (VBL's 75th-percentile forward P/E since 2021 × the FMCG move).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', '₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}', `India volume +13% / +10% / +9%, International +27% / +11% / +10%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', '₹{{scen.bear.eps.1|n2}} / ₹{{scen.bear.eps.2|n2}}', `${S.bear.narrative} Volume ${S.bear.volumeGrowthDelta} pp a year, revenue per case ${S.bear.revPerUnitDelta} pp, margin ${S.bear.marginDelta} pp; ${MX.MULT.pe.bear}x (25th percentile × the move; VBL traded at 17-28x in 2021).`],
  ], source: 'GAM Research. Scenario deltas apply to all three years, including the half-reported CY26.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary (valuation date 31-Dec-2026, rolled 9 months to the target date)', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of CY27-41E free cash flow to the firm', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value (Dec-26)', '{{dcf.ev|num}}'],
    ['Add: net cash at Dec-26 (cash less all borrowings incl. leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Dec-26)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded; × (1 + Ke)^(9/12))**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ['Cost of equity = WACC (rf 6.5% + 0.9 × 6%; net debt ~0)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research. Engine note: the Excel DCF sheet labels the explicit years FY28E-FY42E; for VBL they are CY27E-CY41E.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed consumer and beverage peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs own 5-yr median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const q = P[p.symbol];
    return [p.symbol === 'VBL' ? '**Varun Beverages (CY25)**' : shortName(p.symbol), n0(q.mcapCr), n0(q.revenue), q.ebitdaMargin + '%', n1(q.pe), pc(MOVE[p.symbol]), n1(q.evEbitda), q.roe + '%']; }), source: `Screener.in; trailing multiples at the NSE close on ${ASOF_TXT}; peers' last fiscal year to March (FY26), VBL calendar 2025` } },
  { p: `VBL trades at a premium to most FMCG names on EV/EBITDA and in line on P/E, with faster growth but a lower ROE (it is far more capital-intensive than a brand owner: it owns plants, trucks and coolers). Alcobev stocks (United Spirits, United Breweries, Radico) are relevant only as a sensitivity: VBL's beer business is an option, not a business yet.` },
];
