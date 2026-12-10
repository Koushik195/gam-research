// LTTS report, part 4a: valuation blocks after the derivation: how thin the BUY is, scenarios, the DCF cross-check and
// the peer tables. Spread into the valuation chapter by LTTS.part4.js.
const X = require('./LTTS.ctx2');
const { V, n0, n1, pc1, ASOF_TXT, price, eps, epsSep28, peMult, F5A, K5, MULT, PEERS, F5, shortName, usdGrowth, ebitM, UB, mcap, AS, buyBelow, OI_PARTS, F } = X;
const t = 1 - AS.taxRate[1] / 100;
const fxEps = OI_PARTS.fxHedge[1] * -1 * t / F.shares; // FY28E hedge-loss drag per share

const blocks = [
  { h: 'How thin the BUY is' },
  { p: `The target is ${pc1(V.upside)} above the ${ASOF_TXT} close; the rule's BUY line is +15%, so the stock is a BUY on our numbers only below ~₹${n0(X.buyAt(V.tp))}, ~₹${n0(X.buyAt(V.tp) - price)} above the price. Small changes flip the rating: half a turn less on the multiple (21x, the Intelliswift-window result) gives ₹${n0(Math.round(21 * epsSep28 / 10) * 10)} (${pc1((Math.round(21 * epsSep28 / 10) * 10 / price - 1) * 100)}, HOLD); 1% lower Sep-28E EPS (₹${n1(epsSep28 * 0.99)}) gives ₹${n0(Math.round(peMult * epsSep28 * 0.99 / 10) * 10)} (${pc1((Math.round(peMult * epsSep28 * 0.99 / 10) * 10 / price - 1) * 100)}). We publish the rule's answer, but readers should treat this as a BUY at the margin, not a high-conviction call. The FY28E hedge-loss assumption alone (−₹${-OI_PARTS.fxHedge[1]} cr) is worth ~₹${n1(fxEps)} of EPS.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base; multiple ${MULT.pe.bull}x (LTTS's 75th-percentile forward P/E since Apr-2021, ${n1(F5A.p75)}x, × ${K5.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% (FY27-29E), rupee ₹${UB.inrPerUsd[0]} → ₹${UB.inrPerUsd[2]}, hedge losses ₹${-OI_PARTS.fxHedge[0]} cr in FY27E; EBIT margin ${ebitM.map(m => n1(m)).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pt a year vs base; multiple ${MULT.pe.bear}x (25th percentile, ${n1(F5A.p25)}x, × ${K5.toFixed(3)}).`],
  ], source: 'GAM Research. The bull multiple is high because LTTS traded at 35-50x in 2021-22 and 2024; the spread between bull and bear is wide for that reason.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (after leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%), terminal growth 5%; growth fades to 6% and EBITDA margin to 18.5% by FY42E; capex 2.5% of revenue.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const r = F5.rows.find(x => x.s === p.symbol), me = p.symbol === 'LTTS'; return [me ? '**L&T Technology Services**' : shortName(p.symbol), n0(me ? mcap : p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), p.roe + '%']; }), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (consolidated). LTTS's market value on the 10.608 cr shares in issue at 30-Sep-2026. Tech Mahindra shown for reference (excluded from the factor). ER&D peers are in the Industry chapter.` } },
];
module.exports = { blocks };
