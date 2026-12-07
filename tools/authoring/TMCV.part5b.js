// Tata Motors Ltd (TMCV) report, part 5b: valuation continued (sensitivity rows, scenarios, DCF detail, peers).
const X = require('./TMCV.ctx');
const { n0, n1, pc, pc1, price, shares, EVS, MULT, ALT, secEvCv, secEv5, secEvAll, kCv, k5, drEv, drEv5, drPe, P, PEERS, EXCL, CVS, USED, shortName, valAt, ebSep, TC_MV, TC_BOOK, treasSep, medStreetMult, ASOF_TXT, D } = X;
const r5 = v => Math.round(v / 5) * 5;
const fullTc = r5(valAt(MULT.base) + TC_MV * 0.2 / shares);

const blocks = [
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
    ['CV sub-set for the sector move', `Ashok Leyland, Eicher, Force Motors: ${CVS.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}; median ${pc1(secEvCv)} → ${n1(EVS.med)}x × ${kCv.toFixed(3)} = ${ALT.cv}x`, n0(r5(valAt(ALT.cv)))],
    ['Full auto set incl. Bajaj Auto and Escorts', `Median ${pc1(secEvAll)} → ${ALT.all}x`, n0(r5(valAt(ALT.all)))],
    ['Peers vs five-year medians instead of the same window', `Median ${pc1(secEv5)} → ${n1(EVS.med)}x × ${k5.toFixed(3)} = ${ALT.five}x`, n0(r5(valAt(ALT.five)))],
    ['No sector move (bull multiple)', `${MULT.bull}x on base EBITDA`, n0(r5(valAt(MULT.bull)))],
    ['Street median multiple', `${medStreetMult}x on our Sep-28E EBITDA`, n0(r5(valAt(medStreetMult)))],
    ['Street top multiple', '14x (JM, Emkay)', n0(r5(valAt(14)))],
    ['Tata Capital at full market value (no 20% discount)', `+₹${n0(TC_MV * 0.2)} cr`, n0(fullTc)],
    ['Iveco at Emkay\'s probability-weighted value', '+₹70 a share (May-2026 note)', n0(r5(valAt(MULT.base) + 70))],
    ['Growth / returns premium', 'EBITDA CAGR ~7%, ROCE >60%: already in the window that set the median', 'not applied (§7c)'],
  ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, growth and returns views are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Operating multiple ${MULT.bull}x (no sector move).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Volume +{{as.volume.growth.0|n1}}% / +{{as.volume.growth.1|n1}}% / +{{as.volume.growth.2|n1}}%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EBITDA plus Tata Capital and net cash.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Operating multiple ${MULT.bear}x (25th percentile, de-rated).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash and investments at book, Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Beta 1.0 (cyclical capital good, net cash): cost of equity 12.5%.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed auto peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs median since 17-Nov-25', 'vs 5-yr median', 'P/E (x)', 'P/E vs same window', 'ROE'],
    rows: PEERS.map(p => [p.symbol === 'TMCV' ? '**Tata Motors (CV)**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (shown only)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), drEv[p.symbol] != null ? pc(drEv[p.symbol]) : '–', drEv5[p.symbol] != null ? pc(drEv5[p.symbol]) : '–', n1(p.pe), drPe[p.symbol] != null ? pc(drPe[p.symbol]) : '–', p.roe + '%']),
    source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. M&M and TVS Motor on Screener's standalone basis; TMCV standalone (its trailing EV/EBITDA and P/E include the Tata Capital stake and FY26-Q1FY27 exceptionals).` } },
];

module.exports = { blocks };
