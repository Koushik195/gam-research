// IEX report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./IEX.ctx');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, FM, HEV, HEVbrk, evNow, peNow, peSep, PR, drPe, drEv, PW, CM, CMC, sectorEv, shortName, rating, VAR, VAR2, VAR3,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, medAll, underwrite, feeCut, coupleCut, plSep, SC } = X;
const ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const u = underwrite;
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), PW.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (sensitivity${CMC.includes(s) ? '' : '; distorted'})`, p.roe + '%']; };

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + own cash and investments ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research. Own cash and investments exclude ~₹819 cr of clients\' settlement money held at Mar-26' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: IEX's own forward EV/EBITDA over the same five years has a median of ${n1(HEV.med)}x (${n1(HEVbrk.med)}x since the order, ${n1(evNow)}x now); the power set moved ${pc(sectorEv)}, which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. It rests on the same pre-order history, so it confirms the arithmetic, not the judgement. **The DCF gives ₹${n0(V.intrinsicTp)}, below today's price**: our explicit cash flows fade growth to ${X.AS.dcf.fadeGrowthTo}% and margins to ${X.AS.dcf.fadeMarginTo}% (coupling and fee pressure), and today's ₹${n0(X.price)} needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%. On cash flows, the market is already paying for some growth beyond what we model; the ₹{{dcf.tp|num}} target needs it to pay for the monopoly years again.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x to the ${u.mult}x paid since the order costs ~₹${n0((pem.base - u.mult) * perTurn)}`],
    ['Fee cap cut from 2 to 1.5 paise a side (FY28 onward)', `−${n0(V.tp - VAR3[1].tp)}`, `Sep-28E EPS falls ~₹${n2(feeCut)}; target ₹${n0(VAR3[1].tp)}`],
    ['DAM coupled from FY28, IEX loses 40% of DAM volume', `−${n0(V.tp - VAR3[2].tp)}`, `Sep-28E EPS falls ~₹${n2(coupleCut)}; target ₹${n0(VAR3[2].tp)}`],
    ['PL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `PL's FY28E EPS of ₹6.7 (standalone) rolled to Sep-28E is ₹${n2(plSep)}; ours ₹${n2(epsSep28)} (consolidated)`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} with DAM coupling in FY29E; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Own cash and investments at Mar-27E (no debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 1.0, 6% premium) is the discount rate. Free cash flow excludes treasury and IGX income, which enter only through the cash balance (IGX stake not valued separately)` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Power and capital-market peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**IEX**', n0(PR.IEX.mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(PR.IEX.evEbitda), n1(PR.IEX.pe), `${pc(drPe.IEX)} (not used)`, PR.IEX.roe + '%'],
    ...PW.map(peerRow), ...CM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Power set used for the sector move; capital-market set shown as a sensitivity (BSE and MCX had P/Es above 100x inside the window, so the clean sub-set is CDSL, CAMS, KFin; KFin from its Dec-2022 listing). IEX's trailing P/E ${n1(PR.IEX.pe)}x is on Screener's TTM EPS (to Jun-2026); elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E. Screener's EV/EBITDA counts clients' settlement money as cash` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a superb toll road with a pending regulatory detour; the rule says BUY at ₹${n0(V.tp)}, we would underwrite ₹${n0(u.tp)}, a ${u.rating}`,
  blocks: [
    { callout: `**What you are buying:** India's dominant power exchange (80-85% of exchange-traded electricity, per management), 84% EBITDA margins, no debt, ~₹1,190 cr of its own cash and investments, a 47% stake in Indian Gas Exchange, and a market (short-term power) growing in double digits. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E, slowing as coupling arrives.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, half its five-year forward median of ${n1(FM.median)}x. Our rule-based target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the de-rating is a regime change, not a mood. Once the Day-Ahead Market is coupled, the liquidity advantage that kept ~85% share is pooled; the CERC process was at the draft and hearing stage on 30-Sep-2026 and the Supreme Court had declined a stay. On history since the order we get ₹${n0(u.tp)} (${u.rating}); IEX's own five-year move gives ₹${n0(VAR[6].tp)} (${VAR[6].rating}). Every broker's target (median ₹${n0(medAll)}) is below ours.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Coupling is delayed again or narrowed', 'Medium', 'Final notification of the Second Amendment regulations; the Supreme Court appeal; Grid India readiness'],
      ['IEX keeps most DAM volume after coupling', 'Medium', 'Share of DAM bids in the first months; member fees on PXIL and HPX'],
      ['Volume keeps growing at 15-20%', 'Medium', 'Monthly traded volume; RTM and green-market growth; new products (11-month TAM, coal)'],
      ['Capital returned (buyback or IGX sale proceeds)', 'Low-medium', 'Board decisions; the IGX offer for sale'],
    ], source: 'Q1FY27 call and deck; AR FY26; CERC filings; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Coupling notified in FY27 and DAM pooled from FY28', 'Medium-high', `40% of DAM volume lost costs ~₹${n0(V.tp - VAR3[2].tp)} a share at our multiple; bear case {{scen.bear.tp|inr}}`],
      ['CERC cuts the fee cap (2 paise a side today)', 'Medium', `To 1.5 paise costs ~₹${n0(V.tp - VAR3[1].tp)} a share`],
      ['The multiple stays where it is', 'High', `At today's ${n1(peSep)}x Sep-28E (${VAR2[0].mult}x) the target would be ₹${n0(VAR2[0].tp)}, a ${VAR2[0].rating}`],
      ['SEBI insider-trading matter (alleged; interim order 15-Oct-2025)', 'Low for the company', 'The order concerns alleged insider trading by third parties; the reports we read do not name the company as a noticee. A final order could keep the stock in the news'],
      ['Technology or settlement failure', 'Low', 'An outage on a day-ahead auction would hurt trust and share'],
    ], source: 'CERC; SEBI interim order (15-Oct-2025); AR FY26; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}), on the house rule as written.** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** ₹${n0(u.tp)} (${u.mult}x Sep-28E, the multiple since the order), a ${u.rating}, until the coupling regulations are final. **Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn), then coupling.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EBITDA margin', v: `${n0(A.ebitdaMargin[b])}%`, d: 'FY26' },
      { k: 'Electricity volume', v: '+16%', d: 'Q1FY27 year on year' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `five-year median ${n1(FM.median)}x` },
      { k: 'Underwrite value', v: `₹${n0(u.tp)}`, d: `${u.mult}x, since the order` },
      { k: 'Target (rule)', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
