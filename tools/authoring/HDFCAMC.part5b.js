// HDFC AMC report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./HDFCAMC.ctx');
const { peersAsOf } = require('./asof-peers');
const { C, F, V, A, b, n0, n1, n2, pc, ASOF_TXT, sh, mv, pem, evm, FM, HEV, evNow, peNow, peSep, trailingPe, PR, drPe, drEv, AMC, CM, sectorEv, shortName, rating, VAR, VAR3,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, AS, mcap, medAll, yieldCut, aumCut } = X;
const pe = mv('pe'), ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const NEW = Object.fromEntries(peersAsOf(['ICICIAMC', 'CRAMC'], '2026-09-30').map(p => [p.symbol, p]));
const evH = (PR.HDFCAMC.mcapCr - A.cashAndInvestments[b]) / A.ebitda[b];
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), AMC.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (sensitivity)`, p.roe + '%']; };

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + investments and cash ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: HDFC AMC's own forward EV/EBITDA over the same five years has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the AMCs moved ${pc(sectorEv)} (${AMC.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target: it carries the same sector re-rating, so it confirms the arithmetic, not the judgement. The DCF gives ₹${n0(V.intrinsicTp)}: today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%, so at ₹${n0(X.price)} the market pays roughly what our explicit cash flows are worth, and the ₹{{dcf.tp|num}} target needs the market to pay for growth beyond them, as it has for most of the past five years.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x back to the ${n1(FM.median)}x own median would cost ~₹${n0((pem.base - FM.median) * perTurn)}`],
    ['Each 1 bp of fee yield in FY28-29E', `~${n0(yieldCut / 2 * pem.base)}`, `₹${n0(X.aaum[1] / 100)}-${n0(X.aaum[2] / 100)} cr of revenue a year on FY28-29E AUM, after tax, at the target multiple`],
    ['Fee yield 2 bps lower (another SEBI cut)', `−${n0(V.tp - VAR3[1].tp)}`, `Target ₹${n0(VAR3[1].tp)}`],
    ['AUM 10% lower (a ~15% fall in equity markets)', `−${n0(V.tp - VAR3[2].tp)}`, `Target ₹${n0(VAR3[2].tp)}; EPS falls ~${n0(aumCut)}%`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `MOSL's FY28E EPS of ₹88.6 rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Investments and cash at Mar-27E (no debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.9, 6% premium) is the discount rate. Free cash flow excludes treasury income, which enters only through the investment book` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed AMCs and capital-market peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**HDFC AMC**', n0(PR.HDFCAMC.mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(evH), n1(PR.HDFCAMC.pe), `${pc(drPe.HDFCAMC)} (not used)`, PR.HDFCAMC.roe + '%'],
    ...AMC.map(peerRow),
    ['ICICI Prudential AMC', n0(NEW.ICICIAMC.mcapCr), '–', '–', '–', n1(NEW.ICICIAMC.pe), 'listed Dec-2025', '–'],
    ['Canara Robeco AMC', n0(NEW.CRAMC.mcapCr), n0(NEW.CRAMC.revenue), NEW.CRAMC.ebitdaMargin + '%', n1(NEW.CRAMC.evEbitda), n1(NEW.CRAMC.pe), 'listed Oct-2025', NEW.CRAMC.roe + '%'],
    ...CM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. HDFC AMC revenue and margin are on revenue from operations (treasury income in other income); its EV/EBITDA is market value less ₹${n0(A.cashAndInvestments[b])} cr of investments and cash over FY26 EBITDA. The peers' revenue may include treasury income. HDFC AMC's trailing P/E ${n1(PR.HDFCAMC.pe)}x is on Screener's TTM EPS (to Jun-2026); elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E. ICICI Prudential AMC: Screener shows only pre-listing annual figures, so we show market value and P/E only` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a first-class AMC below its own history; the rule says BUY at ₹${n0(V.tp)}, we would underwrite ₹${n0(VAR[2].tp)}-${n0(VAR[1].tp)}`,
  blocks: [
    { callout: `**What you are buying:** one of India's largest mutual funds (QAAUM ₹${n0(X.SG.quarterly.at(-1).qaaumBn)} bn in Q1FY27), the highest margins of the listed AMCs (~80% EBITDA), no debt, ~₹9,400 cr of investments and an ~80% payout. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E, with AUM, less a slow fall in fee yields.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, below its five-year forward median of ${n1(FM.median)}x, while the other listed AMCs trade ${Math.round(X.sectorPe)}% above their own medians. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the de-rating is specific to HDFC AMC (share loss, a listed ICICI Prudential), so the AMCs' re-rating may never reach it. On post-break history we get ₹${n0(VAR[2].tp)}-${n0(VAR[1].tp)}, still a BUY; on the capital-market set or its own move it is a ${VAR[3].rating} at ₹${n0(VAR[3].tp)}. Every broker's target (median ₹${n0(medAll)}) is below ours.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Equity markets recover in H2FY27', 'Medium', 'Closing equity AUM and mark-to-market on the investment book'],
      ['Market share stabilises', 'Medium', 'QAAUM and active-equity share each quarter; debt and liquid flows'],
      ['Fee yields hold near 47 bps', 'Low-medium', 'Yield on QAAUM after the 2026 expense-ratio rules; mix of equity in AUM'],
      ['New businesses (AIF, PMS, GIFT City) add revenue', 'Low', 'Alternatives AUM and fee income; still small'],
    ], source: 'Q1FY27 call and deck; AR FY26; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another cut in total expense ratios', 'Medium', `2 bps off FY28-29E yields costs ~₹${n0(V.tp - VAR3[1].tp)} a share; bear case {{scen.bear.tp|inr}}`],
      ['A fall in equity markets', 'Medium', `~66% of AUM is equity-oriented; 10% less AUM costs ~₹${n0(V.tp - VAR3[2].tp)} a share`],
      ['Further share loss to ICICI Prudential, SBI and passive funds', 'Medium', 'Revenue grows slower than the industry; the post-break multiples become the norm'],
      ['The multiple stays where it is', 'Medium', `At today's ${n1(peSep)}x Sep-28E (${X.VAR2[1].mult}x) the target would be ₹${n0(X.VAR2[1].tp)}, a ${X.VAR2[1].rating}`],
      ['Cyber, compliance or a scheme-level problem', 'Low', 'Regulatory action or a data breach would hurt flows and reputation more than profit directly'],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** ₹${n0(VAR[2].tp)}-${n0(VAR[1].tp)} (33-36x Sep-28E), which is still a BUY. **Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EBITDA margin', v: `${n0(A.ebitdaMargin[b])}%`, d: 'FY26, on fee revenue' },
      { k: 'Fee yield', v: '47.0 bps', d: 'Q1FY27; 46.3 bps in FY26' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `five-year median ${n1(FM.median)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
