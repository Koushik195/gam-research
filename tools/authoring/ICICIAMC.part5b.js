// ICICI Prudential AMC report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./ICICIAMC.ctx');
const { peersAsOf } = require('./asof-peers');
const { SYM, C, F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, HPE, HEV, evNow, peNow, peSep, PR, drPe, drEv, AMC, CM, sectorEv, shortName, rating, VAR, VAR2, VAR3,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, medAll, yieldCut, sens } = X;
const ev = mv('ev'), dc = mv('dcf'), P = C.profile;
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const NEW = Object.fromEntries(peersAsOf(['CRAMC'], '2026-09-30').map(p => [p.symbol, p]));
const evN = (PR[SYM].mcapCr - A.cashAndInvestments[b]) / A.ebitda[b];
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), AMC.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (sensitivity)`, p.roe + '%']; };
const selfV = VAR[7], mkt = VAR2[1], five = VAR[2];
const cr = NEW.CRAMC;

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + investments and cash ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: ICICI Prudential's own forward EV/EBITDA since 19-Jun-2026 has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the AMCs moved ${pc(sectorEv)} on EV/EBITDA over the same window (${AMC.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}), which gives ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. The DCF gives ₹${n0(V.intrinsicTp)}: today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%, or faster growth for longer than we model (EPS +${Math.round(epsCagr)}% a year to FY29E, then fading to 8% growth over 15 years). The DCF is the most conservative of the three because an AMC's value rests on growth well beyond the forecast years; we use it only as a check.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x to today's ${mkt.mult}x would add ~₹${n0((mkt.mult - pem.base) * perTurn)}`],
    ['Each 1 bp of fee yield in FY28-29E', `~${n0(yieldCut / 2 * pem.base)}`, `₹${n0(X.aaum[1] / 100)}-${n0(X.aaum[2] / 100)} cr of revenue a year on FY28-29E AUM, after tax, at the target multiple`],
    ['Fee yield 2 bps lower (another SEBI cut)', `−${n0(V.tp - VAR3[1].tp)}`, `Target ₹${n0(VAR3[1].tp)} (${VAR3[1].rating})`],
    ['AUM 10% lower (a ~15% fall in equity markets)', `−${n0(V.tp - VAR3[2].tp)}`, `Target ₹${n0(VAR3[2].tp)} (${VAR3[2].rating})`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `MOSL's FY28E EPS of ₹${X.MO.FY28E.eps} rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research. Bull and bear multiples are the own 75th and 25th percentiles over a ~3.5-month window, so they are close together; most of the scenario range comes from earnings' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Investments and cash at Mar-27E (lease liabilities only)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.9, 6% premium) is the discount rate. Free cash flow excludes treasury income, which enters only through the investment book` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed AMCs and capital-market peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs median since 19-Jun-2026', 'ROE'], rows: [
    ['**ICICI Prudential AMC**', n0(PR[SYM].mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(evN), n1(PR[SYM].pe), `${X.pc1(drPe[SYM])} (not used)`, PR[SYM].roe + '%'],
    ...AMC.map(peerRow),
    ['Canara Robeco AMC', n0(cr.mcapCr), n0(cr.revenue), cr.ebitdaMargin + '%', n1(cr.evEbitda), n1(cr.pe), 'listed Oct-2025', cr.roe + '%'],
    ...CM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. ICICI Prudential's revenue and margin are on revenue from operations with treasury income moved to other income (Screener puts it in sales); its EV/EBITDA is market value less ₹${n0(A.cashAndInvestments[b])} cr of investments and cash over FY26 EBITDA. The peers' revenue, margins and EV/EBITDA are Screener's and may include treasury income. ICICI's trailing P/E ${n1(PR[SYM].pe)}x is on Screener's TTM profit (restated quarters, to Jun-2026); elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best AMC franchise, fairly priced on a short history; the rule says ${rating} at ₹${n0(V.tp)}`,
  blocks: [
    { callout: `**What you are buying:** India's second-largest fund house and the largest active manager (MF QAAUM ₹${n0(P.qaaumBn)} bn in Q1FY27, share ${P.qaaumShare}%, up from 12.33% in Jun-2023), backed by ICICI Bank and Prudential, with a ~56 bp fee yield, a 72-75% EBITDA margin, an ROE above 80%, no debt and an ~80% payout. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E on our numbers: AUM +13-15% a year, yield down ~0.7 bp a year, employee cost at the guided base and treasury income at a normal 7.5% return.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, against a median of ${n1(HPE.med)}x since 19-Jun-2026. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the window is only ${HPE.n} trading days. If the AMCs' five-year re-rating (${pc(sens.five)}) is the right yardstick, the target is ₹${n0(five.tp)} (${five.rating}); the street's 40-47x gives ₹${n0(VAR2[4].tp)}-${n0(VAR2[3].tp)}. Every broker's target (median ₹${n0(medAll)}) is above ours.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The AMC group re-rates', 'Medium', `The AMCs moved ${pc(X.sectorPe)} over our window but ${pc(sens.five)} over five years; a rebound in the group lifts our multiple directly`],
      ['Faster AUM growth', 'Medium', `QAAUM +${P.qaaumGrowth}% in the year to Jun-2026 against our +13% for FY27E average AUM; equity markets and SIP flows`],
      ['Operating leverage', 'Medium', 'Employee cost held at ~₹200 cr a quarter while revenue grows; EBITDA margin back toward FY26\'s 74.5%'],
      ['Alternates scale up', 'Low-medium', `PMS/AIF and advisory ₹${n0(P.altBn)} bn; ICICI Venture AIFs from Apr-2026; real-estate and GIFT City funds`],
    ], source: 'Q1FY27 call and deck; AR FY26; MOSL (13-Jul-2026); GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A fall in equity markets', 'Medium', `Equity and hybrids are ~76% of MF QAAUM; 10% less AUM costs ~₹${n0(V.tp - VAR3[2].tp)} a share (a SELL), and treasury income falls at the same time`],
      ['Another cut in expense ratios', 'Medium', `2 bps off FY28-29E yields costs ~₹${n0(V.tp - VAR3[1].tp)} a share (a SELL); bear case {{scen.bear.tp|inr}}`],
      ['Promoter selling', 'High (small)', 'Prudential sold 2% in Aug-2026 toward the minimum public float; more blocks would add supply'],
      ['Fund performance slips', 'Low-medium', 'Share gains rest on active-fund performance; a weak patch in the large equity and hybrid funds would slow flows'],
      ['Regulatory outcome', 'Low', 'The IPRES settlement order is awaited; amount not known'],
    ], source: 'AR FY26; Q1FY27 deck and call; Prudential plc (Aug-2026); GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn) and the window it comes from. We will re-run the rule as the post-listing history lengthens; the next results (Q2FY27, October) also move FY28E.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Market share', v: `${P.qaaumShare}%`, d: 'MF QAAUM, Jun-2026; 12.33% in Jun-2023' },
      { k: 'Fee yield', v: '~56 bps', d: 'Q1FY27; 54.5 bps in FY21' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median since 19-Jun-2026 ${n1(HPE.med)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
