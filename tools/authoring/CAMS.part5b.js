// CAMS report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./CAMS.ctx');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, FM, HEV, evNow, peNow, peSep, PR, drPe, drEv, BASE, CM, sectorEv, shortName, rating, VAR, VAR2, VAR3,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, medAll, yieldCut, aumCut } = X;
const ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const evC = (PR.CAMS.mcapCr - A.cashAndInvestments[b]) / A.ebitda[b];
const OTH = CM.filter(s => !BASE.includes(s));
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), BASE.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (not used)`, p.roe + '%']; };
const l12 = VAR[1], noMove = VAR[8], mkt = VAR2[0];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + cash and treasury ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: CAMS's own forward EV/EBITDA over the same five years has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the same set moved ${pc(sectorEv)} (${BASE.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target: it carries the same borrowed re-rating, so it confirms the arithmetic, not the judgement. **The DCF disagrees**: ₹${n0(V.intrinsicTp)}, below today's price. Our long-run case fades revenue growth to 8% and holds the margin near 47% because clients take back efficiency gains at renewal; on those cash flows the ₹${n0(X.price)} price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%. Emkay's DCF (12% cost of equity, 5% terminal growth) reaches ₹900 (a Jun-27 value), so the gap with ours is in the growth and margins assumed for the years after FY29. The DCF is the clearest statement of the risk: the ₹{{dcf.tp|num}} target needs the market to keep paying for growth beyond what fee pressure may allow.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x back to the ${n1(FM.median)}x own median would cost ~₹${n0((pem.base - FM.median) * perTurn)}`],
    ['A 5% reset on asset-based fees in FY28-29E', `−${n0(V.tp - VAR3[1].tp)}`, `Target ₹${n0(VAR3[1].tp)}; Sep-28E EPS −₹${n1(yieldCut)}`],
    ['AUM 10% lower (a ~15% fall in equity markets)', `−${n0(V.tp - VAR3[2].tp)}`, `Target ₹${n0(VAR3[2].tp)}; Sep-28E EPS −₹${n1(aumCut)}`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `MOSL's FY28E EPS of ₹25.6 rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Cash and treasury less leases at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No bank debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.95, 6% premium) is the discount rate. Free cash flow excludes other income, which enters only through the cash book` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Capital-market peers and listed fund houses (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**CAMS**', n0(PR.CAMS.mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(evC), n1(PR.CAMS.pe), `${pc(drPe.CAMS)} (own)`, PR.CAMS.roe + '%'],
    ...BASE.map(peerRow), ...OTH.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. CAMS's EV/EBITDA is market value less ₹${n0(A.cashAndInvestments[b])} cr of cash and investments over FY26 EBITDA (Screener shows ${n1(PR.CAMS.evEbitda)}x on its own basis). AMC revenue may include treasury income. CAMS's trailing P/E ${n1(PR.CAMS.pe)}x is on Screener's TTM profit; elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a dominant registrar below its own history; the rule says BUY at ₹${n0(V.tp)}, we would underwrite ₹${n0(l12.tp)}-${n0(noMove.tp)}`,
  blocks: [
    { callout: `**What you are buying:** the registrar for two-thirds of India's mutual-fund AUM (₹${X.C.profile.qaaumTn} trillion serviced in Q1FY27), ~46% EBITDA margins, no debt, ~₹850 cr of cash and a 65% payout. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E: AUM growth less a 2-3% annual fall in the fee per rupee, plus cost discipline.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, below its five-year forward median of ${n1(FM.median)}x. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the de-rating is CAMS's own (price resets that showed the large clients' bargaining power), so the peers' re-rating may never reach it, and our DCF (₹${n0(V.intrinsicTp)}) says the price is already fair on cautious long-run cash flows. On the values we would underwrite (₹${n0(l12.tp)}-${n0(noMove.tp)}) it is still a BUY; it becomes a HOLD only if the market keeps today's multiple (₹${n0(mkt.tp)}) or prices CAMS on its own de-rating. Every broker's target (median ₹${n0(medAll)}) is below ours.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Equity markets and SIP flows stay strong', 'Medium', 'Serviced QAAUM each quarter (July "grazed close to ₹60 lakh crore")'],
      ['Costs grow well under 10% as the re-architecture lands', 'Medium', 'Employee cost and headcount; EBITDA margin above 48%'],
      ['Non-MF businesses reach 20% margins', 'Low-medium', 'Non-MF EBITDA margin (13% in Q1FY27); KRA volumes after the price cut'],
      ['New fund houses go live with CAMS', 'Medium', 'ASK, Carnelian, Oaklane, Neo due before December 2026'],
    ], source: 'Q1FY27 call and deck; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another round of price resets with large fund houses', 'Medium', `A 5% cut on asset-based fees costs ~₹${n0(V.tp - VAR3[1].tp)} a share; bear case {{scen.bear.tp|inr}}`],
      ['A fall in equity markets', 'Medium', `10% less AUM costs ~₹${n0(V.tp - VAR3[2].tp)} a share`],
      ['A large client moves to KFin', 'Low', 'Lost revenue with almost no cost saved in the short run; the market would re-price share risk'],
      ['The multiple stays where it is', 'Medium', `At today's ${n1(peSep)}x Sep-28E (${mkt.mult}x) the target would be ₹${n0(mkt.tp)}, a ${mkt.rating}`],
      ['A systems failure or data breach', 'Low', 'Its systems are Critical Information Infrastructure; an outage would hurt trust with clients and SEBI'],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** ₹${n0(l12.tp)}-${n0(noMove.tp)} (${l12.mult}-${noMove.mult}x Sep-28E), which is still a BUY. **Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'MF market share', v: `${X.C.profile.mktSharePct}%`, d: 'of industry average AUM, Q1FY27' },
      { k: 'Asset-based yield', v: `${X.Q1.yieldBps} bps`, d: 'Q1FY27; 2.36 bps in FY25' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `five-year median ${n1(FM.median)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
