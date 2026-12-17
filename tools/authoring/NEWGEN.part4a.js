// NEWGEN report, part 4a: valuation blocks after the derivation: how firm the HOLD is, scenarios, the DCF cross-check and the
// peer table. Spread into the valuation chapter by NEWGEN.part4.js.
const X = require('./NEWGEN.ctx');
const { V, F, SC, n0, n1, pc1, ASOF_TXT, price, epsSep28, peMult, HB, F5, FPROD, OWN, P, MULT, shortName, mcap, AS, ASJ, buyBelow, sellAbove, rating, SENSV, streetMult, A, b, unroundedTp, unroundedUp, FY26 } = X;
const { RULE } = require('../../src/ratings');
const k = 1 + F5.pe / 100, t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, ptEps = ptPat / F.shares;
const tpBuy = price * (1 + RULE.buy / 100), tpSell = price * (1 + RULE.sell / 100);
const multBuy = tpBuy / epsSep28, multSell = tpSell / epsSep28;
const pmkt = price / epsSep28, pe = s => SC[s].blend.methods.find(m => m.key === 'pe').metric, bearEps = pe('bear'), bullEps = pe('bull');
const bearAtMkt = Math.round(pmkt * bearEps / 10) * 10, D_ = ASJ.dcf, cashSh = FY26.cashCo / X.SH;

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `The target is {{dcf.upside|chg}} from the ${ASOF_TXT} close, in the middle of the HOLD band (${RULE.sell}% to +${RULE.buy}%). On our numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}. The band is not wide in multiple terms: at ₹${n0(price)} a BUY needs ${n1(multBuy)}x our Sep-28E EPS (we use ${peMult}x) and a SELL anything under ${n1(multSell)}x. So the rule's ${peMult}x and the recent-window rows (${SENSV[2].m}x) are HOLDs, while a full turn below the rule (${SENSV[7].m}x, Newgen's own move) is already a SELL at ${pc1(SENSV[7].up)}, and the software-product factor (${SENSV[6].m}x) a BUY. The engine rounds targets to the nearest ₹10: the unrounded value is ₹${n1(unroundedTp)} (${pc1(unroundedUp)}), so the rounding moves the number by about a point and does not move the rating. Each 1 point of EBITDA margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptEps)} of EPS and ~₹${n0(ptEps * peMult)} a share at ${peMult}x. Cash is ₹${n0(cashSh)} a share (${Math.round(cashSh / price * 100)}% of the price), which limits how far a low multiple on earnings can take the stock.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E EPS ₹${n1(bullEps)}; multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Apr-2021, ${n1(HB.p75)}x, × ${k.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +${F.salesGrowth.map(n1).join('% / +')}% (FY27-29E); EBITDA margin ${AS.ebitdaMargin.map(m => m.toFixed(1)).join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EPS ₹${n1(bearEps)}; multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
    ['Bear at today\'s multiple (not the rule)', `₹${n0(bearAtMkt)}`, pc1((bearAtMkt / price - 1) * 100), `Bear-case EPS at the ${n1(pmkt)}x the market pays today. The rule's bear multiple (${MULT.pe.bear}x) is the 2021-23 small-cap level; with ₹${n0(cashSh)} a share of cash it would price the business at about ${n1((MULT.pe.bear * bearEps - cashSh) / bearEps)}x earnings.`],
  ], source: 'GAM Research. The rule\'s bull and bear multiples come from the same five-year history, which spans a 10x and a 70x regime: the range is wide for that reason.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (cash, deposits and investments less leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Ke ${n1(V.ke)}% (rf ${D_.rf}%, beta ${D_.beta}, ERP ${D_.erp}%; no debt, so WACC = Ke), terminal growth ${D_.terminalGrowth}%; revenue growth fades to ${D_.fadeGrowthTo}% and EBITDA margin to ${D_.fadeMarginTo}% by FY42E; capex ${D_.fadeCapexPctTo}% of revenue; working capital ~${Math.round(F.owcPct)}% of revenue.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `The sector-factor set and the software-product names (${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs five-year median', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...F5.rows.map(r => { const p = P[r.s]; return [shortName(r.s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    ...FPROD.rows.map(r => { const p = P[r.s]; return [`${shortName(r.s)} (software products)`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(r.move), n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Newgen Software**', `**${n0(mcap)}**`, `**${n0(A.sales[b])}**`, `**${P.NEWGEN.ebitdaMargin}%**`, `**${n1(P.NEWGEN.pe)}**`, `**${pc1(OWN.move)}**`, `**${n1(P.NEWGEN.evEbitda)}**`, `**${P.NEWGEN.roe}%**`] },
  ], source: `asof-peers (Screener.in, NSE close ${ASOF_TXT}). Newgen market value on 14.2318 cr shares in issue at 31-Mar-2026 (asof-peers shows Rs${n0(P.NEWGEN.mcapCr)} cr on Screener's share count); its P/E is on EPS before FY26's exceptional items. ICICI Direct's multiple for comparison: ${streetMult}x FY28E.` } },
];
module.exports = { blocks };
