// Mphasis report, part 4a: valuation blocks after the derivation: Blackstone overhang, scenarios, the DCF cross-check and
// the peer table. Spread into the valuation chapter by MPHASIS.part4.js.
const X = require('./MPHASIS.ctx2');
const { V, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, F5A, K5, MULT, PEERS, F5, shortName, usdGrowth, ebitM, UB, mcap, BX, D, AS } = X;
const bsVal = mcap * D.ownership.jun26.promoters / 100;

const blocks = [
  { h: 'Blackstone\'s remaining 30.5%: a supply question, not a valuation input' },
  { p: `BCP Topco IX still owns ${D.ownership.jun26.promoters}% (~₹${n0(bsVal)} cr at the ${ASOF_TXT} price). Its two earlier exits were block sales, absorbed mainly by domestic funds (Jun-2024 at ₹2,363; Nov-2025 at a floor of ~₹2,570), each followed by a lock-up. We found no report of a sale process for the rest up to 30-Sep-2026; the Nov-2025 lock-up (~180 days) has expired. We treat the overhang as a reason the stock may lag on news of a block, not as a change to the business or the per-share base, so it does not enter the target. A full sale to a strategic or financial buyer (an open offer at a premium) is possible but nothing points to it; we do not price it.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base; multiple ${MULT.pe.bull}x (Mphasis's 75th-percentile forward P/E since Apr-2021, ${n1(F5A.p75)}x, × ${K5.toFixed(4)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% (FY27-29E), gross rupee ₹${UB.inrPerUsdGross[0]} → ₹${UB.inrPerUsdGross[2]}, hedge losses ₹${-UB.hedgeCr[0]} cr in FY27E; EBIT margin ${ebitM.map(m => n1(m)).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pt a year vs base; multiple ${MULT.pe.bear}x (25th percentile, ${n1(F5A.p25)}x, × ${K5.toFixed(4)}).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (after borrowings and leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%), terminal growth 5%; growth fades to 6% and EBITDA margin to 17.5% by FY42E; capex 2.5% of revenue.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const r = F5.rows.find(x => x.s === p.symbol), me = p.symbol === 'MPHASIS'; return [me ? '**Mphasis**' : shortName(p.symbol), n0(me ? mcap : p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), p.roe + '%']; }), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (consolidated). Mphasis's market value on the 19.088 cr shares in issue at 30-Sep-2026. Tech Mahindra shown for reference (excluded from the factor).` } },
];
module.exports = { blocks };
