// MCX report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./MCX.ctx');
const { peersAsOf } = require('./asof-peers');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, FM, HEV, evNow, peNow, peSep, PR, drPe, drEv, CM, WB, sectorEv, shortName, rating, VAR, VAR2, VAR3, UW,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, mcap, medAll, minSt, optCut, ownCash0 } = X;
const ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const NS = peersAsOf(['544467'], '2026-09-30')[0];
const evM = (PR.MCX.mcapCr - ownCash0) / A.ebitda[b];
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), CM.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (excluded)`, p.roe + '%']; };
const l12 = UW[2], mkt = VAR2[0];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + own net cash ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: MCX's own forward EV/EBITDA (on its own net cash, not members' money) has a five-year median of ${n1(HEV.med)}x (${n1(evNow)}x now); the peers moved ${pc(sectorEv)} (${CM.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target: the same history and the same de-rating, so it confirms the arithmetic, not the judgement. The DCF gives ₹${n0(V.intrinsicTp)}: today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%, i.e. the market is paying for growth well beyond our 15-year path, or for a lower risk than we assume for a business tied to commodity volatility.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `From ${pem.base}x to the street's ~40x adds ~₹${n0((40 - pem.base) * perTurn)}`],
    ['Options premium ADT 20% lower in FY28-29E', `−${n0(V.tp - VAR3[2].tp)}`, `Target ₹${n0(VAR3[2].tp)}; EPS falls ~₹${n1(optCut)}`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `MOSL's FY28E EPS ₹73.5 rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
    ['HSIE\'s earnings instead of ours', `${pctv((VAR3[1].tp / V.tp - 1) * 100)} (₹${n0(VAR3[1].tp)})`, `HSIE's FY28-29E average EPS ₹${n1(X.hsieSep)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['MCX\'s own net cash at Mar-27E (members\' money and the Core SGF excluded)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 1.0, 6% premium) is the discount rate. Revenue growth fades to 8% and EBITDA margin to 66% by year 15` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Capital-market peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**MCX**', n0(PR.MCX.mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(evM), n1(PR.MCX.pe), `${pc(drPe.MCX)} (not used)`, PR.MCX.roe + '%'],
    ...WB.map(peerRow),
    ['NSDL', n0(NS.mcapCr), n0(NS.revenue), NS.ebitdaMargin + '%', n1(NS.evEbitda), n1(NS.pe), 'listed Aug-2025', NS.roe + '%'],
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. MCX's EV/EBITDA is market value less ₹${n0(ownCash0)} cr of its own net cash over FY26 EBITDA (Screener's own figure counts members' money as cash). Trailing P/E ${n1(PR.MCX.pe)}x is on TTM EPS to Jun-2026; elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a superb franchise at a cyclical peak; the rule says SELL at ₹${n0(V.tp)}, we would underwrite ₹${n0(l12.tp)}`,
  blocks: [
    { callout: `**What you are buying:** India's commodity derivatives exchange, with over 99% of futures turnover in its main contracts, ~71% EBITDA margins, no debt, ~₹${n0(ownCash0)} cr of its own net cash and an ROE of ${n0(A.roe[b])}%. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E from a FY26 base inflated by record volatility.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, against a five-year forward median of ${n1(FM.median)}x (FY24 excluded), while CAMS and KFin trade ~18-19% below their own medians. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** options may have made MCX a structurally faster-growing business that deserves the 38-45x the street pays; the market price (${mkt.mult}x Sep-28E) gives ₹${n0(mkt.tp)}, a ${mkt.rating}. On the last 12 months alone we get ₹${n0(l12.tp)}, still a SELL. Every broker's target (median ₹${n0(medAll)}, lowest ₹${n0(minSt)}) is above ours.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['FPIs and institutions trade at scale after SEBI\'s Sep-2026 decision', 'Medium', 'FPI share of ADT (~2.5% now); new index and physically settled contracts'],
      ['Volatility in bullion and energy stays high', 'Medium', 'Monthly futures and premium ADT against Q1FY27 (₹59,674 cr / ₹9,086 cr)'],
      ['Retail options keep compounding', 'Medium', 'Traded clients (20.9 lakh in FY26) and premium ADT growth above our ~14%'],
      ['New products (electricity, coal, index options) scale', 'Low', 'ADT in new contracts; still small'],
    ], source: 'Q1FY27 call and deck; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Volatility fades; bullion prices fall', 'Medium', 'Futures turnover follows prices and volatility; bear case {{scen.bear.tp|inr}}'],
      ['SEBI curbs retail commodity options', 'Low-medium', `Options are ~75% of fees; 20% less premium costs ~₹${n0(V.tp - VAR3[2].tp)} a share at our multiple`],
      ['RBI bank-guarantee rules cut proprietary trading', 'Medium', 'Members\' own trading is ~49% of futures and ~61% of options turnover (deck p.8)'],
      ['Another outage or regulatory action', 'Low-medium', 'Financial disincentives, SEBI directions, reputational damage (Oct-2025 precedent)'],
      ['Kotak Mahindra Bank sells its 14.99%', 'Low', 'A large block; price pressure rather than a change in value'],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** ₹${n0(l12.tp)} (${l12.mult}x Sep-28E, the last 12 months with the peers' same-window move), which is still a SELL. **Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Futures share', v: '>99%', d: 'bullion, base metals, energy' },
      { k: 'EBITDA margin', v: `${n0(A.ebitdaMargin[b])}%`, d: 'FY26; 9% in FY24' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `five-year median ${n1(FM.median)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
