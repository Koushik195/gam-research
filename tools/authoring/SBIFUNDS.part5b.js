// SBI Funds Management report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./SBIFUNDS.ctx');
const { SYM, C, F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, evNow, peNow, peSep, PR, AMC, SEV, shortName, rating, VAR, VAR2, VAR3,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, epsCagr, medAll, yieldCut, HPElist, SPE } = X;
const ev = mv('ev'), dc = mv('dcf'), P = C.profile;
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const evN = (PR[SYM].mcapCr - A.cashAndInvestments[b]) / A.ebitda[b];
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), p.roe + '%']; };
const mkt = VAR2[1], own = VAR[5];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + investments and cash ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x FY28E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: the AMC set's median forward EV/EBITDA on ${ASOF_TXT} is ${n1(SEV.med)}x (SBI Funds ${n1(evNow)}x now), which gives ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. The DCF gives ₹${n0(V.intrinsicTp)}: today's price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%, or faster growth for longer than we model (EPS +${Math.round(epsCagr)}% a year to FY29E, then fading to 8% growth over 15 years). The DCF is the most conservative of the three because an AMC's value rests on growth well beyond the forecast years; we use it only as a check.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x to the set's 75th percentile (${pem.bull}x) would add ~₹${n0((pem.bull - pem.base) * perTurn)}`],
    ['Fee yield 1 bp lower in FY28-29E (another SEBI cut)', `~−${n0(yieldCut * pem.base)}`, `₹${n0(X.aaum[1] / 100)}-${n0(X.aaum[2] / 100)} cr less revenue a year, after tax, at the target multiple; target ₹${n0(VAR3[1].tp)} after rounding to ₹5 (${VAR3[1].rating})`],
    ['AUM 10% lower (a ~15% fall in equity markets)', `−${n0(V.tp - VAR3[2].tp)}`, `Target ₹${n0(VAR3[2].tp)} (${VAR3[2].rating})`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR3[0].tp / V.tp - 1) * 100)} (₹${n0(VAR3[0].tp)})`, `MOSL's FY28E EPS of ₹${X.MO.FY28E.eps} rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research. Bull and bear multiples are the AMC set\'s 75th and 25th percentile forward P/E on 30-Sep-2026' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Investments and cash at Mar-27E (lease liabilities only)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.9, 6% premium) is the discount rate. Free cash flow excludes treasury income, which enters only through the investment book` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed AMCs (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'ROE'], rows: [
    ['**SBI Funds Management**', n0(PR[SYM].mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(evN), n1(PR[SYM].pe), PR[SYM].roe + '%'],
    ...AMC.map(peerRow),
    [...peerRow('CRAMC').slice(0, 6).map((v, i) => (i === 0 ? 'Canara Robeco AMC (peer table only)' : v)), PR.CRAMC.roe + '%'],
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. SBI Funds' revenue and margin are on revenue from operations with treasury income moved to other income (Screener puts it in sales: ₹${n0(PR[SYM].revenue)} cr); its EV/EBITDA is market value less ₹${n0(A.cashAndInvestments[b])} cr of investments and cash over FY26 EBITDA. The peers' revenue, margins and EV/EBITDA are Screener's and may include treasury income. SBI's trailing P/E ${n1(PR[SYM].pe)}x is on Screener's TTM profit; elsewhere we quote ${n1(X.trailingPe)}x trailing on our TTM EPS, ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the biggest fund house at the peers' price; the rule says ${rating} at ₹${n0(V.tp)}`,
  blocks: [
    { callout: `**What you are buying:** India's largest fund house (MF QAAUM ₹${n0(P.qaaumBn)} bn in Q1FY27, share ${P.qaaumShare}%), backed by State Bank of India and Amundi, with the SBI branches as its biggest distributor, a ~36 bp fee yield, an ~80% EBITDA margin, ROE above 40%, no debt and a high payout. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E on our numbers: average AUM +9-14% a year, yield flat, treasury income at a normal 7.5% return.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, against the listed AMCs' forward median of ${n1(SPE.med)}x. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the multiple is borrowed from peers because the stock has only ten weeks of history. If SBI deserves the big three's multiple, the target is ₹${n0(VAR[3].tp)} (${VAR[3].rating}); the street's 39-42x gives ₹${n0(VAR2[3].tp)}-${n0(VAR2[4].tp)}. Every broker's target (median ₹${n0(medAll)}) is above ours, and the stock is below its ₹574 issue price.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The market gives SBI the leaders\' multiple', 'Medium', `HDFC, ICICI Prudential and Nippon trade at ${n1(VAR[3].raw)}x FY28E; since listing SBI itself has traded at ${n1(HPElist.med)}x (${own.mult}x gives ₹${n0(own.tp)})`],
      ['Faster AUM growth', 'Medium', `QAAUM +${P.qaaumGrowth}% in the year to Jun-2026 against the industry's ~${P.industryGrowth}%; a halt in share loss would lift our +9-14%`],
      ['Treasury income', 'Medium', 'MOSL models ₹943 cr of other income in FY28E against our ₹546 cr; MOSL\'s earnings give ~₹625 (a BUY)'],
      ['Alternates and SIFs scale up', 'Low-medium', `PMS/advisory ₹${n0(P.pmsBn)} bn, AIFs ₹${P.aifBn} bn, SIFs ${P.sifShare}% of the industry; higher-fee products lift the yield`],
    ], source: 'Q1FY27 call and deck; MOSL (31-Aug-2026); GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A fall in equity markets', 'Medium', `Equity-oriented funds are ~${Math.round(P.eqBn / P.qaaumBn * 100)}% of MF QAAUM; 10% less AUM costs ~₹${n0(V.tp - VAR3[2].tp)} a share (a ${VAR3[2].rating}), and treasury income falls at the same time`],
      ['Another cut in expense ratios', 'Medium', `1 bp off FY28-29E yields costs ~₹${n0(V.tp - VAR3[1].tp)} a share; bear case {{scen.bear.tp|inr}}`],
      ['Promoter selling', 'High (over years)', 'Public holding is ~12%; SBI or Amundi must sell ~13% more over time to reach the 25% minimum public float'],
      ['Continued share loss', 'Medium', 'Share fell from 17.69% to 15.12% in three years (AMFI); passives and debt are competitive and low-fee'],
      ['Parent and regulator', 'Low-medium', 'CEO is an SBI posting; the brand licence ends below 26% SBI holding; SEBI inspection findings and a GST demand are open'],
    ], source: 'RHP; Q1FY27 deck and call; Nippon analyst-day deck; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn) and which peers it comes from. Once SBI Funds has a few months of its own history after the IPO months, the house rule switches to its own forward median; the Q2FY27 results (October) also move FY28E.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Market share', v: `${P.qaaumShare}%`, d: 'MF QAAUM, Jun-2026; 17.69% in Jun-2023' },
      { k: 'Fee yield', v: `${X.SQ.at(-1).yieldBps} bps`, d: 'Q1FY27; 28.5 bps in FY21' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `AMC set median ${n1(SPE.med)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
