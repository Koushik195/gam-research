// NETWEB report, part 4a: valuation blocks after the derivation: how firm the SELL is, scenarios, the DCF cross-check and
// the IT factor-set peer table. Spread into the valuation chapter by NETWEB.part4.js.
const X = require('./NETWEB.ctx');
const { V, F, n0, n1, pc1, ASOF_TXT, price, eps, epsSep28, peMult, HB, FW, MULT, PEERS, shortName, AS, buyBelow, sellAbove, rating, SENSV, REV, QIP_PS } = X;
const k = 1 + FW.pe / 100, t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const mAt = m => Math.round(m * epsSep28 / 10) * 10;
const { RULE } = require('../../src/ratings');
const tpHold = price * (1 + RULE.sell / 100), multToHold = tpHold / epsSep28; // lowest target that would make the stock a HOLD
const ordPs = 100 * (AS.ebitdaMargin[1] / 100) * t / F.shares * peMult; // value of Rs100 cr of extra FY28-29E large orders at our margin and multiple
const needLarge = (REV[1].large + REV[2].large) / 2 + (tpHold - V.tp) / ordPs * 100;

const blocks = [
  { h: `How firm the ${rating} is` },
  { p: `The target is ${pc1(V.upside)} from the ${ASOF_TXT} close; the rule's SELL line is −5%, so the stock is a SELL on our numbers above ~₹${n0(sellAbove)} and a BUY only below ~₹${n0(buyBelow)}. To reach HOLD at ₹${n0(price)} the target would need ~₹${n0(tpHold)}: a multiple of ~${n1(multToHold)}x on our Sep-28E EPS (vs ${peMult}x, and above the stock's own ${n1(HB.med)}x median), or Sep-28E EPS ~${n0((tpHold / peMult / epsSep28 - 1) * 100)}% above ours at ${peMult}x. Every sensitivity we ran is a SELL, including both hardware factors and the own median with no factor at all (${SENSV[7].m}x, ₹${n0(SENSV[7].v)}, on the −5% line). The swing factor is earnings: each extra ₹100 cr of large AI orders a year in FY28-29E adds ~₹${n0(ordPs)} a share at ${peMult}x, so it would take roughly ₹${n0((tpHold - V.tp) / ordPs * 100)} cr a year more than our ₹${n0(REV[1].large)}-${n0(REV[2].large)} cr (about ₹${n0(needLarge)} cr a year in all, ~${n1(needLarge / REV[0].large)}x FY27's ₹1,625 cr of strategic revenue) to reach HOLD on the rule's multiple. Each 1 pt of EBITDA margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptPat / F.shares)} of EPS, ~₹${n0(ptPat / F.shares * peMult)} a share.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pt a year vs base; multiple ${MULT.pe.bull}x (75th-percentile forward P/E since Feb-2024, ${n1(HB.p75)}x, × ${k.toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Organic revenue +35% / +30% / +30%; strategic ₹1,625 cr in FY27E, then ₹1,045 cr and ₹1,200 cr of new large orders; EBITDA margin ${AS.ebitdaMargin.join('% / ')}%; ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pt a year vs base; multiple ${MULT.pe.bear}x (25th percentile, ${n1(HB.p25)}x, × ${k.toFixed(3)}).`],
  ], source: 'GAM Research. Even the bull case, with large orders repeating above FY27\'s level and a 75th-percentile multiple, only reaches today\'s price.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (engine; excl. the QIP cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ['Memo: net QIP cash not in the engine (~₹1,185 cr)', `+₹${n0(QIP_PS)} a share`],
  ], source: 'GAM Research. Ke 13.7% (rf 6.5%, beta 1.2, ERP 6%), terminal growth 6%; revenue growth fades from ~26% (FY29E) to 8% and EBITDA margin to 13.5% by FY42E; capex 0.8% of revenue; working capital held at FY26\'s ~16% of revenue.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'The IT factor set (30-Sep-2026 close): what the house rule compares Netweb\'s multiple with', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Feb-24', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...PEERS.filter(p => X.SET.includes(p.symbol)).map(p => { const r = FW.rows.find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), p.roe + '%']; }),
    { hl: true, cells: ['**Netweb Technologies**', `**${n0(X.mcap)}**`, `**${n0(X.A.sales[X.b])}**`, `**${X.P.NETWEB.ebitdaMargin}%**`, `**${n1(X.P.NETWEB.pe)}**`, `**${pc1(X.OWN.move)}**`, `**${n1(X.P.NETWEB.evEbitda)}**`, `**${X.P.NETWEB.roe}%**`] },
  ], source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Tech Mahindra excluded from the set (FY24 trough, PLAYBOOK 7c). Netweb trailing multiples are on FY26 earnings.' } },
];
module.exports = { blocks };
