// Adani Energy Solutions report, part 5b: the rest of the valuation chapter (sensitivity rows, scenarios, DCF detail,
// peer table). Returns an array of blocks appended to the valuation section in part5.
const X = require('./ADANIENSOL.ctx');
const { F, n0, n1, n2, MULT, EMULT, SENS, EXTRA, PEERS, shortName, shares, segE, sep, coreSep, OWN, PTC } = X;
const { peersAsOf } = require('./asof-peers');
const SELF = peersAsOf(['ADANIENSOL'], '2026-09-30')[0];
const r0 = v => n0(Math.round(v));
const perK = 1000 * MULT.base / shares;

module.exports = [
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: [
    ...SENS.slice(1).map(s => [s.label, `${n1(s.med)}x × ${(1 + s.mvp / 100).toFixed(4)} → ${s.mult}x core`, r0(s.tp)]),
    ...EXTRA.map(s => [s.label, '–', r0(s.tp)]),
    ['IntelliSmart (₹3,050 cr, 22.3 mn meters): not in the base', 'Pending CCI at 30-Sep-2026; value depends on its returns, which management says are similar to AESL\'s own contracts', '–'],
    ['Growth uplift: none applied', 'PLAYBOOK §7c: no growth premium in the base; the street rows show what one would be worth', '–'],
  ], source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, alternative windows, the closest peer, other EBITDA bases and street views are shown, not used for the target. ESP at our base multiple in every row unless stated.' } },
  { callout: `**The rating sits on the window.** On the rule as written (own median since Apr-2021, ${n1(OWN.med)}x) the target is {{dcf.tp|inr}}, {{dcf.upside|chg}}: one step short of BUY. The post-break window (since Apr-2023) and the last 12 months, when the stock already traded below 17x forward EBITDA, give ₹${r0(SENS[1].tp)} and ₹${r0(SENS[2].tp)}; Power Grid's own re-rating (${X.pc2(X.SENSMV.pg)}) applied alone gives ₹${r0(SENS[3].tp)}. The base sits between the two camps; we flag it rather than pick a window by hand.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x core (the 75th percentile, set in the 2021-22 bubble) and ${EMULT.bull}x ESP. Since Apr-2023 even the 75th percentile (${n1(X.OWNPOST.p75)}x) is close to our base multiple (~₹${r0(X.tpAt(X.half(X.OWNPOST.p75 * X.k)))} on base forecasts): this bull case needs a return to pre-2023 multiples.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr (transmission ${segE('trans').map(n0).join(' / ')}); ${MULT.base}x Sep-28E core, ${EMULT.base}x ESP.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x core, ${EMULT.bear}x ESP. Each ₹1,000 cr of Sep-28E core EBITDA is ~₹${n1(perK)} a share.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt (Mar-27E, before the QIP cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. WACC 10.5% (beta set to 0.667 so the engine\'s rate equals our WACC; cost of equity ~12.5%, post-tax debt ~6.4%). The engine keeps working capital at 69% of revenue (mostly SCA financial assets), fades capex from ~49% to 10% of revenue in a straight line and cannot add the QIP cash or minorities.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Why the DCF is so far below:** a TBCB line pays a flat tariff for 35 years. Discounted at 10.5%, that is worth ~9.4x the first year's EBITDA; at 8% ~11.7x. The stock trades at ${n1(X.fwdEvNow)}x FY28E EBITDA and Power Grid at ~${n1(X.EVMV.POWERGRID.cur)}x trailing. The gap is the value the market puts on bids not yet won. That is a reasonable bet for India's grid, but it is a bet on future auctions at today's returns, which is why we stay at the stock's own multiple rather than the street's 22x.` },
  { exhibit: { type: 'table', title: 'Power peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...(SELF ? [['**Adani Energy Solutions**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
    ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
    ['PTC India (ESP comparator, standalone)', '–', '–', '–', '–', n1(PTC.now), '–'],
  ], source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026. AESL\'s market value uses Screener\'s share count; ours is 122.3 cr after the QIP.' } },
];
