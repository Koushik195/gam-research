// Ashok Leyland (ASHOKLEY) report, part 5b: valuation continued (sensitivity rows, scenarios, DCF detail, peers).
const X = require('./ASHOKLEY.ctx');
const { n0, n1, pc, pc1, price, shares, EVS, EVS21, EVSRR, MULT, ALT, secEvCv, secEv5, secEvAll, secEvRR, kCv, k5, drEv, drEv5, drPe, P, PEERS, EXCL, CVS, USED, shortName, valAt, ebSep, medStreetMult, ASOF_TXT, HLF_MV, HLF_VAL, HLF_UP, HLF_BOOK, OPT, OHM_PV, SWITCH_BOOK, H } = X;
const r5 = v => Math.round(v / 5) * 5;
const upWith = hlfVal => hlfVal - HLF_BOOK - OPT - OHM_PV; // SOTP adjustment with another HLF value
const jmHlf = 1.5 * H.netWorthGroupFy26Cr * H.alStakePct / 100;

const blocks = [
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
    ['Own window since Apr-2021 (no turnaround rule)', `Median ${n1(EVS21.med)}x × peers' five-year move ${pc1(secEv5)} (${k5.toFixed(3)}) = ${ALT.since21}x`, n0(r5(valAt(ALT.since21)))],
    ['Re-rating window since Apr-2025 (1-Dec-2026 regime-break check)', `The multiple stepped up once margins reached 13%: median ${n1(EVSRR.med)}x since 1-Apr-2025 × peers' same-window move ${pc1(secEvRR)} = ${ALT.rerate}x. Flagged, not used (house rule: publish on the rule as written)`, n0(r5(valAt(ALT.rerate)))],
    ['CV sub-set for the sector move', `Eicher Motors and Force Motors: ${CVS.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}; median ${pc1(secEvCv)} → ${n1(EVS.med)}x × ${kCv.toFixed(3)} = ${ALT.cv}x (Tata Motors CV, listed Nov-2025: ${pc(drEv.TMCV)} since listing, shown only)`, n0(r5(valAt(ALT.cv)))],
    ['Full auto set incl. Bajaj Auto and Escorts', `Median ${pc1(secEvAll)} → ${ALT.all}x`, n0(r5(valAt(ALT.all)))],
    ['Peers vs five-year medians instead of the same window', `Median ${pc1(secEv5)} → ${n1(EVS.med)}x × ${k5.toFixed(3)} = ${ALT.five}x`, n0(r5(valAt(ALT.five)))],
    ['No sector move (bull multiple)', `${MULT.bull}x on base EBITDA`, n0(r5(valAt(MULT.bull)))],
    ['Street median multiple', `${medStreetMult}x on our Sep-28E EBITDA`, n0(r5(valAt(medStreetMult)))],
    ['HLF at full proxy value (no 20% discount)', `+₹${n0(HLF_MV - HLF_VAL)} cr`, n0(r5(valAt(MULT.base, upWith(HLF_MV))))],
    ['HLF at 1.5x FY26 book (JM Financial)', `₹${n0(jmHlf)} cr for AL's 61.12%`, n0(r5(valAt(MULT.base, upWith(jmHlf))))],
    ['HLF at cost only', `₹${n0(HLF_BOOK)} cr (no uplift)`, n0(r5(valAt(MULT.base, upWith(HLF_BOOK))))],
    ['Switch at zero instead of cost', `−₹${n0(SWITCH_BOOK)} cr`, n0(r5(valAt(MULT.base) - SWITCH_BOOK / shares))],
    ['Growth / returns premium', 'EBITDA CAGR ~9%, ROE ~28%: already in the window that set the median', 'not applied (§7c)'],
  ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, re-rating windows, growth and returns views are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Operating multiple ${MULT.bull}x (no sector move).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Volume +{{as.volume.growth.0|n1}}% / +{{as.volume.growth.1|n1}}% / +{{as.volume.growth.2|n1}}%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EBITDA plus HLF, net cash and subsidiaries.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Operating multiple ${MULT.bear}x (25th percentile, de-rated).`],
  ], source: 'GAM Research. HLF, Switch UK debt and OHM are the same in all three cases.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: treasury (net cash and subsidiaries at cost)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Beta 1.0 (cyclical capital good, net cash): cost of equity 12.5%. HLF is in at cost, not at its proxy value.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed auto peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs median since Apr-23', 'vs 5-yr median', 'P/E (x)', 'P/E vs since Apr-23', 'ROE'],
    rows: PEERS.map(p => [p.symbol === 'ASHOKLEY' ? '**Ashok Leyland (standalone)**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (shown only)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), drEv[p.symbol] != null ? pc(drEv[p.symbol]) : '–', drEv5[p.symbol] != null ? pc(drEv5[p.symbol]) : '–', n1(p.pe), drPe[p.symbol] != null ? pc(drPe[p.symbol]) : '–', p.roe + '%']),
    source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Ashok Leyland, M&M and Tata Motors (CV) on Screener's standalone basis; Tata Motors (CV) and Hyundai have no history before Nov-2025 / Oct-2024.` } },
];

module.exports = { blocks };
