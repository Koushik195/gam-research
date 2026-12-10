// TATATECH report, part 4a: valuation blocks after the derivation: how firm the SELL is, scenarios, the DCF cross-check and
// the peer tables. Spread into the valuation chapter by TATATECH.part4.js.
const X = require('./TATATECH.ctx');
const { V, F, n0, n1, pc1, ASOF_TXT, price, eps, epsSep28, peMult, HB, FW, MULT, PEERS, shortName, usdGrowth, ebitM, UB, mcap, AS, buyBelow, sellAbove, rating, SENSV } = X;
const k = 1 + FW.pe / 100, t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const mAt = m => Math.round(m * epsSep28 / 10) * 10;
const { RULE } = require('../../src/ratings');
const tpHold = price * (1 + RULE.sell / 100), multToHold = tpHold / epsSep28; // lowest target that would make the stock a HOLD

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `The target is ${pc1(V.upside)} from the ${ASOF_TXT} close; the rule's SELL line is −5%, so the stock is a SELL on our numbers above ~₹${n0(sellAbove)} and a BUY only below ~₹${n0(buyBelow)}. To reach HOLD at ₹${n0(price)} the target would need ~₹${n0(tpHold)}: a multiple of ~${n1(multToHold)}x on our Sep-28E EPS (vs ${peMult}x), or Sep-28E EPS ~${n1((tpHold / peMult / epsSep28 - 1) * 100)}% above ours at ${peMult}x. Half a turn more (${peMult + 0.5}x) gives ₹${n0(mAt(peMult + 0.5))}; one turn more ₹${n0(mAt(peMult + 1))}. The last-12-months window (${SENSV[5].m}x, ₹${n0(SENSV[5].v)}) is the one sensitivity that lands on HOLD. Each 1 pt of EBITDA margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptPat / F.shares)} of EPS (~${n1(ptPat / F.pat[1] * 100)}%), worth ~₹${n0(ptPat / F.shares * peMult)} a share at ${peMult}x.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base; multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Jun-2024, ${n1(HB.p75)}x, × ${k.toFixed(3)}; the 75th percentile sits in the 2024 points at 55-70x).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% (FY27-29E), rupee ₹${UB.inrPerUsd[0]} → ₹${UB.inrPerUsd[2]}; EBITDA margin ${AS.ebitdaMargin.join('% / ')}% (EBIT ${ebitM.map(m => n1(m)).join('% / ')}%, Screener basis); ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pt a year vs base; multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
  ], source: 'GAM Research. The bull multiple is high because the 2024 points (priced on FY26 earnings that later disappointed) sit at 55-70x; the bear is close to the base because most points since 2025 cluster at 30-40x.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (after borrowings and earn-out, incl. ICDs)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%), terminal growth 5%; revenue growth fades to 6% and EBITDA margin to 17.5% by FY42E; capex 1.8% of revenue; working capital ~20% of revenue.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Jun-24', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...PEERS.filter(p => p.symbol !== 'TECHM').map(p => { const r = FW.rows.find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Tata Technologies**', `**${n0(mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${X.P.TATATECH.ebitdaMargin}%**`, `**${n1(X.P.TATATECH.pe)}**`, `**${pc1(X.OWN.move)}**`, `**${n1(X.P.TATATECH.evEbitda)}**`, `**${X.P.TATATECH.roe}%**`] },
  ], source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Tech Mahindra excluded from the set (FY24 trough, PLAYBOOK 7c). Tata Technologies trailing multiples are on FY26 earnings depressed by one-offs.' } },
];
module.exports = { blocks };
