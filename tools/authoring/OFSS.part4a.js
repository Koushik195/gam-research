// OFSS report, part 4a: valuation blocks after the derivation: scenarios, the DCF cross-check and the peer table.
// Spread into the valuation chapter by OFSS.part4.js.
const X = require('./OFSS.ctx2');
const { V, F, n0, n1, pc1, ASOF_TXT, eps, epsSep28, peMult, F5A, K5, MULT, P, PEERS, F5, shortName, ebitM, mcap, AS } = X;
const SCA = AS.scenarios;

const blocks = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${SCA.bull.revenueGrowthDelta} pts and EBITDA margin +${SCA.bull.marginDelta} pts a year vs base; multiple ${MULT.pe.bull}x (OFSS's 75th-percentile forward P/E since Apr-2021, ${n1(F5A.p75)}x, × ${K5.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue ₹${n0(F.sales[0])} / ${n0(F.sales[1])} / ${n0(F.sales[2])} cr (FY27E incl. the deal); EBIT margin ${ebitM.map(m => n1(m)).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${SCA.bear.revenueGrowthDelta} pts and EBITDA margin ${SCA.bear.marginDelta} pts a year vs base; multiple ${MULT.pe.bear}x (25th percentile, ${n1(F5A.p25)}x, × ${K5.toFixed(3)}).`],
  ], source: 'GAM Research' } },
  { callout: `**Reading the scenarios:** even the bull case, with faster growth, a ~50% margin and OFSS's 75th-percentile multiple cut by the sector's de-rating, is below today's price. The stock needs the market to keep valuing OFSS as it has since February 2024, roughly double its pre-2024 multiple, while the services sector it trades alongside has been cut by a third.` },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (after leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf 6.5%, beta ${AS.dcf.beta}, ERP 6%), terminal growth ${AS.dcf.terminalGrowth}%; growth fades to ${AS.dcf.fadeGrowthTo}% and EBITDA margin to ${AS.dcf.fadeMarginTo}% over ${AS.dcf.years} years.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { p: `**Why the DCF is above the P/E target:** at an ${n1(V.ke)}% cost of equity, 5% terminal growth and a ~46-48% margin held for 15 years, OFSS's cash flows are worth ~₹${n0(X.mv('dcf').value)} a share, ${n1(X.mv('dcf').value / epsSep28)}x Sep-28E EPS. The DCF assumes the margin and the Oracle channel are permanent and does not price the sector de-rating; it is the more generous yardstick here, and it is still ${Math.abs(Math.round((X.mv('dcf').value / X.price - 1) * 100))}% below the price.` },
  { exhibit: { type: 'table', title: 'Listed peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const r = F5.rows.find(x => x.s === p.symbol), me = p.symbol === 'OFSS'; return [me ? '**OFSS**' : shortName(p.symbol), n0(me ? mcap : p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), p.roe + '%']; }), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (consolidated). OFSS's market value on the 8.7072 cr shares in issue at 30-Sep-2026; its trailing P/E includes the Q1FY27 deal. Tech Mahindra shown for reference (excluded from the factor); Intellect and Newgen are product peers shown as a sensitivity.` } },
];
module.exports = { blocks };
